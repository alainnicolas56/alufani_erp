"use client";

import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ColorThemeSelector } from "@/components/ui/color-theme-selector";
import { useColorTheme } from "@/hooks/use-color-theme";
import {
  AlertCircle,
  CheckCircle,
  Info,
  Star,
  Heart,
  Settings,
  Users,
  Package,
  FileText,
  BarChart3,
  DollarSign,
} from "lucide-react";

export default function ColorDemoPage() {
  const { colorTheme } = useColorTheme();

  return (
    <DashboardLayout>
      <div className="main-content space-y-8">
        {/* En-tête */}
        <div className="page-header space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-primary">
                Démonstration des couleurs
              </h1>
              <p className="text-muted-foreground text-lg">
                Testez les différents thèmes de couleur de l'application
              </p>
            </div>
            <ColorThemeSelector />
          </div>
          <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-sm text-primary">
              <strong>Thème actuel :</strong> {colorTheme} - Changez de thème
              pour voir l'effet sur tous les composants ci-dessous, y compris
              les fonds colorés !
            </p>
          </div>
        </div>

        {/* Démonstration des fonds colorés */}
        <Card className="themed-card">
          <CardHeader>
            <CardTitle>🎨 Fonds colorés dynamiques</CardTitle>
            <CardDescription>
              Les fonds de l'application changent automatiquement selon le thème
              sélectionné
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold">Arrière-plan principal</h4>
                <div className="h-24 rounded-lg bg-background border-2 border-primary/20 flex items-center justify-center">
                  <span className="text-foreground font-medium">
                    Fond de l'application (--background)
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Cartes et contenus</h4>
                <div className="h-24 rounded-lg bg-card border-2 border-primary/20 flex items-center justify-center">
                  <span className="text-card-foreground font-medium">
                    Fond des cartes (--card)
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="font-semibold mb-2">💡 Comment ça fonctionne</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>
                  • <strong>Mode clair :</strong> Fonds très clairs avec une
                  teinte de la couleur du thème (97% de luminosité)
                </li>
                <li>
                  • <strong>Mode sombre :</strong> Fonds très sombres avec une
                  teinte de la couleur du thème (8% de luminosité)
                </li>
                <li>
                  • <strong>Cartes :</strong> Légèrement plus claires/sombres
                  que le fond principal pour créer de la profondeur
                </li>
                <li>
                  • <strong>Sidebar :</strong> Fond coordonné avec une teinte
                  intermédiaire
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Démonstration de l'alignement et des ombres */}
        <Card className="themed-card">
          <CardHeader>
            <CardTitle>📐 Alignement et ombres</CardTitle>
            <CardDescription>
              Démonstration des améliorations d'alignement et des effets d'ombre
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold">Ombre de navigation</h4>
                <div className="h-16 rounded-lg bg-card border border-border navbar-shadow flex items-center justify-center">
                  <span className="text-card-foreground font-medium">
                    Style de l'en-tête (.navbar-shadow)
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Ombre de sidebar</h4>
                <div className="h-16 rounded-lg bg-sidebar-background border border-border sidebar-shadow flex items-center justify-center">
                  <span className="text-sidebar-foreground font-medium">
                    Style de la sidebar (.sidebar-shadow)
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="font-semibold mb-2">✨ Améliorations apportées</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>
                  • <strong>Alignement parfait :</strong> Header et sidebar ont
                  exactement la même hauteur (64px)
                </li>
                <li>
                  • <strong>Logo centré :</strong> Le logo est parfaitement
                  aligné verticalement dans son conteneur
                </li>
                <li>
                  • <strong>Ombres cohérentes :</strong> Ombres douces et
                  coordonnées pour la profondeur
                </li>
                <li>
                  • <strong>Bordures alignées :</strong> Les bordures de
                  l'header et de la sidebar sont parfaitement alignées
                </li>
                <li>
                  • <strong>Mode sombre adapté :</strong> Ombres plus subtiles
                  mais visibles en mode sombre
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Boutons de test */}
        <Card className="themed-card">
          <CardHeader>
            <CardTitle>Boutons</CardTitle>
            <CardDescription>
              Différents styles de boutons avec les couleurs du thème
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button>Bouton principal</Button>
              <Button variant="secondary">Bouton secondaire</Button>
              <Button variant="outline">Bouton contour</Button>
              <Button variant="ghost">Bouton fantôme</Button>
              <Button variant="destructive">Bouton destructeur</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="lg">Grand bouton</Button>
              <Button size="default">Bouton normal</Button>
              <Button size="sm">Petit bouton</Button>
              <Button size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Badges et indicateurs */}
        <Card className="themed-card">
          <CardHeader>
            <CardTitle>Badges et indicateurs</CardTitle>
            <CardDescription>
              Éléments visuels utilisant les couleurs du thème
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Badge>Badge par défaut</Badge>
              <Badge variant="secondary">Badge secondaire</Badge>
              <Badge variant="outline">Badge contour</Badge>
              <Badge variant="destructive">Badge destructeur</Badge>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Succès</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <span>Erreur</span>
              </div>
              <div className="flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                <span>Information</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cartes avec couleurs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="themed-card">
            <CardHeader className="bg-primary/5">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Clients
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary">2,847</div>
              <p className="text-muted-foreground">Clients actifs</p>
            </CardContent>
          </Card>

          <Card className="themed-card">
            <CardHeader className="bg-primary/5">
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Produits
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary">1,234</div>
              <p className="text-muted-foreground">En stock</p>
            </CardContent>
          </Card>

          <Card className="themed-card">
            <CardHeader className="bg-primary/5">
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Factures
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary">856</div>
              <p className="text-muted-foreground">Ce mois-ci</p>
            </CardContent>
          </Card>
        </div>

        {/* Gradients et effets */}
        <Card className="themed-card">
          <CardHeader>
            <CardTitle>Gradients et effets visuels</CardTitle>
            <CardDescription>
              Effets utilisant les couleurs du thème actuel
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-32 rounded-lg bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center">
                <span className="text-primary font-semibold">
                  Gradient horizontal
                </span>
              </div>
              <div className="h-32 rounded-lg bg-gradient-to-b from-primary to-primary/50 flex items-center justify-center">
                <span className="text-primary-foreground font-semibold">
                  Gradient vertical
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1 p-4 rounded-lg border-l-4 border-primary bg-primary/5">
                <h4 className="font-semibold text-primary">
                  Information importante
                </h4>
                <p className="text-sm text-muted-foreground">
                  Ceci est un exemple de contenu avec la couleur du thème.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions et interactions */}
        <Card className="themed-card">
          <CardHeader>
            <CardTitle>Éléments interactifs</CardTitle>
            <CardDescription>
              Boutons et actions avec focus et hover
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button className="h-16 flex-col gap-2">
                <Star className="h-5 w-5" />
                Favoris
              </Button>
              <Button
                className="h-16 flex-col gap-2"
                variant="outline"
              >
                <Heart className="h-5 w-5" />
                J'aime
              </Button>
              <Button
                className="h-16 flex-col gap-2"
                variant="secondary"
              >
                <BarChart3 className="h-5 w-5" />
                Graphiques
              </Button>
              <Button
                className="h-16 flex-col gap-2"
                variant="ghost"
              >
                <DollarSign className="h-5 w-5" />
                Finances
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
