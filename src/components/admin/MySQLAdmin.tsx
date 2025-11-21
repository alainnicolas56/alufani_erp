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
import { Separator } from "@/components/ui/separator";
import {
  Database,
  Server,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Play,
  Users,
  Package,
  FileText,
} from "lucide-react";
import { toast } from "sonner";

interface DatabaseStatus {
  status: "ready" | "needs_init" | "error";
  structure: {
    exists: boolean;
    tables: string[];
    missing: string[];
  };
  stats: {
    clients: number;
    articles: number;
    factures: number;
    version: string;
  };
}

export default function MySQLAdmin() {
  const [status, setStatus] = useState<DatabaseStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitializing, setIsInitializing] = useState(false);

  useEffect(() => {
    checkDatabaseStatus();
  }, []);

  const checkDatabaseStatus = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/database");
      if (response.ok) {
        const data = await response.json();
        setStatus(data);
      } else {
        toast.error("Erreur lors de la vérification de la base de données");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Impossible de se connecter à la base de données");
    } finally {
      setIsLoading(false);
    }
  };

  const initializeDatabase = async () => {
    setIsInitializing(true);
    try {
      const response = await fetch("/api/database", {
        method: "POST",
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message);
        await checkDatabaseStatus(); // Recharger le statut
      } else {
        const error = await response.json();
        toast.error(error.error || "Erreur lors de l'initialisation");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de l'initialisation de la base de données");
    } finally {
      setIsInitializing(false);
    }
  };

  const getStatusIcon = () => {
    if (!status) return <Database className="h-6 w-6 text-gray-400" />;

    switch (status.status) {
      case "ready":
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case "needs_init":
        return <AlertTriangle className="h-6 w-6 text-yellow-500" />;
      default:
        return <XCircle className="h-6 w-6 text-red-500" />;
    }
  };

  const getStatusBadge = () => {
    if (!status) return <Badge variant="secondary">Vérification...</Badge>;

    switch (status.status) {
      case "ready":
        return (
          <Badge
            variant="default"
            className="bg-green-500"
          >
            Prête
          </Badge>
        );
      case "needs_init":
        return (
          <Badge
            variant="outline"
            className="border-yellow-500 text-yellow-600"
          >
            Initialisation requise
          </Badge>
        );
      default:
        return <Badge variant="destructive">Erreur</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Administration MySQL
            </h1>
            <p className="text-muted-foreground">
              Gestion de la base de données MySQL
            </p>
          </div>
        </div>

        <Card>
          <CardContent className="flex items-center justify-center p-8">
            <div className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5 animate-spin" />
              <span>Vérification de la base de données...</span>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Administration MySQL
          </h1>
          <p className="text-muted-foreground">
            Gestion et configuration de la base de données MySQL
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={checkDatabaseStatus}
            disabled={isLoading}
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
            />
            Actualiser
          </Button>
          {status?.status === "needs_init" && (
            <Button
              onClick={initializeDatabase}
              disabled={isInitializing}
            >
              {isInitializing ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Initialisation...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Initialiser la DB
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Statut de la base de données */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {getStatusIcon()}
            Statut de la base de données
          </CardTitle>
          <CardDescription>
            État actuel de la connexion et de la structure MySQL
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium">État:</span>
            {getStatusBadge()}
          </div>

          {status && (
            <>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Version MySQL
                  </p>
                  <p className="text-lg font-mono">{status.stats.version}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Tables détectées
                  </p>
                  <p className="text-lg">{status.structure.tables.length}</p>
                </div>
              </div>

              {status.structure.missing.length > 0 && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-medium text-yellow-800 mb-2">
                    Tables manquantes:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {status.structure.missing.map((table) => (
                      <Badge
                        key={table}
                        variant="outline"
                        className="border-yellow-500 text-yellow-700"
                      >
                        {table}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {status.structure.exists && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">
                    Tables existantes:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {status.structure.tables.map((table) => (
                      <Badge
                        key={table}
                        variant="outline"
                        className="border-green-500 text-green-700"
                      >
                        {table}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Statistiques des données */}
      {status?.status === "ready" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{status.stats.clients}</div>
              <p className="text-xs text-muted-foreground">
                clients enregistrés
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Articles</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{status.stats.articles}</div>
              <p className="text-xs text-muted-foreground">
                articles dans le catalogue
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Factures</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{status.stats.factures}</div>
              <p className="text-xs text-muted-foreground">factures créées</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Configuration MySQL */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-5 w-5" />
            Configuration MySQL
          </CardTitle>
          <CardDescription>
            Paramètres de connexion à la base de données
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-600">Hôte</p>
              <p className="font-mono">
                {process.env.MYSQL_HOST || "localhost"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Port</p>
              <p className="font-mono">{process.env.MYSQL_PORT || "3306"}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">
                Base de données
              </p>
              <p className="font-mono">
                {process.env.MYSQL_DATABASE || "alufani_erp"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Utilisateur</p>
              <p className="font-mono">
                {process.env.MYSQL_USERNAME || "root"}
              </p>
            </div>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">
              Instructions de configuration:
            </h4>
            <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
              <li>Installez MySQL Server sur votre machine</li>
              <li>Créez une base de données nommée "alufani_erp"</li>
              <li>Modifiez les paramètres dans le fichier .env.local</li>
              <li>Cliquez sur "Initialiser la DB" pour créer les tables</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
