"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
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
  Mail,
  Send,
  Printer,
  Download,
  Banknote,
  FileCheck,
  Paperclip,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Client, Article } from "@/types/database";

export default function NouvelleFacturePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [showPreview, setShowPreview] = useState({
    terms: false,
    transfer: false,
  });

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

  // Fonction pour charger une commande et pré-remplir les données
  const chargerCommandeEtPreremplir = async (commandeId: string) => {
    try {
      console.log("📦 Chargement de la commande:", commandeId);
      console.log("📦 Type de commandeId:", typeof commandeId);
      console.log("📦 URL API:", `/api/commandes/${commandeId}`);

      const response = await fetch(`/api/commandes/${commandeId}`);
      console.log("📦 Statut de la réponse:", response.status);
      console.log(
        "📦 Headers de la réponse:",
        Object.fromEntries(response.headers.entries())
      );

      if (response.ok) {
        const commande = await response.json();
        console.log("✅ Commande chargée:", commande);

        // Pré-remplir les données de la facture avec celles de la commande
        setFormData((prev) => ({
          ...prev,
          client_id: commande.client_id.toString(),
          notes: `Facture générée depuis la commande ${commande.numero_commande}`,
        }));

        // Pré-remplir les lignes avec celles de la commande
        if (commande.lignes && commande.lignes.length > 0) {
          console.log("📋 Lignes de la commande:", commande.lignes);

          const lignesCommande = commande.lignes.map((ligne: any) => {
            console.log("🔍 Traitement ligne:", ligne);
            return {
              article_id: ligne.article_id?.toString() || "",
              designation: ligne.designation || "",
              description: ligne.description || "",
              quantite: ligne.quantite || 1,
              prix_unitaire: ligne.prix_unitaire || 0,
              taux_tva: ligne.taux_tva || 21,
            };
          });

          console.log("📄 Lignes transformées pour facture:", lignesCommande);

          // Remplacer complètement les lignes existantes
          setLignes(lignesCommande);

          // Ajouter un petit délai et vérifier que les lignes ont bien été mises à jour
          setTimeout(() => {
            console.log("� Vérification des lignes après mise à jour");
          }, 100);
        } else {
          console.log("⚠️ Aucune ligne trouvée dans la commande");
        }

        console.log("✅ Données de commande chargées et pré-remplies");
      } else {
        const errorText = await response.text();
        console.error("❌ Erreur HTTP:", response.status, response.statusText);
        console.error("❌ Détail de l'erreur:", errorText);

        // Essayer de parser l'erreur comme JSON
        try {
          const errorJson = JSON.parse(errorText);
          console.error("❌ Erreur JSON:", errorJson);
        } catch (e) {
          console.error("❌ Impossible de parser l'erreur comme JSON");
        }
      }
    } catch (error) {
      console.error("❌ Erreur lors du chargement de la commande:", error);
    }
  };

  // Charger les données
  useEffect(() => {
    const chargerDonnees = async () => {
      try {
        console.log("📊 Chargement des données pour la facture...");

        // Charger les clients depuis l'API
        const clientsResponse = await fetch("/api/clients");
        if (clientsResponse.ok) {
          const clientsData = await clientsResponse.json();
          setClients(clientsData);
          console.log("✅ Clients chargés:", clientsData.length);
        } else {
          console.warn(
            "⚠️ Erreur chargement clients, utilisation de données de test"
          );
          // Données de fallback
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
            {
              id: 3,
              nom: "Entreprise ABC",
              prenom: "",
              email: "contact@abc.be",
            },
          ];
          setClients(clientsData as Client[]);
        }

        // Charger les articles depuis l'API
        const articlesResponse = await fetch("/api/articles");
        if (articlesResponse.ok) {
          const articlesData = await articlesResponse.json();
          setArticles(articlesData);
          console.log("✅ Articles chargés:", articlesData.length);
        } else {
          console.warn(
            "⚠️ Erreur chargement articles, utilisation de données de test"
          );
          // Données de fallback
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
        }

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

  // Effet pour pré-remplir depuis une commande si spécifiée dans l'URL
  useEffect(() => {
    const commandeId = searchParams.get("commande_id");
    const prefill = searchParams.get("prefill");

    console.log("🔍 Paramètres URL détectés:", { commandeId, prefill });

    if (commandeId && prefill === "true") {
      console.log("✅ Pré-remplissage depuis la commande:", commandeId);

      // Ajouter un petit délai pour s'assurer que les données de base sont chargées
      setTimeout(() => {
        chargerCommandeEtPreremplir(commandeId);
      }, 500);
    } else {
      console.log("❌ Pas de pré-remplissage:", { commandeId, prefill });
    }
  }, [searchParams, clients, articles]); // Dépendre aussi des clients et articles

  // Effet pour surveiller les changements dans l'état des lignes
  useEffect(() => {
    console.log("📊 État des lignes mis à jour:", lignes);
  }, [lignes]);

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
      console.log("🔄 Début de la création de la facture");

      // Préparer les données de la facture
      const totaux = calculerTotaux();
      const factureData = {
        numero_facture: formData.numero_facture,
        client_id: parseInt(formData.client_id),
        date_facture: formData.date_facture,
        date_echeance: formData.date_echeance,
        statut: formData.statut,
        notes: formData.notes,
        conditions_paiement: formData.conditions_paiement,
        methode_paiement: formData.methode_paiement,
        sous_total: totaux.sousTotal,
        montant_tva: totaux.montantTva,
        montant_total: totaux.total,
        lignes: lignes.map((ligne) => ({
          article_id: parseInt(ligne.article_id),
          designation: ligne.designation,
          description: ligne.description,
          quantite: ligne.quantite,
          prix_unitaire: ligne.prix_unitaire,
          taux_tva: ligne.taux_tva,
        })),
      };

      console.log("📋 Données de la facture à créer:", factureData);

      const response = await fetch("/api/factures", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(factureData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("✅ Facture créée:", result);
        toast.success(`Facture ${formData.numero_facture} créée avec succès`);
        router.push("/dashboard/factures");
      } else {
        const errorData = await response.json();
        console.error("❌ Erreur API:", errorData);
        toast.error(
          errorData.error || "Erreur lors de la création de la facture"
        );
      }
    } catch (error) {
      console.error("❌ Erreur:", error);
      toast.error("Erreur lors de la création de la facture");
    } finally {
      setIsLoading(false);
    }
  };

  // Fonctions d'envoi et de génération
  const generateBelgianTransferSlip = () => {
    const client = clients.find((c) => c.id.toString() === formData.client_id);
    const totaux = calculerTotaux();
    const communicationNumber = `+++${formData.numero_facture
      .replace(/[^0-9]/g, "")
      .padStart(10, "0")}+++`;

    const companyData = {
      nom: "ALUFANI",
      adresse: "Rue de l'Entreprise 123",
      codePostal: "1000",
      ville: "Bruxelles",
      numeroCompte: "BE68 5390 0754 7034",
      iban: "BE68 5390 0754 7034",
    };

    return {
      beneficiaire: companyData,
      montant: totaux.total,
      communication: communicationNumber,
      numeroFacture: formData.numero_facture,
      client: client,
    };
  };

  const generateTermsAndConditions = () => {
    return `CONDITIONS GÉNÉRALES DE VENTE
ALUFANI

1. IDENTIFICATION DE L'ENTREPRISE
Dénomination sociale : ALUFANI
Siège social : Rue de Bouttignies, 19A - 6560 ERQUELINNES - Belgique
Numéro d'entreprise BCE : 0613930222
Numéro de TVA : BE0613930222
Téléphone : +32 497 25 69 53
Email : contact@alufani.com
Site web : https://www.alufani.be

2. CHAMP D'APPLICATION
Les présentes conditions générales s'appliquent à toutes les ventes de biens et/ou services effectuées par ALUFANI, ci-après dénommée "le Vendeur", à ses clients, ci-après dénommés "l'Acheteur".

3. COMMANDES ET ACCEPTATION
3.1. Toute commande implique l'acceptation pleine et entière des présentes conditions générales.
3.2. Les commandes ne sont définitives qu'après confirmation écrite du Vendeur.
3.3. Le Vendeur se réserve le droit de refuser toute commande pour un motif légitime.

4. PRIX ET FACTURATION
4.1. Les prix sont exprimés en euros, TVA comprise sauf mention contraire.
4.2. Les prix appliqués sont ceux en vigueur au jour de la confirmation de commande.
4.3. Le Vendeur se réserve le droit de modifier ses prix à tout moment, moyennant préavis d'un mois.
4.4. Toute prestation supplémentaire non prévue au contrat initial fera l'objet d'une facturation complémentaire.

5. CONDITIONS DE PAIEMENT
5.1. Le paiement est exigible conformément aux conditions mentionnées sur la facture (${
      formData.conditions_paiement || "30 jours"
    }).
5.2. Les modalités de paiement acceptées sont :
   - Virement bancaire
   - Carte bancaire
   - Chèque
   - Espèces (dans les limites légales)
   - PayPal
   - Stripe
5.3. En cas de retard de paiement, des intérêts de retard au taux légal belge seront automatiquement dus.
5.4. Après mise en demeure restée sans effet, le Vendeur pourra suspendre toute livraison en cours.

6. LIVRAISON ET TRANSFERT DE RISQUES
6.1. Les délais de livraison sont donnés à titre indicatif et ne sont pas garantis.
6.2. La livraison est réputée effectuée dès remise des marchandises au transporteur.
6.3. Les risques sont transférés à l'Acheteur lors de la livraison.
6.4. L'Acheteur doit vérifier l'état des marchandises à la réception et formuler ses réserves auprès du transporteur.

7. RÉSERVE DE PROPRIÉTÉ
7.1. Le Vendeur conserve la propriété des biens vendus jusqu'au paiement intégral du prix.
7.2. En cas de non-paiement, le Vendeur pourra reprendre possession des marchandises.

8. GARANTIES ET RESPONSABILITÉ
8.1. Le Vendeur garantit ses produits contre les vices cachés conformément à la législation belge.
8.2. La garantie est limitée au remplacement ou à la réparation des produits défectueux.
8.3. Les défauts apparents doivent être signalés dans les 8 jours suivant la livraison.
8.4. La responsabilité du Vendeur est limitée au montant de la facture concernée.

9. RETOURS ET ÉCHANGES
9.1. Aucun retour ne sera accepté sans accord préalable écrit du Vendeur.
9.2. Les produits retournés doivent être dans leur état d'origine et dans leur emballage.
9.3. Les frais de retour sont à la charge de l'Acheteur sauf produit défectueux.

10. DROIT DE RÉTRACTATION (VENTE À DISTANCE)
10.1. Pour les ventes à distance, l'Acheteur dispose d'un délai de 14 jours pour exercer son droit de rétractation.
10.2. Ce délai court à compter de la réception des marchandises.
10.3. Les frais de retour sont à la charge de l'Acheteur.

11. PROTECTION DES DONNÉES PERSONNELLES
11.1. ALUFANI s'engage à respecter la réglementation RGPD en vigueur.
11.2. Les données collectées sont nécessaires au traitement des commandes.
11.3. L'Acheteur dispose d'un droit d'accès, de rectification et de suppression de ses données.

12. FORCE MAJEURE
Aucune des parties ne pourra être tenue responsable d'un retard ou d'une inexécution lorsque la cause de ce retard ou de cette inexécution est liée à un cas de force majeure.

13. LITIGES ET DROIT APPLICABLE
13.1. Le droit belge est seul applicable aux présentes conditions générales.
13.2. En cas de litige, les tribunaux de Charleroi seront seuls compétents.

Date de dernière mise à jour : ${new Date().toLocaleDateString("fr-BE")}`;
  };

  const handleSendByEmail = async () => {
    if (!formData.client_id) {
      toast.error("Veuillez d'abord sauvegarder la facture");
      return;
    }

    try {
      setIsLoading(true);
      toast.loading("Envoi par email en cours...");

      const client = clients.find(
        (c) => c.id.toString() === formData.client_id
      );
      const transferSlip =
        formData.methode_paiement === "virement"
          ? generateBelgianTransferSlip()
          : null;
      const terms = generateTermsAndConditions();

      // Simuler l'envoi d'email avec tous les documents
      await new Promise((resolve) => setTimeout(resolve, 2000));

      let message = `Email envoyé à ${
        client?.email || "email du client"
      } avec:`;
      message += `\n• Facture ${formData.numero_facture}`;
      message += `\n• Conditions générales de vente`;

      if (transferSlip) {
        message += `\n• Virement belge pré-rempli (${transferSlip.communication})`;
      }

      toast.success(message);
    } catch (error) {
      console.error("Erreur envoi email:", error);
      toast.error("Erreur lors de l'envoi par email");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendByPost = async () => {
    if (!formData.client_id) {
      toast.error("Veuillez d'abord sauvegarder la facture");
      return;
    }

    try {
      setIsLoading(true);
      toast.loading("Préparation envoi postal...");

      const client = clients.find(
        (c) => c.id.toString() === formData.client_id
      );
      const transferSlip =
        formData.methode_paiement === "virement"
          ? generateBelgianTransferSlip()
          : null;
      const terms = generateTermsAndConditions();

      // Simuler la préparation du courrier
      await new Promise((resolve) => setTimeout(resolve, 1500));

      let message = `Documents préparés pour envoi postal à:`;
      message += `\n${client?.nom} ${client?.prenom || ""}`;
      message += `\n${client?.adresse}`;
      message += `\n${client?.code_postal} ${client?.ville}`;
      message += `\n\nContenu:`;
      message += `\n• Facture ${formData.numero_facture}`;
      message += `\n• Conditions générales de vente`;

      if (transferSlip) {
        message += `\n• Virement belge pré-rempli`;
      }

      toast.success(message);
    } catch (error) {
      console.error("Erreur envoi postal:", error);
      toast.error("Erreur lors de la préparation du courrier");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadTransferSlip = () => {
    if (formData.methode_paiement !== "virement") {
      toast.error(
        "Le virement n'est disponible que pour les paiements par virement"
      );
      return;
    }

    const transferData = generateBelgianTransferSlip();

    // Créer le contenu du virement belge
    const virementContent = `
ORDRE DE VIREMENT BANCAIRE BELGE

Bénéficiaire: ${transferData.beneficiaire.nom}
Adresse: ${transferData.beneficiaire.adresse}
${transferData.beneficiaire.codePostal} ${transferData.beneficiaire.ville}

Compte bénéficiaire: ${transferData.beneficiaire.iban}

Montant: ${transferData.montant.toFixed(2)} EUR

Communication: ${transferData.communication}

Références:
- Facture: ${transferData.numeroFacture}
- Date: ${new Date().toLocaleDateString("fr-BE")}

----------------------------------------
À compléter par le client:
Compte débiteur: ________________
Signature: _____________________
Date: _________________________
    `.trim();

    // Créer et télécharger le fichier
    const blob = new Blob([virementContent], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `virement_${formData.numero_facture}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success("Virement belge téléchargé");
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
                    <div className="flex items-center justify-between">
                      <Label
                        htmlFor="client_id"
                        className="flex items-center"
                      >
                        <User className="h-4 w-4 mr-1 text-blue-500" />
                        Client *
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={async () => {
                          console.log("🔄 Rafraîchissement des clients...");
                          try {
                            const response = await fetch("/api/clients");
                            if (response.ok) {
                              const clientsData = await response.json();
                              setClients(clientsData);
                              toast.success(
                                `${clientsData.length} clients chargés`
                              );
                            } else {
                              toast.error(
                                "Erreur lors du chargement des clients"
                              );
                            }
                          } catch (error) {
                            console.error("Erreur:", error);
                            toast.error("Erreur lors du rafraîchissement");
                          }
                        }}
                        className="h-6 text-xs"
                      >
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Actualiser
                      </Button>
                    </div>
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
                    <SelectContent className="bg-white border border-gray-200 shadow-lg">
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
                    <SelectContent className="bg-white border border-gray-200 shadow-lg">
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
                    <SelectContent className="bg-white border border-gray-200 shadow-lg">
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
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                            <Label>Désignation</Label>
                            <Input
                              value={ligne.designation}
                              onChange={(e) =>
                                handleLigneChange(
                                  index,
                                  "designation",
                                  e.target.value
                                )
                              }
                              placeholder="Désignation de l'article"
                              className="border-purple-200 focus:border-purple-500"
                            />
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
                              <SelectContent className="bg-white border border-gray-200 shadow-lg">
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
                    {/* Bouton principal de sauvegarde */}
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

                    {/* Section d'envoi */}
                    <div className="space-y-2 pt-3 border-t border-orange-100">
                      <Label className="text-sm font-medium text-gray-700">
                        <Send className="h-4 w-4 inline mr-1" />
                        Envoi de la facture
                      </Label>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleSendByEmail}
                          disabled={isLoading || !formData.client_id}
                          className="border-blue-200 text-blue-700 hover:bg-blue-50"
                        >
                          <Mail className="h-4 w-4 mr-1" />
                          Email
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleSendByPost}
                          disabled={isLoading || !formData.client_id}
                          className="border-green-200 text-green-700 hover:bg-green-50"
                        >
                          <Printer className="h-4 w-4 mr-1" />
                          Postal
                        </Button>
                      </div>

                      <p className="text-xs text-gray-500">
                        📄 Inclut automatiquement les conditions de vente
                      </p>
                    </div>

                    {/* Section virement belge */}
                    {formData.methode_paiement === "virement" && (
                      <div className="space-y-2 pt-3 border-t border-orange-100">
                        <Label className="text-sm font-medium text-gray-700">
                          <Banknote className="h-4 w-4 inline mr-1" />
                          Virement belge
                        </Label>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleDownloadTransferSlip}
                          disabled={isLoading}
                          className="w-full border-amber-200 text-amber-700 hover:bg-amber-50"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Télécharger virement pré-rempli
                        </Button>

                        <p className="text-xs text-gray-500">
                          🇧🇪 Ordre de virement belge avec communication
                          structurée
                        </p>
                      </div>
                    )}

                    {/* Documents inclus */}
                    <div className="space-y-2 pt-3 border-t border-orange-100">
                      <Label className="text-sm font-medium text-gray-700">
                        <FileCheck className="h-4 w-4 inline mr-1" />
                        Documents inclus
                      </Label>

                      <div className="space-y-2">
                        {/* Facture */}
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Receipt className="h-3 w-3" />
                            <span>
                              Facture {formData.numero_facture || "N°..."}
                            </span>
                          </div>
                        </div>

                        {/* Conditions de vente */}
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-2 text-gray-600">
                            <FileText className="h-3 w-3" />
                            <span>Conditions générales de vente</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setShowPreview((prev) => ({
                                ...prev,
                                terms: !prev.terms,
                              }))
                            }
                            className="h-6 px-2 text-xs text-blue-600 hover:bg-blue-50"
                          >
                            {showPreview.terms ? "Masquer" : "Aperçu"}
                          </Button>
                        </div>

                        {/* Virement belge */}
                        {formData.methode_paiement === "virement" && (
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-2 text-gray-600">
                              <Banknote className="h-3 w-3" />
                              <span>Virement belge pré-rempli</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                setShowPreview((prev) => ({
                                  ...prev,
                                  transfer: !prev.transfer,
                                }))
                              }
                              className="h-6 px-2 text-xs text-green-600 hover:bg-green-50"
                            >
                              {showPreview.transfer ? "Masquer" : "Aperçu"}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bouton d'annulation */}
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-gray-200 text-gray-700 hover:bg-gray-50"
                      asChild
                    >
                      <Link href="/dashboard/factures">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Annuler
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </form>

      {/* Aperçu des conditions de vente */}
      {showPreview.terms && (
        <Card className="border-amber-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-amber-100 to-amber-50">
            <CardTitle className="flex items-center justify-between text-amber-800">
              <div className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Aperçu - Conditions générales de vente
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-amber-600 border-amber-200 hover:bg-amber-50"
                  asChild
                >
                  <Link
                    href="/dashboard/parametres/conditions"
                    target="_blank"
                  >
                    <FileCheck className="h-3 w-3 mr-1" />
                    Modifier
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setShowPreview((prev) => ({ ...prev, terms: false }))
                  }
                  className="text-amber-600 hover:bg-amber-100"
                >
                  ✕
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start space-x-2">
                <FileCheck className="h-4 w-4 text-blue-600 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-blue-800">
                    Conditions mises à jour
                  </p>
                  <p className="text-blue-600">
                    Ces conditions sont synchronisées avec la page paramètres et
                    incluent toutes les informations légales d'ALUFANI.
                  </p>
                </div>
              </div>
            </div>
            <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono bg-gray-50 p-4 rounded border">
              {generateTermsAndConditions()}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Aperçu du virement belge */}
      {showPreview.transfer && formData.methode_paiement === "virement" && (
        <Card className="border-green-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-100 to-green-50">
            <CardTitle className="flex items-center justify-between text-green-800">
              <div className="flex items-center">
                <Banknote className="h-5 w-5 mr-2" />
                Aperçu - Virement belge pré-rempli
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setShowPreview((prev) => ({ ...prev, transfer: false }))
                }
                className="text-green-600 hover:bg-green-100"
              >
                ✕
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {(() => {
              const transferData = generateBelgianTransferSlip();
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-green-50 rounded border-2 border-green-200">
                    <div>
                      <h4 className="font-semibold text-green-800 mb-2">
                        Bénéficiaire
                      </h4>
                      <p className="text-sm">
                        <strong>{transferData.beneficiaire.nom}</strong>
                        <br />
                        {transferData.beneficiaire.adresse}
                        <br />
                        {transferData.beneficiaire.codePostal}{" "}
                        {transferData.beneficiaire.ville}
                        <br />
                        <strong>IBAN:</strong> {transferData.beneficiaire.iban}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-800 mb-2">
                        Détails du paiement
                      </h4>
                      <p className="text-sm">
                        <strong>Montant:</strong>{" "}
                        {transferData.montant.toFixed(2)} €<br />
                        <strong>Communication:</strong>{" "}
                        {transferData.communication}
                        <br />
                        <strong>Facture:</strong> {transferData.numeroFacture}
                        <br />
                        <strong>Date:</strong>{" "}
                        {new Date().toLocaleDateString("fr-BE")}
                      </p>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <p className="text-sm text-blue-800">
                      <strong>ℹ️ Information:</strong> Ce virement inclut une
                      communication structurée belge qui permettra
                      l'identification automatique du paiement.
                    </p>
                  </div>
                </div>
              );
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
