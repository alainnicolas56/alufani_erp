"use client";

import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Settings, Clock } from "lucide-react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import { useUserRole } from "@/lib/userRoles";
import UserRoleBadge from "@/components/ui/UserRoleBadge";
import { CustomIcon } from "@/components/ui/custom-icon";

// Menu items pour l'ERP
const menuItems = [
  {
    title: "Vue d'ensemble",
    url: "/dashboard",
    icon: "/icons/dashboard.png",
  },
  {
    title: "Clients",
    url: "/dashboard/clients",
    icon: "/icons/customers.png",
  },
  {
    title: "Produits",
    url: "/dashboard/produits",
    icon: "/icons/products.png",
  },
  {
    title: "Commandes",
    url: "/dashboard/commandes",
    icon: "/icons/checkout.png",
  },
  {
    title: "Factures",
    url: "/dashboard/factures",
    icon: "/icons/accounting.png",
  },
  {
    title: "Suivi du Temps",
    url: "/dashboard/timetracker",
    icon: "/icons/clock.png",
  },
  {
    title: "Inventaire",
    url: "/dashboard/inventaire",
    icon: "/icons/management.png",
  },
];

const analyticsItems = [
  {
    title: "Rapports",
    url: "/dashboard/rapports",
    icon: "/icons/analytics.png",
  },
  {
    title: "Finances",
    url: "/dashboard/finances",
    icon: "/icons/finances.png",
  },
];

const businessItems = [
  {
    title: "Services",
    url: "/dashboard/services",
    icon: "/icons/teamworks.png",
  },
];

const adminItems = [
  {
    title: "Employés",
    url: "/dashboard/employes",
    icon: "/icons/personnel.png",
  },
  {
    title: "Commandes Services",
    url: "/dashboard/commandes-services",
    icon: "/icons/assignment.png",
  },
  {
    title: "Intégration Stripe",
    url: "/dashboard/stripe",
    icon: "/icons/stripe-96.png",
  },
  {
    title: "Administration MySQL",
    url: "/dashboard/admin",
    icon: "/icons/structure.png",
  },
  {
    title: "Démonstration Couleurs",
    url: "/dashboard/demo-couleurs",
    icon: "/icons/css3-96.png",
  },
  {
    title: "Paramètres",
    url: "/dashboard/parametres",
    icon: "/icons/setting.png",
  },
];

const developerItems = [
  {
    title: "Outils Développeur",
    url: "/dashboard/developer",
    icon: "/icons/workspace.png",
  },
];

export function AppSidebar() {
  const { user, isLoaded, role, hasElevatedAccess, isDeveloper } =
    useUserRole();

  return (
    <Sidebar className="border-r border-border sidebar-shadow">
      <SidebarHeader className="border-b border-border h-16 flex items-center px-4 navbar-shadow">
        <div className="logo-container">
          <Link
            href="/dashboard"
            className="flex items-center justify-center h-full w-full"
          >
            <Image
              src="/svg/alufani.svg"
              alt="Logo Alufani"
              width={80}
              height={40}
              className="h-10 w-auto object-contain"
            />
          </Link>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="sidebar-group-header">
            Gestion
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className="hover:bg-sidebar-accent transition-colors"
                    >
                      <Link
                        href={item.url}
                        className="flex items-center space-x-3 text-sidebar-foreground"
                      >
                        {typeof item.icon === "string" ? (
                          <CustomIcon
                            src={item.icon}
                            alt={item.title}
                          />
                        ) : (
                          <IconComponent className="h-5 w-5" />
                        )}
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="sidebar-group-header">
            Analytics
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {analyticsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="hover:bg-sidebar-accent transition-colors"
                  >
                    <Link
                      href={item.url}
                      className="flex items-center space-x-3 text-sidebar-foreground"
                    >
                      {typeof item.icon === "string" ? (
                        <CustomIcon
                          src={item.icon}
                          alt={item.title}
                        />
                      ) : typeof item.icon === "function" ? (
                        React.createElement(item.icon, { className: "h-5 w-5" })
                      ) : null}
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="sidebar-group-header">
            Business
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {businessItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="hover:bg-sidebar-accent transition-colors"
                  >
                    <Link
                      href={item.url}
                      className="flex items-center space-x-3 text-sidebar-foreground"
                    >
                      {typeof item.icon === "string" ? (
                        <CustomIcon
                          src={item.icon}
                          alt={item.title}
                        />
                      ) : (
                        React.createElement(item.icon, { className: "h-5 w-5" })
                      )}
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Afficher la section Administration seulement pour les utilisateurs avec des permissions élevées */}
        {hasElevatedAccess() && (
          <SidebarGroup>
            <SidebarGroupLabel className="sidebar-group-header">
              Administration
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className="hover:bg-sidebar-accent transition-colors"
                    >
                      <Link
                        href={item.url}
                        className="flex items-center space-x-3 text-sidebar-foreground"
                      >
                        {typeof item.icon === "string" ? (
                          <CustomIcon
                            src={item.icon}
                            alt={item.title}
                          />
                        ) : typeof item.icon === "function" ? (
                          React.createElement(item.icon, {
                            className: "h-5 w-5",
                          })
                        ) : null}
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Afficher la section Développement seulement pour les développeurs */}
        {isDeveloper() && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-sidebar-foreground font-semibold">
              Développement
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {developerItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className="hover:bg-sidebar-accent transition-colors"
                    >
                      <Link
                        href={item.url}
                        className="flex items-center space-x-3 text-sidebar-foreground"
                      >
                        {typeof item.icon === "string" ? (
                          <CustomIcon
                            src={item.icon}
                            alt={item.title}
                          />
                        ) : typeof item.icon === "function" ? (
                          React.createElement(item.icon, {
                            className: "h-5 w-5",
                          })
                        ) : null}
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-border p-4">
        <div className="space-y-3">
          {/* UserButton centré */}
          <div className="flex items-center justify-center">
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-10 w-10",
                  userButtonPopoverCard: "shadow-xl border border-border",
                },
              }}
            />
          </div>

          {/* Informations utilisateur */}
          {isLoaded && user && (
            <div className="bg-card rounded-lg p-3 border border-border">
              <div className="space-y-2">
                {/* Nom complet */}
                <div className="text-center">
                  <p className="font-semibold text-card-foreground text-sm">
                    {user.fullName ||
                      `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
                      "Utilisateur"}
                  </p>
                </div>

                {/* Email */}
                <div className="text-center">
                  <p className="text-xs text-muted-foreground truncate">
                    {user.primaryEmailAddress?.emailAddress ||
                      "Email non défini"}
                  </p>
                </div>

                {/* Rôle */}
                <div className="flex justify-center">
                  <UserRoleBadge role={role} />
                </div>
              </div>
            </div>
          )}

          {/* Loader si les données ne sont pas encore chargées */}
          {!isLoaded && (
            <div className="bg-card rounded-lg p-3 border border-border">
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded animate-pulse"></div>
                <div className="h-3 bg-muted rounded animate-pulse"></div>
                <div className="h-5 bg-muted rounded animate-pulse"></div>
              </div>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
