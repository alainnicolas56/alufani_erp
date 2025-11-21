"use client";

import { ReactNode } from "react";
import { useUserRole, UserPermissions } from "@/lib/userRoles";
import { Card } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredPermission?: keyof UserPermissions;
  fallback?: ReactNode;
  showFallback?: boolean;
}

export function ProtectedRoute({ 
  children, 
  requiredPermission, 
  fallback,
  showFallback = true 
}: ProtectedRouteProps) {
  const { isLoaded, canAccess } = useUserRole();

  // Afficher un loader pendant le chargement
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  // Si aucune permission spécifique n'est requise, afficher le contenu
  if (!requiredPermission) {
    return <>{children}</>;
  }

  // Vérifier si l'utilisateur a la permission requise
  if (canAccess(requiredPermission)) {
    return <>{children}</>;
  }

  // Si l'utilisateur n'a pas la permission et qu'on ne doit pas afficher le fallback
  if (!showFallback) {
    return null;
  }

  // Afficher le fallback personnalisé ou le message par défaut
  if (fallback) {
    return <>{fallback}</>;
  }

  // Message par défaut d'accès refusé
  return (
    <Card className="p-8 text-center max-w-md mx-auto mt-8">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Accès non autorisé
          </h3>
          <p className="text-gray-600">
            Vous n'avez pas les permissions nécessaires pour accéder à cette section.
            Contactez votre administrateur si vous pensez qu'il s'agit d'une erreur.
          </p>
        </div>
      </div>
    </Card>
  );
}

// Hook pour vérifier si l'utilisateur peut accéder à une route
export function useCanAccess(permission: keyof UserPermissions) {
  const { isLoaded, canAccess } = useUserRole();
  
  return {
    isLoaded,
    canAccess: canAccess(permission),
    isLoading: !isLoaded
  };
}

export default ProtectedRoute;
