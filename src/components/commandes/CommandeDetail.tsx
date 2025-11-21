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
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Calendar,
  Euro,
  MapPin,
  Package,
  User,
  FileText,
  Edit,
  Trash2,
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
import { toast } from "sonner";
import { Commande } from "@/types/database";
import { useRouter } from "next/navigation";

interface CommandeDetailProps {
  commandeId: number;
}

export default function CommandeDetail({ commandeId }: CommandeDetailProps) {
  const [commande, setCommande] = useState<Commande | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const chargerCommande = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/commandes/${commandeId}`);

      if (response.ok) {
        const commandeData = await response.json();
        setCommande(commandeData);
      } else {
        toast.error("Commande introuvable");
        router.push("/dashboard/commandes");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors du chargement de la commande");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    chargerCommande();
  }, [commandeId]);

  const getStatutColor = (statut: string) => {
    switch (statut) {
      case "brouillon":
        return "bg-gray-100 text-gray-800";
      case "confirmee":
        return "bg-blue-100 text-blue-800";
      case "en_preparation":
        return "bg-yellow-100 text-yellow-800";
      case "expediee":
        return "bg-orange-100 text-orange-800";
      case "livree":
        return "bg-green-100 text-green-800";
      case "annulee":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatutLabel = (statut: string) => {
    switch (statut) {
      case "confirmee":
        return "Confirmée";
      case "en_preparation":
        return "En préparation";
      case "expediee":
        return "Expédiée";
      case "livree":
        return "Livrée";
      case "annulee":
        return "Annulée";
      default:
        return "Brouillon";
    }
  };

  const supprimerCommande = async () => {
    if (!commande) return;

    if (
      confirm(
        `Êtes-vous sûr de vouloir supprimer la commande ${commande.numero_commande} ?`
      )
    ) {
      try {
        const response = await fetch(`/api/commandes/${commande.id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          toast.success("Commande supprimée avec succès");
          router.push("/dashboard/commandes");
        } else {
          toast.error("Erreur lors de la suppression");
        }
      } catch (error) {
        console.error("Erreur:", error);
        toast.error("Erreur lors de la suppression");
      }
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
              <Link href="/dashboard/commandes">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
              Commande {commande.numero_commande}
            </h1>
          </div>
          <Badge className={getStatutColor(commande.statut)}>
            {getStatutLabel(commande.statut)}
          </Badge>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={chargerCommande}
            disabled={isLoading}
            className="border-orange-200 hover:bg-orange-50"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            Actualiser
          </Button>

          <Button
            variant="outline"
            asChild
            className="border-orange-200 hover:bg-orange-50"
          >
            <Link href={`/dashboard/commandes/${commande.id}/modifier`}>
              <Edit className="h-4 w-4 mr-2" />
              Modifier
            </Link>
          </Button>

          <Button
            variant="destructive"
            onClick={supprimerCommande}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Supprimer
          </Button>
        </div>
      </div>

      {/* Informations générales */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Client */}
        <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900 flex items-center gap-2">
              <User className="h-5 w-5" />
              Informations client
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-orange-600">Nom</p>
              <p className="text-lg text-orange-900">
                {commande.client?.nom} {commande.client?.prenom}
              </p>
            </div>
            {commande.client?.email && (
              <div>
                <p className="text-sm font-medium text-orange-600">Email</p>
                <p className="text-orange-900">{commande.client.email}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Détails commande */}
        <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900 flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Détails de la commande
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-orange-600">
                Date de commande
              </p>
              <p className="text-orange-900 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {new Date(commande.date_commande).toLocaleDateString("fr-FR")}
              </p>
            </div>
            {commande.date_livraison_prevue && (
              <div>
                <p className="text-sm font-medium text-orange-600">
                  Livraison prévue
                </p>
                <p className="text-orange-900 flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  {new Date(commande.date_livraison_prevue).toLocaleDateString(
                    "fr-FR"
                  )}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Adresse de livraison */}
      {commande.adresse_livraison && (
        <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900 flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Adresse de livraison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-orange-900">{commande.adresse_livraison}</p>
          </CardContent>
        </Card>
      )}

      {/* Lignes de commande */}
      <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
        <CardHeader>
          <CardTitle className="text-orange-900">Articles commandés</CardTitle>
          <CardDescription className="text-orange-600">
            {commande.lignes?.length || 0} article(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-orange-200 overflow-hidden">
            <Table>
              <TableHeader className="bg-orange-100">
                <TableRow>
                  <TableHead className="text-orange-800">Désignation</TableHead>
                  <TableHead className="text-orange-800">Quantité</TableHead>
                  <TableHead className="text-orange-800">
                    Prix unitaire
                  </TableHead>
                  <TableHead className="text-orange-800">Total HT</TableHead>
                  <TableHead className="text-orange-800">TVA</TableHead>
                  <TableHead className="text-orange-800">Total TTC</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {commande.lignes?.map((ligne) => (
                  <TableRow key={ligne.id}>
                    <TableCell className="font-medium text-orange-900">
                      {ligne.designation}
                    </TableCell>
                    <TableCell className="text-orange-700">
                      {ligne.quantite}
                    </TableCell>
                    <TableCell className="text-orange-700">
                      {ligne.prix_unitaire.toLocaleString()} €
                    </TableCell>
                    <TableCell className="text-orange-700">
                      {ligne.montant_ht.toLocaleString()} €
                    </TableCell>
                    <TableCell className="text-orange-700">
                      {ligne.montant_tva.toLocaleString()} €
                    </TableCell>
                    <TableCell className="font-semibold text-orange-800">
                      {ligne.montant_ttc.toLocaleString()} €
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Totaux */}
          <div className="mt-6 space-y-2 text-right">
            <div className="flex justify-between items-center text-orange-700">
              <span>Sous-total HT:</span>
              <span className="font-semibold">
                {commande.sous_total.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between items-center text-orange-700">
              <span>TVA:</span>
              <span className="font-semibold">
                {commande.montant_tva.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold text-orange-900 border-t border-orange-200 pt-2">
              <span>Total TTC:</span>
              <span>{commande.montant_total.toLocaleString()} €</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      {commande.notes && (
        <Card className="border-orange-200 bg-gradient-to-br from-white to-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-orange-900 whitespace-pre-wrap">
              {commande.notes}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
