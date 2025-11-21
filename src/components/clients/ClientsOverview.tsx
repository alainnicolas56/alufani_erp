"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
  Users,
  Mail,
  Phone,
  MapPin,
  Edit,
  Trash2,
  Eye,
  Filter,
  RefreshCw,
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
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Client } from "@/types/database";

// Données simulées des clients
const clientsData = [
  {
    id: 1,
    nom: "Jean Dupont",
    entreprise: "Tech Solutions",
    email: "jean.dupont@techsolutions.fr",
    telephone: "+33 1 23 45 67 89",
    ville: "Paris",
    statut: "Actif",
    dernierCommande: "2024-08-15",
    totalCommandes: 12,
    chiffreAffaires: 45600,
  },
  {
    id: 2,
    nom: "Marie Martin",
    entreprise: "Design Studio",
    email: "marie.martin@design.fr",
    telephone: "+33 2 34 56 78 90",
    ville: "Lyon",
    statut: "Actif",
    dernierCommande: "2024-08-10",
    totalCommandes: 8,
    chiffreAffaires: 28900,
  },
  {
    id: 3,
    nom: "Pierre Bernard",
    entreprise: "Commerce Plus",
    email: "p.bernard@commerce.fr",
    telephone: "+33 3 45 67 89 01",
    ville: "Marseille",
    statut: "Inactif",
    dernierCommande: "2024-07-20",
    totalCommandes: 5,
    chiffreAffaires: 15400,
  },
  {
    id: 4,
    nom: "Sophie Dubois",
    entreprise: "Innovation Lab",
    email: "sophie@innovation.fr",
    telephone: "+33 4 56 78 90 12",
    ville: "Toulouse",
    statut: "Actif",
    dernierCommande: "2024-08-12",
    totalCommandes: 15,
    chiffreAffaires: 67800,
  },
];

export default function ClientsOverview() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tous");
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
  const [isTemporaryMode, setIsTemporaryMode] = useState(false);

  const rafraichirDonnees = async () => {
    await chargerClients();
  };

  // Charger les clients depuis l'API
  useEffect(() => {
    chargerClients();
  }, []);

  const chargerClients = async () => {
    try {
      setIsLoading(true);
      console.log("Tentative de chargement des clients depuis l'API...");

      const response = await fetch("/api/clients");
      console.log("Réponse API:", response.status, response.statusText);

      if (response.ok) {
        const apiClientsData = await response.json();
        console.log("Clients chargés depuis l'API:", apiClientsData.length);
        setClients(apiClientsData);
        setIsTemporaryMode(false);
        toast.success(
          `${apiClientsData.length} clients chargés depuis la base de données`
        );
      } else {
        // Si l'API échoue, utiliser des données temporaires
        console.warn("API non disponible, utilisation de données temporaires");
        const clientsTemporaires: Client[] = [
          {
            id: 1,
            nom: "Dupont",
            prenom: "Jean",
            email: "jean.dupont@example.com",
            telephone: "+33 1 23 45 67 89",
            adresse: "123 Rue de la Paix",
            ville: "Paris",
            code_postal: "75001",
            pays: "France",
            actif: true,
            date_creation: new Date(),
            date_modification: new Date(),
          },
          {
            id: 2,
            nom: "Martin",
            prenom: "Marie",
            email: "marie.martin@example.com",
            telephone: "+33 2 34 56 78 90",
            adresse: "456 Avenue des Roses",
            ville: "Lyon",
            code_postal: "69001",
            pays: "France",
            actif: true,
            date_creation: new Date(),
            date_modification: new Date(),
          },
          {
            id: 3,
            nom: "Bernard",
            prenom: "Pierre",
            email: "p.bernard@example.com",
            telephone: "+33 3 45 67 89 01",
            adresse: "789 Boulevard du Commerce",
            ville: "Marseille",
            code_postal: "13001",
            pays: "France",
            actif: false,
            date_creation: new Date(),
            date_modification: new Date(),
          },
        ];
        setClients(clientsTemporaires);
        setIsTemporaryMode(true);
        toast.info("Données temporaires chargées (MySQL non disponible)");
      }
    } catch (error) {
      console.error("Erreur:", error);
      // En cas d'erreur de connexion, utiliser les données temporaires
      const clientsTemporaires: Client[] = [
        {
          id: 1,
          nom: "Dupont",
          prenom: "Jean",
          email: "jean.dupont@example.com",
          telephone: "+33 1 23 45 67 89",
          adresse: "123 Rue de la Paix",
          ville: "Paris",
          code_postal: "75001",
          pays: "France",
          actif: true,
          date_creation: new Date(),
          date_modification: new Date(),
        },
      ];
      setClients(clientsTemporaires);
      setIsTemporaryMode(true);
      toast.warning(
        "Connexion base de données impossible - Mode démonstration"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const voirDetailClient = (client: Client) => {
    console.log("Voir détails du client:", client);
    console.log("Client nom:", client?.nom);
    console.log("Client prenom:", client?.prenom);

    if (!client) {
      toast.error("Erreur: Client non trouvé");
      return;
    }

    // Rediriger vers la page de détail du client
    router.push(`/dashboard/clients/${client.id}`);
  };

  const modifierClient = (client: Client) => {
    console.log("Modifier le client:", client);
    console.log("Client nom:", client?.nom);
    console.log("Client prenom:", client?.prenom);

    if (!client) {
      toast.error("Erreur: Client non trouvé");
      return;
    }

    // Rediriger vers la page d'édition du client
    router.push(`/dashboard/clients/${client.id}/edit`);
  };

  const confirmerSuppression = async () => {
    if (!clientToDelete) return;

    if (isTemporaryMode) {
      // En mode temporaire, simuler la suppression localement
      const nouveauxClients = clients.filter((c) => c.id !== clientToDelete.id);
      setClients(nouveauxClients);
      toast.success(
        `✅ Client ${clientToDelete.nom} supprimé (mode démonstration)`
      );
      setClientToDelete(null);
      return;
    }

    try {
      const response = await fetch(`/api/clients/${clientToDelete.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success(`Client ${clientToDelete.nom} supprimé avec succès`);
        await chargerClients(); // Recharger la liste
        setClientToDelete(null);
      } else {
        toast.error("Erreur lors de la suppression");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la suppression");
    }
  };

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      client.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (client.prenom &&
        client.prenom.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (client.email &&
        client.email.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesFilter =
      filterStatus === "Tous" ||
      (filterStatus === "Actif" && client.actif) ||
      (filterStatus === "Inactif" && !client.actif);

    return matchesSearch && matchesFilter;
  });

  const totalClients = clients.length;
  const clientsActifs = clients.filter((c) => c.actif).length;
  const chiffreAffairesTotal = 0; // TODO: Calculer depuis les factures

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-center p-8">
          <RefreshCw className="h-6 w-6 animate-spin mr-2" />
          <span>Chargement des clients...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Indicateur mode démonstration */}
      {isTemporaryMode && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-amber-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-amber-800 dark:text-amber-200">
                Mode démonstration
              </h3>
              <div className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                <p>
                  Vous utilisez des données temporaires. Configurez MySQL pour
                  accéder aux vraies fonctionnalités.
                  <button
                    onClick={chargerClients}
                    className="ml-2 underline hover:no-underline"
                  >
                    Réessayer la connexion
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
            Gestion des clients
          </h1>
          <p className="text-orange-600 dark:text-orange-400 text-lg">
            Gérez votre portefeuille clients et suivez leurs activités
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={rafraichirDonnees}
            disabled={isLoading}
            className="border-orange-200 hover:bg-orange-50 dark:border-orange-800 dark:hover:bg-orange-950/20"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            Actualiser
          </Button>

          <Button
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg"
            asChild
          >
            <Link href="/dashboard/clients/nouveau">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau client
            </Link>
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Total clients
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {totalClients}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Clients actifs
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {clientsActifs}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Chiffre d'affaires
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {chiffreAffairesTotal.toLocaleString()} €
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres et recherche */}
      <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-orange-900 dark:text-orange-100">
            Liste des clients
          </CardTitle>
          <CardDescription className="text-orange-600 dark:text-orange-400">
            Recherchez et filtrez vos clients
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Barre de recherche et filtres */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400 h-4 w-4" />
              <Input
                placeholder="Rechercher par nom, entreprise ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-orange-200 dark:border-orange-800 focus:border-orange-500"
              />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-950/20"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Statut: {filterStatus}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Filtrer par statut</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setFilterStatus("Tous")}>
                  Tous
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus("Actif")}>
                  Actif
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus("Inactif")}>
                  Inactif
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Tableau des clients */}
          <div className="rounded-lg border border-orange-200 dark:border-orange-800 overflow-hidden">
            <Table>
              <TableHeader className="bg-orange-100 dark:bg-orange-950/50">
                <TableRow>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Client
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Contact
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Localisation
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Statut
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Commandes
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    CA
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow
                    key={client.id}
                    className="hover:bg-orange-50/50 dark:hover:bg-orange-950/20"
                  >
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-semibold text-orange-900 dark:text-orange-100">
                          {client.nom} {client.prenom}
                        </div>
                        <div className="text-sm text-orange-600 dark:text-orange-400">
                          {client.email || "Email non renseigné"}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-orange-700 dark:text-orange-300">
                          <Mail className="h-3 w-3" />
                          {client.email || "Non renseigné"}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-orange-700 dark:text-orange-300">
                          <Phone className="h-3 w-3" />
                          {client.telephone || "Non renseigné"}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
                        <MapPin className="h-4 w-4" />
                        {client.ville || "Non renseigné"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={client.actif ? "default" : "secondary"}
                        className={
                          client.actif
                            ? "bg-green-500 hover:bg-green-600 text-white"
                            : "bg-gray-500 hover:bg-gray-600 text-white"
                        }
                      >
                        {client.actif ? "Actif" : "Inactif"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-orange-800 dark:text-orange-200">
                      0 {/* TODO: Calculer les commandes depuis la base */}
                    </TableCell>
                    <TableCell className="font-semibold text-orange-800 dark:text-orange-200">
                      0 € {/* TODO: Calculer le CA depuis les factures */}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => voirDetailClient(client)}
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => modifierClient(client)}
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setClientToDelete(client)}
                              className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>
                                Confirmer la suppression
                              </DialogTitle>
                              <DialogDescription>
                                Êtes-vous sûr de vouloir supprimer le client "
                                {client.nom} {client.prenom}" ? Cette action est
                                irréversible.
                              </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                              <Button
                                variant="outline"
                                onClick={() => setClientToDelete(null)}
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
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
