"use client";

import React, { useState } from "react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Plus,
  Search,
  Users,
  Mail,
  Phone,
  Edit,
  Trash2,
  Eye,
  Filter,
  UserCheck,
  Clock,
  Calendar,
  Building,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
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

// Données simulées des employés
const employesData = [
  {
    id: 1,
    nom: "Marie Dubois",
    prenom: "Marie",
    email: "marie.dubois@alufani.com",
    telephone: "+33 1 23 45 67 80",
    poste: "Directrice Générale",
    departement: "Direction",
    dateEmbauche: "2020-01-15",
    statut: "Actif",
    salaire: 85000,
    avatar: "/avatars/marie.jpg",
  },
  {
    id: 2,
    nom: "Pierre Martin",
    prenom: "Pierre",
    email: "pierre.martin@alufani.com",
    telephone: "+33 1 23 45 67 81",
    poste: "Chef des Ventes",
    departement: "Commercial",
    dateEmbauche: "2020-03-20",
    statut: "Actif",
    salaire: 65000,
    avatar: "/avatars/pierre.jpg",
  },
  {
    id: 3,
    nom: "Sophie Bernard",
    prenom: "Sophie",
    email: "sophie.bernard@alufani.com",
    telephone: "+33 1 23 45 67 82",
    poste: "Comptable",
    departement: "Finance",
    dateEmbauche: "2021-05-10",
    statut: "Actif",
    salaire: 45000,
    avatar: "/avatars/sophie.jpg",
  },
  {
    id: 4,
    nom: "Thomas Leroy",
    prenom: "Thomas",
    email: "thomas.leroy@alufani.com",
    telephone: "+33 1 23 45 67 83",
    poste: "Responsable IT",
    departement: "Informatique",
    dateEmbauche: "2019-09-15",
    statut: "Actif",
    salaire: 70000,
    avatar: "/avatars/thomas.jpg",
  },
  {
    id: 5,
    nom: "Julie Moreau",
    prenom: "Julie",
    email: "julie.moreau@alufani.com",
    telephone: "+33 1 23 45 67 84",
    poste: "Assistante RH",
    departement: "Ressources Humaines",
    dateEmbauche: "2022-01-08",
    statut: "En congé",
    salaire: 38000,
    avatar: "/avatars/julie.jpg",
  },
  {
    id: 6,
    nom: "Antoine Durand",
    prenom: "Antoine",
    email: "antoine.durand@alufani.com",
    telephone: "+33 1 23 45 67 85",
    poste: "Commercial Senior",
    departement: "Commercial",
    dateEmbauche: "2018-11-12",
    statut: "Actif",
    salaire: 55000,
    avatar: "/avatars/antoine.jpg",
  },
];

const departements = [
  "Tous",
  "Direction",
  "Commercial",
  "Finance",
  "Informatique",
  "Ressources Humaines",
  "Production",
];
const statutOptions = ["Tous", "Actif", "En congé", "Inactif"];

export default function EmployesOverview() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartement, setFilterDepartement] = useState("Tous");
  const [filterStatut, setFilterStatut] = useState("Tous");

  const filteredEmployes = employesData.filter((employe) => {
    const matchesSearch =
      employe.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employe.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employe.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employe.poste.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartement =
      filterDepartement === "Tous" || employe.departement === filterDepartement;
    const matchesStatut =
      filterStatut === "Tous" || employe.statut === filterStatut;

    return matchesSearch && matchesDepartement && matchesStatut;
  });

  const totalEmployes = employesData.length;
  const employesActifs = employesData.filter(
    (e) => e.statut === "Actif"
  ).length;
  const nouveauxEmployes = employesData.filter((e) => {
    const dateEmbauche = new Date(e.dateEmbauche);
    const sixMoisAgo = new Date();
    sixMoisAgo.setMonth(sixMoisAgo.getMonth() - 6);
    return dateEmbauche >= sixMoisAgo;
  }).length;

  const masseSalariale = employesData.reduce(
    (sum, employe) => sum + employe.salaire,
    0
  );

  const getStatutColor = (statut: string) => {
    switch (statut) {
      case "Actif":
        return "bg-green-500 hover:bg-green-600 text-white";
      case "En congé":
        return "bg-yellow-500 hover:bg-yellow-600 text-white";
      case "Inactif":
        return "bg-red-500 hover:bg-red-600 text-white";
      default:
        return "bg-gray-500 hover:bg-gray-600 text-white";
    }
  };

  const getDepartementColor = (departement: string) => {
    const colors = {
      Direction:
        "border-purple-200 text-purple-700 dark:border-purple-800 dark:text-purple-300",
      Commercial:
        "border-green-200 text-green-700 dark:border-green-800 dark:text-green-300",
      Finance:
        "border-blue-200 text-blue-700 dark:border-blue-800 dark:text-blue-300",
      Informatique:
        "border-orange-200 text-orange-700 dark:border-orange-800 dark:text-orange-300",
      "Ressources Humaines":
        "border-pink-200 text-pink-700 dark:border-pink-800 dark:text-pink-300",
      Production:
        "border-gray-200 text-gray-700 dark:border-gray-800 dark:text-gray-300",
    };
    return (
      colors[departement as keyof typeof colors] ||
      "border-gray-200 text-gray-700 dark:border-gray-800 dark:text-gray-300"
    );
  };

  const getInitiales = (nom: string, prenom: string) => {
    return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
  };

  // Fonctions de gestion des employés
  const voirDetailEmploye = (employe: any) => {
    console.log("Voir détails de l'employé:", employe);
    console.log("Employé nom:", employe?.nom);
    console.log("Employé prenom:", employe?.prenom);

    if (!employe) {
      toast.error("Erreur: Employé non trouvé");
      return;
    }

    const nom = `${employe.prenom || "Prénom manquant"} ${
      employe.nom || "Nom manquant"
    }`;
    toast.success(`Affichage des détails de ${nom}`);
    // TODO: Implémenter la modal de détails ou navigation
  };

  const modifierEmploye = (employe: any) => {
    console.log("Modifier l'employé:", employe);
    console.log("Employé nom:", employe?.nom);
    console.log("Employé prenom:", employe?.prenom);

    if (!employe) {
      toast.error("Erreur: Employé non trouvé");
      return;
    }

    const nom = `${employe.prenom || "Prénom manquant"} ${
      employe.nom || "Nom manquant"
    }`;
    toast.info(`Ouverture de l'édition pour ${nom}`);
    // TODO: Implémenter la modal d'édition ou navigation vers /dashboard/employes/modifier/{id}
  };

  const supprimerEmploye = (employe: any) => {
    console.log("Supprimer l'employé:", employe);
    console.log("Employé nom:", employe?.nom);
    console.log("Employé prenom:", employe?.prenom);

    if (!employe) {
      toast.error("Erreur: Employé non trouvé");
      return;
    }

    const nom = `${employe.prenom || "Prénom manquant"} ${
      employe.nom || "Nom manquant"
    }`;
    toast.warning(`Demande de suppression pour ${nom}`);
    // TODO: Implémenter la confirmation de suppression
  };

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
            Gestion des employés
          </h1>
          <p className="text-orange-600 dark:text-orange-400 text-lg">
            Gérez votre équipe et suivez les informations RH
          </p>
        </div>

        <Button
          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg"
          asChild
        >
          <Link href="/dashboard/employes/nouveau">
            <Plus className="h-4 w-4 mr-2" />
            Nouvel employé
          </Link>
        </Button>
      </div>

      {/* Statistiques */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Total employés
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {totalEmployes}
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
                  Employés actifs
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {employesActifs}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                <UserCheck className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Nouveaux (6 mois)
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {nouveauxEmployes}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                <Clock className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Masse salariale
                </p>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {(masseSalariale / 1000).toFixed(0)}K €
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                <Building className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Répartition par département */}
      <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-orange-900 dark:text-orange-100">
            Répartition par département
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {departements.slice(1).map((dept) => {
              const count = employesData.filter(
                (e) => e.departement === dept
              ).length;
              return (
                <div
                  key={dept}
                  className="flex items-center justify-between p-3 bg-white/50 dark:bg-gray-900/50 rounded-lg border border-orange-100 dark:border-orange-900"
                >
                  <span className="font-medium text-orange-900 dark:text-orange-100">
                    {dept}
                  </span>
                  <Badge
                    variant="outline"
                    className={getDepartementColor(dept)}
                  >
                    {count} employé{count > 1 ? "s" : ""}
                  </Badge>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Liste des employés */}
      <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-orange-900 dark:text-orange-100">
            Liste des employés
          </CardTitle>
          <CardDescription className="text-orange-600 dark:text-orange-400">
            Recherchez et filtrez vos employés
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filtres de recherche */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400 h-4 w-4" />
              <Input
                placeholder="Rechercher par nom, email ou poste..."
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
                  <Building className="h-4 w-4 mr-2" />
                  Département: {filterDepartement}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Filtrer par département</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {departements.map((dept) => (
                  <DropdownMenuItem
                    key={dept}
                    onClick={() => setFilterDepartement(dept)}
                  >
                    {dept}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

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

          {/* Tableau des employés */}
          <div className="rounded-lg border border-orange-200 dark:border-orange-800 overflow-hidden">
            <Table>
              <TableHeader className="bg-orange-100 dark:bg-orange-950/50">
                <TableRow>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Employé
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Contact
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Poste
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Département
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Embauche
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
                {filteredEmployes.map((employe) => (
                  <TableRow
                    key={employe.id}
                    className="hover:bg-orange-50/50 dark:hover:bg-orange-950/20"
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={employe.avatar}
                            alt={`${employe.prenom} ${employe.nom}`}
                          />
                          <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                            {getInitiales(employe.nom, employe.prenom)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                          <div className="font-semibold text-orange-900 dark:text-orange-100">
                            {employe.prenom} {employe.nom}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-orange-700 dark:text-orange-300">
                          <Mail className="h-3 w-3" />
                          {employe.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-orange-700 dark:text-orange-300">
                          <Phone className="h-3 w-3" />
                          {employe.telephone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-orange-900 dark:text-orange-100">
                        {employe.poste}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getDepartementColor(employe.departement)}
                      >
                        {employe.departement}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
                        <Calendar className="h-4 w-4" />
                        {new Date(employe.dateEmbauche).toLocaleDateString(
                          "fr-FR"
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatutColor(employe.statut)}>
                        {employe.statut}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                          onClick={() => voirDetailEmploye(employe)}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                          onClick={() => modifierEmploye(employe)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400"
                          onClick={() => supprimerEmploye(employe)}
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
    </div>
  );
}
