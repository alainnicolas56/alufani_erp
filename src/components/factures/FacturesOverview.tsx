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
  FileText,
  Calendar,
  Euro,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  Send,
  AlertCircle,
  CheckCircle,
  Clock,
  RefreshCw,
  Settings,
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
import { Facture } from "@/types/database";

// Données simulées des factures
const facturesData = [
  {
    id: 1,
    numero: "FAC-001",
    client: "Jean Dupont",
    entreprise: "Tech Solutions",
    dateFacture: "2024-08-15",
    dateEcheance: "2024-09-15",
    montantHT: 2166.65,
    montantTTC: 2599.98,
    statut: "Payée",
    commande: "CMD-001",
  },
  {
    id: 2,
    numero: "FAC-002",
    client: "Marie Martin",
    entreprise: "Design Studio",
    dateFacture: "2024-08-14",
    dateEcheance: "2024-09-14",
    montantHT: 1083.32,
    montantTTC: 1299.99,
    statut: "En attente",
    commande: "CMD-002",
  },
  {
    id: 3,
    numero: "FAC-003",
    client: "Pierre Bernard",
    entreprise: "Commerce Plus",
    dateFacture: "2024-08-13",
    dateEcheance: "2024-09-13",
    montantHT: 749.99,
    montantTTC: 899.99,
    statut: "Payée",
    commande: "CMD-003",
  },
  {
    id: 4,
    numero: "FAC-004",
    client: "Sophie Dubois",
    entreprise: "Innovation Lab",
    dateFacture: "2024-08-12",
    dateEcheance: "2024-09-12",
    montantHT: 2749.98,
    montantTTC: 3299.97,
    statut: "En retard",
    commande: "CMD-004",
  },
  {
    id: 5,
    numero: "FAC-005",
    client: "Luc Moreau",
    entreprise: "StartUp Pro",
    dateFacture: "2024-08-11",
    dateEcheance: "2024-09-11",
    montantHT: 1583.32,
    montantTTC: 1899.98,
    statut: "Brouillon",
    commande: "CMD-005",
  },
];

const statutOptions = [
  "Tous",
  "Brouillon",
  "Envoyée",
  "En attente",
  "Payée",
  "En retard",
  "Annulée",
];

export default function FacturesOverview() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatut, setFilterStatut] = useState("Tous");
  const [factures, setFactures] = useState<Facture[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [factureToDelete, setFactureToDelete] = useState<Facture | null>(null);

  // Charger les factures depuis l'API
  useEffect(() => {
    chargerFactures();
  }, []);

  const chargerFactures = async () => {
    try {
      setIsLoading(true);
      console.log("📋 Chargement des factures...");
      const response = await fetch("/api/factures");
      console.log("📋 Réponse API:", response.status);

      if (response.ok) {
        const facturesData = await response.json();
        console.log("📋 Factures chargées:", facturesData);
        console.log("📋 Première facture:", facturesData[0]);
        setFactures(facturesData);
      } else {
        console.error("❌ Erreur API:", response.status);
        toast.error("Erreur lors du chargement des factures");
      }
    } catch (error) {
      console.error("❌ Erreur:", error);
      toast.error("Impossible de charger les factures");
    } finally {
      setIsLoading(false);
    }
  };

  const voirDetailFacture = (facture: Facture) => {
    console.log("🔍 voirDetailFacture appelé avec:", facture);
    console.log("🔍 ID de la facture:", facture.id);
    console.log("🔍 URL de navigation:", `/dashboard/factures/${facture.id}`);

    if (!facture.id) {
      console.error("❌ Pas d'ID de facture!");
      toast.error("Erreur: ID de facture manquant");
      return;
    }

    // Naviguer vers la page de détail
    window.location.href = `/dashboard/factures/${facture.id}`;
  };

  const modifierFacture = (facture: Facture) => {
    console.log("✏️ modifierFacture appelé avec:", facture);
    console.log("✏️ ID de la facture:", facture.id);
    console.log(
      "✏️ URL de navigation:",
      `/dashboard/factures/${facture.id}/modifier`
    );

    if (!facture.id) {
      console.error("❌ Pas d'ID de facture!");
      toast.error("Erreur: ID de facture manquant");
      return;
    }

    // Naviguer vers la page de modification
    window.location.href = `/dashboard/factures/${facture.id}/modifier`;
  };

  const telechargerPDF = async (facture: Facture) => {
    try {
      console.log(
        "📄 Téléchargement PDF pour facture:",
        facture.numero_facture
      );

      const response = await fetch(`/api/factures/${facture.id}/pdf`);

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `facture-${facture.numero_facture}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        toast.success(`PDF de la facture ${facture.numero_facture} téléchargé`);
      } else {
        toast.error("Erreur lors de la génération du PDF");
      }
    } catch (error) {
      console.error("Erreur PDF:", error);
      toast.error("Erreur lors du téléchargement du PDF");
    }
  };

  const confirmerSuppression = async () => {
    if (!factureToDelete) return;

    try {
      const response = await fetch(`/api/factures/${factureToDelete.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success(
          `Facture ${factureToDelete.numero_facture} supprimée avec succès`
        );
        await chargerFactures(); // Recharger la liste
        setFactureToDelete(null);
      } else {
        toast.error("Erreur lors de la suppression");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la suppression");
    }
  };

  const filteredFactures = factures.filter((facture) => {
    const matchesSearch =
      facture.numero_facture.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (facture.client?.nom &&
        facture.client.nom.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatut =
      filterStatut === "Tous" || facture.statut === filterStatut;

    return matchesSearch && matchesStatut;
  });

  const totalFactures = factures.length;
  const facturesPayees = factures.filter((f) => f.statut === "payee").length;
  const facturesEnvoyees = factures.filter(
    (f) => f.statut === "envoyee"
  ).length;
  const facturesAnnulees = factures.filter(
    (f) => f.statut === "annulee"
  ).length;
  const chiffreAffairesTotal = factures
    .filter((f) => f.statut === "payee")
    .reduce((sum, facture) => sum + facture.montant_total, 0);
  const montantEnAttente = factures
    .filter((f) => f.statut === "envoyee")
    .reduce((sum, facture) => sum + facture.montant_total, 0);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-center p-8">
          <RefreshCw className="h-6 w-6 animate-spin mr-2" />
          <span>Chargement des factures...</span>
        </div>
      </div>
    );
  }

  const getStatutColor = (statut: string) => {
    switch (statut) {
      case "Brouillon":
        return "bg-gray-500 hover:bg-gray-600 text-white";
      case "Envoyée":
        return "bg-blue-500 hover:bg-blue-600 text-white";
      case "En attente":
        return "bg-yellow-500 hover:bg-yellow-600 text-white";
      case "Payée":
        return "bg-green-500 hover:bg-green-600 text-white";
      case "En retard":
        return "bg-red-500 hover:bg-red-600 text-white";
      case "Annulée":
        return "bg-gray-400 hover:bg-gray-500 text-white";
      default:
        return "bg-gray-500 hover:bg-gray-600 text-white";
    }
  };

  const getStatutIcon = (statut: string) => {
    switch (statut) {
      case "Payée":
        return <CheckCircle className="h-4 w-4" />;
      case "En retard":
        return <AlertCircle className="h-4 w-4" />;
      case "En attente":
        return <Clock className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
            Gestion des factures
          </h1>
          <p className="text-orange-600 dark:text-orange-400 text-lg">
            Gérez vos factures et suivez les paiements
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-blue-200 text-blue-700 hover:bg-blue-50"
            asChild
          >
            <Link href="/dashboard/factures/calibrage">
              <Settings className="h-4 w-4 mr-2" />
              Calibrage PDF
            </Link>
          </Button>

          <Button
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg"
            asChild
          >
            <Link href="/dashboard/factures/nouvelle">
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle facture
            </Link>
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Total factures
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {totalFactures}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Factures payées
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {facturesPayees}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  CA encaissé
                </p>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {chiffreAffairesTotal.toLocaleString()} €
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                <Euro className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  En attente
                </p>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {montantEnAttente.toLocaleString()} €
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                <Clock className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertes factures en retard */}
      {facturesAnnulees > 0 && (
        <Card className="border-red-200 dark:border-red-800 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
          <CardHeader>
            <CardTitle className="text-red-800 dark:text-red-200 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Factures en retard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {facturesData
                .filter((f) => f.statut === "En retard")
                .map((facture) => (
                  <div
                    key={facture.id}
                    className="flex items-center justify-between p-3 bg-white/50 dark:bg-gray-900/50 rounded-lg"
                  >
                    <div>
                      <span className="font-semibold text-red-800 dark:text-red-200">
                        {facture.numero}
                      </span>
                      <span className="text-red-600 dark:text-red-400 ml-2">
                        - {facture.client}
                      </span>
                      <span className="text-red-500 dark:text-red-500 ml-2 text-sm">
                        ({facture.montantTTC.toLocaleString()} €)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-red-500 hover:bg-red-600 text-white">
                        En retard
                      </Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <Send className="h-3 w-3 mr-1" />
                        Relancer
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filtres et recherche */}
      <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-orange-900 dark:text-orange-100">
            Liste des factures
          </CardTitle>
          <CardDescription className="text-orange-600 dark:text-orange-400">
            Recherchez et filtrez vos factures
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Barre de recherche et filtres */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400 h-4 w-4" />
              <Input
                placeholder="Rechercher par numéro, client ou commande..."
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
                  Statut: {filterStatut}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Filtrer par statut</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {statutOptions.map((statut) => (
                  <DropdownMenuItem
                    key={statut}
                    onClick={() => setFilterStatut(statut)}
                  >
                    {statut}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Tableau des factures */}
          <div className="rounded-lg border border-orange-200 dark:border-orange-800 overflow-hidden">
            <Table>
              <TableHeader className="bg-orange-100 dark:bg-orange-950/50">
                <TableRow>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Facture
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Client
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Date
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Échéance
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Montant HT
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Montant TTC
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Statut
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFactures.map((facture) => (
                  <TableRow
                    key={facture.id}
                    className="hover:bg-orange-50/50 dark:hover:bg-orange-950/20"
                  >
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-semibold text-orange-900 dark:text-orange-100">
                          {facture.numero_facture}
                        </div>
                        <div className="text-sm text-orange-600 dark:text-orange-400">
                          ID: {facture.id}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-semibold text-orange-900 dark:text-orange-100">
                          {facture.client?.nom || "-"}
                        </div>
                        <div className="text-sm text-orange-600 dark:text-orange-400">
                          {facture.client?.prenom || ""}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
                        <Calendar className="h-4 w-4" />
                        {new Date(facture.date_facture).toLocaleDateString(
                          "fr-FR"
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-orange-700 dark:text-orange-300">
                        {facture.date_echeance
                          ? new Date(facture.date_echeance).toLocaleDateString(
                              "fr-FR"
                            )
                          : "-"}
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold text-orange-800 dark:text-orange-200">
                      {facture.sous_total.toLocaleString()} €
                    </TableCell>
                    <TableCell className="font-bold text-orange-900 dark:text-orange-100">
                      {facture.montant_total.toLocaleString()} €
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          facture.statut === "payee" ? "default" : "secondary"
                        }
                      >
                        {facture.statut === "brouillon"
                          ? "Brouillon"
                          : facture.statut === "envoyee"
                          ? "Envoyée"
                          : facture.statut === "payee"
                          ? "Payée"
                          : "Annulée"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                          onClick={() => voirDetailFacture(facture)}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                          onClick={() => telechargerPDF(facture)}
                        >
                          <Download className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                          onClick={() => modifierFacture(facture)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400"
                          onClick={() => setFactureToDelete(facture)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Dialog de confirmation de suppression */}
      <Dialog
        open={factureToDelete !== null}
        onOpenChange={() => setFactureToDelete(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
          </DialogHeader>
          <p>
            Êtes-vous sûr de vouloir supprimer la facture{" "}
            <strong>{factureToDelete?.numero_facture}</strong> ?
            <br />
            Cette action est irréversible.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setFactureToDelete(null)}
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
  );
}
