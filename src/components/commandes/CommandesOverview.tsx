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
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Search,
  ShoppingCart,
  Calendar,
  Euro,
  Edit,
  Trash2,
  Eye,
  Filter,
  Package,
  TrendingUp,
  Clock,
  RefreshCw,
  FileText,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Commande } from "@/types/database";

// Données simulées des commandes
const commandesData = [
  {
    id: 1,
    numero: "CMD-001",
    client: "Jean Dupont",
    entreprise: "Tech Solutions",
    dateCommande: "2024-08-15",
    dateLivraison: "2024-08-20",
    montant: 2599.98,
    statut: "En cours",
    articles: 3,
    priorite: "Normal",
  },
  {
    id: 2,
    numero: "CMD-002",
    client: "Marie Martin",
    entreprise: "Design Studio",
    dateCommande: "2024-08-14",
    dateLivraison: "2024-08-18",
    montant: 1299.99,
    statut: "Expédiée",
    articles: 2,
    priorite: "Urgent",
  },
  {
    id: 3,
    numero: "CMD-003",
    client: "Pierre Bernard",
    entreprise: "Commerce Plus",
    dateCommande: "2024-08-13",
    dateLivraison: "2024-08-17",
    montant: 899.99,
    statut: "Livrée",
    articles: 1,
    priorite: "Normal",
  },
  {
    id: 4,
    numero: "CMD-004",
    client: "Sophie Dubois",
    entreprise: "Innovation Lab",
    dateCommande: "2024-08-12",
    dateLivraison: "2024-08-16",
    montant: 1599.99,
    statut: "En préparation",
    articles: 4,
    priorite: "Urgent",
  },
  {
    id: 5,
    numero: "CMD-005",
    client: "Luc Moreau",
    entreprise: "StartUp Co.",
    dateCommande: "2024-08-11",
    dateLivraison: "2024-08-15",
    montant: 799.99,
    statut: "Annulée",
    articles: 2,
    priorite: "Normal",
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("fr-FR");
};

export default function CommandesOverview() {
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [commandeToDelete, setCommandeToDelete] = useState<Commande | null>(
    null
  );
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isTemporaryMode, setIsTemporaryMode] = useState(false);

  useEffect(() => {
    chargerCommandes();
  }, []);

  const chargerCommandes = async () => {
    try {
      setIsLoading(true);
      console.log("🔄 Chargement des commandes...");

      // Tentative de chargement depuis l'API
      const response = await fetch("/api/commandes");

      if (response.ok) {
        const commandesFromApi = await response.json();
        console.log("✅ Commandes chargées depuis l'API:", commandesFromApi);

        // Conversion des données API vers le type Commande
        const commandesTyped: Commande[] = commandesFromApi.map((cmd: any) => ({
          id: cmd.id,
          numero_commande: cmd.numero_commande,
          client_id: cmd.client_id,
          client: cmd.client
            ? {
                id: cmd.client.id,
                nom: cmd.client.nom,
                prenom: cmd.client.prenom || "",
                email: cmd.client.email || "",
                telephone: cmd.client.telephone || "",
                adresse: cmd.client.adresse || "",
                ville: cmd.client.ville || "",
                code_postal: cmd.client.code_postal || "",
                pays: cmd.client.pays || "",
                numero_tva: cmd.client.numero_tva || "",
                date_creation: new Date(cmd.client.date_creation),
                date_modification: new Date(cmd.client.date_modification),
                actif: cmd.client.actif,
              }
            : undefined,
          date_commande: new Date(cmd.date_commande),
          date_livraison_prevue: cmd.date_livraison_prevue
            ? new Date(cmd.date_livraison_prevue)
            : undefined,
          statut: cmd.statut,
          sous_total: cmd.sous_total,
          montant_tva: cmd.montant_tva,
          montant_total: cmd.montant_total,
          devise: cmd.devise,
          notes: cmd.notes || "",
          adresse_livraison: cmd.adresse_livraison,
          transporteur: cmd.transporteur,
          numero_suivi: cmd.numero_suivi,
          date_creation: new Date(cmd.date_creation),
          date_modification: new Date(cmd.date_modification),
          lignes: cmd.lignes || [],
        }));

        setCommandes(commandesTyped);
        setIsTemporaryMode(false);
        toast.success(
          `${commandesTyped.length} commandes chargées depuis la base de données`
        );
      } else {
        console.warn(
          "API commandes non disponible, utilisation de données de test"
        );
        chargerDonneesTest();
      }
    } catch (error) {
      console.error("Erreur:", error);
      console.warn("Chargement des données de test à cause de l'erreur");
      chargerDonneesTest();
    } finally {
      setIsLoading(false);
    }
  };

  const chargerDonneesTest = () => {
    // Conversion des données de test vers le type Commande
    const commandesTest: Commande[] = commandesData.map((cmd) => ({
      id: cmd.id,
      numero_commande: cmd.numero,
      client_id: 0,
      client: {
        id: 0,
        nom: cmd.client,
        prenom: "",
        email: "",
        telephone: "",
        adresse: "",
        ville: "",
        code_postal: "",
        pays: "",
        numero_tva: "",
        date_creation: new Date(),
        date_modification: new Date(),
        actif: true,
      },
      date_commande: new Date(cmd.dateCommande),
      date_livraison_prevue: new Date(cmd.dateLivraison),
      statut: mapStatutToType(cmd.statut),
      sous_total: cmd.montant * 0.8333, // Estimation HT
      montant_tva: cmd.montant * 0.1667, // Estimation TVA
      montant_total: cmd.montant,
      devise: "EUR",
      notes: "",
      date_creation: new Date(),
      date_modification: new Date(),
      lignes: [],
    }));

    setCommandes(commandesTest);
    setIsTemporaryMode(true);
    toast.error(
      "Impossible de charger les commandes - mode démonstration activé"
    );
    toast.warning(
      "Mode démonstration - connexion à la base de données indisponible"
    );
  };

  const mapStatutToType = (
    statut: string
  ):
    | "brouillon"
    | "confirmee"
    | "en_preparation"
    | "expediee"
    | "livree"
    | "annulee" => {
    switch (statut.toLowerCase()) {
      case "en cours":
        return "en_preparation";
      case "expédiée":
        return "expediee";
      case "livrée":
        return "livree";
      case "en préparation":
        return "en_preparation";
      case "annulée":
        return "annulee";
      default:
        return "brouillon";
    }
  };

  const voirDetailCommande = (commande: Commande) => {
    // Navigation vers la page de détail
    window.location.href = `/dashboard/commandes/${commande.id}`;
  };

  const modifierCommande = (commande: Commande) => {
    console.log("✏️ modifierCommande appelé avec:", commande);
    // Navigation vers la page de modification
    window.location.href = `/dashboard/commandes/${commande.id}/modifier`;
  };

  const confirmerSuppression = async () => {
    if (!commandeToDelete) return;

    try {
      const response = await fetch(`/api/commandes/${commandeToDelete.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setCommandes(commandes.filter((c) => c.id !== commandeToDelete.id));
        toast.success("Commande supprimée avec succès");
      } else {
        toast.error("Erreur lors de la suppression");
      }
    } catch (error) {
      console.error("Erreur suppression:", error);
      toast.error("Erreur lors de la suppression");
    } finally {
      setShowDeleteDialog(false);
      setCommandeToDelete(null);
    }
  };

  const getStatutBadge = (statut: string) => {
    switch (statut) {
      case "livree":
        return (
          <Badge
            variant="default"
            className="bg-green-500"
          >
            Livrée
          </Badge>
        );
      case "expediee":
        return <Badge className="bg-blue-500">Expédiée</Badge>;
      case "en_preparation":
        return <Badge variant="secondary">En préparation</Badge>;
      case "confirmee":
        return <Badge className="bg-yellow-500">Confirmée</Badge>;
      case "annulee":
        return <Badge variant="destructive">Annulée</Badge>;
      default:
        return <Badge variant="outline">Brouillon</Badge>;
    }
  };

  const commandesFiltrees = commandes.filter((commande) => {
    const matchesSearch =
      commande.numero_commande
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      commande.client?.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      "";

    const matchesStatus =
      statusFilter === "all" || commande.statut === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculs pour les statistiques
  const totalCommandes = commandes.length;
  const commandesEnCours = commandes.filter(
    (c) => c.statut === "confirmee" || c.statut === "en_preparation"
  ).length;
  const commandesLivrees = commandes.filter(
    (c) => c.statut === "livree"
  ).length;
  const chiffreAffaires = commandes
    .filter((c) => c.statut === "livree")
    .reduce((total, c) => total + c.montant_total, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        {/* Header skeleton */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg">
          <div className="px-6 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-white/20 rounded w-1/4 mb-2"></div>
              <div className="h-4 bg-white/10 rounded w-1/6"></div>
            </div>
          </div>
        </div>

        {/* Content skeleton */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-lg p-6"
              >
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2 mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-lg p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header avec gradient */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg">
        <div className="px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Commandes</h1>
              <p className="text-blue-100 mt-1">
                Gérez vos commandes et suivez leur statut
                {isTemporaryMode && (
                  <span className="ml-2 text-yellow-200 font-medium">
                    (Mode démonstration)
                  </span>
                )}
              </p>
            </div>
            <Link href="/dashboard/commandes/nouvelle">
              <Button className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                <Plus className="h-4 w-4 mr-2" />
                Nouvelle commande
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="p-6 space-y-6">
        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">
                Total commandes
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-800">
                {totalCommandes}
              </div>
              <p className="text-xs text-gray-600">commandes enregistrées</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">
                En cours
              </CardTitle>
              <Clock className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {commandesEnCours}
              </div>
              <p className="text-xs text-gray-600">commandes à traiter</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">
                Livrées
              </CardTitle>
              <Package className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {commandesLivrees}
              </div>
              <p className="text-xs text-gray-600">commandes terminées</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">
                Chiffre d'affaires
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {formatCurrency(chiffreAffaires)}
              </div>
              <p className="text-xs text-gray-600">commandes livrées</p>
            </CardContent>
          </Card>
        </div>

        {/* Filtres et recherche */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="text-gray-800">Filtres</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Rechercher par numéro ou client..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
              >
                <option value="all">Tous les statuts</option>
                <option value="brouillon">Brouillon</option>
                <option value="confirmee">Confirmée</option>
                <option value="en_preparation">En préparation</option>
                <option value="expediee">Expédiée</option>
                <option value="livree">Livrée</option>
                <option value="annulee">Annulée</option>
              </select>
              <Button
                variant="outline"
                onClick={chargerCommandes}
                className="border-gray-200 hover:bg-blue-50 hover:border-blue-300"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Actualiser
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Table des commandes */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="text-gray-800">Liste des commandes</CardTitle>
            <CardDescription className="text-gray-600">
              {commandesFiltrees.length} commande(s) trouvée(s)
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Numéro</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date commande</TableHead>
                  <TableHead>Date livraison</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {commandesFiltrees.map((commande) => (
                  <TableRow key={commande.id}>
                    <TableCell className="font-medium">
                      {commande.numero_commande}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{commande.client?.nom}</p>
                        <p className="text-sm text-gray-500">
                          {commande.client?.prenom}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {commande.date_commande.toLocaleDateString("fr-FR")}
                    </TableCell>
                    <TableCell>
                      {commande.date_livraison_prevue?.toLocaleDateString(
                        "fr-FR"
                      ) || "Non définie"}
                    </TableCell>
                    <TableCell>
                      {formatCurrency(commande.montant_total)}
                    </TableCell>
                    <TableCell>{getStatutBadge(commande.statut)}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="h-8 w-8 p-0"
                          >
                            <span className="sr-only">Ouvrir menu</span>
                            <svg
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                              />
                            </svg>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={() => voirDetailCommande(commande)}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            Voir détails
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => modifierCommande(commande)}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => {
                              setCommandeToDelete(commande);
                              setShowDeleteDialog(true);
                            }}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {commandesFiltrees.length === 0 && (
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Aucune commande trouvée</p>
                <p className="text-sm text-gray-400">
                  Essayez de modifier vos filtres ou créez une nouvelle commande
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dialog de confirmation de suppression */}
        <Dialog
          open={showDeleteDialog}
          onOpenChange={setShowDeleteDialog}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirmer la suppression</DialogTitle>
              <DialogDescription>
                Êtes-vous sûr de vouloir supprimer la commande{" "}
                <span className="font-semibold">
                  {commandeToDelete?.numero_commande}
                </span>
                ? Cette action est irréversible.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setShowDeleteDialog(false)}
              >
                Annuler
              </Button>
              <Button
                variant="destructive"
                onClick={confirmerSuppression}
              >
                Supprimer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
