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
  RefreshCw,
  Plus,
  Trash2,
  Calendar,
} from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { Commande, Client, Article } from "@/types/database";
import { useRouter } from "next/navigation";

interface CommandeModifierProps {
  commandeId: number;
}

interface LigneCommande {
  id?: number;
  article_id?: number;
  designation: string;
  quantite: number;
  prix_unitaire: number;
  total_ligne: number;
}

export default function CommandeModifier({
  commandeId,
}: CommandeModifierProps) {
  const [commande, setCommande] = useState<Commande | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  // État du formulaire
  const [formData, setFormData] = useState({
    numero_commande: "",
    client_id: "",
    date_commande: "",
    date_livraison_prevue: "",
    statut: "brouillon",
    notes: "",
    adresse_livraison: "",
  });

  const [lignes, setLignes] = useState<LigneCommande[]>([]);

  const chargerDonnees = async () => {
    try {
      setIsLoading(true);

      // Charger la commande
      const commandeResponse = await fetch(`/api/commandes/${commandeId}`);
      if (!commandeResponse.ok) {
        toast.error("Commande introuvable");
        router.push("/dashboard/commandes");
        return;
      }
      const commandeData = await commandeResponse.json();
      setCommande(commandeData);

      // Pré-remplir le formulaire
      setFormData({
        numero_commande: commandeData.numero_commande || "",
        client_id: commandeData.client_id.toString(),
        date_commande: commandeData.date_commande
          ? commandeData.date_commande.split("T")[0]
          : "",
        date_livraison_prevue: commandeData.date_livraison_prevue
          ? commandeData.date_livraison_prevue.split("T")[0]
          : "",
        statut: commandeData.statut || "brouillon",
        notes: commandeData.notes || "",
        adresse_livraison: commandeData.adresse_livraison || "",
      });

      // Convertir les lignes au format du formulaire
      const lignesFormulaire =
        commandeData.lignes?.map((ligne: any) => ({
          id: ligne.id,
          article_id: ligne.article_id,
          designation: ligne.designation,
          quantite: ligne.quantite,
          prix_unitaire: ligne.prix_unitaire,
          total_ligne: ligne.montant_ht,
        })) || [];
      setLignes(lignesFormulaire);

      // Charger les clients et articles
      const [clientsResponse, articlesResponse] = await Promise.all([
        fetch("/api/clients"),
        fetch("/api/articles"),
      ]);

      if (clientsResponse.ok) {
        setClients(await clientsResponse.json());
      }
      if (articlesResponse.ok) {
        setArticles(await articlesResponse.json());
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors du chargement des données");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    chargerDonnees();
  }, [commandeId]);

  const ajouterLigne = () => {
    setLignes([
      ...lignes,
      {
        designation: "",
        quantite: 1,
        prix_unitaire: 0,
        total_ligne: 0,
      },
    ]);
  };

  const supprimerLigne = (index: number) => {
    setLignes(lignes.filter((_, i) => i !== index));
  };

  const mettreAJourLigne = (index: number, field: string, value: any) => {
    const nouvelles_lignes = [...lignes];
    nouvelles_lignes[index] = { ...nouvelles_lignes[index], [field]: value };

    // Recalcul automatique du total
    if (field === "quantite" || field === "prix_unitaire") {
      nouvelles_lignes[index].total_ligne =
        nouvelles_lignes[index].quantite *
        nouvelles_lignes[index].prix_unitaire;
    }

    // Auto-complétion depuis les articles
    if (field === "article_id" && value) {
      const article = articles.find((a) => a.id === parseInt(value));
      if (article) {
        nouvelles_lignes[index].designation = article.designation;
        nouvelles_lignes[index].prix_unitaire = article.prix_unitaire;
        nouvelles_lignes[index].total_ligne =
          nouvelles_lignes[index].quantite * article.prix_unitaire;
      }
    }

    setLignes(nouvelles_lignes);
  };

  const sauvegarderCommande = async () => {
    try {
      setIsSaving(true);

      if (!formData.client_id) {
        toast.error("Veuillez sélectionner un client");
        return;
      }

      const commandeData = {
        ...formData,
        client_id: parseInt(formData.client_id),
        lignes,
      };

      const response = await fetch(`/api/commandes/${commandeId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(commandeData),
      });

      if (response.ok) {
        toast.success("Commande modifiée avec succès");
        router.push(`/dashboard/commandes/${commandeId}`);
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Erreur lors de la modification");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la modification de la commande");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-center p-8">
          <RefreshCw className="h-6 w-6 animate-spin mr-2" />
          <span>Chargement de la commande...</span>
        </div>
      </div>
    );
  }

  if (!commande) {
    return (
      <div className="space-y-8">
        <div className="text-center p-8">
          <p className="text-lg text-gray-600">Commande introuvable</p>
          <Button
            asChild
            className="mt-4"
          >
            <Link href="/dashboard/commandes">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux commandes
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const totalCommande = lignes.reduce(
    (sum, ligne) => sum + ligne.total_ligne,
    0
  );

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              asChild
            >
              <Link href={`/dashboard/commandes/${commandeId}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
              Modifier la commande {formData.numero_commande}
            </h1>
          </div>
        </div>

        <Button
          onClick={sauvegarderCommande}
          disabled={isSaving}
          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
        >
          <Save className={`h-4 w-4 mr-2 ${isSaving ? "animate-spin" : ""}`} />
          {isSaving ? "Sauvegarde..." : "Sauvegarder"}
        </Button>
      </div>

      {/* Formulaire principal */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Informations générales */}
        <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900">
              Informations générales
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="numero_commande">Numéro de commande</Label>
              <Input
                id="numero_commande"
                value={formData.numero_commande}
                onChange={(e) =>
                  setFormData({ ...formData, numero_commande: e.target.value })
                }
                className="border-orange-200 focus:border-orange-500"
              />
            </div>

            <div>
              <Label htmlFor="client_id">Client</Label>
              <Select
                value={formData.client_id}
                onValueChange={(value) =>
                  setFormData({ ...formData, client_id: value })
                }
              >
                <SelectTrigger className="border-orange-200 focus:border-orange-500">
                  <SelectValue placeholder="Sélectionnez un client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem
                      key={client.id}
                      value={client.id.toString()}
                    >
                      {client.nom} {client.prenom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="statut">Statut</Label>
              <Select
                value={formData.statut}
                onValueChange={(value) =>
                  setFormData({ ...formData, statut: value })
                }
              >
                <SelectTrigger className="border-orange-200 focus:border-orange-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brouillon">Brouillon</SelectItem>
                  <SelectItem value="confirmee">Confirmée</SelectItem>
                  <SelectItem value="en_preparation">En préparation</SelectItem>
                  <SelectItem value="expediee">Expédiée</SelectItem>
                  <SelectItem value="livree">Livrée</SelectItem>
                  <SelectItem value="annulee">Annulée</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Dates et livraison */}
        <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900">
              Dates et livraison
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="date_commande">Date de commande</Label>
              <Input
                id="date_commande"
                type="date"
                value={formData.date_commande}
                onChange={(e) =>
                  setFormData({ ...formData, date_commande: e.target.value })
                }
                className="border-orange-200 focus:border-orange-500"
              />
            </div>

            <div>
              <Label htmlFor="date_livraison_prevue">Livraison prévue</Label>
              <Input
                id="date_livraison_prevue"
                type="date"
                value={formData.date_livraison_prevue}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    date_livraison_prevue: e.target.value,
                  })
                }
                className="border-orange-200 focus:border-orange-500"
              />
            </div>

            <div>
              <Label htmlFor="adresse_livraison">Adresse de livraison</Label>
              <Textarea
                id="adresse_livraison"
                value={formData.adresse_livraison}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    adresse_livraison: e.target.value,
                  })
                }
                className="border-orange-200 focus:border-orange-500"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Articles */}
      <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-orange-900">Articles</CardTitle>
              <CardDescription className="text-orange-600">
                Gérez les articles de cette commande
              </CardDescription>
            </div>
            <Button
              onClick={ajouterLigne}
              variant="outline"
              className="border-orange-200 text-orange-600 hover:bg-orange-50"
            >
              <Plus className="h-4 w-4 mr-2" />
              Ajouter un article
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-orange-200 overflow-hidden">
            <Table>
              <TableHeader className="bg-orange-100">
                <TableRow>
                  <TableHead className="text-orange-800">Article</TableHead>
                  <TableHead className="text-orange-800">Désignation</TableHead>
                  <TableHead className="text-orange-800">Quantité</TableHead>
                  <TableHead className="text-orange-800">
                    Prix unitaire
                  </TableHead>
                  <TableHead className="text-orange-800">Total</TableHead>
                  <TableHead className="text-orange-800">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lignes.map((ligne, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Select
                        value={ligne.article_id?.toString() || ""}
                        onValueChange={(value) =>
                          mettreAJourLigne(index, "article_id", value)
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choisir..." />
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
                    </TableCell>
                    <TableCell>
                      <Input
                        value={ligne.designation}
                        onChange={(e) =>
                          mettreAJourLigne(index, "designation", e.target.value)
                        }
                        className="w-full"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={ligne.quantite}
                        onChange={(e) =>
                          mettreAJourLigne(
                            index,
                            "quantite",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-20"
                        min="0"
                        step="1"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={ligne.prix_unitaire}
                        onChange={(e) =>
                          mettreAJourLigne(
                            index,
                            "prix_unitaire",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-24"
                        min="0"
                        step="0.01"
                      />
                    </TableCell>
                    <TableCell className="font-semibold text-orange-800">
                      {ligne.total_ligne.toLocaleString()} €
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-200 text-red-600 hover:bg-red-50"
                        onClick={() => supprimerLigne(index)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Total */}
          <div className="mt-4 text-right">
            <div className="text-lg font-bold text-orange-900">
              Total: {totalCommande.toLocaleString()} € HT
            </div>
            <div className="text-sm text-orange-600">
              TVA (21%): {(totalCommande * 0.21).toLocaleString()} €
            </div>
            <div className="text-xl font-bold text-orange-900">
              Total TTC: {(totalCommande * 1.21).toLocaleString()} €
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
        <CardHeader>
          <CardTitle className="text-orange-900">Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={formData.notes}
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
            className="border-orange-200 focus:border-orange-500"
            rows={4}
            placeholder="Notes internes ou instructions spéciales..."
          />
        </CardContent>
      </Card>
    </div>
  );
}
