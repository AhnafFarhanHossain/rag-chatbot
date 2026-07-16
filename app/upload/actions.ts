"use server";
import { PDFParse } from "pdf-parse";
import { db } from "@/lib/db-config";
import { documents } from "@/lib/db-schema";
import { generateEmbeddings } from "@/lib/embeddings";
import { chunkContent } from "@/lib/chunking";

export async function processPdfFile(formdata: FormData) {
  try {
    const file = formdata.get("pdf") as File;

    const arrayBuffer = await file.arrayBuffer();
    const Uint = new Uint8Array(arrayBuffer);
    const parser = new PDFParse(Uint);
    const data = await parser.getText();

    if (!data.text || data.text.trim().length === 0) {
      return {
        success: false,
        error: "PDF has no text content",
      };
    }

    const chunks = await chunkContent(data.text);

    const embeddings = await generateEmbeddings(chunks);

    const records = chunks.map((chunk: string, index: number) => ({
      content: chunk,
      embedding: embeddings[index],
    }));

    await db.insert(documents).values(records);

    return {
      success: true,
      message: `Created ${records.length} searchable chunks from PDF`,
    };
  } catch (error) {
    console.error("PDF Processing Error", error);
    return {
      success: false,
      error: "Failed to process PDF",
    };
  }
}
