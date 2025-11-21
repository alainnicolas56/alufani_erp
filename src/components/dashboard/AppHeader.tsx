"use client";

import React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/home/theme-toggle";
import { ColorThemeSelector } from "@/components/ui/color-theme-selector";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { usePathname } from "next/navigation";

export function AppHeader() {
  const pathname = usePathname();

  // Générer le breadcrumb basé sur le pathname
  const generateBreadcrumb = () => {
    const segments = pathname.split("/").filter(Boolean);

    // Mapper les segments à des labels français
    const labelMap: { [key: string]: string } = {
      dashboard: "Tableau de bord",
      clients: "Clients",
      produits: "Produits",
      commandes: "Commandes",
      factures: "Factures",
      inventaire: "Inventaire",
      rapports: "Rapports",
      finances: "Finances",
      employes: "Employés",
      parametres: "Paramètres",
    };

    return segments.map((segment, index) => ({
      label: labelMap[segment] || segment,
      href: "/" + segments.slice(0, index + 1).join("/"),
      isLast: index === segments.length - 1,
    }));
  };

  const breadcrumbItems = generateBreadcrumb();

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border navbar-shadow px-4">
      <div className="header-content">
        <SidebarTrigger className="sidebar-trigger-aligned text-primary hover:bg-primary/10" />
        <Separator
          orientation="vertical"
          className="h-6 bg-border"
        />
      </div>

      <Breadcrumb className="ml-2">
        <BreadcrumbList>
          {breadcrumbItems.map((item, index) => (
            <React.Fragment key={item.href}>
              <BreadcrumbItem>
                {item.isLast ? (
                  <BreadcrumbPage className="text-foreground font-medium">
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    href={item.href}
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!item.isLast && (
                <BreadcrumbSeparator className="text-muted-foreground" />
              )}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="ml-auto flex items-center space-x-2">
        <ColorThemeSelector variant="minimal" />
        <ThemeToggle />
      </div>
    </header>
  );
}
