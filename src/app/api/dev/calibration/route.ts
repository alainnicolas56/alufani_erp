import { NextRequest, NextResponse } from "next/server";
import {
  FactureCalibrationTool,
  PRESET_POSITIONS,
} from "@/lib/pdf/factureCalibrationTool";

// Version de développement sans authentification pour le calibrage
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "calibration";
    const preset = searchParams.get("preset") || "STANDARD_FR";

    console.log(
      `🔧 Génération PDF de calibrage - Type: ${type}, Preset: ${preset}`
    );

    const calibrationTool = new FactureCalibrationTool();
    let pdfBuffer: Uint8Array;
    let filename: string;

    switch (type) {
      case "calibration":
        // Générer la grille de calibrage
        console.log("📐 Génération de la grille de calibrage...");
        pdfBuffer = await calibrationTool.generateCalibrationPDF();
        filename = "calibrage-facture.pdf";
        console.log("✅ Grille de calibrage générée");
        break;

      case "test":
        // Générer un test avec des données factices
        console.log("🧪 Génération du test avec données factices...");
        pdfBuffer = await calibrationTool.generateTestOverlay();
        filename = "test-overlay.pdf";
        console.log("✅ Test overlay généré");
        break;

      case "preset":
        // Tester avec un preset spécifique
        console.log(`📋 Génération avec preset: ${preset}`);
        const positions =
          PRESET_POSITIONS[preset as keyof typeof PRESET_POSITIONS];
        if (!positions) {
          console.error(`❌ Preset non trouvé: ${preset}`);
          return NextResponse.json(
            { error: "Preset non trouvé" },
            { status: 400 }
          );
        }
        pdfBuffer = await calibrationTool.testWithPositions(positions);
        filename = `test-${preset.toLowerCase()}.pdf`;
        console.log(`✅ Preset ${preset} généré`);
        break;

      default:
        console.error(`❌ Type non reconnu: ${type}`);
        return NextResponse.json(
          { error: "Type non reconnu. Utilisez: calibration, test, ou preset" },
          { status: 400 }
        );
    }

    console.log(`📄 Envoi du PDF: ${filename} (${pdfBuffer.length} bytes)`);

    return new Response(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error(
      "❌ Erreur lors de la génération du PDF de calibrage:",
      error
    );

    return NextResponse.json(
      {
        error: "Erreur interne du serveur",
        details: error instanceof Error ? error.message : "Unknown error",
        stack: error instanceof Error ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}
