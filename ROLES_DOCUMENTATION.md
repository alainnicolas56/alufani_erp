# Système de Gestion des Rôles et Permissions - ERP ALUFANI

## Vue d'ensemble

Le système ERP ALUFANI intègre un système complet de gestion des rôles et permissions basé sur Clerk pour l'authentification et les métadonnées utilisateur.

## Rôles Disponibles

### 1. Développeur (Alain NICOLAS)

- **Accès développeur complet** - Niveau le plus élevé
- Accès à tous les outils de développement et de débogage
- Peut modifier les configurations système
- Accès complet à toutes les fonctionnalités de l'application
- Outils de diagnostic et de maintenance
- Badge vert émeraude dans l'interface
- Email assigné : `alanick56@gmail.com`

### 2. Administrateur

- **Accès complet** à toutes les fonctionnalités
- Peut gérer les employés et les paramètres système
- Peut créer, modifier et supprimer des factures
- Accès aux rapports et analyses
- Badge rouge dans l'interface

### 3. Manager

- **Accès élevé** avec restrictions limitées
- Peut créer, modifier et supprimer des factures
- Peut voir tous les clients
- Accès aux rapports
- Ne peut pas gérer les employés ni les paramètres
- Badge violet dans l'interface

### 4. Employé

- **Accès standard** pour les opérations quotidiennes
- Peut créer des factures (mais pas les supprimer)
- Peut voir tous les clients
- Pas d'accès aux rapports ni aux paramètres
- Badge bleu dans l'interface

### 5. Utilisateur

- **Accès limité** en lecture seule
- Pas d'accès aux fonctionnalités de création
- Accès restreint aux données
- Badge gris dans l'interface

## Configuration des Rôles

### Dans Clerk Dashboard

1. Connectez-vous à votre console Clerk
2. Allez dans **User Management** → **Metadata**
3. Configurez les métadonnées publiques avec la clé `role`
4. Valeurs possibles : `"Administrateur"`, `"Manager"`, `"Employé"`, `"Utilisateur"`

### Attribution Automatique

Le système attribue automatiquement les rôles selon ces règles :

```typescript
// Développeur défini par email
alanick56@gmail.com → Développeur

// Admins définis par email
admin@alufani.com → Administrateur
contact@alufani.com → Administrateur

// Employés par domaine
*@alufani.com → Employé (par défaut)

// Tous les autres
* → Utilisateur
```

### Attribution Manuelle

Dans Clerk Dashboard :

1. Sélectionnez un utilisateur
2. Allez dans l'onglet **Metadata**
3. Ajoutez dans **Public metadata** :

```json
{
  "role": "Développeur"
}
```

## Permissions Détaillées

| Permission                | Développeur | Administrateur | Manager | Employé | Utilisateur |
| ------------------------- | ----------- | -------------- | ------- | ------- | ----------- |
| `canCreateFactures`       | ✅          | ✅             | ✅      | ✅      | ❌          |
| `canDeleteFactures`       | ✅          | ✅             | ✅      | ❌      | ❌          |
| `canViewAllClients`       | ✅          | ✅             | ✅      | ✅      | ❌          |
| `canManageEmployees`      | ✅          | ✅             | ❌      | ❌      | ❌          |
| `canAccessReports`        | ✅          | ✅             | ✅      | ❌      | ❌          |
| `canManageSettings`       | ✅          | ✅             | ❌      | ❌      | ❌          |
| `canAccessDeveloperTools` | ✅          | ❌             | ❌      | ❌      | ❌          |
| `canModifySystem`         | ✅          | ❌             | ❌      | ❌      | ❌          |

## Utilisation dans le Code

### Hook useUserRole

```typescript
import { useUserRole } from "@/lib/userRoles";

function MonComposant() {
  const { user, isLoaded, role, permissions, canAccess } = useUserRole();

  // Vérifier une permission spécifique
  if (canAccess("canCreateFactures")) {
    // Afficher le bouton créer
  }

  // Vérifier le rôle
  if (role === "Administrateur") {
    // Fonctionnalités admin
  }
}
```

### Protection de Routes

```typescript
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function MaPage() {
  return (
    <DashboardLayout>
      <ProtectedRoute requiredPermission="canManageEmployees">
        <ContenuAdmin />
      </ProtectedRoute>
    </DashboardLayout>
  );
}
```

### Affichage Conditionnel

```typescript
import { useUserRole } from "@/lib/userRoles";

function Navigation() {
  const { hasElevatedAccess } = useUserRole();

  return (
    <nav>
      {/* Liens standards */}
      <Link href="/dashboard">Tableau de bord</Link>

      {/* Liens admin seulement */}
      {hasElevatedAccess() && <Link href="/admin">Administration</Link>}
    </nav>
  );
}
```

## Permissions Détaillées

| Permission           | Administrateur | Manager | Employé | Utilisateur |
| -------------------- | -------------- | ------- | ------- | ----------- |
| `canCreateFactures`  | ✅             | ✅      | ✅      | ❌          |
| `canDeleteFactures`  | ✅             | ✅      | ❌      | ❌          |
| `canViewAllClients`  | ✅             | ✅      | ✅      | ❌          |
| `canManageEmployees` | ✅             | ❌      | ❌      | ❌          |
| `canAccessReports`   | ✅             | ✅      | ❌      | ❌          |
| `canManageSettings`  | ✅             | ❌      | ❌      | ❌          |

## Composants Utilitaires

### UserRoleBadge

Affiche le rôle avec les couleurs appropriées :

```typescript
import UserRoleBadge from "@/components/ui/UserRoleBadge";

<UserRoleBadge
  role={role}
  size="md"
/>;
```

### ProtectedRoute

Protège l'accès à du contenu basé sur les permissions :

```typescript
<ProtectedRoute
  requiredPermission="canAccessReports"
  fallback={<div>Accès refusé</div>}
>
  <ContenuProtege />
</ProtectedRoute>
```

## Sécurité

### Côté Client

- Les permissions sont vérifiées dans l'interface pour l'expérience utilisateur
- La navigation et les boutons sont cachés selon les rôles

### Côté Serveur (Recommandé)

- **Important** : Toujours valider les permissions côté serveur
- Vérifier les rôles dans les API routes
- Utiliser middleware pour protéger les routes sensibles

## Exemple d'API Route Protégée

```typescript
// app/api/admin/route.ts
import { auth, currentUser } from "@clerk/nextjs/server";
import { getUserRole } from "@/lib/userRoles";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return new Response("Non autorisé", { status: 401 });
  }

  const user = await currentUser();
  const role = getUserRole(user);

  if (role !== "Administrateur") {
    return new Response("Accès refusé", { status: 403 });
  }

  // Logique admin
}
```

## Débogage

### Vérifier le Rôle d'un Utilisateur

```typescript
import { useUserRole } from "@/lib/userRoles";

function DebugRole() {
  const { user, role, permissions } = useUserRole();

  console.log("Utilisateur:", user?.primaryEmailAddress?.emailAddress);
  console.log("Rôle:", role);
  console.log("Permissions:", permissions);

  return <div>Rôle actuel: {role}</div>;
}
```

### Problèmes Courants

1. **Rôle non défini** : Vérifiez les métadonnées dans Clerk
2. **Permissions incorrectes** : Vérifiez la logique dans `getUserRole()`
3. **Accès refusé inattendu** : Vérifiez la cohérence entre client et serveur

## Migration et Maintenance

### Ajouter une Nouvelle Permission

1. Mettre à jour l'interface `UserPermissions` dans `userRoles.ts`
2. Ajouter la logique dans `getUserPermissions()`
3. Mettre à jour la documentation
4. Tester avec tous les rôles

### Modifier un Rôle Existant

1. Mettre à jour `getUserPermissions()`
2. Vérifier tous les usages de `ProtectedRoute`
3. Tester les pages affectées
4. Communiquer les changements à l'équipe
