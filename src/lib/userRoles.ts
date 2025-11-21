import { useUser } from "@clerk/nextjs";
import { UserResource } from "@clerk/types";

// Types de rôles possibles
export type UserRole =
  | "Développeur"
  | "Administrateur"
  | "Manager"
  | "Employé"
  | "Utilisateur";

// Interface pour les permissions
export interface UserPermissions {
  canCreateFactures: boolean;
  canDeleteFactures: boolean;
  canViewAllClients: boolean;
  canManageEmployees: boolean;
  canAccessReports: boolean;
  canManageSettings: boolean;
  canAccessDeveloperTools: boolean;
  canModifySystem: boolean;
}

// Fonction pour déterminer le rôle d'un utilisateur
export function getUserRole(user: UserResource | null | undefined): UserRole {
  if (!user) return "Utilisateur";

  // Vérifier si l'utilisateur a des métadonnées personnalisées pour le rôle
  const role = user.publicMetadata?.role as UserRole;
  if (
    role &&
    [
      "Développeur",
      "Administrateur",
      "Manager",
      "Employé",
      "Utilisateur",
    ].includes(role)
  ) {
    return role;
  }

  // Vérifier si c'est le développeur principal
  const email = user.primaryEmailAddress?.emailAddress || "";
  if (email === "alanick56@gmail.com") {
    return "Développeur";
  }

  // Vérifier si c'est l'admin principal (vous pouvez adapter l'email)
  if (email === "admin@alufani.com" || email === "contact@alufani.com") {
    return "Administrateur";
  }

  // Rôles basés sur le domaine email
  if (email.endsWith("@alufani.com")) {
    // Vous pouvez définir des règles plus spécifiques ici
    if (email.includes("manager") || email.includes("chef")) {
      return "Manager";
    }
    return "Employé";
  }

  return "Utilisateur";
}

// Fonction pour obtenir les permissions basées sur le rôle
export function getUserPermissions(role: UserRole): UserPermissions {
  switch (role) {
    case "Développeur":
      return {
        canCreateFactures: true,
        canDeleteFactures: true,
        canViewAllClients: true,
        canManageEmployees: true,
        canAccessReports: true,
        canManageSettings: true,
        canAccessDeveloperTools: true,
        canModifySystem: true,
      };

    case "Administrateur":
      return {
        canCreateFactures: true,
        canDeleteFactures: true,
        canViewAllClients: true,
        canManageEmployees: true,
        canAccessReports: true,
        canManageSettings: true,
        canAccessDeveloperTools: false,
        canModifySystem: false,
      };

    case "Manager":
      return {
        canCreateFactures: true,
        canDeleteFactures: true,
        canViewAllClients: true,
        canManageEmployees: false,
        canAccessReports: true,
        canManageSettings: false,
        canAccessDeveloperTools: false,
        canModifySystem: false,
      };

    case "Employé":
      return {
        canCreateFactures: true,
        canDeleteFactures: false,
        canViewAllClients: true,
        canManageEmployees: false,
        canAccessReports: false,
        canManageSettings: false,
        canAccessDeveloperTools: false,
        canModifySystem: false,
      };

    case "Utilisateur":
    default:
      return {
        canCreateFactures: false,
        canDeleteFactures: false,
        canViewAllClients: false,
        canManageEmployees: false,
        canAccessReports: false,
        canManageSettings: false,
        canAccessDeveloperTools: false,
        canModifySystem: false,
      };
  }
}

// Fonction pour obtenir la couleur du badge selon le rôle
export function getRoleColor(role: UserRole): string {
  switch (role) {
    case "Développeur":
      return "bg-emerald-500 hover:bg-emerald-600 text-white";
    case "Administrateur":
      return "bg-red-500 hover:bg-red-600 text-white";
    case "Manager":
      return "bg-purple-500 hover:bg-purple-600 text-white";
    case "Employé":
      return "bg-blue-500 hover:bg-blue-600 text-white";
    case "Utilisateur":
    default:
      return "bg-gray-500 hover:bg-gray-600 text-white";
  }
}

// Hook personnalisé pour utiliser les informations utilisateur et rôles
export function useUserRole() {
  const { user, isLoaded } = useUser();

  const role = getUserRole(user);
  const permissions = getUserPermissions(role);
  const roleColor = getRoleColor(role);

  return {
    user,
    isLoaded,
    role,
    permissions,
    roleColor,
    // Fonctions utilitaires
    canAccess: (permission: keyof UserPermissions) => permissions[permission],
    isAdmin: () => role === "Administrateur",
    isManager: () => role === "Manager",
    isEmployee: () => role === "Employé",
    isDeveloper: () => role === "Développeur",
    hasElevatedAccess: () =>
      role === "Développeur" || role === "Administrateur" || role === "Manager",
    hasSystemAccess: () => role === "Développeur" || role === "Administrateur",
  };
}

// Cette fonction sera utilisée dans le composant UserRoleBadge
// Le composant lui-même est défini dans src/components/ui/UserRoleBadge.tsx

// Configuration des rôles pour Clerk (à utiliser dans la console Clerk)
export const CLERK_ROLE_CONFIG = {
  metadata_keys: [
    {
      key: "role",
      type: "string",
      description: "Rôle de l'utilisateur dans l'ERP ALUFANI",
      allowed_values: [
        "Développeur",
        "Administrateur",
        "Manager",
        "Employé",
        "Utilisateur",
      ],
    },
  ],
  default_role: "Utilisateur",
  developer_emails: ["alanick56@gmail.com"],
  admin_emails: ["admin@alufani.com", "contact@alufani.com"],
};
