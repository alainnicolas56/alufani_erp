"use client";

import React, { useState, useEffect } from "react";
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
  FileText,
  Plus,
  Trash2,
  User,
  Calendar,
  CreditCard,
  Calculator,
  Package,
  Euro,
  Receipt,
  Clock,
  Building,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Client, Article } from "@/types/database";

export default function NouvelleFacturePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);

  const [formData, setFormData] = useState({
    numero_facture: "",
    client_id: "",
    date_facture: new Date().toISOString().split("T")[0],
    date_echeance: "",
    statut: "brouillon" as const,
    notes: "",
    conditions_paiement: "Paiement à 30 jours",
    methode_paiement: "",
  });

  const [lignes, setLignes] = useState([
    {
      article_id: "",
      designation: "",
      description: "",
      quantite: 1,
      prix_unitaire: 0,
      taux_tva: 21,
    },
  ]);

  // Charger les données
  useEffect(() => {
    const chargerDonnees = async () => {
      try {
        // Charger les clients
        const clientsData = [
          {
            id: 1,
            nom: "Dupont",
            prenom: "Jean",
            email: "jean.dupont@email.com",
          },
          {
            id: 2,
            nom: "Martin",
            prenom: "Marie",
            email: "marie.martin@email.com",
          },
          { id: 3, nom: "Entreprise ABC", prenom: "", email: "contact@abc.be" },
        ];
        setClients(clientsData as Client[]);

        // Charger les articles
        const articlesData = [
          {
            id: 1,
            designation: "Ordinateur portable",
            description: "MacBook Pro 16 pouces",
            prix_unitaire: 2799.99,
            taux_tva: 21,
          },
          {
            id: 2,
            designation: "Consultation informatique",
            description: "Service de conseil technique",
            prix_unitaire: 75.0,
            taux_tva: 21,
          },
          {
            id: 3,
            designation: "Formation",
            description: "Formation en bureautique",
            prix_unitaire: 120.0,
            taux_tva: 21,
          },
        ];
        setArticles(articlesData as Article[]);

        // Générer un numéro de facture
        const numeroFacture = `FACT-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 1000) + 1
        ).padStart(3, "0")}`;
        setFormData((prev) => ({ ...prev, numero_facture: numeroFacture }));

        // Calculer la date d'échéance (30 jours par défaut)
        const dateEcheance = new Date();
        dateEcheance.setDate(dateEcheance.getDate() + 30);
        setFormData((prev) => ({
          ...prev,
          date_echeance: dateEcheance.toISOString().split("T")[0],
        }));
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        toast.error("Erreur lors du chargement des données");
      }
    };

    chargerDonnees();
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Si on change la date de facture, recalculer l'échéance
    if (field === "date_facture") {
      const dateFacture = new Date(value);
      const dateEcheance = new Date(dateFacture);
      dateEcheance.setDate(dateEcheance.getDate() + 30);
      setFormData((prev) => ({
        ...prev,
        date_echeance: dateEcheance.toISOString().split("T")[0],
      }));
    }
  };

  const handleLigneChange = (
    index: number,
    field: string,
    value: string | number
  ) => {
    const nouvelleLignes = [...lignes];
    nouvelleLignes[index] = {
      ...nouvelleLignes[index],
      [field]: value,
    };

    // Si on change l'article, mettre à jour la désignation, le prix et la TVA
    if (field === "article_id" && value) {
      const article = articles.find((a) => a.id === Number(value));
      if (article) {
        nouvelleLignes[index].designation = article.designation;
        nouvelleLignes[index].description = article.description || "";
        nouvelleLignes[index].prix_unitaire = article.prix_unitaire;
        nouvelleLignes[index].taux_tva = article.taux_tva;
      }
    }

    setLignes(nouvelleLignes);
  };

  const ajouterLigne = () => {
    setLignes([
      ...lignes,
      {
        article_id: "",
        designation: "",
        description: "",
        quantite: 1,
        prix_unitaire: 0,
        taux_tva: 21,
      },
    ]);
  };

  const supprimerLigne = (index: number) => {
    if (lignes.length > 1) {
      setLignes(lignes.filter((_, i) => i !== index));
    }
  };

  const calculerTotaux = () => {
    let sousTotal = 0;
    let montantTva = 0;

    lignes.forEach((ligne) => {
      const montantLigneHT = ligne.quantite * ligne.prix_unitaire;
      const montantTvaLigne = (montantLigneHT * ligne.taux_tva) / 100;

      sousTotal += montantLigneHT;
      montantTva += montantTvaLigne;
    });

    const total = sousTotal + montantTva;

    return { sousTotal, montantTva, total };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.numero_facture.trim()) {
      toast.error("Le numéro de facture est obligatoire");
      return;
    }

    if (!formData.client_id) {
      toast.error("Veuillez sélectionner un client");
      return;
    }

    if (lignes.some((ligne) => !ligne.article_id)) {
      toast.error("Veuillez sélectionner tous les articles");
      return;
    }

    try {
      setIsLoading(true);
      toast.loading("Création de la facture...");

      // Simuler la création
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success(`Facture ${formData.numero_facture} créée avec succès`);
      router.push("/dashboard/factures");
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la création de la facture");
    } finally {
      setIsLoading(false);
    }
  };

  const totaux = calculerTotaux();

  return (
    <div className="space-y-6 bg-gradient-to-br from-indigo-50 to-purple-50 min-h-screen p-6">
      {/* En-tête avec dégradé */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              asChild
            >
              <Link href="/dashboard/factures">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Nouvelle Facture</h1>
              <p className="text-indigo-100">
                Créer une nouvelle facture client
              </p>
            </div>
          </div>
          <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center shadow-lg">
            <Receipt className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Informations de la facture */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations générales */}
            <Card className="border-blue-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-50">
                <CardTitle className="flex items-center text-blue-800">
                  <FileText className="h-5 w-5 mr-2" />
                  Informations générales
                </CardTitle>
                <CardDescription>
                  Numéro, client et dates de la facture
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="numero_facture">N° Facture *</Label>
                    <Input
                      id="numero_facture"
                      value={formData.numero_facture}
                      onChange={(e) =>
                        handleInputChange("numero_facture", e.target.value)
                      }
                      placeholder="FACT-2024-001"
                      className="border-blue-200 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="client_id"
                      className="flex items-center"
                    >
                      <User className="h-4 w-4 mr-1 text-blue-500" />
                      Client *
                    </Label>
                    <Select
                      value={formData.client_id}
                      onValueChange={(value) =>
                        handleInputChange("client_id", value)
                      }
                    >
                      <SelectTrigger className="border-blue-200 focus:border-blue-500">
                        <SelectValue placeholder="Sélectionner un client" />
                      </SelectTrigger>
                      <SelectContent>
                        {clients.map((client) => (
                          <SelectItem
                            key={client.id}
                            value={client.id.toString()}
                          >
                            <div className="flex items-center space-x-2">
                              {client.prenom ? (
                                <User className="h-4 w-4" />
                              ) : (
                                <Building className="h-4 w-4" />
                              )}
                              <span>
                                {client.prenom
                                  ? `${client.nom} ${client.prenom}`
                                  : client.nom}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="date_facture"
                      className="flex items-center"
                    >
                      <Calendar className="h-4 w-4 mr-1 text-green-500" />
                      Date de facture *
                    </Label>
                    <Input
                      id="date_facture"
                      type="date"
                      value={formData.date_facture}
                      onChange={(e) =>
                        handleInputChange("date_facture", e.target.value)
                      }
                      className="border-blue-200 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="date_echeance"
                      className="flex items-center"
                    >
                      <Clock className="h-4 w-4 mr-1 text-orange-500" />
                      Date d'échéance
                    </Label>
                    <Input
                      id="date_echeance"
                      type="date"
                      value={formData.date_echeance}
                      onChange={(e) =>
                        handleInputChange("date_echeance", e.target.value)
                      }
                      className="border-blue-200 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="statut">Statut</Label>
                  <Select
                    value={formData.statut}
                    onValueChange={(value: any) =>
                      handleInputChange("statut", value)
                    }
                  >
                    <SelectTrigger className="border-blue-200 focus:border-blue-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="brouillon">📝 Brouillon</SelectItem>
                      <SelectItem value="envoyee">📧 Envoyée</SelectItem>
                      <SelectItem value="payee">✅ Payée</SelectItem>
                      <SelectItem value="en_retard">⏰ En retard</SelectItem>
                      <SelectItem value="annulee">❌ Annulée</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Conditions de paiement */}
            <Card className="border-green-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-100 to-green-50">
                <CardTitle className="flex items-center text-green-800">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Conditions de paiement
                </CardTitle>
                <CardDescription>
                  Modalités et méthodes de paiement
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="space-y-2">
                  <Label htmlFor="conditions_paiement">
                    Conditions de paiement
                  </Label>
                  <Select
                    value={formData.conditions_paiement}
                    onValueChange={(value) =>
                      handleInputChange("conditions_paiement", value)
                    }
                  >
                    <SelectTrigger className="border-green-200 focus:border-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Paiement comptant">
                        💰 Paiement comptant
                      </SelectItem>
                      <SelectItem value="Paiement à 15 jours">
                        📅 Paiement à 15 jours
                      </SelectItem>
                      <SelectItem value="Paiement à 30 jours">
                        📅 Paiement à 30 jours
                      </SelectItem>
                      <SelectItem value="Paiement à 45 jours">
                        📅 Paiement à 45 jours
                      </SelectItem>
                      <SelectItem value="Paiement à 60 jours">
                        📅 Paiement à 60 jours
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="methode_paiement">Méthode de paiement</Label>
                  <Select
                    value={formData.methode_paiement}
                    onValueChange={(value) =>
                      handleInputChange("methode_paiement", value)
                    }
                  >
                    <SelectTrigger className="border-green-200 focus:border-green-500">
                      <SelectValue placeholder="Sélectionner une méthode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="virement">
                        🏦 Virement bancaire
                      </SelectItem>
                      <SelectItem value="carte">💳 Carte bancaire</SelectItem>
                      <SelectItem value="cheque">📝 Chèque</SelectItem>
                      <SelectItem value="especes">💰 Espèces</SelectItem>
                      <SelectItem value="paypal">🌐 PayPal</SelectItem>
                      <SelectItem value="stripe">💳 Stripe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Articles */}
            <Card className="border-purple-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-100 to-purple-50">
                <CardTitle className="flex items-center text-purple-800">
                  <Package className="h-5 w-5 mr-2" />
                  Articles facturés
                </CardTitle>
                <CardDescription>
                  Liste des articles dans cette facture
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {lignes.map((ligne, index) => (
                    <div
                      key={index}
                      className="p-4 border border-purple-200 rounded-lg bg-purple-50/50"
                    >
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Article</Label>
                            <Select
                              value={ligne.article_id}
                              onValueChange={(value) =>
                                handleLigneChange(index, "article_id", value)
                              }
                            >
                              <SelectTrigger className="border-purple-200 focus:border-purple-500">
                                <SelectValue placeholder="Sélectionner un article" />
                              </SelectTrigger>
                              <SelectContent>
                                {articles.map((article) => (
                                  <SelectItem
                                    key={article.id}
                                    value={article.id.toString()}
                                  >
                                    {article.designation} -{" "}
                                    {article.prix_unitaire}€
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Description</Label>
                            <Input
                              value={ligne.description}
                              onChange={(e) =>
                                handleLigneChange(
                                  index,
                                  "description",
                                  e.target.value
                                )
                              }
                              placeholder="Description détaillée"
                              className="border-purple-200 focus:border-purple-500"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                          <div className="space-y-2">
                            <Label>Quantité</Label>
                            <Input
                              type="number"
                              min="1"
                              value={ligne.quantite}
                              onChange={(e) =>
                                handleLigneChange(
                                  index,
                                  "quantite",
                                  Number(e.target.value)
                                )
                              }
                              className="border-purple-200 focus:border-purple-500"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Prix unitaire HT</Label>
                            <Input
                              type="number"
                              step="0.01"
                              value={ligne.prix_unitaire}
                              onChange={(e) =>
                                handleLigneChange(
                                  index,
                                  "prix_unitaire",
                                  Number(e.target.value)
                                )
                              }
                              className="border-purple-200 focus:border-purple-500"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>TVA (%)</Label>
                            <Select
                              value={ligne.taux_tva.toString()}
                              onValueChange={(value) =>
                                handleLigneChange(
                                  index,
                                  "taux_tva",
                                  Number(value)
                                )
                              }
                            >
                              <SelectTrigger className="border-purple-200 focus:border-purple-500">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="0">0%</SelectItem>
                                <SelectItem value="6">6%</SelectItem>
                                <SelectItem value="12">12%</SelectItem>
                                <SelectItem value="21">21%</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="text-sm">
                              <div className="font-semibold text-purple-700">
                                Total HT:{" "}
                                {(ligne.quantite * ligne.prix_unitaire).toFixed(
                                  2
                                )}
                                €
                              </div>
                              <div className="text-xs text-gray-600">
                                TVA:{" "}
                                {(
                                  (ligne.quantite *
                                    ligne.prix_unitaire *
                                    ligne.taux_tva) /
                                  100
                                ).toFixed(2)}
                                €
                              </div>
                            </div>
                            {lignes.length > 1 && (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => supprimerLigne(index)}
                                className="border-red-200 text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={ajouterLigne}
                    className="w-full border-purple-200 text-purple-600 hover:bg-purple-50"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Ajouter une ligne
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Notes */}
            <Card className="border-amber-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-amber-100 to-amber-50">
                <CardTitle className="flex items-center text-amber-800">
                  <FileText className="h-5 w-5 mr-2" />
                  Notes et remarques
                </CardTitle>
                <CardDescription>
                  Informations complémentaires sur la facture
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="Notes, conditions particulières, mentions légales..."
                    rows={4}
                    className="border-amber-200 focus:border-amber-500"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Résumé */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <Card className="border-orange-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-orange-100 to-orange-50">
                  <CardTitle className="flex items-center text-orange-800">
                    <Calculator className="h-5 w-5 mr-2" />
                    Résumé de la facture
                  </CardTitle>
                  <CardDescription>Calcul des totaux et TVA</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Articles:</span>
                      <span className="font-medium">{lignes.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sous-total HT:</span>
                      <span className="font-medium">
                        {totaux.sousTotal.toFixed(2)} €
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">TVA:</span>
                      <span className="font-medium">
                        {totaux.montantTva.toFixed(2)} €
                      </span>
                    </div>
                    <div className="border-t border-orange-200 pt-3">
                      <div className="flex justify-between text-lg font-bold text-orange-600">
                        <span>Total TTC:</span>
                        <span>{totaux.total.toFixed(2)} €</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-orange-200">
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {isLoading
                        ? "Enregistrement..."
                        : "Enregistrer la facture"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-gray-200 text-gray-700 hover:bg-gray-50"
                      asChild
                    >
                      <Link href="/dashboard/factures">Annuler</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
