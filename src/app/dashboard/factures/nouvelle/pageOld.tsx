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
import { ArrowLeft, Save, FileText, Plus, Trash2 } from "lucide-react";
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
      taux_tva: 20,
    },
  ]);

  useEffect(() => {
    chargerClients();
    chargerArticles();
    // Générer un numéro de facture automatique
    const numeroAuto = `FAC-${Date.now().toString().slice(-6)}`;
    setFormData((prev) => ({ ...prev, numero_facture: numeroAuto }));

    // Date d'échéance par défaut (30 jours)
    const dateEcheance = new Date();
    dateEcheance.setDate(dateEcheance.getDate() + 30);
    setFormData((prev) => ({
      ...prev,
      date_echeance: dateEcheance.toISOString().split("T")[0],
    }));
  }, []);

  const chargerClients = async () => {
    try {
      const response = await fetch("/api/clients");
      if (response.ok) {
        const clientsData = await response.json();
        setClients(clientsData);
      }
    } catch (error) {
      console.error("Erreur lors du chargement des clients:", error);
    }
  };

  const chargerArticles = async () => {
    try {
      const response = await fetch("/api/articles");
      if (response.ok) {
        const articlesData = await response.json();
        setArticles(articlesData);
      }
    } catch (error) {
      console.error("Erreur lors du chargement des articles:", error);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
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
        taux_tva: 20,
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
      const montantLigne = ligne.quantite * ligne.prix_unitaire;
      const tvaLigne = montantLigne * (ligne.taux_tva / 100);

      sousTotal += montantLigne;
      montantTva += tvaLigne;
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

    if (lignes.length === 0 || lignes.every((l) => !l.designation.trim())) {
      toast.error("Veuillez ajouter au moins un article");
      return;
    }

    try {
      setIsLoading(true);

      const totaux = calculerTotaux();

      const dataToSend = {
        ...formData,
        client_id: Number(formData.client_id),
        sous_total: totaux.sousTotal,
        montant_tva: totaux.montantTva,
        montant_total: totaux.total,
        devise: "EUR",
        lignes: lignes.filter((l) => l.designation.trim()),
      };

      const response = await fetch("/api/factures", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        const nouvelleFacture = await response.json();
        toast.success(`Facture ${formData.numero_facture} créée avec succès`);
        router.push("/dashboard/factures");
      } else {
        const error = await response.json();
        toast.error(error.error || "Erreur lors de la création de la facture");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la création de la facture");
    } finally {
      setIsLoading(false);
    }
  };

  const totaux = calculerTotaux();

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <Link href="/dashboard/factures">
            <Button
              variant="outline"
              size="sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Nouvelle facture
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Créer une nouvelle facture client
            </p>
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
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Informations de la facture
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="numero_facture">N° Facture *</Label>
                    <Input
                      id="numero_facture"
                      value={formData.numero_facture}
                      onChange={(e) =>
                        handleInputChange("numero_facture", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client_id">Client *</Label>
                    <Select
                      value={formData.client_id}
                      onValueChange={(value) =>
                        handleInputChange("client_id", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un client" />
                      </SelectTrigger>
                      <SelectContent>
                        {clients.map((client) => (
                          <SelectItem
                            key={client.id}
                            value={client.id.toString()}
                          >
                            {client.nom} {client.prenom || ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date_facture">Date facture</Label>
                    <Input
                      id="date_facture"
                      type="date"
                      value={formData.date_facture}
                      onChange={(e) =>
                        handleInputChange("date_facture", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date_echeance">Date d'échéance</Label>
                    <Input
                      id="date_echeance"
                      type="date"
                      value={formData.date_echeance}
                      onChange={(e) =>
                        handleInputChange("date_echeance", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="statut">Statut</Label>
                    <Select
                      value={formData.statut}
                      onValueChange={(value) =>
                        handleInputChange("statut", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="brouillon">Brouillon</SelectItem>
                        <SelectItem value="envoyee">Envoyée</SelectItem>
                        <SelectItem value="payee">Payée</SelectItem>
                        <SelectItem value="annulee">Annulée</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="methode_paiement">
                      Méthode de paiement
                    </Label>
                    <Select
                      value={formData.methode_paiement}
                      onValueChange={(value) =>
                        handleInputChange("methode_paiement", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="virement">
                          Virement bancaire
                        </SelectItem>
                        <SelectItem value="cheque">Chèque</SelectItem>
                        <SelectItem value="carte">Carte bancaire</SelectItem>
                        <SelectItem value="especes">Espèces</SelectItem>
                        <SelectItem value="prelevement">Prélèvement</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="conditions_paiement">
                    Conditions de paiement
                  </Label>
                  <Input
                    id="conditions_paiement"
                    value={formData.conditions_paiement}
                    onChange={(e) =>
                      handleInputChange("conditions_paiement", e.target.value)
                    }
                    placeholder="Paiement à 30 jours"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    rows={3}
                    placeholder="Notes ou commentaires..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Résumé */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Résumé</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Sous-total HT:</span>
                  <span>{totaux.sousTotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between">
                  <span>TVA:</span>
                  <span>{totaux.montantTva.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total TTC:</span>
                  <span>{totaux.total.toFixed(2)} €</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Articles */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Articles / Services</CardTitle>
              <Button
                type="button"
                onClick={ajouterLigne}
                size="sm"
              >
                <Plus className="h-4 w-4 mr-2" />
                Ajouter
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lignes.map((ligne, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 gap-4 items-end"
                >
                  <div className="col-span-3">
                    <Label>Article</Label>
                    <Select
                      value={ligne.article_id}
                      onValueChange={(value) =>
                        handleLigneChange(index, "article_id", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        {articles.map((article) => (
                          <SelectItem
                            key={article.id}
                            value={article.id.toString()}
                          >
                            {article.designation}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-3">
                    <Label>Désignation</Label>
                    <Input
                      value={ligne.designation}
                      onChange={(e) =>
                        handleLigneChange(index, "designation", e.target.value)
                      }
                      placeholder="Description"
                    />
                  </div>
                  <div className="col-span-2">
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
                    />
                  </div>
                  <div className="col-span-2">
                    <Label>Prix unitaire HT</Label>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      value={ligne.prix_unitaire}
                      onChange={(e) =>
                        handleLigneChange(
                          index,
                          "prix_unitaire",
                          Number(e.target.value)
                        )
                      }
                    />
                  </div>
                  <div className="col-span-1">
                    <Label>TVA %</Label>
                    <Input
                      type="number"
                      value={ligne.taux_tva}
                      onChange={(e) =>
                        handleLigneChange(
                          index,
                          "taux_tva",
                          Number(e.target.value)
                        )
                      }
                    />
                  </div>
                  <div className="col-span-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => supprimerLigne(index)}
                      disabled={lignes.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Boutons d'action */}
        <div className="flex justify-end space-x-4">
          <Link href="/dashboard/factures">
            <Button
              variant="outline"
              type="button"
            >
              Annuler
            </Button>
          </Link>
          <Button
            type="submit"
            disabled={isLoading}
          >
            <Save className="h-4 w-4 mr-2" />
            {isLoading ? "Création..." : "Créer la facture"}
          </Button>
        </div>
      </form>
    </div>
  );
}
