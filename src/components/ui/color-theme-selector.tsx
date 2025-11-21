"use client";

import { useColorTheme, type ColorTheme } from "@/hooks/use-color-theme";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

const colorThemes: { value: ColorTheme; label: string; colors: string[] }[] = [
  {
    value: "corporate",
    label: "Corporate",
    colors: ["bg-slate-700", "bg-slate-800", "bg-slate-900"],
  },
  {
    value: "blue",
    label: "Bleu",
    colors: ["bg-blue-500", "bg-blue-600", "bg-blue-700"],
  },
  {
    value: "green",
    label: "Vert",
    colors: ["bg-green-500", "bg-green-600", "bg-green-700"],
  },
  {
    value: "purple",
    label: "Violet",
    colors: ["bg-purple-500", "bg-purple-600", "bg-purple-700"],
  },
  {
    value: "orange",
    label: "Orange",
    colors: ["bg-orange-500", "bg-orange-600", "bg-orange-700"],
  },
  {
    value: "red",
    label: "Rouge",
    colors: ["bg-red-500", "bg-red-600", "bg-red-700"],
  },
  {
    value: "pink",
    label: "Rose",
    colors: ["bg-pink-500", "bg-pink-600", "bg-pink-700"],
  },
  {
    value: "indigo",
    label: "Indigo",
    colors: ["bg-indigo-500", "bg-indigo-600", "bg-indigo-700"],
  },
  {
    value: "teal",
    label: "Sarcelle",
    colors: ["bg-teal-500", "bg-teal-600", "bg-teal-700"],
  },
];

interface ColorThemeSelectorProps {
  variant?: "button" | "minimal";
  className?: string;
}

export function ColorThemeSelector({
  variant = "button",
  className,
}: ColorThemeSelectorProps) {
  const { colorTheme, setColorTheme } = useColorTheme();

  if (variant === "minimal") {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={cn("h-9 w-9", className)}
          >
            <Palette className="h-4 w-4" />
            <span className="sr-only">Changer la couleur du thème</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-56"
        >
          {colorThemes.map((theme) => (
            <DropdownMenuItem
              key={theme.value}
              onClick={() => setColorTheme(theme.value)}
              className="cursor-pointer"
            >
              <div className="flex items-center gap-3 w-full">
                <div className="flex gap-1">
                  {theme.colors.map((color, index) => (
                    <div
                      key={index}
                      className={cn("w-3 h-3 rounded-full", color)}
                    />
                  ))}
                </div>
                <span className="flex-1">{theme.label}</span>
                {colorTheme === theme.value && <Check className="h-4 w-4" />}
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={cn("gap-2", className)}
        >
          <Palette className="h-4 w-4" />
          Couleur du thème
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-56"
      >
        {colorThemes.map((theme) => (
          <DropdownMenuItem
            key={theme.value}
            onClick={() => setColorTheme(theme.value)}
            className="cursor-pointer"
          >
            <div className="flex items-center gap-3 w-full">
              <div className="flex gap-1">
                {theme.colors.map((color, index) => (
                  <div
                    key={index}
                    className={cn("w-3 h-3 rounded-full", color)}
                  />
                ))}
              </div>
              <span className="flex-1">{theme.label}</span>
              {colorTheme === theme.value && <Check className="h-4 w-4" />}
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
