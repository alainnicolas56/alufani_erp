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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Settings,
  Building,
  User,
  Bell,
  Shield,
  Palette,
  Mail,
  Phone,
  MapPin,
  Save,
  Trash2,
  Scale,
  FileText,
  ExternalLink,
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ColorThemeSelector } from "@/components/ui/color-theme-selector";
import Link from "next/link";

export default function ParametresOverview() {
  const [notifications, setNotifications] = useState({
    email: true,
    commandes: true,
    stock: true,
    factures: false,
  });

  const [theme, setTheme] = useState("system");

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
          Paramètres
        </h1>
        <p className="text-orange-600 dark:text-orange-400 text-lg">
          Configurez votre plateforme ERP selon vos besoins
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Sidebar de navigation */}
        <div className="lg:col-span-1">
          <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-orange-900 dark:text-orange-100">
                Sections
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-between border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                asChild
              >
                <Link href="/dashboard/parametres/societe">
                  <div className="flex items-center">
                    <Building className="h-4 w-4 mr-2" />
                    Informations société
                  </div>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-between border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                asChild
              >
                <Link href="/dashboard/parametres/conditions">
                  <div className="flex items-center">
                    <Scale className="h-4 w-4 mr-2" />
                    Conditions générales
                  </div>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </Button>
              <Separator className="my-2" />
              <Button
                variant="outline"
                className="w-full justify-start border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
              >
                <User className="h-4 w-4 mr-2" />
                Profil utilisateur
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
              >
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
              >
                <Shield className="h-4 w-4 mr-2" />
                Sécurité
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
              >
                <Palette className="h-4 w-4 mr-2" />
                Apparence
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contenu principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informations entreprise */}
          <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    Informations entreprise
                  </CardTitle>
                  <CardDescription className="text-orange-600 dark:text-orange-400">
                    Configurez les informations de votre entreprise
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-orange-200 text-orange-600 hover:bg-orange-50"
                  asChild
                >
                  <Link href="/dashboard/parametres/societe">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Page dédiée
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nom-entreprise">Nom de l'entreprise</Label>
                  <Input
                    id="nom-entreprise"
                    defaultValue="ALUFANI ERP Solutions"
                    className="border-orange-200 dark:border-orange-800"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="siret">Numéro BCE</Label>
                  <Input
                    id="siret"
                    defaultValue="BE0613930222"
                    className="border-orange-200 dark:border-orange-800"
                    placeholder="BE suivi de 10 chiffres"
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ville">Ville</Label>
                  <Input
                    id="ville"
                    defaultValue="Erquelinnes, Belgium"
                    className="border-orange-200 dark:border-orange-800"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="code-postal">Code postal</Label>
                  <Input
                    id="code-postal"
                    defaultValue="6560"
                    className="border-orange-200 dark:border-orange-800"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adresse">Adresse</Label>
                  <Textarea
                    id="adresse"
                    defaultValue="Rue de Bouttignies, 19A"
                    className="border-orange-200 dark:border-orange-800"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tva">Numéro TVA</Label>
                  <Input
                    id="tva"
                    defaultValue="BE0613930222"
                    className="border-orange-200 dark:border-orange-800"
                    placeholder="BE suivi de 10 chiffres"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="telephone">Téléphone</Label>
                  <Input
                    id="telephone"
                    defaultValue="+32 497 25 69 53"
                    className="border-orange-200 dark:border-orange-800"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email-entreprise">Email</Label>
                  <Input
                    id="email-entreprise"
                    defaultValue="contact@alufani.com"
                    className="border-orange-200 dark:border-orange-800"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white">
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Informations légales belges */}
          <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Informations légales (Belgique)
              </CardTitle>
              <CardDescription className="text-orange-600 dark:text-orange-400">
                Conformité aux obligations légales belges
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="forme-juridique">Forme juridique</Label>
                  <Select>
                    <SelectTrigger className="border-orange-200 dark:border-orange-800">
                      <SelectValue placeholder="SRL" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="srl">SRL</SelectItem>
                      <SelectItem value="sa">SA</SelectItem>
                      <SelectItem value="asbl">ASBL</SelectItem>
                      <SelectItem value="sci">SCI</SelectItem>
                      <SelectItem value="eirl">
                        Entreprise individuelle
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capital-social">Capital social (€)</Label>
                  <Input
                    id="capital-social"
                    defaultValue="8,000"
                    className="border-orange-200 dark:border-orange-800"
                    placeholder="Montant en euros"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-1">
                <div className="space-y-2">
                  <Label htmlFor="tribunal">Tribunal de commerce</Label>
                  <Input
                    id="tribunal"
                    defaultValue="Tribunal de l'entreprise de Charleroi"
                    className="border-orange-200 dark:border-orange-800"
                  />
                </div>
              </div>

              <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">
                  Rappel légal
                </h4>
                <p className="text-sm text-orange-700 dark:text-orange-300">
                  En Belgique, le numéro TVA (commençant par "BE") est
                  obligatoire pour toutes les entreprises soumises à la TVA.{" "}
                  <br /> Le numéro BCE (Banque-Carrefour des Entreprises)
                  identifie de manière unique votre entreprise.
                </p>
              </div>

              <div className="flex justify-end">
                <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white">
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Préférences de notification
              </CardTitle>
              <CardDescription className="text-orange-600 dark:text-orange-400">
                Choisissez comment vous souhaitez être notifié
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Notifications par email</Label>
                  <p className="text-sm text-orange-600 dark:text-orange-400">
                    Recevoir les notifications importantes par email
                  </p>
                </div>
                <Switch
                  checked={notifications.email}
                  onCheckedChange={(checked) =>
                    setNotifications((prev) => ({ ...prev, email: checked }))
                  }
                />
              </div>

              <Separator className="bg-orange-200 dark:bg-orange-800" />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Nouvelles commandes</Label>
                  <p className="text-sm text-orange-600 dark:text-orange-400">
                    Être notifié des nouvelles commandes
                  </p>
                </div>
                <Switch
                  checked={notifications.commandes}
                  onCheckedChange={(checked) =>
                    setNotifications((prev) => ({
                      ...prev,
                      commandes: checked,
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Alertes de stock</Label>
                  <p className="text-sm text-orange-600 dark:text-orange-400">
                    Être notifié des stocks faibles
                  </p>
                </div>
                <Switch
                  checked={notifications.stock}
                  onCheckedChange={(checked) =>
                    setNotifications((prev) => ({ ...prev, stock: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Échéances de factures</Label>
                  <p className="text-sm text-orange-600 dark:text-orange-400">
                    Être notifié des factures échues
                  </p>
                </div>
                <Switch
                  checked={notifications.factures}
                  onCheckedChange={(checked) =>
                    setNotifications((prev) => ({ ...prev, factures: checked }))
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Apparence */}
          <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Apparence
              </CardTitle>
              <CardDescription className="text-orange-600 dark:text-orange-400">
                Personnalisez l'apparence de votre interface
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="theme">Thème</Label>
                <Select
                  value={theme}
                  onValueChange={setTheme}
                >
                  <SelectTrigger className="border-orange-200 dark:border-orange-800">
                    <SelectValue placeholder="Sélectionner un thème" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Clair</SelectItem>
                    <SelectItem value="dark">Sombre</SelectItem>
                    <SelectItem value="system">Système</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Couleur du thème</Label>
                <ColorThemeSelector
                  variant="button"
                  className="w-full"
                />
                <p className="text-sm text-orange-600 dark:text-orange-400">
                  Choisissez la couleur principale de votre interface
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Sécurité */}
          <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Sécurité
              </CardTitle>
              <CardDescription className="text-orange-600 dark:text-orange-400">
                Gérez vos paramètres de sécurité
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-orange-200 dark:border-orange-800 rounded-lg">
                <div className="space-y-1">
                  <Label>Authentification à deux facteurs</Label>
                  <p className="text-sm text-orange-600 dark:text-orange-400">
                    Ajoutez une couche de sécurité supplémentaire
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                >
                  Configurer
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 border border-orange-200 dark:border-orange-800 rounded-lg">
                <div className="space-y-1">
                  <Label>Sessions actives</Label>
                  <p className="text-sm text-orange-600 dark:text-orange-400">
                    Gérez vos sessions de connexion
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                >
                  Voir les sessions
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 border border-red-200 dark:border-red-800 rounded-lg bg-red-50 dark:bg-red-950/20">
                <div className="space-y-1">
                  <Label className="text-red-800 dark:text-red-200">
                    Zone de danger
                  </Label>
                  <p className="text-sm text-red-600 dark:text-red-400">
                    Supprimer définitivement votre compte
                  </p>
                </div>
                <Button variant="destructive">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Supprimer le compte
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
