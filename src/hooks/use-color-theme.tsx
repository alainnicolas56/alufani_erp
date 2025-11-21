"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type ColorTheme =
  | "corporate"
  | "blue"
  | "green"
  | "purple"
  | "orange"
  | "red"
  | "pink"
  | "indigo"
  | "teal";

interface ColorThemeContextType {
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;
}

const ColorThemeContext = createContext<ColorThemeContextType | undefined>(
  undefined
);

export function ColorThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [colorTheme, setColorTheme] = useState<ColorTheme>("corporate");

  useEffect(() => {
    // Charger le thème sauvegardé depuis localStorage
    const stored = localStorage.getItem("color-theme") as ColorTheme;
    if (stored) {
      setColorTheme(stored);
    }
  }, []);

  useEffect(() => {
    // Sauvegarder le thème dans localStorage
    localStorage.setItem("color-theme", colorTheme);

    // Appliquer le thème au document
    const root = document.documentElement;

    // Retirer toutes les classes de thème existantes
    root.classList.remove(
      "theme-corporate",
      "theme-blue",
      "theme-green",
      "theme-purple",
      "theme-orange",
      "theme-red",
      "theme-pink",
      "theme-indigo",
      "theme-teal"
    );

    // Ajouter la nouvelle classe de thème
    root.classList.add(`theme-${colorTheme}`);
  }, [colorTheme]);

  return (
    <ColorThemeContext.Provider value={{ colorTheme, setColorTheme }}>
      {children}
    </ColorThemeContext.Provider>
  );
}

export function useColorTheme() {
  const context = useContext(ColorThemeContext);
  if (context === undefined) {
    throw new Error("useColorTheme must be used within a ColorThemeProvider");
  }
  return context;
}
