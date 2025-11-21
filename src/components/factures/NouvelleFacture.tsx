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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Trash2,
  Save,
  Eye,
  Download,
  FileText,
  Calculator,
  X,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import {
  FactureData,
  FacturePDFGenerator,
  ALUFANI_DATA,
} from "@/lib/facturePDFGenerator";
import {
  Client,
  Article,
  NouvelleFactureData,
  NouveauLigneFacture,
} from "@/types/database";

interface LigneFactureForm extends NouveauLigneFacture {
  id: string;
}

export function NouvelleFacture() {
  // États pour les données de la facture
  const [clientSelectionne, setClientSelectionne] = useState<Client | null>(
    null
  );
  const [dateFacture, setDateFacture] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [dateEcheance, setDateEcheance] = useState("");
  const [notes, setNotes] = useState("");
  const [conditionsPaiement, setConditionsPaiement] = useState("");
  const [lignes, setLignes] = useState<LigneFactureForm[]>([]);

  // États pour la recherche
  const [clients, setClients] = useState<Client[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [searchClients, setSearchClients] = useState("");
  const [searchArticles, setSearchArticles] = useState("");
  const [showClientSearch, setShowClientSearch] = useState(false);
  const [showArticleSearch, setShowArticleSearch] = useState<string | null>(
    null
  );

  // État de chargement
  const [isLoading, setIsLoading] = useState(false);

  // Charger les clients et articles au démarrage
  useEffect(() => {
    chargerClients();
    chargerArticles();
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

  const clientsFiltres = clients.filter(
    (client) =>
      client.nom.toLowerCase().includes(searchClients.toLowerCase()) ||
      (client.prenom &&
        client.prenom.toLowerCase().includes(searchClients.toLowerCase())) ||
      (client.email &&
        client.email.toLowerCase().includes(searchClients.toLowerCase()))
  );

  const articlesFiltres = articles.filter(
    (article) =>
      article.designation
        .toLowerCase()
        .includes(searchArticles.toLowerCase()) ||
      (article.description &&
        article.description
          .toLowerCase()
          .includes(searchArticles.toLowerCase()))
  );

  const ajouterLigne = () => {
    const nouvelleLigne: LigneFactureForm = {
      id: Date.now().toString(),
      designation: "",
      description: "",
      quantite: 1,
      prix_unitaire: 0,
      taux_tva: 20,
    };
    setLignes([...lignes, nouvelleLigne]);
  };

  const supprimerLigne = (id: string) => {
    setLignes(lignes.filter((ligne) => ligne.id !== id));
  };

  const modifierLigne = (
    id: string,
    champ: keyof LigneFactureForm,
    valeur: any
  ) => {
    setLignes(
      lignes.map((ligne) =>
        ligne.id === id ? { ...ligne, [champ]: valeur } : ligne
      )
    );
  };

  const selectionnerArticle = (ligneId: string, article: Article) => {
    modifierLigne(ligneId, "article_id", article.id);
    modifierLigne(ligneId, "designation", article.designation);
    modifierLigne(ligneId, "description", article.description || "");
    modifierLigne(ligneId, "prix_unitaire", article.prix_unitaire);
    modifierLigne(ligneId, "taux_tva", article.taux_tva);
    setShowArticleSearch(null);
    setSearchArticles("");
  };

  const calculerMontantLigne = (ligne: LigneFactureForm) => {
    return ligne.quantite * ligne.prix_unitaire;
  };

  const calculerTVALigne = (ligne: LigneFactureForm) => {
    const montant = calculerMontantLigne(ligne);
    return (montant * ligne.taux_tva) / 100;
  };

  const calculerSousTotal = () => {
    return lignes.reduce(
      (total, ligne) => total + calculerMontantLigne(ligne),
      0
    );
  };

  const calculerMontantTVA = () => {
    return lignes.reduce((total, ligne) => total + calculerTVALigne(ligne), 0);
  };

  const calculerTotal = () => {
    return calculerSousTotal() + calculerMontantTVA();
  };

  const validerFormulaire = (): boolean => {
    if (!clientSelectionne) {
      toast.error("Veuillez sélectionner un client");
      return false;
    }

    if (!dateFacture) {
      toast.error("Veuillez saisir la date de facture");
      return false;
    }

    if (lignes.length === 0) {
      toast.error("Veuillez ajouter au moins une ligne à la facture");
      return false;
    }

    for (const ligne of lignes) {
      if (!ligne.designation.trim()) {
        toast.error("Toutes les lignes doivent avoir une désignation");
        return false;
      }
      if (ligne.quantite <= 0) {
        toast.error("Les quantités doivent être supérieures à 0");
        return false;
      }
      if (ligne.prix_unitaire < 0) {
        toast.error("Les prix unitaires ne peuvent pas être négatifs");
        return false;
      }
    }

    return true;
  };

  const sauvegarderFacture = async () => {
    if (!validerFormulaire()) return;

    setIsLoading(true);
    try {
      const factureData: NouvelleFactureData = {
        client_id: clientSelectionne!.id,
        date_facture: dateFacture,
        date_echeance: dateEcheance || undefined,
        notes: notes || undefined,
        conditions_paiement: conditionsPaiement || undefined,
        lignes: lignes.map((ligne) => ({
          article_id: ligne.article_id,
          designation: ligne.designation,
          description: ligne.description || undefined,
          quantite: ligne.quantite,
          prix_unitaire: ligne.prix_unitaire,
          taux_tva: ligne.taux_tva,
        })),
      };

      const response = await fetch("/api/factures", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(factureData),
      });

      if (response.ok) {
        const result = await response.json();
        toast.success(`Facture ${result.numero_facture} créée avec succès !`);

        // Réinitialiser le formulaire
        setClientSelectionne(null);
        setDateFacture(new Date().toISOString().split("T")[0]);
        setDateEcheance("");
        setNotes("");
        setConditionsPaiement("");
        setLignes([]);
      } else {
        const error = await response.json();
        toast.error(
          error.message || "Erreur lors de la création de la facture"
        );
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la sauvegarde");
    } finally {
      setIsLoading(false);
    }
  };

  const previsualiserPDF = () => {
    if (!validerFormulaire()) return;

    const factureData: FactureData = {
      numero: `PREVIEW-${Date.now()}`,
      date: dateFacture,
      dateEcheance: dateEcheance,
      client: {
        nom: clientSelectionne!.nom,
        prenom: clientSelectionne!.prenom || "",
        adresse: clientSelectionne!.adresse || "",
        ville: clientSelectionne!.ville || "",
        codePostal: clientSelectionne!.code_postal || "",
        pays: clientSelectionne!.pays || "France",
        email: clientSelectionne!.email || "",
        telephone: clientSelectionne!.telephone || "",
        numeroTVA: clientSelectionne!.numero_tva || "",
      },
      lignes: lignes.map((ligne) => ({
        designation: ligne.designation,
        description: ligne.description || "",
        quantite: ligne.quantite,
        prixUnitaire: ligne.prix_unitaire,
        tauxTVA: ligne.taux_tva,
      })),
      notes: notes,
      conditionsPaiement: conditionsPaiement,
    };

    const generator = new FacturePDFGenerator(factureData, ALUFANI_DATA);
    generator.previewPDF();
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Nouvelle Facture
          </h1>
          <p className="text-muted-foreground">
            Créez une nouvelle facture pour vos clients
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={previsualiserPDF}
            disabled={!clientSelectionne || lignes.length === 0}
          >
            <Eye className="mr-2 h-4 w-4" />
            Prévisualiser
          </Button>
          <Button
            onClick={sauvegarderFacture}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="mr-2 h-4 w-4 animate-spin">⏳</span>
                Sauvegarde...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Sauvegarder
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations client */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Informations de la facture
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Sélection du client */}
            <div className="space-y-2">
              <Label htmlFor="client">Client *</Label>
              <div className="relative">
                {clientSelectionne ? (
                  <div className="flex items-center justify-between p-3 border rounded-md bg-gray-50">
                    <div>
                      <p className="font-medium">
                        {clientSelectionne.nom} {clientSelectionne.prenom}
                      </p>
                      <p className="text-sm text-gray-600">
                        {clientSelectionne.email}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setClientSelectionne(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2">
                      <Input
                        placeholder="Rechercher un client..."
                        value={searchClients}
                        onChange={(e) => setSearchClients(e.target.value)}
                        onFocus={() => setShowClientSearch(true)}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowClientSearch(!showClientSearch)}
                      >
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                    {showClientSearch && (
                      <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
                        {clientsFiltres.length > 0 ? (
                          clientsFiltres.map((client) => (
                            <div
                              key={client.id}
                              className="p-2 hover:bg-gray-100 cursor-pointer"
                              onClick={() => {
                                setClientSelectionne(client);
                                setShowClientSearch(false);
                                setSearchClients("");
                              }}
                            >
                              <p className="font-medium">
                                {client.nom} {client.prenom}
                              </p>
                              <p className="text-sm text-gray-600">
                                {client.email}
                              </p>
                            </div>
                          ))
                        ) : (
                          <p className="p-2 text-gray-500">
                            Aucun client trouvé
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateFacture">Date de facture *</Label>
                <Input
                  id="dateFacture"
                  type="date"
                  value={dateFacture}
                  onChange={(e) => setDateFacture(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateEcheance">Date d'échéance</Label>
                <Input
                  id="dateEcheance"
                  type="date"
                  value={dateEcheance}
                  onChange={(e) => setDateEcheance(e.target.value)}
                />
              </div>
            </div>

            {/* Notes et conditions */}
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Notes additionnelles..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="conditions">Conditions de paiement</Label>
              <Textarea
                id="conditions"
                placeholder="Conditions de paiement..."
                value={conditionsPaiement}
                onChange={(e) => setConditionsPaiement(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Résumé */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Résumé
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Sous-total HT:</span>
                <span>{calculerSousTotal().toFixed(2)} €</span>
              </div>
              <div className="flex justify-between">
                <span>TVA:</span>
                <span>{calculerMontantTVA().toFixed(2)} €</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total TTC:</span>
                <span>{calculerTotal().toFixed(2)} €</span>
              </div>
            </div>

            <div className="space-y-2">
              <Badge
                variant="outline"
                className="w-full justify-center"
              >
                {lignes.length} ligne{lignes.length > 1 ? "s" : ""}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lignes de facture */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Lignes de facture</CardTitle>
            <Button onClick={ajouterLigne}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter une ligne
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {lignes.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Désignation</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-24">Qté</TableHead>
                    <TableHead className="w-32">Prix unit.</TableHead>
                    <TableHead className="w-24">TVA %</TableHead>
                    <TableHead className="w-32">Montant HT</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lignes.map((ligne) => (
                    <TableRow key={ligne.id}>
                      <TableCell className="relative">
                        <Input
                          placeholder="Désignation *"
                          value={ligne.designation}
                          onChange={(e) =>
                            modifierLigne(
                              ligne.id,
                              "designation",
                              e.target.value
                            )
                          }
                          onFocus={() => setShowArticleSearch(ligne.id)}
                        />
                        {showArticleSearch === ligne.id && (
                          <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-40 overflow-auto">
                            <div className="p-2 border-b">
                              <Input
                                placeholder="Rechercher un article..."
                                value={searchArticles}
                                onChange={(e) =>
                                  setSearchArticles(e.target.value)
                                }
                                onClick={(e) => e.stopPropagation()}
                              />
                            </div>
                            {articlesFiltres.length > 0 ? (
                              articlesFiltres.slice(0, 5).map((article) => (
                                <div
                                  key={article.id}
                                  className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
                                  onClick={() =>
                                    selectionnerArticle(ligne.id, article)
                                  }
                                >
                                  <p className="font-medium">
                                    {article.designation}
                                  </p>
                                  <p className="text-gray-600">
                                    {article.prix_unitaire.toFixed(2)} €
                                  </p>
                                </div>
                              ))
                            ) : (
                              <p className="p-2 text-gray-500 text-sm">
                                Aucun article trouvé
                              </p>
                            )}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Input
                          placeholder="Description"
                          value={ligne.description || ""}
                          onChange={(e) =>
                            modifierLigne(
                              ligne.id,
                              "description",
                              e.target.value
                            )
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={ligne.quantite}
                          onChange={(e) =>
                            modifierLigne(
                              ligne.id,
                              "quantite",
                              parseFloat(e.target.value) || 0
                            )
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={ligne.prix_unitaire}
                          onChange={(e) =>
                            modifierLigne(
                              ligne.id,
                              "prix_unitaire",
                              parseFloat(e.target.value) || 0
                            )
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.01"
                          value={ligne.taux_tva}
                          onChange={(e) =>
                            modifierLigne(
                              ligne.id,
                              "taux_tva",
                              parseFloat(e.target.value) || 0
                            )
                          }
                        />
                      </TableCell>
                      <TableCell className="font-medium">
                        {calculerMontantLigne(ligne).toFixed(2)} €
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => supprimerLigne(ligne.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                Aucune ligne de facture
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Commencez par ajouter une ligne à votre facture.
              </p>
              <div className="mt-6">
                <Button onClick={ajouterLigne}>
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter une ligne
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
