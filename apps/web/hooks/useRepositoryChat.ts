"use client";

import { useState } from "react";
import { apiPost } from "@/lib/api";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  confidence?: number;
  references?: string[];
  createdAt: string;
}

export const SUGGESTED_QUESTIONS = [
  "Explain the project architecture",
  "Find security vulnerabilities",
  "Show performance bottlenecks",
  "List technical debt",
  "Suggest code improvements",
  "Explain authentication flow",
];

export function useRepositoryChat(projectId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your CodePulse AI Repository Assistant.\n\nI can explain your repository architecture, security, performance, technical debt, engineering decisions, implementation details, and improvement opportunities using the latest repository analysis.",
      confidence: 100,
      references: [],
      createdAt: new Date().toISOString(),
    },
  ]);

  const [loading, setLoading] = useState(false);

  async function ask(question: string) {
    if (loading || !projectId) return;

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: trimmedQuestion,
        createdAt: new Date().toISOString(),
      },
    ]);

    setLoading(true);

    try {
      const response = await apiPost("/api/chat/ask", {
        projectId,
        question: trimmedQuestion,
      });

      // Backend returns:
      // {
      //   success: true,
      //   data: {
      //     answer,
      //     confidence,
      //     references
      //   }
      // }

      const payload = response.data ?? response;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            payload.answer ??
            "No response received from the repository assistant.",

          confidence:
            payload.confidence ?? 90,

          references:
            payload.references ?? [],

          createdAt: new Date().toISOString(),
        },
      ]);
    } catch (e: any) {
      const error = e?.message ?? "";

      let message = "Repository assistant unavailable.";

      if (
        error.includes("Quota") ||
        error.includes("RESOURCE_EXHAUSTED") ||
        error.includes("429")
      ) {
        message =
          "Gemini API quota reached. Please wait about one minute and try again.";
      } else if (error) {
        message = error;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: message,
          confidence: 0,
          references: [],
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const clear = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Hi! I'm your CodePulse AI Repository Assistant.\n\nHow can I help you today?",
        confidence: 100,
        references: [],
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  return {
    messages,
    loading,
    ask,
    clear,
  };
}