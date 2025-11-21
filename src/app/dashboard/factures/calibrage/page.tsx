"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileText, TestTube, Settings } from "lucide-react";

export default function FactureCalibrationPage() {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const downloadPDF = async (type: string, preset?: string) => {
    setIsLoading(type);
    try {
      // Utiliser l'API de développement sans authentification
      let url = `/api/dev/calibration?type=${type}`;
      if (preset) {
        url += `&preset=${preset}`;
      }

      console.log(`🔄 Téléchargement depuis: ${url}`);

      const response = await fetch(url);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Réponse d'erreur:", response.status, errorText);
        throw new Error(`Erreur ${response.status}: ${errorText}`);
      }

      const blob = await response.blob();
      console.log(`📄 PDF reçu: ${blob.size} bytes`);

      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;

      let filename = "calibrage.pdf";
      if (type === "test") filename = "test-overlay.pdf";
      if (type === "preset") filename = `test-${preset}.pdf`;

      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);

      console.log(`✅ Téléchargement réussi: ${filename}`);
    } catch (error) {
      console.error("❌ Erreur:", error);
      alert(
        `Erreur lors du téléchargement du PDF: ${
          error instanceof Error ? error.message : "Erreur inconnue"
        }`
      );
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🎯 Calibrage des Factures Préimprimées
        </h1>
        <p className="text-gray-600">
          Outils pour configurer l'alignement parfait de vos factures overlay
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Grille de Calibrage */}
        <Card className="border-2 border-blue-200 hover:border-blue-400 transition-colors">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <Settings className="w-6 h-6 text-blue-600" />
            </div>
            <CardTitle className="text-blue-900">
              1. Grille de Calibrage
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-gray-600">
              Téléchargez la grille avec coordonnées pour mesurer votre facture
              préimprimée
            </p>
            <Button
              onClick={() => downloadPDF("calibration")}
              disabled={isLoading === "calibration"}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {isLoading === "calibration" ? (
                "Génération..."
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger la Grille
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Test avec Données */}
        <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
              <TestTube className="w-6 h-6 text-green-600" />
            </div>
            <CardTitle className="text-green-900">
              2. Test avec Données
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-gray-600">
              PDF overlay avec données factices pour tester l'alignement
            </p>
            <Button
              onClick={() => downloadPDF("test")}
              disabled={isLoading === "test"}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              {isLoading === "test" ? (
                "Génération..."
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Générer le Test
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Presets */}
        <Card className="border-2 border-purple-200 hover:border-purple-400 transition-colors">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-2">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <CardTitle className="text-purple-900">
              3. Presets Prédéfinis
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-3">
            <p className="text-sm text-gray-600 mb-4">
              Configurations standard pour tester rapidement
            </p>
            <div className="space-y-2">
              <Button
                onClick={() => downloadPDF("preset", "STANDARD_FR")}
                disabled={isLoading === "preset-standard"}
                variant="outline"
                className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                size="sm"
              >
                {isLoading === "preset-standard" ? "..." : "Format Standard FR"}
              </Button>
              <Button
                onClick={() => downloadPDF("preset", "COMPACT")}
                disabled={isLoading === "preset-compact"}
                variant="outline"
                className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                size="sm"
              >
                {isLoading === "preset-compact" ? "..." : "Format Compact"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle className="text-gray-900">
            📋 Instructions Rapides
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Étapes de Configuration :
              </h3>
              <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
                <li>
                  Téléchargez la <strong>grille de calibrage</strong>
                </li>
                <li>Imprimez-la sur papier normal</li>
                <li>Superposez sur votre facture préimprimée</li>
                <li>Notez les coordonnées de chaque zone</li>
                <li>
                  Modifiez <code>factureConfig.ts</code> avec vos mesures
                </li>
                <li>
                  Testez avec des <strong>données factices</strong>
                </li>
                <li>Ajustez si nécessaire</li>
              </ol>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Conseils :</h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>1 cm ≈ 28 points PDF</li>
                <li>Gardez 2-3mm de marge de sécurité</li>
                <li>Testez progressivement zone par zone</li>
                <li>Conservez vos mesures en backup</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Actuelle */}
      <Card className="bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-900">
            ⚙️ Configuration Actuelle
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-blue-700 mb-3">
            Pour modifier les positions, éditez le fichier :
          </p>
          <code className="bg-blue-100 text-blue-800 px-3 py-2 rounded text-sm block">
            src/lib/pdf/factureConfig.ts
          </code>
          <p className="text-xs text-blue-600 mt-2">
            Les coordonnées actuelles sont définies dans la fonction{" "}
            <code>createConfiguredGenerator()</code>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
