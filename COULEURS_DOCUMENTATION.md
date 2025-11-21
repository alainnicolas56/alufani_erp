# Système de changement de couleur - ALUFANI ERP

## Vue d'ensemble

Le système de changement de couleur permet aux utilisateurs de personnaliser l'apparence de l'application en choisissant parmi plusieurs palettes de couleurs prédéfinies.

## Fonctionnalités

### 🎨 Palettes de couleurs disponibles

- **Bleu** (par défaut) - Couleur corporate professionnelle
- **Vert** - Couleur nature et croissance
- **Violet** - Couleur créativité et innovation
- **Orange** - Couleur énergie et dynamisme
- **Rouge** - Couleur passion et urgence
- **Rose** - Couleur douceur et modernité
- **Indigo** - Couleur profondeur et sérénité
- **Sarcelle** - Couleur fraîcheur et équilibre

### 🌈 Fonds colorés dynamiques

**Nouveauté !** L'application change maintenant automatiquement la couleur de fond selon le thème choisi :

- **Fond principal** : Teinte très claire (97% luminosité) en mode clair, très sombre (8% luminosité) en mode sombre
- **Cartes et contenus** : Légèrement plus claires que le fond pour créer de la profondeur
- **Sidebar** : Fond coordonné avec une teinte intermédiaire
- **En-têtes** : Couleurs harmonisées avec le thème sélectionné

#### Comment ça marche :

1. Sélectionnez un thème de couleur via l'icône palette 🎨
2. **Tout l'interface change instantanément** : fond, cartes, sidebar, boutons
3. Vos préférences sont sauvegardées automatiquement
4. Compatible avec les modes clair et sombre

### 🛠️ Composants principaux

#### `useColorTheme()` Hook

```tsx
import { useColorTheme } from "@/hooks/use-color-theme";

function MonComposant() {
  const { colorTheme, setColorTheme } = useColorTheme();

  return (
    <div>
      <p>Thème actuel: {colorTheme}</p>
      <button onClick={() => setColorTheme("green")}>Changer vers vert</button>
    </div>
  );
}
```

#### `ColorThemeSelector` Composant

```tsx
import { ColorThemeSelector } from "@/components/ui/color-theme-selector";

// Version bouton complet
<ColorThemeSelector variant="button" />

// Version icône minimaliste
<ColorThemeSelector variant="minimal" />
```

## Architecture technique

### Providers

- `ColorThemeProvider` : Gère l'état global des couleurs
- Intégré dans le layout principal avec `ThemeProvider`
- Persistance automatique dans localStorage

### Variables CSS

Chaque thème définit ses propres variables CSS HSL :

- `--primary` : Couleur principale
- `--primary-foreground` : Texte sur fond principal
- `--accent` : Couleur d'accent
- `--ring` : Couleur de focus
- `--chart-*` : Couleurs pour les graphiques

### Classes CSS

- `.theme-blue`, `.theme-green`, etc. : Classes de thème
- Support automatique du mode sombre
- Variables CSS dynamiques

## Test rapide 🚀

1. **Naviguez vers** `/dashboard/demo-couleurs`
2. **Cliquez sur "Couleur du thème"** en haut à droite
3. **Sélectionnez différentes couleurs** et observez :
   - Le fond de l'application change
   - Les cartes s'adaptent automatiquement
   - La sidebar se coordonne
   - Tous les boutons suivent le thème
4. **Basculez entre mode clair/sombre** pour voir les deux variantes
5. **Rechargez la page** : vos préférences sont conservées !

## Utilisation

### Dans l'interface utilisateur

1. **En-tête du dashboard** : Icône palette dans la barre de navigation
2. **Page Paramètres** : Sélecteur complet avec aperçu
3. **Page Démonstration** : `/dashboard/demo-couleurs` pour tester

### Pour les développeurs

```tsx
// Utiliser les couleurs du thème dans vos composants
<div className="bg-primary text-primary-foreground p-4">
  Contenu avec couleur du thème
</div>

// Créer des variantes avec les couleurs du thème
<Button className="bg-primary hover:bg-primary/90">
  Bouton avec couleur du thème
</Button>
```

## Structure des fichiers

```
src/
├── hooks/
│   └── use-color-theme.tsx          # Hook principal
├── components/
│   └── ui/
│       └── color-theme-selector.tsx # Composant sélecteur
├── app/
│   ├── layout.tsx                   # Intégration du provider
│   ├── globals.css                  # Variables CSS des thèmes
│   └── dashboard/
│       ├── demo-couleurs/           # Page de démonstration
│       └── parametres/              # Page de configuration
└── components/
    └── dashboard/
        └── AppHeader.tsx            # Intégration dans la navigation
```

## Personnalisation

### Ajouter une nouvelle couleur

1. **Étendre le type `ColorTheme`** dans `use-color-theme.tsx`
2. **Ajouter la palette** dans `color-theme-selector.tsx`
3. **Définir les variables CSS** dans `globals.css`
4. **Créer les classes CSS** pour les modes clair et sombre

Exemple pour ajouter "cyan" :

```css
/* Mode clair */
.theme-cyan {
  --primary: 188 94% 50%;
  --primary-foreground: 0 0% 98%;
  /* ... autres variables */
}

/* Mode sombre */
.dark.theme-cyan {
  --primary: 188 94% 60%;
  --primary-foreground: 222 47% 11%;
  /* ... autres variables */
}
```

## Compatibilité

- ✅ Mode clair et sombre automatique
- ✅ Persistance entre les sessions
- ✅ Tous les composants shadcn/ui
- ✅ Graphiques et visualisations
- ✅ Animations et transitions

## Pages de test

- `/dashboard/demo-couleurs` : Démonstration complète
- `/dashboard/parametres` : Configuration utilisateur
- Toutes les pages du dashboard : Application en temps réel

## Notes importantes

- Les couleurs sont appliquées via les variables CSS personnalisées
- Le changement est instantané sans rechargement
- Compatible avec le système de thème clair/sombre existant
- Optimisé pour l'accessibilité et le contraste

## 📐 Améliorations d'alignement et d'ombres (Nouvelle mise à jour)

### Perfectionnements visuels

- **Alignement précis** : Header et sidebar parfaitement alignés (64px de hauteur)
- **Logo centré** : Positionnement optimal du logo dans la sidebar
- **Ombres cohérentes** : Effets d'ombre doux et coordonnés (.navbar-shadow, .sidebar-shadow)
- **Bordures alignées** : Continuité visuelle parfaite entre tous les composants
- **Adaptation mode sombre** : Ombres optimisées pour chaque mode d'affichage

### Classes CSS ajoutées

```css
.navbar-shadow        /* Ombre pour l'en-tête */
/* Ombre pour l'en-tête */
.sidebar-shadow       /* Ombre pour la sidebar */
.logo-container       /* Conteneur optimisé pour le logo */
.header-content       /* Contenu aligné de l'en-tête */
.sidebar-trigger-aligned; /* Bouton de sidebar parfaitement centré */
```

### Test des améliorations

Visitez `/dashboard/demo-couleurs` pour voir une démonstration complète des nouvelles fonctionnalités d'alignement et d'ombres.
