"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: LucideIcon;
  color: "green" | "blue" | "orange" | "purple";
}

const colorMap = {
  green: {
    bg: "bg-gradient-to-br from-green-500 to-emerald-500",
    text: "text-green-600 dark:text-green-400",
    border: "border-green-200 dark:border-green-800",
  },
  blue: {
    bg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-800",
  },
  orange: {
    bg: "bg-gradient-to-br from-orange-500 to-amber-500",
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-200 dark:border-orange-800",
  },
  purple: {
    bg: "bg-gradient-to-br from-purple-500 to-pink-500",
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-200 dark:border-purple-800",
  },
};

export function StatsCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  color,
}: StatsCardProps) {
  const colors = colorMap[color];

  return (
    <Card className="themed-card hover:shadow-xl transition-all duration-300 hover:scale-105">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-primary">{value}</div>
              <div className="flex items-center space-x-1">
                {trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
                <span
                  className={cn(
                    "text-sm font-medium",
                    trend === "up" ? "text-green-600" : "text-red-600"
                  )}
                >
                  {change}
                </span>
                <span className="text-sm text-muted-foreground">
                  vs mois dernier
                </span>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-lg shadow-lg",
              colors.bg
            )}
          >
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
