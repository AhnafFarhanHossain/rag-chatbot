import {
  streamText,
  UIMessage,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  tool,
  InferUITools,
  UIDataTypes,
  stepCountIs,
} from "ai";
import { google } from "@ai-sdk/google";
import { HttpStatusCode } from "@/lib/constants/http-codes";
import { z } from "zod/v4";
import { searchDocuments } from "@/lib/search";

const tools = {
  searchKnowledgeBase: tool({
    description: "Search the knowledge base for relevant information",
    inputSchema: z.object({
      query: z.string().describe("The search query to find relevant information in the knowledge base"),
    }),
    execute: async ({ query }) => {
      try {
        const results = await searchDocuments(query, 3, 0.5);

        if (results.length === 0) {
          return "No relevant information found in the knowledge base.";
        }

        // Format the results
        const formattedResults = results.map((r, i) => `[${i + 1}] ${r.content}`).join("\n\n");

        return formattedResults;
      } catch (error) {
        console.error("Search error: ", error);
        return "Error searching the knowledge base";
      }
    },
  }),
};

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    // convert to model messages first
    const modelMessages = await convertToModelMessages(messages);

    // stream the result
    const result = streamText({
      model: google("gemini-3.1-flash-lite-preview"),
      messages: modelMessages,
      tools,
      system:
        "You are a helpful assistant that can answer questions based on the knowledge base. If you don't know the answer, and if the answer might be related to the knowledge base, you shouldn't say you don't know. You can use the 'searchKnowledgeBase' tool to find relevant information in the knowledge base. Don't flood the user with too much information, only provide the most relevant information. If you use the tool, make sure to format your response clearly and concisely. Make sure to give concise and accurate answers.",
      stopWhen: stepCountIs(2),
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch (error) {
    console.error("Error occurred while processing the request:", error);
    return new Response("Internal Server Error", { status: HttpStatusCode.InternalServerError });
  }
}
