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
} from "lucide-react";
import { toast } from "sonner";
import { Client } from "@/types/database";

interface ClientDetailProps {
  clientId: string;
}

export default function ClientDetail({ clientId }: ClientDetailProps) {
  const router = useRouter();
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadClient = async () => {
      try {
        // Simuler un client pour démonstration avec plus de données
        const demoClient: Client = {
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
          photo_url: "/images/client-demo.jpg" // Photo de démonstration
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

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            onClick={() => router.push("/dashboard/clients")}
            variant="outline"
            size="sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {client.prenom} {client.nom}
            </h1>
            <p className="text-gray-600">Détails du client</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={client.actif ? "default" : "secondary"}>
            {client.actif ? "Actif" : "Inactif"}
          </Badge>
          <Button
            onClick={() => router.push(`/dashboard/clients/${clientId}/edit`)}
            className="bg-orange-500 hover:bg-orange-600"
          >
            <Edit className="h-4 w-4 mr-2" />
            Modifier
          </Button>
        </div>
      </div>

      {/* Informations personnelles */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="h-5 w-5 mr-2 text-orange-500" />
            Informations personnelles
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Prénom
              </label>
              <p className="text-gray-900">{client.prenom}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Nom</label>
              <p className="text-gray-900">{client.nom}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-gray-500" />
                <p className="text-gray-900">{client.email}</p>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">
                Téléphone
              </label>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-gray-500" />
                <p className="text-gray-900">{client.telephone}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Adresse */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-orange-500" />
            Adresse
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-gray-900">{client.adresse}</p>
            <p className="text-gray-900">
              {client.code_postal} {client.ville}
            </p>
            <p className="text-gray-900">{client.pays}</p>
          </div>
        </CardContent>
      </Card>

      {/* Informations système */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-orange-500" />
            Informations système
          </CardTitle>
        </CardHeader>
        <CardContent>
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
  );
}
