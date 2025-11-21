# 🎯 Guide de Calibrage des Factures Préimprimées

## Étapes de Configuration

### 📐 Étape 1 : Générer la grille de calibrage

Accédez à cette URL pour télécharger la grille de calibrage :

```
http://localhost:3000/api/factures/calibration?type=calibration
```

Cette grille contient :

- ✅ Coordonnées en points PDF (0-280 verticalement, 0-200 horizontalement)
- ✅ Zones colorées montrant les emplacements actuels
- ✅ Instructions de mesure

### 📏 Étape 2 : Mesurer votre facture préimprimée

1. **Imprimez** la grille de calibrage sur papier normal
2. **Superposez-la** sur votre facture préimprimée vierge
3. **Notez** les coordonnées exactes de chaque zone :

#### Zone Client (Nom, Adresse du destinataire)

- **X (horizontal)** : **\_** points
- **Y (vertical)** : **\_** points
- **Largeur** : **\_** points
- **Hauteur** : **\_** points

#### Zone Informations Facture (Numéro, Date, Échéance)

- **X (horizontal)** : **\_** points
- **Y (vertical)** : **\_** points
- **Largeur** : **\_** points
- **Hauteur** : **\_** points

#### Zone Tableau (Articles/Services)

- **Y de départ** : **\_** points
- **Hauteur de ligne** : **\_** points
- **Colonne Description X** : **\_** points, Largeur : **\_** points
- **Colonne Quantité X** : **\_** points, Largeur : **\_** points
- **Colonne Prix Unit. X** : **\_** points, Largeur : **\_** points
- **Colonne TVA X** : **\_** points, Largeur : **\_** points
- **Colonne Total X** : **\_** points, Largeur : **\_** points

#### Zone Totaux (Sous-total, TVA, Total TTC)

- **X (horizontal)** : **\_** points
- **Y (vertical)** : **\_** points
- **Largeur** : **\_** points
- **Hauteur** : **\_** points

### ⚙️ Étape 3 : Configurer les positions

Modifiez le fichier `src/lib/pdf/factureConfig.ts` avec vos mesures :

```typescript
export function createConfiguredGenerator(): FactureOverlayGenerator {
  const generator = new FactureOverlayGenerator();

  generator.adjustPositions({
    client: {
      x: VOS_MESURES_X, // Remplacez par vos mesures
      y: VOS_MESURES_Y,
      width: VOS_MESURES_WIDTH,
      height: VOS_MESURES_HEIGHT,
    },

    invoiceInfo: {
      x: VOS_MESURES_X,
      y: VOS_MESURES_Y,
      width: VOS_MESURES_WIDTH,
      height: VOS_MESURES_HEIGHT,
    },

    table: {
      startY: VOS_MESURES_Y,
      rowHeight: VOS_MESURES_HEIGHT,
      columns: {
        description: { x: VOS_MESURES_X, width: VOS_MESURES_WIDTH },
        quantity: { x: VOS_MESURES_X, width: VOS_MESURES_WIDTH },
        unitPrice: { x: VOS_MESURES_X, width: VOS_MESURES_WIDTH },
        tva: { x: VOS_MESURES_X, width: VOS_MESURES_WIDTH },
        total: { x: VOS_MESURES_X, width: VOS_MESURES_WIDTH },
      },
    },

    totals: {
      x: VOS_MESURES_X,
      y: VOS_MESURES_Y,
      width: VOS_MESURES_WIDTH,
      height: VOS_MESURES_HEIGHT,
    },
  });

  return generator;
}
```

### 🧪 Étape 4 : Tester avec des données factices

Générez un PDF de test avec des données factices :

```
http://localhost:3000/api/factures/calibration?type=test
```

### 🔄 Étape 5 : Affiner les positions

1. **Imprimez** le PDF de test sur papier normal
2. **Superposez** sur votre facture préimprimée
3. **Vérifiez** l'alignement de chaque élément
4. **Ajustez** les coordonnées si nécessaire
5. **Répétez** jusqu'à obtenir un alignement parfait

### 📋 Étape 6 : Tester les presets

Vous pouvez aussi tester des configurations prédéfinies :

**Format français standard :**

```
http://localhost:3000/api/factures/calibration?type=preset&preset=STANDARD_FR
```

**Format compact :**

```
http://localhost:3000/api/factures/calibration?type=preset&preset=COMPACT
```

### ✅ Étape 7 : Validation finale

Une fois satisfait du positionnement :

1. **Mettez à jour** votre route API pour utiliser `createConfiguredGenerator()`
2. **Testez** avec une vraie facture
3. **Imprimez** sur votre facture préimprimée

## 💡 Conseils pratiques

- **Précision** : Utilisez une règle graduée en millimètres (1mm ≈ 2.8 points)
- **Marge de sécurité** : Gardez 2-3mm de marge pour éviter les débordements
- **Test progressif** : Commencez par une zone, validez, puis passez à la suivante
- **Sauvegarde** : Conservez vos mesures dans un fichier texte de référence

## 🔧 Dépannage

**Le texte déborde ?**

- Réduisez la taille de police dans le générateur
- Augmentez la largeur de la zone

**Texte mal aligné ?**

- Vérifiez les coordonnées X et Y
- Ajustez par pas de 2-3 points

**Tableau décalé ?**

- Vérifiez la position `startY`
- Ajustez la `rowHeight` si nécessaire
