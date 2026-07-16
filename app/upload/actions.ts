"use server";
import pdf from "pdf-parse";
import db from "@/lib/db";
import { documents } from "@/lib/db-schema";
import {generateEmbeddings} from "@/lib/embeddings";
import { chunkContent } from "@/lib/chunk-content";

export async function processPdfFile(formdata: FormData) {
  try {
    const file = formdata.get("pdf") as File;

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const data = await pdf(buffer);

    if (!data.text || data.text.trim().length === 0) {
      return {
        success: false,
        error: "PDF has no text content"
      }
    }

    const chunks = await chunkContent(data.text);

    const embeddings = await generateEmbeddings(chunks);

    const records = chunks.map((chunk, index) => {
      content: chunk,
      embedding: embeddings[index]
    });

    await db.insert(documents).values(records);

    return {
      success: true,
      message: `Created ${records.length} searchable chunks from PDF`
    }
  } catch {
    console.error("PDF Processing Error", error);
    return {
      sucess: false,
      error: "Failed to process PDF"
    }
  }
}
