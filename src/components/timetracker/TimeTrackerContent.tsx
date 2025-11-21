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
  FileText,
  TrendingUp,
  Activity,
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

export default function TimeTrackerContent() {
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

  const formatDuration = (hours: number | string): string => {
    const numHours = Number(hours) || 0;
    const h = Math.floor(numHours);
    const m = Math.round((numHours - h) * 60);
    return `${h}h ${m}m`;
  };

  const getSessionsNonFacturees = () => {
    return sessions.filter((s) => !s.facturee);
  };

  const getTotalNonFacture = (): number => {
    return getSessionsNonFacturees().reduce(
      (sum, s) => sum + Number(s.montant || 0),
      0
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Clock className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête avec gradient */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-primary/20">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Suivi du Temps
          </h1>
          <p className="text-muted-foreground mt-1">
            Chronométrez votre temps de travail et facturez vos clients
          </p>
        </div>
        <Button
          onClick={() => setShowNewProjet(true)}
          className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all"
        >
          <Plus className="h-4 w-4" />
          Nouveau Projet
        </Button>
      </div>

      {/* Statistiques globales avec design amélioré */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow bg-gradient-to-br from-blue-50/50 to-white dark:from-blue-950/20 dark:to-background">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Projets actifs
                </p>
                <p className="text-3xl font-bold text-blue-600">
                  {projets.length}
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow bg-gradient-to-br from-green-50/50 to-white dark:from-green-950/20 dark:to-background">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Sessions totales
                </p>
                <p className="text-3xl font-bold text-green-600">
                  {sessions.length}
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow bg-gradient-to-br from-orange-50/50 to-white dark:from-orange-950/20 dark:to-background">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  À facturer
                </p>
                <p className="text-3xl font-bold text-orange-600">
                  {getTotalNonFacture().toFixed(2)}€
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <Euro className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow bg-gradient-to-br from-purple-50/50 to-white dark:from-purple-950/20 dark:to-background">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Non facturées
                </p>
                <p className="text-3xl font-bold text-purple-600">
                  {getSessionsNonFacturees().length}
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sélection du projet et chronomètre */}
        <div className="lg:col-span-1 space-y-4">
          {/* Liste des projets */}
          <Card className="shadow-lg border-primary/20">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Projets actifs
              </CardTitle>
              <CardDescription>
                Sélectionnez un projet pour démarrer le chronomètre
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 pt-4">
              {projets.length === 0 ? (
                <div className="text-center py-8">
                  <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-muted-foreground">
                    Aucun projet actif. Créez-en un pour commencer.
                  </p>
                </div>
              ) : (
                projets.map((projet) => (
                  <div
                    key={projet.id}
                    onClick={() => setSelectedProjet(projet)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-[1.02] ${
                      selectedProjet?.id === projet.id
                        ? "border-primary bg-primary/10 shadow-md"
                        : "border-border hover:border-primary/50 hover:bg-accent"
                    }`}
                  >
                    <div className="font-semibold text-foreground">
                      {projet.nom}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {projet.client_nom}
                    </div>
                    <div className="flex justify-between items-center mt-2 text-sm">
                      <span className="text-muted-foreground font-medium">
                        {projet.tarif_horaire}€/h
                      </span>
                      <span className="font-semibold text-primary">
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
          <Card className="shadow-lg border-primary/20">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Historique des sessions
              </CardTitle>
              <CardDescription>
                Dernières sessions de travail enregistrées
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              {sessions.length === 0 ? (
                <div className="text-center py-12">
                  <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">
                    Aucune session enregistrée. Démarrez le chronomètre pour
                    commencer.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {sessions.slice(0, 10).map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-accent transition-all hover:shadow-md"
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-foreground">
                          {session.projet_nom}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {session.client_nom}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDistanceToNow(new Date(session.date_debut), {
                            addSuffix: true,
                            locale: fr,
                          })}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground">
                          {formatDuration(session.duree_heures)}
                        </div>
                        <div className="text-sm text-green-600 font-semibold">
                          {Number(session.montant).toFixed(2)}€
                        </div>
                        {session.facturee ? (
                          <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                            Facturée
                          </span>
                        ) : (
                          <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400">
                            À facturer
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Bouton facturer avec design amélioré */}
              {getSessionsNonFacturees().length > 0 && (
                <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border-2 border-primary/30 shadow-md">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <p className="font-semibold text-foreground flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        {getSessionsNonFacturees().length} session(s) à facturer
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Total :{" "}
                        <span className="font-bold text-primary">
                          {getTotalNonFacture().toFixed(2)}€
                        </span>
                      </p>
                    </div>
                    <Button
                      className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all"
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
