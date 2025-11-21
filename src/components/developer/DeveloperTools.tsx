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
import { Badge } from "@/components/ui/badge";
import { useUserRole } from "@/lib/userRoles";
import {
  Code2,
  Database,
  Settings,
  Bug,
  Zap,
  Shield,
  Monitor,
  RefreshCw,
  Download,
  Upload,
} from "lucide-react";

export function DeveloperTools() {
  const { user, role, permissions, isDeveloper } = useUserRole();
  const [isRefreshing, setIsRefreshing] = useState(false);

  if (!isDeveloper()) {
    return (
      <Card className="p-8 text-center">
        <div className="flex flex-col items-center space-y-4">
          <Shield className="w-16 h-16 text-red-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Accès Développeur Requis
            </h3>
            <p className="text-gray-600">
              Cette section est réservée aux développeurs système.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  const handleSystemRefresh = async () => {
    setIsRefreshing(true);
    // Simule un refresh système
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsRefreshing(false);
  };

  return (
    <div className="space-y-6">
      {/* En-tête Développeur */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-6 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Code2 className="w-6 h-6" />
              Outils de Développement
            </h1>
            <p className="text-emerald-100 mt-1">
              Bienvenue Alain NICOLAS - Accès développeur complet
            </p>
          </div>
          <Badge className="bg-white text-emerald-600 hover:bg-emerald-50">
            {role}
          </Badge>
        </div>
      </div>

      {/* Informations Utilisateur */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            Informations Session
          </CardTitle>
          <CardDescription>
            Détails de la session développeur actuelle
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Email</label>
              <p className="text-sm">
                {user?.primaryEmailAddress?.emailAddress}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Rôle</label>
              <p className="text-sm">{role}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">
                ID Utilisateur
              </label>
              <p className="text-sm font-mono">{user?.id}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">
                Dernière connexion
              </label>
              <p className="text-sm">{user?.lastSignInAt?.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Outils de Débogage */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Bug className="w-4 h-4" />
              Debug Permissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(permissions).map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between items-center text-xs"
                >
                  <span className="font-mono">{key}</span>
                  <Badge
                    variant={value ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {value ? "✓" : "✗"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Database className="w-4 h-4" />
              Base de Données
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Base de données
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
            >
              <Upload className="w-4 h-4 mr-2" />
              Import Données
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
            >
              <Settings className="w-4 h-4 mr-2" />
              Config DB
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4" />
              Actions Système
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={handleSystemRefresh}
              disabled={isRefreshing}
            >
              <RefreshCw
                className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`}
              />
              {isRefreshing ? "Actualisation..." : "Refresh Cache"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
            >
              <Monitor className="w-4 h-4 mr-2" />
              Logs Système
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="w-full"
            >
              <Shield className="w-4 h-4 mr-2" />
              Mode Maintenance
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Console de Développement */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code2 className="w-5 h-5" />
            Console de Développement
          </CardTitle>
          <CardDescription>
            Exécution de commandes système et diagnostics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
            <div className="mb-2">ERP ALUFANI v1.0.0 - Console Développeur</div>
            <div className="mb-2">
              Utilisateur: {user?.primaryEmailAddress?.emailAddress}
            </div>
            <div className="mb-2">Rôle: {role}</div>
            <div className="mb-2">Status: System Ready ✓</div>
            <div className="text-yellow-400">dev@alufani:~$ _</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default DeveloperTools;
