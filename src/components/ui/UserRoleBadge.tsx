import { UserRole, getRoleColor } from "@/lib/userRoles";

interface UserRoleBadgeProps {
  role: UserRole;
  size?: "sm" | "md" | "lg";
}

export function UserRoleBadge({ role, size = "sm" }: UserRoleBadgeProps) {
  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm", 
    lg: "px-4 py-2 text-base"
  };

  return (
    <span className={`font-medium rounded-full ${getRoleColor(role)} ${sizeClasses[size]}`}>
      {role}
    </span>
  );
}

export default UserRoleBadge;
