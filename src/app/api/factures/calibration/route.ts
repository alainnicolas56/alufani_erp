import { NextRequest, NextResponse } from "next/server";
import {
  FactureCalibrationTool,
  PRESET_POSITIONS,
} from "@/lib/pdf/factureCalibrationTool";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "calibration";
    const preset = searchParams.get("preset") || "STANDARD_FR";

    const calibrationTool = new FactureCalibrationTool();
    let pdfBuffer: Uint8Array;
    let filename: string;

    switch (type) {
      case "calibration":
        // Générer la grille de calibrage
        pdfBuffer = await calibrationTool.generateCalibrationPDF();
        filename = "calibrage-facture.pdf";
        break;

      case "test":
        // Générer un test avec des données factices
        pdfBuffer = await calibrationTool.generateTestOverlay();
        filename = "test-overlay.pdf";
        break;

      case "preset":
        // Tester avec un preset spécifique
        const positions =
          PRESET_POSITIONS[preset as keyof typeof PRESET_POSITIONS];
        if (!positions) {
          return NextResponse.json(
            { error: "Preset non trouvé" },
            { status: 400 }
          );
        }
        pdfBuffer = await calibrationTool.testWithPositions(positions);
        filename = `test-${preset.toLowerCase()}.pdf`;
        break;

      default:
        return NextResponse.json(
          { error: "Type non reconnu. Utilisez: calibration, test, ou preset" },
          { status: 400 }
        );
    }

    return new Response(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error("Erreur lors de la génération du PDF de calibrage:", error);
    return NextResponse.json(
      {
        error: "Erreur interne du serveur",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
