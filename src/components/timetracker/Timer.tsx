"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Play, Pause, Square, Clock } from "lucide-react";

interface TimerProps {
  projetId: number;
  projetNom: string;
  tarifHoraire: number;
  onSessionUpdate?: () => void;
}

export function Timer({
  projetId,
  projetNom,
  tarifHoraire,
  onSessionUpdate,
}: TimerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Charger la session active au montage
  useEffect(() => {
    loadActiveSession();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [projetId]);

  // Mise à jour du chronomètre
  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, isPaused]);

  const loadActiveSession = async () => {
    try {
      const response = await fetch(`/api/sessions/active/${projetId}`);
      if (response.ok) {
        const data = await response.json();
        if (data && data.id) {
          setSessionId(data.id);
          setElapsedTime(data.duree_reelle_secondes || 0);
          setIsRunning(true);
          setIsPaused(data.statut === "en_pause");
        }
      }
    } catch (error) {
      console.error("Erreur lors du chargement de la session:", error);
    }
  };

  const handleStart = async () => {
    try {
      const response = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projet_id: projetId }),
      });

      if (response.ok) {
        const data = await response.json();
        setSessionId(data.id);
        setIsRunning(true);
        setIsPaused(false);
        setElapsedTime(0);
        onSessionUpdate?.();
      }
    } catch (error) {
      console.error("Erreur lors du démarrage:", error);
    }
  };

  const handlePause = async () => {
    if (!sessionId) return;

    try {
      const response = await fetch(`/api/sessions/${sessionId}/pause`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ raison: "Pause manuelle" }),
      });

      if (response.ok) {
        setIsPaused(true);
        onSessionUpdate?.();
      }
    } catch (error) {
      console.error("Erreur lors de la pause:", error);
    }
  };

  const handleResume = async () => {
    if (!sessionId) return;

    try {
      const response = await fetch(`/api/sessions/${sessionId}/resume`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setIsPaused(false);
        onSessionUpdate?.();
      }
    } catch (error) {
      console.error("Erreur lors de la reprise:", error);
    }
  };

  const handleStop = async () => {
    if (!sessionId) return;

    try {
      const response = await fetch(`/api/sessions/${sessionId}/stop`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: "" }),
      });

      if (response.ok) {
        setIsRunning(false);
        setIsPaused(false);
        setSessionId(null);
        setElapsedTime(0);
        onSessionUpdate?.();
      }
    } catch (error) {
      console.error("Erreur lors de l'arrêt:", error);
    }
  };

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const calculateAmount = (): string => {
    const hours = elapsedTime / 3600;
    const amount = hours * Number(tarifHoraire);
    return amount.toFixed(2);
  };

  return (
    <Card className="w-full shadow-lg border-primary/20">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Chronomètre
        </CardTitle>
        <CardDescription>{projetNom}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        {/* Affichage du temps avec design amélioré */}
        <div className="text-center">
          <div
            className={`text-6xl font-mono font-bold transition-colors ${
              isPaused
                ? "text-orange-500"
                : isRunning
                ? "text-green-500 animate-pulse"
                : "text-muted-foreground"
            }`}
          >
            {formatTime(elapsedTime)}
          </div>
          <div className="mt-3 p-3 bg-accent rounded-lg text-sm">
            <span className="text-muted-foreground">
              {(elapsedTime / 3600).toFixed(2)} heures ×{" "}
              {Number(tarifHoraire).toFixed(2)}€/h ={" "}
            </span>
            <span className="font-bold text-primary text-lg">
              {calculateAmount()}€
            </span>
          </div>
        </div>

        {/* Boutons de contrôle */}
        <div className="flex justify-center gap-3">
          {!isRunning && (
            <Button
              onClick={handleStart}
              size="lg"
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transition-all"
            >
              <Play className="h-5 w-5 mr-2" />
              Démarrer
            </Button>
          )}

          {isRunning && !isPaused && (
            <>
              <Button
                onClick={handlePause}
                size="lg"
                variant="outline"
                className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-950/20 shadow-md hover:shadow-lg transition-all"
              >
                <Pause className="h-5 w-5 mr-2" />
                Pause
              </Button>
              <Button
                onClick={handleStop}
                size="lg"
                variant="outline"
                className="border-2 border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 shadow-md hover:shadow-lg transition-all"
              >
                <Square className="h-5 w-5 mr-2" />
                Stop
              </Button>
            </>
          )}

          {isRunning && isPaused && (
            <>
              <Button
                onClick={handleResume}
                size="lg"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transition-all"
              >
                <Play className="h-5 w-5 mr-2" />
                Reprendre
              </Button>
              <Button
                onClick={handleStop}
                size="lg"
                variant="outline"
                className="border-2 border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 shadow-md hover:shadow-lg transition-all"
              >
                <Square className="h-5 w-5 mr-2" />
                Stop
              </Button>
            </>
          )}
        </div>

        {/* Statut */}
        <div className="text-center text-sm">
          {isPaused && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-800">
              En pause
            </span>
          )}
          {isRunning && !isPaused && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800">
              En cours
            </span>
          )}
          {!isRunning && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-800">
              Arrêté
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
