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
  Edit,
  Download,
  Send,
  FileText,
  Calendar,
  Euro,
  User,
  Building,
  Mail,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Facture } from "@/types/database";

interface FactureDetailProps {
  factureId: string;
}

export default function FactureDetail({ factureId }: FactureDetailProps) {
  const [facture, setFacture] = useState<Facture | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    chargerFacture();
  }, [factureId]);

  const chargerFacture = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/factures/${factureId}`);

      if (response.ok) {
        const factureData = await response.json();
        setFacture(factureData);
      } else {
        toast.error("Erreur lors du chargement de la facture");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Impossible de charger la facture");
    } finally {
      setIsLoading(false);
    }
  };

  const telechargerPDF = async () => {
    let toastId;
    try {
      toastId = toast.loading("Génération du PDF en cours...");
      const response = await fetch(`/api/factures/${factureId}/pdf`);

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `facture-${facture?.numero_facture}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.dismiss(toastId);
        toast.success("PDF téléchargé avec succès !");
      } else {
        toast.dismiss(toastId);
        throw new Error("Erreur lors de la génération du PDF");
      }
    } catch (error) {
      console.error("Erreur téléchargement PDF:", error);
      if (toastId) toast.dismiss(toastId);
      toast.error("Erreur lors du téléchargement du PDF");
    }
  };

  const getStatutBadge = (statut: string) => {
    switch (statut) {
      case "payee":
        return (
          <Badge
            variant="default"
            className="bg-green-500"
          >
            Payée
          </Badge>
        );
      case "en_attente":
        return <Badge variant="secondary">En attente</Badge>;
      case "en_retard":
        return <Badge variant="destructive">En retard</Badge>;
      case "brouillon":
        return <Badge variant="outline">Brouillon</Badge>;
      default:
        return <Badge variant="secondary">{statut}</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-20 bg-gray-200 rounded-xl"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!facture) {
    return (
      <div className="space-y-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen p-6">
        <Card>
          <CardContent className="p-6 text-center">
            <p>Facture non trouvée</p>
            <Link href="/dashboard/factures">
              <Button className="mt-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux factures
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen p-6">
      {/* En-tête avec dégradé */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl p-6 text-white shadow-lg">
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
            <div className="flex items-center space-x-4">
              <div>
                <h1 className="text-3xl font-bold">
                  Facture {facture.numero_facture}
                </h1>
                <p className="text-blue-100">
                  Détails et informations de la facture
                </p>
              </div>
              {getStatutBadge(facture.statut)}
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center shadow-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div className="flex space-x-2">
              <Link href={`/dashboard/factures/${facture.id}/modifier`}>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Modifier
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                onClick={telechargerPDF}
              >
                <Download className="h-4 w-4 mr-2" />
                PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                <Send className="h-4 w-4 mr-2" />
                Envoyer
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informations générales */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
            <CardTitle className="flex items-center text-blue-700">
              <FileText className="h-5 w-5 mr-2" />
              Informations générales
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">
                Numéro de facture
              </label>
              <p className="text-lg font-semibold text-gray-800">
                {facture.numero_facture}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500 flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Date de facture
                </label>
                <p className="text-gray-800">
                  {new Date(facture.date_facture).toLocaleDateString()}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Date d'échéance
                </label>
                <p className="text-gray-800">
                  {facture.date_echeance
                    ? new Date(facture.date_echeance).toLocaleDateString()
                    : "Non définie"}
                </p>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">
                Statut
              </label>
              <div className="mt-1">{getStatutBadge(facture.statut)}</div>
            </div>
          </CardContent>
        </Card>

        {/* Informations client */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
            <CardTitle className="flex items-center text-blue-700">
              <User className="h-5 w-5 mr-2" />
              Informations client
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            {facture.client && (
              <>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Nom
                  </label>
                  <p className="text-lg font-semibold text-gray-800">
                    {facture.client.prenom} {facture.client.nom}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center">
                    <Mail className="h-4 w-4 mr-1" />
                    Email
                  </label>
                  <p className="text-gray-800">{facture.client.email}</p>
                </div>
                {facture.client.telephone && (
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center">
                      <Phone className="h-4 w-4 mr-1" />
                      Téléphone
                    </label>
                    <p className="text-gray-800">{facture.client.telephone}</p>
                  </div>
                )}
                {facture.client.adresse && (
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center">
                      <Building className="h-4 w-4 mr-1" />
                      Adresse
                    </label>
                    <p className="text-gray-800">
                      {facture.client.adresse}
                      <br />
                      {facture.client.code_postal} {facture.client.ville}
                    </p>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Lignes de facture */}
      <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
          <CardTitle className="flex items-center text-blue-700">
            <Euro className="h-5 w-5 mr-2" />
            Détail de la facture
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-blue-100">
                  <th className="text-left py-3 text-blue-700 font-semibold">
                    Désignation
                  </th>
                  <th className="text-right py-3 text-blue-700 font-semibold">
                    Quantité
                  </th>
                  <th className="text-right py-3 text-blue-700 font-semibold">
                    Prix unitaire
                  </th>
                  <th className="text-right py-3 text-blue-700 font-semibold">
                    TVA
                  </th>
                  <th className="text-right py-3 text-blue-700 font-semibold">
                    Total HT
                  </th>
                </tr>
              </thead>
              <tbody>
                {facture.lignes?.map((ligne, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors"
                  >
                    <td className="py-4">
                      <div>
                        <p className="font-medium text-gray-800">
                          {ligne.designation}
                        </p>
                        {ligne.description && (
                          <p className="text-sm text-gray-500 mt-1">
                            {ligne.description}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="text-right py-4 text-gray-800">
                      {ligne.quantite}
                    </td>
                    <td className="text-right py-4 text-gray-800">
                      {Number(ligne.prix_unitaire).toFixed(2)} €
                    </td>
                    <td className="text-right py-4 text-gray-800">
                      {ligne.taux_tva}%
                    </td>
                    <td className="text-right py-4 font-semibold text-gray-800">
                      {(
                        Number(ligne.quantite) * Number(ligne.prix_unitaire)
                      ).toFixed(2)}{" "}
                      €
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totaux */}
          <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
            <div className="space-y-2 max-w-sm ml-auto">
              <div className="flex justify-between text-gray-700">
                <span>Sous-total HT:</span>
                <span className="font-semibold">
                  {Number(facture.sous_total).toFixed(2)} €
                </span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>TVA:</span>
                <span className="font-semibold">
                  {Number(facture.montant_tva).toFixed(2)} €
                </span>
              </div>
              <div className="flex justify-between text-xl font-bold border-t-2 border-blue-200 pt-2 text-blue-700">
                <span>Total TTC:</span>
                <span>{Number(facture.montant_total).toFixed(2)} €</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
