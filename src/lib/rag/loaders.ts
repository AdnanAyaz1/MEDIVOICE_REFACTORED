import mammoth from "mammoth";
import { extractText, getDocumentProxy } from "unpdf";
import Papa from "papaparse";
import { AppError } from "@/lib/errors/app-errors";

export async function loadTextFile(file: File) {
  try {
    return await file.text();
  } catch (error) {
    console.error("TEXT LOAD ERROR:", error);
    throw new AppError("Failed to read text file.", 400, "TEXT_PARSE_ERROR");
  }
}

export async function loadDocxFile(file: File) {
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    console.error("DOCX ERROR:", error);
    throw new AppError("Failed to parse DOCX file.", 400, "DOCX_PARSE_ERROR");
  }
}

export async function loadPdfFile(file: File) {
  try {
    const buffer = await file.arrayBuffer();
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const result = await extractText(pdf, {
      mergePages: true,
    });

    return result.text;
  } catch (error) {
    console.error("PDF ERROR:", error);
    throw new AppError("Failed to parse PDF file.", 400, "PDF_PARSE_ERROR");
  }
}

export async function loadCsvFile(file: File): Promise<Record<string, string>[]> {
  const content = await file.text();

  const result = Papa.parse<Record<string, string>>(content, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  if (result.errors.length > 0) {
    console.error("CSV PARSE ERROR:", result.errors);
    throw new AppError("Failed to parse CSV file.", 400, "CSV_PARSE_ERROR");
  }

  return result.data;
}
