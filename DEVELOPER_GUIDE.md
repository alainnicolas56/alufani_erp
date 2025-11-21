# Guide Développeur - Alain NICOLAS

## 🔧 Accès Développeur Complet

Bienvenue Alain ! En tant que développeur principal de l'ERP ALUFANI, vous disposez d'un accès complet à tous les outils et fonctionnalités du système.

## 📧 Vos Identifiants

- **Email** : `alanick56@gmail.com`
- **Rôle** : `Développeur`
- **Accès** : Complet (toutes permissions)

## 🚀 Accès Rapides

### Outils de Développement

- **URL** : `/dashboard/developer`
- **Description** : Console de développement avec outils de diagnostic, debug et administration système

### Fonctionnalités Exclusives

#### 🛠️ Outils de Debug

- Debug des permissions utilisateur en temps réel
- Visualisation des métadonnées Clerk
- Informations de session détaillées

#### 🗄️ Gestion Base de Données

- Export/Import Firebase
- Configuration base de données
- Outils de sauvegarde

#### ⚡ Actions Système

- Refresh du cache application
- Consultation des logs système
- Mode maintenance

#### 💻 Console Développeur

- Interface en ligne de commande simulée
- Diagnostic système
- Monitoring en temps réel

## 🔑 Permissions Spéciales

Vous êtes le seul utilisateur avec ces permissions :

- `canAccessDeveloperTools` : Accès aux outils de développement
- `canModifySystem` : Modification des configurations système

## 🎨 Interface Personnalisée

- **Badge** : Vert émeraude pour identification visuelle
- **Section** : Menu "Développement" dans la sidebar
- **Couleurs** : Thème emerald pour vos outils

## 📱 Navigation

1. **Connexion** avec `alanick56@gmail.com`
2. **Sidebar** → Section "Développement"
3. **Clic** sur "Outils Développeur"
4. **Accès** à tous les outils de diagnostic

## 🔧 Configuration Technique

### Attribution Automatique du Rôle

Le système reconnaît automatiquement votre email :

```typescript
// Dans getUserRole()
if (email === "alanick56@gmail.com") {
  return "Développeur";
}
```

### Hook Utilisateur

```typescript
import { useUserRole } from "@/lib/userRoles";

const { isDeveloper, canAccess } = useUserRole();

// Vérifications spécifiques développeur
if (isDeveloper()) {
  // Outils développeur disponibles
}

if (canAccess("canAccessDeveloperTools")) {
  // Accès autorisé
}
```

## 🛡️ Sécurité

### Protection des Routes

Toutes les pages développeur sont protégées :

```typescript
<ProtectedRoute requiredPermission="canAccessDeveloperTools">
  <DeveloperTools />
</ProtectedRoute>
```

### Vérifications Côté Client

L'interface s'adapte automatiquement à vos permissions.

## 📋 Tâches de Maintenance

### Quotidiennes

- [ ] Vérifier les logs système
- [ ] Contrôler les performances Firebase
- [ ] Surveiller les connexions utilisateur

### Hebdomadaires

- [ ] Backup base de données
- [ ] Mise à jour des dépendances
- [ ] Vérification sécurité

### Mensuelles

- [ ] Audit des permissions
- [ ] Nettoyage des logs
- [ ] Optimisation des requêtes

## 🆘 Support & Debug

### Logs d'Accès

Votre activité est tracée pour le debug :

```
Développeur connecté: alanick56@gmail.com
Rôle attribué: Développeur
Permissions: Toutes ✓
```

### Contact Urgence

En cas de problème système critique :

1. Vérifier la console développeur
2. Consulter les logs Firebase
3. Utiliser le mode maintenance si nécessaire

## 🔄 Mises à Jour

Ce guide sera mis à jour automatiquement lorsque de nouvelles fonctionnalités développeur seront ajoutées.

---

**Dernière mise à jour** : 18 août 2025  
**Version ERP** : 1.0.0  
**Développeur** : Alain NICOLAS
