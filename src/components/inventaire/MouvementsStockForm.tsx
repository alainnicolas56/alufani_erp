"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  ArrowLeft,
  Package,
  TrendingUp,
  TrendingDown,
  Calendar,
  User,
  FileText,
  Trash2,
  Plus,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";

interface Product {
  id: number;
  designation: string;
  reference: string;
  stock_actuel: number;
  unite: string;
}

interface StockMovement {
  id: number;
  produit_id: number;
  type_mouvement: "entree" | "sortie" | "ajustement" | "transfert";
  quantite: number;
  motif: string;
  reference_document?: string;
  date_mouvement: string;
  utilisateur: string;
  stock_avant: number;
  stock_apres: number;
  produit?: Product;
}

export default function MouvementsStockForm() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [loading, setLoading] = useState(false);

  // Formulaire nouveau mouvement
  const [formData, setFormData] = useState({
    produit_id: "",
    type_mouvement: "",
    quantite: 0,
    motif: "",
    reference_document: "",
    date_mouvement: new Date().toISOString().split("T")[0],
  });

  // Chargement des données
  useEffect(() => {
    loadProducts();
    loadMovements();
  }, []);

  const loadProducts = async () => {
    try {
      // Mock data pour l'instant
      const mockProducts: Product[] = [
        {
          id: 1,
          designation: "Ordinateur portable",
          reference: "ORD-001",
          stock_actuel: 70,
          unite: "unité",
        },
        {
          id: 2,
          designation: "Souris optique",
          reference: "SOU-001",
          stock_actuel: 20,
          unite: "unité",
        },
        {
          id: 3,
          designation: "Clavier mécanique",
          reference: "CLA-001",
          stock_actuel: 15,
          unite: "unité",
        },
      ];
      setProducts(mockProducts);
    } catch (error) {
      console.error("Erreur chargement produits:", error);
    }
  };

  const loadMovements = async () => {
    try {
      // Mock data pour l'instant
      const mockMovements: StockMovement[] = [
        {
          id: 1,
          produit_id: 1,
          type_mouvement: "entree",
          quantite: 50,
          motif: "Réception commande fournisseur",
          reference_document: "BC-2025-001",
          date_mouvement: "2025-08-20",
          utilisateur: "Admin",
          stock_avant: 25,
          stock_apres: 75,
          produit: {
            id: 1,
            designation: "Ordinateur portable",
            reference: "ORD-001",
            stock_actuel: 75,
            unite: "unité",
          },
        },
        {
          id: 2,
          produit_id: 2,
          type_mouvement: "sortie",
          quantite: 10,
          motif: "Vente client",
          reference_document: "CMD-2025-042",
          date_mouvement: "2025-08-21",
          utilisateur: "Admin",
          stock_avant: 30,
          stock_apres: 20,
          produit: {
            id: 2,
            designation: "Souris optique",
            reference: "SOU-001",
            stock_actuel: 20,
            unite: "unité",
          },
        },
        {
          id: 3,
          produit_id: 1,
          type_mouvement: "ajustement",
          quantite: -5,
          motif: "Correction inventaire",
          date_mouvement: "2025-08-22",
          utilisateur: "Admin",
          stock_avant: 75,
          stock_apres: 70,
          produit: {
            id: 1,
            designation: "Ordinateur portable",
            reference: "ORD-001",
            stock_actuel: 70,
            unite: "unité",
          },
        },
      ];
      setMovements(mockMovements);
    } catch (error) {
      console.error("Erreur chargement mouvements:", error);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validation
      if (
        !formData.produit_id ||
        !formData.type_mouvement ||
        !formData.quantite ||
        !formData.motif
      ) {
        toast.error("Veuillez remplir tous les champs obligatoires");
        return;
      }

      const selectedProduct = products.find(
        (p) => p.id.toString() === formData.produit_id
      );
      if (!selectedProduct) {
        toast.error("Produit non trouvé");
        return;
      }

      // Mock création mouvement
      const newMovement: StockMovement = {
        id: movements.length + 1,
        produit_id: Number(formData.produit_id),
        type_mouvement: formData.type_mouvement as any,
        quantite: formData.quantite,
        motif: formData.motif,
        reference_document: formData.reference_document,
        date_mouvement: formData.date_mouvement,
        utilisateur: "Admin",
        stock_avant: selectedProduct.stock_actuel,
        stock_apres:
          selectedProduct.stock_actuel +
          (formData.type_mouvement === "entree"
            ? formData.quantite
            : formData.type_mouvement === "sortie"
            ? -formData.quantite
            : formData.quantite),
        produit: selectedProduct,
      };

      setMovements((prev) => [newMovement, ...prev]);

      // Reset formulaire
      setFormData({
        produit_id: "",
        type_mouvement: "",
        quantite: 0,
        motif: "",
        reference_document: "",
        date_mouvement: new Date().toISOString().split("T")[0],
      });

      toast.success("Mouvement de stock enregistré avec succès !");
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de l'enregistrement du mouvement");
    } finally {
      setLoading(false);
    }
  };

  const getMovementIcon = (type: string) => {
    switch (type) {
      case "entree":
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "sortie":
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      case "ajustement":
        return <RotateCcw className="h-4 w-4 text-orange-600" />;
      case "transfert":
        return <Package className="h-4 w-4 text-blue-600" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const getMovementLabel = (type: string) => {
    switch (type) {
      case "entree":
        return "Entrée";
      case "sortie":
        return "Sortie";
      case "ajustement":
        return "Ajustement";
      case "transfert":
        return "Transfert";
      default:
        return type;
    }
  };

  const getMovementBadgeColor = (type: string) => {
    switch (type) {
      case "entree":
        return "bg-green-100 text-green-800 border-green-200";
      case "sortie":
        return "bg-red-100 text-red-800 border-red-200";
      case "ajustement":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "transfert":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white p-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Button>
              <div className="flex items-center space-x-3">
                <Package className="h-8 w-8" />
                <div>
                  <h1 className="text-2xl font-bold">Mouvements de Stock</h1>
                  <p className="text-purple-100">
                    Gestion des entrées et sorties de stock
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Nouveau mouvement */}
        <Card className="border-purple-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-50">
            <CardTitle className="text-purple-800 flex items-center">
              <Plus className="h-5 w-5 mr-2" />
              Nouveau mouvement de stock
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Produit */}
                <div className="space-y-2">
                  <Label htmlFor="produit_id">Produit *</Label>
                  <Select
                    value={formData.produit_id}
                    onValueChange={(value) =>
                      handleInputChange("produit_id", value)
                    }
                  >
                    <SelectTrigger className="border-purple-200 focus:border-purple-500">
                      <SelectValue placeholder="Sélectionner un produit" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border border-gray-200 shadow-lg">
                      {products.map((product) => (
                        <SelectItem
                          key={product.id}
                          value={product.id.toString()}
                        >
                          <div className="flex items-center space-x-2">
                            <Package className="h-4 w-4" />
                            <span>
                              {product.designation} ({product.reference}) -
                              Stock: {product.stock_actuel}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Type de mouvement */}
                <div className="space-y-2">
                  <Label htmlFor="type_mouvement">Type de mouvement *</Label>
                  <Select
                    value={formData.type_mouvement}
                    onValueChange={(value) =>
                      handleInputChange("type_mouvement", value)
                    }
                  >
                    <SelectTrigger className="border-purple-200 focus:border-purple-500">
                      <SelectValue placeholder="Sélectionner le type" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border border-gray-200 shadow-lg">
                      <SelectItem value="entree">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span>Entrée de stock</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="sortie">
                        <div className="flex items-center space-x-2">
                          <TrendingDown className="h-4 w-4 text-red-600" />
                          <span>Sortie de stock</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="ajustement">
                        <div className="flex items-center space-x-2">
                          <RotateCcw className="h-4 w-4 text-orange-600" />
                          <span>Ajustement d'inventaire</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="transfert">
                        <div className="flex items-center space-x-2">
                          <Package className="h-4 w-4 text-blue-600" />
                          <span>Transfert entre entrepôts</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Quantité */}
                <div className="space-y-2">
                  <Label htmlFor="quantite">
                    Quantité *
                    {formData.type_mouvement === "sortie" && (
                      <span className="text-red-600 text-sm">
                        {" "}
                        (sera débitée)
                      </span>
                    )}
                    {formData.type_mouvement === "entree" && (
                      <span className="text-green-600 text-sm">
                        {" "}
                        (sera créditée)
                      </span>
                    )}
                  </Label>
                  <Input
                    id="quantite"
                    type="number"
                    value={formData.quantite}
                    onChange={(e) =>
                      handleInputChange("quantite", Number(e.target.value))
                    }
                    className="border-purple-200 focus:border-purple-500"
                    min="1"
                    required
                  />
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="date_mouvement">Date du mouvement *</Label>
                  <Input
                    id="date_mouvement"
                    type="date"
                    value={formData.date_mouvement}
                    onChange={(e) =>
                      handleInputChange("date_mouvement", e.target.value)
                    }
                    className="border-purple-200 focus:border-purple-500"
                    required
                  />
                </div>

                {/* Référence document */}
                <div className="space-y-2">
                  <Label htmlFor="reference_document">Référence document</Label>
                  <Input
                    id="reference_document"
                    value={formData.reference_document}
                    onChange={(e) =>
                      handleInputChange("reference_document", e.target.value)
                    }
                    className="border-purple-200 focus:border-purple-500"
                    placeholder="BC-2025-001, CMD-2025-042..."
                  />
                </div>
              </div>

              {/* Motif */}
              <div className="space-y-2">
                <Label htmlFor="motif">Motif du mouvement *</Label>
                <Textarea
                  id="motif"
                  value={formData.motif}
                  onChange={(e) => handleInputChange("motif", e.target.value)}
                  className="border-purple-200 focus:border-purple-500"
                  placeholder="Réception commande fournisseur, vente client, correction inventaire..."
                  rows={3}
                  required
                />
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setFormData({
                      produit_id: "",
                      type_mouvement: "",
                      quantite: 0,
                      motif: "",
                      reference_document: "",
                      date_mouvement: new Date().toISOString().split("T")[0],
                    })
                  }
                  className="border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                  Réinitialiser
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {loading ? "Enregistrement..." : "Enregistrer le mouvement"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Historique des mouvements */}
        <Card className="border-purple-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-50">
            <CardTitle className="text-purple-800 flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Historique des mouvements
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {movements.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Aucun mouvement de stock enregistré</p>
                </div>
              ) : (
                movements.map((movement) => (
                  <div
                    key={movement.id}
                    className="border border-purple-100 rounded-lg p-4 hover:bg-purple-50/50 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          {getMovementIcon(movement.type_mouvement)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold text-gray-900">
                              {movement.produit?.designation ||
                                `Produit #${movement.produit_id}`}
                            </h3>
                            <Badge
                              className={getMovementBadgeColor(
                                movement.type_mouvement
                              )}
                            >
                              {getMovementLabel(movement.type_mouvement)}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Package className="h-4 w-4" />
                              <span>
                                Qté: {movement.quantite}{" "}
                                {movement.produit?.unite}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>
                                {new Date(
                                  movement.date_mouvement
                                ).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <User className="h-4 w-4" />
                              <span>{movement.utilisateur}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <AlertTriangle className="h-4 w-4" />
                              <span>
                                Stock: {movement.stock_avant} →{" "}
                                {movement.stock_apres}
                              </span>
                            </div>
                          </div>
                          <div className="mt-2">
                            <p className="text-gray-700">{movement.motif}</p>
                            {movement.reference_document && (
                              <p className="text-xs text-gray-500 mt-1">
                                Référence: {movement.reference_document}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
