"use client";

import React, { useState } from "react";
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
  ShoppingCart,
  Tag,
  BarChart3,
  Warehouse,
  Layers,
  Activity,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function NouvelArticlePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const [formData, setFormData] = useState({
    designation: "",
    description: "",
    prix_unitaire: "",
    unite: "unité",
    taux_tva: "20",
    code_article: "",
    stock_quantite: "",
    stock_minimum: "",
    categorie: "",
    actif: true,
  });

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

    if (!formData.designation.trim()) {
      toast.error("La désignation est obligatoire");
      return;
    }

    if (!formData.prix_unitaire || isNaN(Number(formData.prix_unitaire))) {
      toast.error(
        "Le prix unitaire est obligatoire et doit être un nombre valide"
      );
      return;
    }

    try {
      setIsLoading(true);

      const dataToSend = {
        ...formData,
        prix_unitaire: Number(formData.prix_unitaire),
        taux_tva: Number(formData.taux_tva),
        stock_quantite: formData.stock_quantite
          ? Number(formData.stock_quantite)
          : 0,
        stock_minimum: formData.stock_minimum
          ? Number(formData.stock_minimum)
          : 0,
      };

      const response = await fetch("/api/articles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        const nouvelArticle = await response.json();
        toast.success(`Article ${formData.designation} créé avec succès`);
        router.push("/dashboard/produits");
      } else {
        const error = await response.json();
        toast.error(error.error || "Erreur lors de la création de l'article");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la création de l'article");
    } finally {
      setIsLoading(false);
    }
  };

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
              <Link href="/dashboard/produits">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Nouvel Article</h1>
              <p className="text-blue-100">
                Ajouter un nouvel article à votre catalogue
              </p>
            </div>
          </div>
          <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center shadow-lg">
            <Package className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Photo de l'article */}
        <Card className="border-purple-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-purple-100 to-purple-50">
            <CardTitle className="flex items-center text-purple-800">
              <Camera className="h-5 w-5 mr-2" />
              Photo de l'article
            </CardTitle>
            <CardDescription>
              Ajoutez une photo pour illustrer votre article
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center space-x-6">
              <div className="shrink-0">
                <div className="w-32 h-32 rounded-lg bg-gradient-to-br from-purple-100 to-indigo-100 border-2 border-purple-200 flex items-center justify-center overflow-hidden">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Aperçu de l'article"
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
                Informations essentielles de l'article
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
                  placeholder="Nom de l'article"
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
                  placeholder="Description détaillée de l'article"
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
                  Stock initial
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
              Statut de l'article
            </CardTitle>
            <CardDescription>
              Disponibilité et état de l'article
            </CardDescription>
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
            <Link href="/dashboard/produits">Annuler</Link>
          </Button>
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
          >
            <Save className="h-4 w-4 mr-2" />
            {isLoading ? "Création..." : "Créer l'article"}
          </Button>
        </div>
      </form>
    </div>
  );
}
