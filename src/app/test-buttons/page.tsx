"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, ArrowLeft, RefreshCw } from "lucide-react";

export default function TestButtonsPage() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  const handleReset = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Test des Boutons</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Boutons avec Link</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <Home className="mr-2 h-5 w-5" />
                  Retour à l&apos;accueil
                </Button>
              </Link>

              <Link href="/dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Dashboard
                </Button>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Boutons avec onClick</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleClick}
                size="lg"
                className="w-full sm:w-auto"
              >
                Test Alert
              </Button>

              <Button
                onClick={handleReset}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <RefreshCw className="mr-2 h-5 w-5" />
                Recharger
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              Boutons Navigation basique
            </h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => (window.location.href = "/")}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Accueil (window.location)
              </button>

              <button
                onClick={() => history.back()}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Retour (history.back)
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
