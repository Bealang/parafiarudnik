import { NextResponse } from "next/server";
import mammoth from "mammoth";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "Brak pliku" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let parsedHtml = "";

    if (file.name.toLowerCase().endsWith(".docx")) {
      const result = await mammoth.convertToHtml({ buffer });
      parsedHtml = result.value;
    } else if (file.name.toLowerCase().endsWith(".pdf")) {
      const pdfParse = require("pdf-parse");
      const data = await pdfParse(buffer);
      // PDF-parse zwraca surowy tekst. Zamieniamy puste linie na akapity, by zachować czytelność.
      parsedHtml = String(data.text)
        .split(/\n\s*\n/) // Dzielenie po pustych liniach
        .map((paragraph: string) => `<p>${paragraph.replace(/\n/g, "<br/>")}</p>`)
        .join("");
    } else {
      return NextResponse.json({ error: "Nieobsługiwany format pliku. Wybierz DOCX lub PDF." }, { status: 400 });
    }

    return NextResponse.json({ html: parsedHtml });

  } catch (error: any) {
    console.error("Błąd parsowania dokumentu:", error);
    return NextResponse.json({ error: "Wystąpił błąd podczas analizy pliku." }, { status: 500 });
  }
}
