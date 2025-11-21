"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Timer } from "@/components/timetracker/Timer";
import { CreateInvoiceDialog } from "@/components/timetracker/CreateInvoiceDialog";
import {
  Plus,
  Briefcase,
  Clock,
  Euro,
  TrendingUp,
  FileText,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

interface Projet {
  id: number;
  nom: string;
  client_nom: string;
  tarif_horaire: number;
  statut: string;
  temps_total_heures: number;
  montant_total: number;
}

interface Session {
  id: number;
  projet_nom: string;
  client_nom: string;
  date_debut: string;
  date_fin: string;
  duree_heures: number;
  montant: number;
  statut: string;
  facturee: boolean;
}

export default function TimeTrackerPage() {
  const [projets, setProjets] = useState<Projet[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedProjet, setSelectedProjet] = useState<Projet | null>(null);
  const [loading, setLoading] = useState(true);
  const [showNewProjet, setShowNewProjet] = useState(false);
  const [showInvoiceDialog, setShowInvoiceDialog] = useState(false);

  useEffect(() => {
    loadProjets();
    loadSessions();
  }, []);

  const loadProjets = async () => {
    try {
      const response = await fetch("/api/projets?statut=actif");
      if (response.ok) {
        const data = await response.json();
        setProjets(data);
        if (data.length > 0 && !selectedProjet) {
          setSelectedProjet(data[0]);
        }
      }
    } catch (error) {
      console.error("Erreur lors du chargement des projets:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadSessions = async () => {
    try {
      const response = await fetch("/api/sessions");
      if (response.ok) {
        const data = await response.json();
        setSessions(data.filter((s: Session) => s.statut === "terminee"));
      }
    } catch (error) {
      console.error("Erreur lors du chargement des sessions:", error);
    }
  };

  const handleSessionUpdate = () => {
    loadProjets();
    loadSessions();
  };

  const formatDuration = (hours: number): string => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  };

  const getSessionsNonFacturees = () => {
    return sessions.filter((s) => !s.facturee);
  };

  const getTotalNonFacture = () => {
    return getSessionsNonFacturees().reduce((sum, s) => sum + s.montant, 0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Clock className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Suivi du Temps</h1>
          <p className="text-gray-600 mt-1">
            Chronométrez votre temps de travail et facturez vos clients
          </p>
        </div>
        <Button
          onClick={() => setShowNewProjet(true)}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Nouveau Projet
        </Button>
      </div>

      {/* Statistiques globales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Projets actifs</p>
                <p className="text-2xl font-bold">{projets.length}</p>
              </div>
              <Briefcase className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Sessions totales</p>
                <p className="text-2xl font-bold">{sessions.length}</p>
              </div>
              <Clock className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">À facturer</p>
                <p className="text-2xl font-bold">
                  {getTotalNonFacture().toFixed(2)}€
                </p>
              </div>
              <Euro className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Non facturées</p>
                <p className="text-2xl font-bold">
                  {getSessionsNonFacturees().length}
                </p>
              </div>
              <FileText className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sélection du projet et chronomètre */}
        <div className="lg:col-span-1 space-y-4">
          {/* Liste des projets */}
          <Card>
            <CardHeader>
              <CardTitle>Projets actifs</CardTitle>
              <CardDescription>
                Sélectionnez un projet pour démarrer le chronomètre
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {projets.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  Aucun projet actif. Créez-en un pour commencer.
                </p>
              ) : (
                projets.map((projet) => (
                  <div
                    key={projet.id}
                    onClick={() => setSelectedProjet(projet)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedProjet?.id === projet.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-semibold text-gray-900">
                      {projet.nom}
                    </div>
                    <div className="text-sm text-gray-600">
                      {projet.client_nom}
                    </div>
                    <div className="flex justify-between items-center mt-2 text-sm">
                      <span className="text-gray-500">
                        {projet.tarif_horaire}€/h
                      </span>
                      <span className="font-semibold text-blue-600">
                        {formatDuration(projet.temps_total_heures || 0)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Chronomètre */}
          {selectedProjet && (
            <Timer
              projetId={selectedProjet.id}
              projetNom={selectedProjet.nom}
              tarifHoraire={selectedProjet.tarif_horaire}
              onSessionUpdate={handleSessionUpdate}
            />
          )}
        </div>

        {/* Historique des sessions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Historique des sessions</CardTitle>
              <CardDescription>
                Dernières sessions de travail enregistrées
              </CardDescription>
            </CardHeader>
            <CardContent>
              {sessions.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  Aucune session enregistrée. Démarrez le chronomètre pour
                  commencer.
                </p>
              ) : (
                <div className="space-y-3">
                  {sessions.slice(0, 10).map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">
                          {session.projet_nom}
                        </div>
                        <div className="text-sm text-gray-600">
                          {session.client_nom}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {formatDistanceToNow(new Date(session.date_debut), {
                            addSuffix: true,
                            locale: fr,
                          })}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">
                          {formatDuration(session.duree_heures)}
                        </div>
                        <div className="text-sm text-green-600 font-semibold">
                          {session.montant.toFixed(2)}€
                        </div>
                        {session.facturee ? (
                          <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-800">
                            Facturée
                          </span>
                        ) : (
                          <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-orange-100 text-orange-800">
                            À facturer
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Bouton facturer */}
              {getSessionsNonFacturees().length > 0 && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {getSessionsNonFacturees().length} session(s) à facturer
                      </p>
                      <p className="text-sm text-gray-600">
                        Total : {getTotalNonFacture().toFixed(2)}€
                      </p>
                    </div>
                    <Button
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => setShowInvoiceDialog(true)}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Créer une facture
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialog de création de facture */}
      <CreateInvoiceDialog
        sessions={getSessionsNonFacturees()}
        open={showInvoiceDialog}
        onOpenChange={setShowInvoiceDialog}
        onSuccess={handleSessionUpdate}
      />
    </div>
  );
}
