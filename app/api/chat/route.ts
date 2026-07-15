import { streamText, UIMessage, convertToModelMessages, createUIMessageStreamResponse, toUIMessageStream } from "ai";
import { google } from "@ai-sdk/google";
import { HttpStatusCode } from "@/lib/constants/http-codes";

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    // convert to model messages first
    const modelMessages = await convertToModelMessages(messages);

    // stream the result
    const result = streamText({
      model: google("gemini-3.1-flash-lite-preview"),
      messages: modelMessages,
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch (error) {
    console.error("Error occurred while processing the request:", error);
    return new Response("Internal Server Error", { status: HttpStatusCode.InternalServerError });
  }
}
