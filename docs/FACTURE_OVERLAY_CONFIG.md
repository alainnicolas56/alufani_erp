# Guide de Configuration - Facture Overlay

## 📋 Configuration des positions pour factures préimprimées

Ce générateur crée un PDF "overlay" qui ne contient que les données variables à imprimer sur vos factures préimprimées.

### 🎯 Zones configurables

#### 1. **Zone Client** (informations du client)

```typescript
client: {
  x: 20,        // Position horizontale (à partir de la gauche)
  y: 60,        // Position verticale (à partir du haut)
  width: 80,    // Largeur de la zone
  height: 40    // Hauteur de la zone
}
```

#### 2. **Zone Informations Facture** (numéro, date, échéance)

```typescript
invoiceInfo: {
  x: 140,       // Position horizontale
  y: 60,        // Position verticale
  width: 60,    // Largeur
  height: 30    // Hauteur
}
```

#### 3. **Zone Tableau** (articles/services)

```typescript
table: {
  startY: 120,              // Position verticale de départ du tableau
  rowHeight: 12,            // Hauteur de chaque ligne
  columns: {
    description: { x: 20, width: 90 },   // Colonne description
    quantity: { x: 110, width: 20 },     // Colonne quantité
    unitPrice: { x: 130, width: 25 },    // Colonne prix unitaire
    tva: { x: 155, width: 20 },          // Colonne TVA
    total: { x: 175, width: 25 }         // Colonne total
  }
}
```

#### 4. **Zone Totaux** (sous-total, TVA, total TTC)

```typescript
totals: {
  x: 140,       // Position horizontale
  y: 220,       // Position verticale
  width: 60,    // Largeur
  height: 60    // Hauteur
}
```

### 🔧 Comment ajuster les positions

#### Méthode 1 : Dans le code

```typescript
const generator = new FactureOverlayGenerator();

// Ajuster les positions selon votre facture
generator.adjustPositions({
  client: { x: 25, y: 70 },
  table: { startY: 130 },
  totals: { x: 150, y: 240 },
});
```

#### Méthode 2 : Mesurer votre facture préimprimée

1. **Scannez** votre facture vierge
2. **Mesurez** les zones avec une règle :
   - 1 cm = environ 28 points PDF
   - Marges standard : 20 points = ~7mm
3. **Testez** avec une facture de test
4. **Ajustez** les coordonnées si nécessaire

### 📐 Unités de mesure

- **Points PDF** : Unité de base (72 points = 1 pouce = 2.54 cm)
- **Conversion** :
  - 1 cm = ~28 points
  - 1 mm = ~2.8 points

### 🖨️ Processus d'impression

1. **Imprimez** d'abord l'overlay sur papier normal pour tester l'alignement
2. **Superposez** sur votre facture préimprimée pour vérifier
3. **Ajustez** les positions si nécessaire
4. **Imprimez** directement sur la facture préimprimée

### 💡 Conseils pratiques

- Commencez avec des positions approximatives
- Utilisez une facture de test pour calibrer
- Gardez une marge de sécurité de 2-3mm
- Testez avec différentes quantités d'articles pour vérifier l'espacement du tableau
