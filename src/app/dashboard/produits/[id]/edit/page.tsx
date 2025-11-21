"use client";

import React, { useState, useEffect, use } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Save,
  Package,
  Euro,
  Hash,
  Camera,
  Upload,
  Tag,
  BarChart3,
  Warehouse,
  Layers,
  Activity,
  Eye,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

interface Produit {
  id: number;
  designation: string;
  description?: string;
  prix_unitaire: number;
  unite: string;
  taux_tva: number;
  code_article?: string;
  stock_quantite: number;
  stock_minimum: number;
  categorie?: string;
  actif: boolean;
  photo?: string;
}

export default function ProduitEditPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>("");

  const [formData, setFormData] = useState({
    designation: "",
    description: "",
    prix_unitaire: "",
    unite: "unité",
    taux_tva: "21",
    code_article: "",
    stock_quantite: "",
    stock_minimum: "",
    categorie: "",
    actif: true,
  });

  useEffect(() => {
    const fetchProduit = async () => {
      try {
        // Simulation des données
        const mockProduit: Produit = {
          id: parseInt(id),
          designation: "MacBook Pro 16 pouces",
          description:
            "Ordinateur portable professionnel Apple avec puce M3 Pro, écran Liquid Retina XDR 16 pouces, 18 Go de mémoire unifiée et SSD de 512 Go.",
          prix_unitaire: 2799.0,
          unite: "unité",
          taux_tva: 21,
          code_article: "MBP16-M3-512",
          stock_quantite: 15,
          stock_minimum: 5,
          categorie: "Informatique",
          actif: true,
          photo: "/images/macbook-pro.jpg",
        };

        setFormData({
          designation: mockProduit.designation,
          description: mockProduit.description || "",
          prix_unitaire: mockProduit.prix_unitaire.toString(),
          unite: mockProduit.unite,
          taux_tva: mockProduit.taux_tva.toString(),
          code_article: mockProduit.code_article || "",
          stock_quantite: mockProduit.stock_quantite.toString(),
          stock_minimum: mockProduit.stock_minimum.toString(),
          categorie: mockProduit.categorie || "",
          actif: mockProduit.actif,
        });

        if (mockProduit.photo) {
          setPhotoPreview(mockProduit.photo);
        }
      } catch (error) {
        console.error("Erreur lors du chargement du produit:", error);
        toast.error("Erreur lors du chargement du produit");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduit();
  }, [id]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Vérifier la taille du fichier (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Le fichier est trop volumineux (max 2MB)");
        return;
      }

      // Créer un aperçu
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPhotoPreview("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation basique
    if (!formData.designation || !formData.prix_unitaire) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    try {
      setIsSaving(true);
      toast.loading("Enregistrement en cours...");

      // Simuler l'enregistrement
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success("Produit modifié avec succès !");
      router.push(`/dashboard/produits/${id}`);
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
      toast.error("Erreur lors de l'enregistrement");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen p-6">
        <div className="animate-pulse">
          <div className="h-32 bg-gradient-to-r from-blue-300 to-indigo-300 rounded-xl mb-6"></div>
          <div className="space-y-4">
            <div className="h-48 bg-blue-200 rounded-xl"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-64 bg-blue-200 rounded-xl"></div>
              <div className="h-64 bg-blue-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen p-6">
      {/* En-tête avec dégradé */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              asChild
            >
              <Link href={`/dashboard/produits/${id}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Modifier le Produit</h1>
              <p className="text-blue-100">
                Modification des informations du produit
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              asChild
            >
              <Link href={`/dashboard/produits/${id}`}>
                <Eye className="h-4 w-4 mr-2" />
                Voir
              </Link>
            </Button>
            <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center shadow-lg">
              <Package className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Photo du produit */}
        <Card className="border-purple-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-purple-100 to-purple-50">
            <CardTitle className="flex items-center text-purple-800">
              <Camera className="h-5 w-5 mr-2" />
              Photo du produit
            </CardTitle>
            <CardDescription>
              Ajoutez ou modifiez la photo de votre produit
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center space-x-6">
              <div className="shrink-0">
                <div className="w-32 h-32 rounded-lg bg-gradient-to-br from-purple-100 to-indigo-100 border-2 border-purple-200 flex items-center justify-center overflow-hidden">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Aperçu du produit"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <Package className="h-12 w-12 text-purple-500" />
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="photo"
                  className="cursor-pointer"
                >
                  <div className="flex items-center space-x-2 text-sm text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-md border border-purple-200">
                    <Upload className="h-4 w-4" />
                    <span>
                      {photoPreview ? "Changer la photo" : "Choisir une photo"}
                    </span>
                  </div>
                </Label>
                <Input
                  id="photo"
                  name="photo"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <p className="text-xs text-gray-500">
                  JPG, PNG ou GIF (max. 2MB)
                </p>
                {photoPreview && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={removePhoto}
                    className="text-red-600 border-red-200 hover:bg-red-50"
                  >
                    Supprimer
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations de base */}
          <Card className="border-blue-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-50">
              <CardTitle className="flex items-center text-blue-800">
                <Tag className="h-5 w-5 mr-2" />
                Informations de base
              </CardTitle>
              <CardDescription>
                Informations essentielles du produit
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="space-y-2">
                <Label htmlFor="designation">Désignation *</Label>
                <Input
                  id="designation"
                  value={formData.designation}
                  onChange={(e) =>
                    handleInputChange("designation", e.target.value)
                  }
                  placeholder="Nom du produit"
                  className="border-blue-200 focus:border-blue-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="code_article"
                  className="flex items-center"
                >
                  <Hash className="h-4 w-4 mr-1" />
                  Code article
                </Label>
                <Input
                  id="code_article"
                  value={formData.code_article}
                  onChange={(e) =>
                    handleInputChange("code_article", e.target.value)
                  }
                  placeholder="REF001"
                  className="border-blue-200 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  placeholder="Description détaillée du produit"
                  rows={4}
                  className="border-blue-200 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="categorie">Catégorie</Label>
                <Input
                  id="categorie"
                  value={formData.categorie}
                  onChange={(e) =>
                    handleInputChange("categorie", e.target.value)
                  }
                  placeholder="Électronique, Mobilier, Services..."
                  className="border-blue-200 focus:border-blue-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* Prix et TVA */}
          <Card className="border-green-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-green-100 to-green-50">
              <CardTitle className="flex items-center text-green-800">
                <Euro className="h-5 w-5 mr-2" />
                Prix et TVA
              </CardTitle>
              <CardDescription>Informations tarifaires</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="space-y-2">
                <Label
                  htmlFor="prix_unitaire"
                  className="flex items-center"
                >
                  <Euro className="h-4 w-4 mr-1 text-green-500" />
                  Prix unitaire HT *
                </Label>
                <Input
                  id="prix_unitaire"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.prix_unitaire}
                  onChange={(e) =>
                    handleInputChange("prix_unitaire", e.target.value)
                  }
                  placeholder="0.00"
                  className="border-green-200 focus:border-green-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="taux_tva">Taux TVA (%)</Label>
                <Select
                  value={formData.taux_tva}
                  onValueChange={(value) =>
                    handleInputChange("taux_tva", value)
                  }
                >
                  <SelectTrigger className="border-green-200 focus:border-green-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border border-gray-200 shadow-lg">
                    <SelectItem value="0">0% (Exonéré)</SelectItem>
                    <SelectItem value="6">6% (Belges - Taux réduit)</SelectItem>
                    <SelectItem value="12">
                      12% (Belges - Taux intermédiaire)
                    </SelectItem>
                    <SelectItem value="21">
                      21% (Belges - Taux normal)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="unite">Unité</Label>
                <Select
                  value={formData.unite}
                  onValueChange={(value) => handleInputChange("unite", value)}
                >
                  <SelectTrigger className="border-green-200 focus:border-green-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border border-gray-200 shadow-lg">
                    <SelectItem value="unité">📦 Unité</SelectItem>
                    <SelectItem value="kg">⚖️ Kilogramme</SelectItem>
                    <SelectItem value="g">📏 Gramme</SelectItem>
                    <SelectItem value="l">🪣 Litre</SelectItem>
                    <SelectItem value="m">📐 Mètre</SelectItem>
                    <SelectItem value="m²">📐 Mètre carré</SelectItem>
                    <SelectItem value="m³">📐 Mètre cube</SelectItem>
                    <SelectItem value="heure">⏰ Heure</SelectItem>
                    <SelectItem value="jour">📅 Jour</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stock */}
        <Card className="border-orange-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-100 to-orange-50">
            <CardTitle className="flex items-center text-orange-800">
              <Warehouse className="h-5 w-5 mr-2" />
              Gestion du stock
            </CardTitle>
            <CardDescription>Paramètres de stock et inventaire</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="stock_quantite"
                  className="flex items-center"
                >
                  <BarChart3 className="h-4 w-4 mr-1 text-orange-500" />
                  Quantité en stock
                </Label>
                <Input
                  id="stock_quantite"
                  type="number"
                  min="0"
                  value={formData.stock_quantite}
                  onChange={(e) =>
                    handleInputChange("stock_quantite", e.target.value)
                  }
                  placeholder="0"
                  className="border-orange-200 focus:border-orange-500"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="stock_minimum"
                  className="flex items-center"
                >
                  <Activity className="h-4 w-4 mr-1 text-red-500" />
                  Stock minimum
                </Label>
                <Input
                  id="stock_minimum"
                  type="number"
                  min="0"
                  value={formData.stock_minimum}
                  onChange={(e) =>
                    handleInputChange("stock_minimum", e.target.value)
                  }
                  placeholder="0"
                  className="border-orange-200 focus:border-orange-500"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statut */}
        <Card className="border-amber-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-amber-100 to-amber-50">
            <CardTitle className="flex items-center text-amber-800">
              <Layers className="h-5 w-5 mr-2" />
              Statut du produit
            </CardTitle>
            <CardDescription>Disponibilité et état du produit</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-2">
              <Label htmlFor="actif">Statut</Label>
              <Select
                value={formData.actif ? "true" : "false"}
                onValueChange={(value) =>
                  handleInputChange("actif", value === "true")
                }
              >
                <SelectTrigger className="border-amber-200 focus:border-amber-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border border-gray-200 shadow-lg">
                  <SelectItem value="true">✅ Actif</SelectItem>
                  <SelectItem value="false">❌ Inactif</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6">
          <Button
            type="button"
            variant="outline"
            className="border-gray-200 text-gray-700 hover:bg-gray-50"
            asChild
          >
            <Link href={`/dashboard/produits/${id}`}>Annuler</Link>
          </Button>
          <Button
            type="submit"
            disabled={isSaving}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
          >
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? "Enregistrement..." : "Enregistrer les modifications"}
          </Button>
        </div>
      </form>
    </div>
  );
}
