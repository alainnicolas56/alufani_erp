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
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Edit,
  Mail,
  Phone,
  MapPin,
  Building,
  Calendar,
  User,
  Globe,
  CreditCard,
  Clock,
  Briefcase,
  Hash,
  Camera,
} from "lucide-react";
import { toast } from "sonner";
import { Client } from "@/types/database";

interface ClientDetailProps {
  clientId: string;
}

interface ExtendedClient {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  adresse: string;
  ville: string;
  code_postal: string;
  pays: string;
  actif: boolean;
  date_creation: Date;
  date_modification: Date;
  type_client?: string;
  site_web?: string;
  numero_tva?: string;
  secteur_activite?: string;
  mode_paiement?: string;
  delai_paiement?: string;
  statut?: string;
  notes?: string;
  photo_url?: string;
}

export default function ClientDetail({ clientId }: ClientDetailProps) {
  const router = useRouter();
  const [client, setClient] = useState<ExtendedClient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadClient = async () => {
      try {
        // Simuler un client pour démonstration avec plus de données
        const demoClient: ExtendedClient = {
          id: parseInt(clientId),
          nom: "Dupont",
          prenom: "Jean",
          email: "jean.dupont@example.com",
          telephone: "+32 478 12 34 56",
          adresse: "Avenue Louise 123",
          ville: "Bruxelles",
          code_postal: "1050",
          pays: "Belgique",
          actif: true,
          date_creation: new Date("2024-01-15"),
          date_modification: new Date("2024-08-20"),
          // Données supplémentaires pour la démo
          type_client: "particulier",
          site_web: "",
          numero_tva: "",
          secteur_activite: "",
          mode_paiement: "virement",
          delai_paiement: "30",
          statut: "actif",
          notes: "Client fidèle depuis 2024",
          photo_url: "", // Photo sera gérée dynamiquement
        };

        setClient(demoClient);
        setLoading(false);
      } catch (error) {
        console.error("Erreur lors du chargement du client:", error);
        toast.error("Erreur lors du chargement des données");
        setLoading(false);
      }
    };

    loadClient();
  }, [clientId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900">
          Client non trouvé
        </h2>
        <p className="text-gray-600 mt-2">Le client demandé n'existe pas.</p>
        <Button
          onClick={() => router.push("/dashboard/clients")}
          className="mt-4"
          variant="outline"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour à la liste
        </Button>
      </div>
    );
  }

  const getTypeIcon = () => {
    switch (client.type_client) {
      case "particulier":
        return <User className="h-5 w-5 text-blue-500" />;
      case "entreprise":
        return <Building className="h-5 w-5 text-green-500" />;
      case "association":
        return <Briefcase className="h-5 w-5 text-purple-500" />;
      default:
        return <User className="h-5 w-5 text-gray-500" />;
    }
  };

  const getTypeColor = () => {
    switch (client.type_client) {
      case "particulier":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "entreprise":
        return "bg-green-100 text-green-800 border-green-200";
      case "association":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="space-y-6 bg-gradient-to-br from-orange-50 to-amber-50 min-h-screen p-6">
      {/* En-tête avec dégradé */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => router.push("/dashboard/clients")}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Button>
            <div>
              <h1 className="text-3xl font-bold">
                {client.prenom} {client.nom}
              </h1>
              <p className="text-orange-100 flex items-center mt-1">
                {getTypeIcon()}
                <span className="ml-2 capitalize">
                  {client.type_client || "Client"}
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge
              variant={client.actif ? "default" : "secondary"}
              className={`${
                client.actif ? "bg-green-500 hover:bg-green-600" : "bg-gray-500"
              } text-white`}
            >
              {client.actif ? "Actif" : "Inactif"}
            </Badge>
            <Button
              onClick={() => router.push(`/dashboard/clients/${clientId}/edit`)}
              className="bg-white/20 hover:bg-white/30 text-white border-white/30"
              variant="outline"
            >
              <Edit className="h-4 w-4 mr-2" />
              Modifier
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Photo/Logo et infos rapides */}
        <Card className="lg:col-span-1 border-orange-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-100 to-amber-100">
            <CardTitle className="flex items-center text-orange-800">
              <Camera className="h-5 w-5 mr-2" />
              {client.type_client === "particulier" ? "Photo" : "Logo"}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4 p-6">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-orange-100 to-amber-100 border-4 border-orange-200 flex items-center justify-center overflow-hidden">
              {client.photo_url ? (
                <img
                  src={client.photo_url}
                  alt={`${client.prenom} ${client.nom}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center">
                  {client.type_client === "particulier" ? (
                    <User className="h-12 w-12 text-orange-400 mx-auto" />
                  ) : (
                    <Building className="h-12 w-12 text-orange-400 mx-auto" />
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    Aucune{" "}
                    {client.type_client === "particulier" ? "photo" : "logo"}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-lg text-gray-900">
                {client.prenom} {client.nom}
              </h3>
              <div
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm border ${getTypeColor()}`}
              >
                {getTypeIcon()}
                <span className="ml-2 capitalize">
                  {client.type_client || "Client"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Informations détaillées */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informations de contact */}
          <Card className="border-blue-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-50">
              <CardTitle className="flex items-center text-blue-800">
                <Mail className="h-5 w-5 mr-2" />
                Informations de contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-500" />
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Email
                      </label>
                      <p className="text-gray-900">{client.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-green-500" />
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Téléphone
                      </label>
                      <p className="text-gray-900">
                        {client.telephone || "Non renseigné"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  {client.site_web && (
                    <div className="flex items-center space-x-3">
                      <Globe className="h-5 w-5 text-purple-500" />
                      <div>
                        <label className="text-sm font-medium text-gray-700">
                          Site web
                        </label>
                        <p className="text-gray-900">
                          <a
                            href={client.site_web}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            {client.site_web}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}
                  {client.numero_tva && (
                    <div className="flex items-center space-x-3">
                      <Hash className="h-5 w-5 text-amber-500" />
                      <div>
                        <label className="text-sm font-medium text-gray-700">
                          Numéro TVA
                        </label>
                        <p className="text-gray-900">{client.numero_tva}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Adresse */}
          <Card className="border-green-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-green-100 to-green-50">
              <CardTitle className="flex items-center text-green-800">
                <MapPin className="h-5 w-5 mr-2" />
                Adresse
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-2">
                <p className="text-gray-900 font-medium">{client.adresse}</p>
                <p className="text-gray-900">
                  {client.code_postal} {client.ville}
                </p>
                <p className="text-gray-900">{client.pays}</p>
              </div>
            </CardContent>
          </Card>

          {/* Informations commerciales */}
          {(client.mode_paiement ||
            client.delai_paiement ||
            client.secteur_activite) && (
            <Card className="border-purple-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-100 to-purple-50">
                <CardTitle className="flex items-center text-purple-800">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Informations commerciales
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {client.secteur_activite && (
                    <div className="flex items-center space-x-3">
                      <Briefcase className="h-5 w-5 text-purple-500" />
                      <div>
                        <label className="text-sm font-medium text-gray-700">
                          Secteur d'activité
                        </label>
                        <p className="text-gray-900 capitalize">
                          {client.secteur_activite}
                        </p>
                      </div>
                    </div>
                  )}
                  {client.mode_paiement && (
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-5 w-5 text-green-500" />
                      <div>
                        <label className="text-sm font-medium text-gray-700">
                          Mode de paiement
                        </label>
                        <p className="text-gray-900 capitalize">
                          {client.mode_paiement}
                        </p>
                      </div>
                    </div>
                  )}
                  {client.delai_paiement && (
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-amber-500" />
                      <div>
                        <label className="text-sm font-medium text-gray-700">
                          Délai de paiement
                        </label>
                        <p className="text-gray-900">
                          {client.delai_paiement} jours
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notes */}
          {client.notes && (
            <Card className="border-amber-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-amber-100 to-amber-50">
                <CardTitle className="flex items-center text-amber-800">
                  <Calendar className="h-5 w-5 mr-2" />
                  Notes et commentaires
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-900">{client.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Informations système */}
          <Card className="border-gray-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-gray-100 to-gray-50">
              <CardTitle className="flex items-center text-gray-800">
                <Calendar className="h-5 w-5 mr-2" />
                Informations système
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Date de création
                  </label>
                  <p className="text-gray-900">
                    {client.date_creation.toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Dernière modification
                  </label>
                  <p className="text-gray-900">
                    {client.date_modification.toLocaleDateString("fr-FR")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
