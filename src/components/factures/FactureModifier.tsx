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
import { ArrowLeft, Save, FileText } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Facture } from "@/types/database";

interface FactureModifierProps {
  factureId: string;
}

export default function FactureModifier({ factureId }: FactureModifierProps) {
  const router = useRouter();
  const [facture, setFacture] = useState<Facture | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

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

  const sauvegarder = async () => {
    if (!facture) return;

    try {
      setIsSaving(true);

      const response = await fetch(`/api/factures/${factureId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(facture),
      });

      if (response.ok) {
        toast.success("Facture modifiée avec succès");
        router.push(`/dashboard/factures/${factureId}`);
      } else {
        toast.error("Erreur lors de la modification");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la modification");
    } finally {
      setIsSaving(false);
    }
  };

  // Fonction pour convertir une date en string pour les inputs
  const formatDateForInput = (
    date: Date | string | null | undefined
  ): string => {
    if (!date) return "";
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return dateObj.toISOString().split("T")[0];
  };

  // Fonction pour convertir un string en Date
  const parseInputDate = (dateString: string): Date => {
    return new Date(dateString);
  };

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
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-lg p-6">
              <div className="animate-pulse space-y-6">
                <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="h-10 bg-gray-200 rounded"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="h-10 bg-gray-200 rounded"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!facture) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg">
          <div className="px-6 py-8">
            <h1 className="text-3xl font-bold text-white">
              Facture non trouvée
            </h1>
            <p className="text-blue-100 mt-1">
              Cette facture n'existe pas ou a été supprimée
            </p>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-6">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-lg text-gray-600 mb-2">
                    Facture introuvable
                  </p>
                  <p className="text-gray-500">
                    La facture que vous recherchez n'existe pas ou a été
                    supprimée.
                  </p>
                </div>
                <Link href="/dashboard/factures">
                  <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Retour aux factures
                  </Button>
                </Link>
              </CardContent>
            </Card>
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
            <div className="flex items-center space-x-4">
              <Link href={`/dashboard/factures/${factureId}`}>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Modifier la facture
                </h1>
                <p className="text-blue-100 mt-1">{facture.numero_facture}</p>
              </div>
            </div>

            <Button
              onClick={sauvegarder}
              disabled={isSaving}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
            >
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? "Sauvegarde..." : "Sauvegarder"}
            </Button>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="flex items-center text-gray-800">
                <FileText className="h-5 w-5 mr-2 text-blue-500" />
                Informations de la facture
              </CardTitle>
              <CardDescription className="text-gray-600">
                Modifiez les informations de la facture
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="numero_facture"
                    className="text-sm font-medium text-gray-700"
                  >
                    Numéro de facture
                  </Label>
                  <Input
                    id="numero_facture"
                    value={facture.numero_facture}
                    onChange={(e) =>
                      setFacture({ ...facture, numero_facture: e.target.value })
                    }
                    disabled
                    className="bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="statut"
                    className="text-sm font-medium text-gray-700"
                  >
                    Statut
                  </Label>
                  <select
                    id="statut"
                    value={facture.statut}
                    onChange={(e) =>
                      setFacture({
                        ...facture,
                        statut: e.target.value as
                          | "brouillon"
                          | "envoyee"
                          | "payee"
                          | "annulee",
                      })
                    }
                    className="w-full p-3 border border-gray-200 rounded-lg bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                  >
                    <option value="brouillon">Brouillon</option>
                    <option value="envoyee">Envoyée</option>
                    <option value="payee">Payée</option>
                    <option value="annulee">Annulée</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="date_facture"
                    className="text-sm font-medium text-gray-700"
                  >
                    Date de facture
                  </Label>
                  <Input
                    id="date_facture"
                    type="date"
                    value={formatDateForInput(facture.date_facture)}
                    onChange={(e) =>
                      setFacture({
                        ...facture,
                        date_facture: parseInputDate(e.target.value),
                      })
                    }
                    className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="date_echeance"
                    className="text-sm font-medium text-gray-700"
                  >
                    Date d'échéance
                  </Label>
                  <Input
                    id="date_echeance"
                    type="date"
                    value={formatDateForInput(facture.date_echeance)}
                    onChange={(e) =>
                      setFacture({
                        ...facture,
                        date_echeance: e.target.value
                          ? parseInputDate(e.target.value)
                          : undefined,
                      })
                    }
                    className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="notes"
                  className="text-sm font-medium text-gray-700"
                >
                  Notes
                </Label>
                <textarea
                  id="notes"
                  value={facture.notes || ""}
                  onChange={(e) =>
                    setFacture({ ...facture, notes: e.target.value })
                  }
                  className="w-full p-3 border border-gray-200 rounded-lg bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 h-32 resize-none"
                  placeholder="Notes sur la facture..."
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
