"use client";

import { useEffect, useRef, useState } from "react";
import {
  Send,
  Bot,
  Copy,
  Check,
  User,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";
import { useRepositoryChat } from "@/hooks/useRepositoryChat";

interface RepositoryChatProps {
  projectId: string;
}

const SUGGESTED_QUESTIONS = [
  "Explain the project architecture",
  "Find security vulnerabilities",
  "Show performance bottlenecks",
  "List technical debt",
  "Suggest code improvements",
  "Explain authentication flow",
];

const LOADING_STEPS = [
  "Understanding architecture",
  "Inspecting dependencies",
  "Finding risks",
  "Generating answer",
];

function confidenceLabel(confidence: number) {
  if (confidence >= 80) return "High confidence";
  if (confidence >= 50) return "Moderate confidence";
  return "Low confidence";
}

function confidenceColor(confidence: number) {
  if (confidence >= 80) return "bg-emerald-500/10 text-emerald-400";
  if (confidence >= 50) return "bg-yellow-500/10 text-yellow-400";
  return "bg-red-500/10 text-red-400";
}

function CodeBlock({
  inline,
  className,
  children,
}: {
  inline?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const code = String(children).replace(/\n$/, "");

  if (inline) {
    return (
      <code className="rounded bg-background/60 px-1.5 py-0.5 font-mono text-sm">
        {children}
      </code>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative mt-3 overflow-hidden rounded-xl bg-zinc-950">
      <button
        onClick={handleCopy}
        className="absolute right-2 top-2 flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs text-white/70 transition hover:bg-white/10"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copy
          </>
        )}
      </button>

      <pre className="overflow-x-auto p-4 text-sm text-zinc-100">
        <code className={className}>{code}</code>
      </pre>
    </div>
  );
}

const markdownComponents: Components = {
  code: CodeBlock as Components["code"],

  p: ({ children }) => (
    <div className="mb-4 leading-7">
      {children}
    </div>
  ),

  ul: ({ children }) => (
    <ul className="mb-4 list-disc pl-6">
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol className="mb-4 list-decimal pl-6">
      {children}
    </ol>
  ),

  h1: ({ children }) => (
    <h1 className="mb-4 text-3xl font-bold">
      {children}
    </h1>
  ),

  h2: ({ children }) => (
    <h2 className="mb-3 mt-6 text-2xl font-semibold">
      {children}
    </h2>
  ),

  h3: ({ children }) => (
    <h3 className="mb-2 mt-5 text-xl font-semibold">
      {children}
    </h3>
  ),
};

export default function RepositoryChat({
  projectId,
}: RepositoryChatProps) {
  const [question, setQuestion] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);

  const {
    messages,
    loading: isAsking,
    ask,
    clear,
  } = useRepositoryChat(projectId);

  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isAsking]);

  useEffect(() => {
    if (!textareaRef.current) return;

    textareaRef.current.style.height = "0px";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  }, [question]);

  useEffect(() => {
    if (!isAsking) {
      setLoadingStep(0);
      return;
    }

    const interval = setInterval(() => {
      setLoadingStep((prev) =>
        prev < LOADING_STEPS.length - 1 ? prev + 1 : prev
      );
    }, 700);

    return () => clearInterval(interval);
  }, [isAsking]);

  const handleAsk = async (overrideQuestion?: string) => {
    const finalQuestion = overrideQuestion ?? question;

    if (!finalQuestion.trim()) return;

    setQuestion("");

    await ask(finalQuestion);
  };

  const handleChipClick = (chip: string) => {
    handleAsk(chip);
  };

  return (
    <section className="rounded-3xl border border-border bg-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <Bot className="h-5 w-5 text-blue-400" />
            AI Repository Assistant
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Repository-aware engineering assistant.
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Ask architecture, security, performance, or implementation
            questions.
          </p>
        </div>

        <button
          onClick={clear}
          className="rounded-lg border border-border px-3 py-2 text-xs hover:bg-muted"
        >
          Clear Chat
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((chip) => (
          <button
            key={chip}
            onClick={() => handleChipClick(chip)}
            disabled={isAsking}
            className="group flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-blue-500/30 hover:bg-blue-500/5 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Bot className="h-3 w-3 text-blue-400/70 transition group-hover:text-blue-400" />
            {chip}
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-[450px] max-h-[600px] space-y-6 overflow-y-auto rounded-2xl border border-border bg-background/30 p-5">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
            <Bot className="mb-4 h-12 w-12" />
            <p className="text-lg font-semibold text-foreground">
              🤖 AI Repository Assistant
            </p>
            <p className="mt-2 text-sm">Try asking...</p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>• Explain project architecture</li>
              <li>• Find security issues</li>
              <li>• Explain authentication</li>
              <li>• Suggest improvements</li>
              <li>• Find performance bottlenecks</li>
            </ul>
          </div>
        )}

        {messages.map((message) => {
          if (message.role === "user") {
            return (
              <motion.div
                key={`${message.createdAt}-${message.role}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex justify-end gap-3"
              >
                <div className="max-w-[80%] rounded-2xl bg-blue-600 px-4 py-3 text-white">
                  {message.content}
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={`${message.createdAt}-${message.role}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex gap-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600">
                <Bot className="h-5 w-5 text-white" />
              </div>

              <div className="max-w-[90%] flex-1 rounded-2xl border border-border bg-muted p-4">
                <div className="max-w-none text-sm leading-7">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={markdownComponents}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>

                {message.confidence !== undefined && (
                  <span
                    className={`mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${confidenceColor(
                      message.confidence
                    )}`}
                  >
                    {confidenceLabel(message.confidence)}
                    <span className="opacity-70">
                      {message.confidence}%
                    </span>
                  </span>
                )}

                {message.references && message.references.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.references.map((ref) => (
                      <span
                        key={ref}
                        className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-1 text-[11px] text-blue-300"
                      >
                        {ref}
                      </span>
                    ))}
                  </div>
                )}

                <p className="mt-2 text-[11px] text-muted-foreground">
                  {new Date(message.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </motion.div>
          );
        })}

        {isAsking && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600">
              <Bot className="h-5 w-5 text-white" />
            </div>

            <div className="max-w-[90%] rounded-2xl border border-border bg-muted p-4 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">
                Reading repository...
              </p>

              <div className="mt-2 space-y-1">
                {LOADING_STEPS.map((step, i) => (
                  <div
                    key={step}
                    className={`flex items-center gap-2 transition-opacity duration-300 ${
                      i <= loadingStep ? "opacity-100" : "opacity-30"
                    }`}
                  >
                    <span>{i <= loadingStep ? "✓" : "○"}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="sticky bottom-0 bg-card pt-4">
        <div className="flex gap-3">
          <textarea
            ref={textareaRef}
            rows={1}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (
                ((e.key === "Enter" && !e.shiftKey) ||
                  (e.key === "Enter" && e.ctrlKey)) &&
                !isAsking
              ) {
                e.preventDefault();
                handleAsk();
              }
            }}
            placeholder="Ask anything about this repository..."
            className="max-h-40 min-h-[48px] flex-1 resize-none rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/40"
          />

          <button
            onClick={() => handleAsk()}
            disabled={isAsking}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Repository-aware AI · Powered by Gemini · Analysis-based responses
        </p>
      </div>
    </section>
  );
}