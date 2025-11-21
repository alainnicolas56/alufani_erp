# 🚀 Guide de Démarrage Rapide - Calibrage Factures

## Accès au système de calibrage

### 📱 Via l'interface web

1. Allez sur : http://localhost:3000/dashboard/factures
2. Cliquez sur le bouton **"Calibrage PDF"** à côté de "Nouvelle facture"
3. Vous accédez à l'interface de calibrage avec tous les outils

### 🔧 Ce que vous pouvez faire maintenant :

#### 1. **Télécharger la grille de calibrage**

- Cliquez sur "Télécharger la Grille"
- Imprimez le PDF sur papier normal
- Superposez sur votre facture préimprimée
- Notez les coordonnées de chaque zone

#### 2. **Tester avec des données factices**

- Cliquez sur "Générer le Test"
- Obtenez un PDF overlay avec de vraies données
- Vérifiez l'alignement sur votre facture

#### 3. **Essayer les presets**

- Testez "Format Standard FR" ou "Format Compact"
- Voyez si un format standard correspond à votre facture

## 📐 Exemple de mesures courantes

### Facture A4 française standard :

```
Zone Client:     X: 25   Y: 85   L: 75   H: 35
Zone Facture:    X: 145  Y: 85   L: 50   H: 25
Zone Tableau:    Y: 145  Hauteur ligne: 12
Zone Totaux:     X: 145  Y: 245  L: 50   H: 45
```

### Conversion rapide :

- **1 cm = ~28 points PDF**
- **1 mm = ~2.8 points PDF**

## ⚙️ Configuration

Une fois vos mesures prises, modifiez le fichier :

```
src/lib/pdf/factureConfig.ts
```

Remplacez les valeurs dans `createConfiguredGenerator()` par vos mesures.

## 🧪 Test et validation

1. **Testez** : Générez un PDF de test après modification
2. **Imprimez** : Sur papier normal d'abord
3. **Vérifiez** : Superposez sur votre facture préimprimée
4. **Ajustez** : Si nécessaire, modifiez les coordonnées
5. **Validez** : Imprimez sur la vraie facture

## 📞 Besoin d'aide ?

Si vous avez des questions sur :

- 📏 Comment mesurer précisément
- ⚙️ Comment modifier la configuration
- 🐛 Résolution de problèmes d'alignement

N'hésitez pas à demander de l'aide !

---

**Prochaine étape recommandée :** Téléchargez et imprimez la grille de calibrage pour commencer les mesures.
