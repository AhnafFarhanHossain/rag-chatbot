"use client";

import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import {
  PromptInput,
  PromptInputBody,
  type PromptInputMessage,
  PromptInputTextarea,
  PromptInputTools,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { useState, Fragment } from "react";
import { useChat } from "@ai-sdk/react";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";

export default function RAGChatBot() {
  const [input, setInput] = useState<string>("");
  const { messages, sendMessage, status, stop } = useChat();
  const hasMessages = messages.length > 0;

  const handleSubmit = async (message: PromptInputMessage) => {
    if (!message.text) return;
    sendMessage({ text: message.text });
    setInput("");
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4">
        {hasMessages ? (
          <Conversation className="flex-1">
            <ConversationContent>
              {messages.map((message) => (
                <div key={message.id} className="space-y-3">
                  {message.parts.map((part, index) => {
                    if (part.type !== "text") return null;
                    return (
                      <Fragment key={`${message.id}-${index}`}>
                        <Message from={message.role} className="max-w-full">
                          <p
                            className={
                              "mb-1.5 text-xs font-medium " +
                              (message.role === "user" ? "text-right" : "text-left") +
                              " text-muted-foreground"
                            }
                          >
                            {message.role === "user" ? "You" : "Assistant"}
                          </p>
                          <MessageContent
                            className={
                              "group-[.is-user]:bg-transparent group-[.is-user]:px-0 group-[.is-user]:py-0 group-[.is-user]:rounded-none group-[.is-user]:text-right " +
                              "group-[.is-assistant]:px-0 group-[.is-assistant]:py-0 group-[.is-assistant]:text-left"
                            }
                          >
                            <MessageResponse>{part.text}</MessageResponse>
                          </MessageContent>
                        </Message>
                      </Fragment>
                    );
                  })}
                </div>
              ))}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
            <div className="max-w-xs space-y-2">
              <h2 className="text-base font-medium text-foreground">
                Ask anything about your documents
              </h2>
              <p className="text-balance text-sm leading-relaxed text-muted-foreground">
                Upload a PDF to build your knowledge base, then ask questions and get grounded answers.
              </p>
            </div>
          </div>
        )}

        <div className="py-12">
          <PromptInput onSubmit={handleSubmit}>
            <PromptInputBody>
              <PromptInputTextarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="py-12"
              />
            </PromptInputBody>
            <PromptInputTools>
              <PromptInputSubmit status={status} onStop={stop} />
            </PromptInputTools>
          </PromptInput>
        </div>
      </div>
    </div>
  );
}
