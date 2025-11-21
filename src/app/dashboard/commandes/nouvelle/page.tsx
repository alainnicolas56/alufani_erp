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
  ShoppingCart,
  Plus,
  Trash2,
  User,
  Calendar,
  MapPin,
  Truck,
  FileText,
  Euro,
  Calculator,
  Package,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Client, Article } from "@/types/database";

export default function NouvelleCommandePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);

  const [formData, setFormData] = useState({
    numero_commande: "",
    client_id: "",
    date_commande: new Date().toISOString().split("T")[0],
    date_livraison_prevue: "",
    statut: "brouillon" as const,
    notes: "",
    adresse_livraison: "",
    code_postal_livraison: "",
    ville_livraison: "",
    pays_livraison: "Belgique",
    transporteur: "",
  });

  const [lignes, setLignes] = useState([
    {
      article_id: "",
      designation: "",
      quantite: 1,
      prix_unitaire: 0,
    },
  ]);

  // Charger les données
  useEffect(() => {
    const chargerDonnees = async () => {
      try {
        console.log("Chargement des clients et articles pour la commande...");

        // Charger les clients depuis l'API
        try {
          const clientsResponse = await fetch("/api/clients");
          if (clientsResponse.ok) {
            const clientsData = await clientsResponse.json();
            console.log("Clients chargés:", clientsData.length);
            setClients(clientsData);
          } else {
            console.warn(
              "API clients non disponible, utilisation de données de test"
            );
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
            ];
            setClients(clientsData as Client[]);
          }
        } catch (error) {
          console.error("Erreur API clients:", error);
          toast.warning(
            "Connexion clients indisponible, données de test utilisées"
          );
        }

        // Charger les articles depuis l'API
        try {
          const articlesResponse = await fetch("/api/articles");
          if (articlesResponse.ok) {
            const articlesData = await articlesResponse.json();
            console.log("Articles chargés:", articlesData.length);
            setArticles(articlesData);
          } else {
            console.warn(
              "API articles non disponible, utilisation de données de test"
            );
            const articlesData = [
              {
                id: 1,
                designation: "Ordinateur portable",
                prix_unitaire: 1299.99,
              },
              { id: 2, designation: "Souris sans fil", prix_unitaire: 29.99 },
            ];
            setArticles(articlesData as Article[]);
          }
        } catch (error) {
          console.error("Erreur API articles:", error);
          toast.warning(
            "Connexion articles indisponible, données de test utilisées"
          );
        }

        // Générer un numéro de commande
        const numeroCommande = `CMD-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 1000) + 1
        ).padStart(3, "0")}`;
        setFormData((prev) => ({ ...prev, numero_commande: numeroCommande }));
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        toast.error("Erreur lors du chargement des données");
      }
    };

    chargerDonnees();
  }, []);

  const rafraichirDonnees = async () => {
    setIsLoading(true);
    try {
      console.log("Rafraîchissement des données...");

      // Recharger les clients
      const clientsResponse = await fetch("/api/clients");
      if (clientsResponse.ok) {
        const clientsData = await clientsResponse.json();
        setClients(clientsData);
        console.log("Clients rechargés:", clientsData.length);
      }

      // Recharger les articles
      const articlesResponse = await fetch("/api/articles");
      if (articlesResponse.ok) {
        const articlesData = await articlesResponse.json();
        setArticles(articlesData);
        console.log("Articles rechargés:", articlesData.length);
      }

      toast.success("Données rechargées avec succès");
    } catch (error) {
      console.error("Erreur lors du rafraîchissement:", error);
      toast.error("Erreur lors du rafraîchissement");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => {
      const newFormData = {
        ...prev,
        [field]: value,
      };

      // Si on sélectionne un client, remplir automatiquement l'adresse de livraison
      if (field === "client_id" && value) {
        const client = clients.find((c) => c.id === Number(value));
        if (client) {
          console.log("Client sélectionné:", client);
          newFormData.adresse_livraison = client.adresse || "";
          newFormData.code_postal_livraison = client.code_postal || "";
          newFormData.ville_livraison = client.ville || "";
          newFormData.pays_livraison = client.pays || "Belgique";

          toast.success(
            `Adresse de ${client.nom} ${
              client.prenom || ""
            } chargée automatiquement`
          );
        }
      }

      return newFormData;
    });
  };

  const handleLigneChange = (index: number, field: string, value: any) => {
    const nouvelleLignes = [...lignes];
    nouvelleLignes[index] = {
      ...nouvelleLignes[index],
      [field]: value,
    };

    // Si on change l'article, mettre à jour la désignation et le prix
    if (field === "article_id" && value) {
      const article = articles.find((a) => a.id === Number(value));
      if (article) {
        nouvelleLignes[index].designation = article.designation;
        nouvelleLignes[index].prix_unitaire = article.prix_unitaire;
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
        quantite: 1,
        prix_unitaire: 0,
      },
    ]);
  };

  const supprimerLigne = (index: number) => {
    if (lignes.length > 1) {
      setLignes(lignes.filter((_, i) => i !== index));
    }
  };

  const calculerTotaux = () => {
    const sousTotal = lignes.reduce((total, ligne) => {
      return total + ligne.quantite * ligne.prix_unitaire;
    }, 0);

    const tva = sousTotal * 0.21; // 21% TVA belge
    const total = sousTotal + tva;

    return { sousTotal, tva, total };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.numero_commande.trim()) {
      toast.error("Le numéro de commande est obligatoire");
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

      // Supprimer tous les toasts précédents
      toast.dismiss();

      console.log("Création de la commande via API...");

      // Validation des IDs
      const clientId = parseInt(formData.client_id);
      if (isNaN(clientId)) {
        toast.error("ID client invalide");
        return;
      }

      const lignesValidees = lignes.map((ligne) => {
        const articleId = parseInt(ligne.article_id);
        if (isNaN(articleId)) {
          throw new Error(`ID article invalide: ${ligne.article_id}`);
        }
        return {
          article_id: articleId,
          designation: ligne.designation,
          quantite: ligne.quantite,
          prix_unitaire: ligne.prix_unitaire,
          total_ligne: ligne.quantite * ligne.prix_unitaire,
        };
      });

      // Préparer les données de la commande
      const commandeData = {
        numero_commande: formData.numero_commande,
        client_id: clientId,
        date_commande: formData.date_commande,
        date_livraison_prevue: formData.date_livraison_prevue || null,
        statut: formData.statut,
        notes: formData.notes,
        adresse_livraison: formData.adresse_livraison,
        code_postal_livraison: formData.code_postal_livraison,
        ville_livraison: formData.ville_livraison,
        pays_livraison: formData.pays_livraison,
        transporteur: formData.transporteur,
        lignes: lignesValidees,
      };

      console.log("Données à envoyer:", commandeData);

      // Timeout pour éviter que l'état reste bloqué
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 secondes

      try {
        const response = await fetch("/api/commandes", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(commandeData),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const nouvelleCommande = await response.json();
          console.log("Commande créée:", nouvelleCommande);
          toast.success(
            `Commande ${formData.numero_commande} créée avec succès`
          );
          router.push("/dashboard/commandes");
        } else {
          const error = await response
            .json()
            .catch(() => ({ message: "Erreur inconnue" }));
          console.error("Erreur API:", error);
          console.error("Status:", response.status, response.statusText);
          toast.error(
            `Erreur ${response.status}: ${
              error.message ||
              error.error ||
              "Erreur lors de la création de la commande"
            }`
          );
        }
      } catch (fetchError: any) {
        clearTimeout(timeoutId);
        if (fetchError?.name === "AbortError") {
          console.error("Timeout de la requête");
          toast.error(
            "Timeout: La création de la commande a pris trop de temps"
          );
        } else {
          throw fetchError;
        }
      }
    } catch (error: any) {
      console.error("Erreur complète:", error);
      const errorMessage =
        error?.message || "Erreur lors de la création de la commande";
      toast.error(`Erreur: ${errorMessage}`);
    } finally {
      console.log("Fin du processus de création, setIsLoading(false)");
      setIsLoading(false);
    }
  };

  const totaux = calculerTotaux();

  return (
    <div className="space-y-6 bg-gradient-to-br from-emerald-50 to-teal-50 min-h-screen p-6">
      {/* En-tête avec dégradé */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              asChild
            >
              <Link href="/dashboard/commandes">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Nouvelle Commande</h1>
              <p className="text-emerald-100">
                Créer une nouvelle commande client
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={rafraichirDonnees}
              disabled={isLoading}
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <RefreshCw
                className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
              />
              Actualiser
            </Button>
            <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center shadow-lg">
              <ShoppingCart className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Informations de la commande */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations générales */}
            <Card className="border-blue-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-50">
                <CardTitle className="flex items-center text-blue-800">
                  <FileText className="h-5 w-5 mr-2" />
                  Informations générales
                </CardTitle>
                <CardDescription>
                  Numéro, client et dates de la commande
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="numero_commande">N° Commande *</Label>
                    <Input
                      id="numero_commande"
                      value={formData.numero_commande}
                      onChange={(e) =>
                        handleInputChange("numero_commande", e.target.value)
                      }
                      placeholder="CMD-2024-001"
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
                      <SelectContent className="bg-white border border-gray-200 shadow-lg">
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
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="date_commande"
                      className="flex items-center"
                    >
                      <Calendar className="h-4 w-4 mr-1 text-green-500" />
                      Date de commande *
                    </Label>
                    <Input
                      id="date_commande"
                      type="date"
                      value={formData.date_commande}
                      onChange={(e) =>
                        handleInputChange("date_commande", e.target.value)
                      }
                      className="border-blue-200 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="date_livraison_prevue"
                      className="flex items-center"
                    >
                      <Calendar className="h-4 w-4 mr-1 text-orange-500" />
                      Date de livraison prévue
                    </Label>
                    <Input
                      id="date_livraison_prevue"
                      type="date"
                      value={formData.date_livraison_prevue}
                      onChange={(e) =>
                        handleInputChange(
                          "date_livraison_prevue",
                          e.target.value
                        )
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
                    <SelectContent className="bg-white border border-gray-200 shadow-lg">
                      <SelectItem value="brouillon">📝 Brouillon</SelectItem>
                      <SelectItem value="confirmee">✅ Confirmée</SelectItem>
                      <SelectItem value="en_preparation">
                        📦 En préparation
                      </SelectItem>
                      <SelectItem value="expediee">🚚 Expédiée</SelectItem>
                      <SelectItem value="livree">🎉 Livrée</SelectItem>
                      <SelectItem value="annulee">❌ Annulée</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Livraison */}
            <Card className="border-green-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-100 to-green-50">
                <CardTitle className="flex items-center text-green-800">
                  <Truck className="h-5 w-5 mr-2" />
                  Livraison et transport
                </CardTitle>
                <CardDescription>
                  Adresse de livraison et transporteur
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="adresse_livraison"
                    className="flex items-center"
                  >
                    <MapPin className="h-4 w-4 mr-1 text-green-500" />
                    Adresse de livraison
                  </Label>
                  <Textarea
                    id="adresse_livraison"
                    value={formData.adresse_livraison}
                    onChange={(e) =>
                      handleInputChange("adresse_livraison", e.target.value)
                    }
                    placeholder="Numéro et nom de rue..."
                    rows={2}
                    className="border-green-200 focus:border-green-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="code_postal_livraison">Code postal</Label>
                    <Input
                      id="code_postal_livraison"
                      value={formData.code_postal_livraison}
                      onChange={(e) =>
                        handleInputChange(
                          "code_postal_livraison",
                          e.target.value
                        )
                      }
                      placeholder="1000"
                      className="border-green-200 focus:border-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ville_livraison">Ville</Label>
                    <Input
                      id="ville_livraison"
                      value={formData.ville_livraison}
                      onChange={(e) =>
                        handleInputChange("ville_livraison", e.target.value)
                      }
                      placeholder="Bruxelles"
                      className="border-green-200 focus:border-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pays_livraison">Pays</Label>
                    <Input
                      id="pays_livraison"
                      value={formData.pays_livraison}
                      onChange={(e) =>
                        handleInputChange("pays_livraison", e.target.value)
                      }
                      placeholder="Belgique"
                      className="border-green-200 focus:border-green-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transporteur">Transporteur</Label>
                  <Select
                    value={formData.transporteur}
                    onValueChange={(value) =>
                      handleInputChange("transporteur", value)
                    }
                  >
                    <SelectTrigger className="border-green-200 focus:border-green-500">
                      <SelectValue placeholder="Sélectionner un transporteur" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border border-gray-200 shadow-lg">
                      <SelectItem value="bpost">📮 bpost</SelectItem>
                      <SelectItem value="dhl">📦 DHL</SelectItem>
                      <SelectItem value="ups">📦 UPS</SelectItem>
                      <SelectItem value="fedex">📦 FedEx</SelectItem>
                      <SelectItem value="propre">
                        🚚 Livraison propre
                      </SelectItem>
                      <SelectItem value="retrait">
                        🏪 Retrait en magasin
                      </SelectItem>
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
                  Articles commandés
                </CardTitle>
                <CardDescription>
                  Liste des articles dans cette commande
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {lignes.map((ligne, index) => (
                    <div
                      key={index}
                      className="p-4 border border-purple-200 rounded-lg bg-purple-50/50"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                        <div className="md:col-span-2 space-y-2">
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
                            <SelectContent className="bg-white border border-gray-200 shadow-lg">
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
                          <Label>Prix unitaire</Label>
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
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-semibold text-purple-700">
                            Total:{" "}
                            {(ligne.quantite * ligne.prix_unitaire).toFixed(2)}€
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
                  Notes et commentaires
                </CardTitle>
                <CardDescription>
                  Informations complémentaires sur la commande
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="Instructions spéciales, notes internes..."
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
                    Résumé de la commande
                  </CardTitle>
                  <CardDescription>Calcul des totaux</CardDescription>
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
                      <span className="text-gray-600">TVA (21%):</span>
                      <span className="font-medium">
                        {totaux.tva.toFixed(2)} €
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
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {isLoading
                        ? "Enregistrement..."
                        : "Enregistrer la commande"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-gray-200 text-gray-700 hover:bg-gray-50"
                      asChild
                    >
                      <Link href="/dashboard/commandes">Annuler</Link>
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
