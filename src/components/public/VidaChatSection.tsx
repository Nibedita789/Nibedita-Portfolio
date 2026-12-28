import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  LuBot,
  LuSendHorizontal,
  LuSparkles,
  LuRotateCcw,
  LuShieldCheck,
  LuArrowUpRight,
} from "react-icons/lu";
import { apiRequest } from "../../api/apiClient";
import {
  ChatMessage,
  VidaChatResponse,
  VidaChatSectionProps,
} from "./VidaChatSection.types";

const QUICK_PROMPTS = [
  "Who is Nibedita?",
  "How do I request access?",
  "What is Vida AI?",
];

const isValidSessionId = (id: string | null): id is string =>
  typeof id === "string" &&
  /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id);

const formatTime = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const normalizeMarkdown = (raw: string): string =>
  raw
    .replace(/\*\*\*([^*\n]+)\*\*\*/g, "**$1**")
    .replace(/^(\s*[-*])\s+\*\*/gm, "$1 **");

export const VidaChatSection: React.FC<VidaChatSectionProps> = ({
  visitorId,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hi! I'm Vida, Nibedita's AI buddy. Ask me anything about this portfolio or how to unlock full access.",
      timestamp: formatTime(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const chatBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.removeItem("vidaChatSessionId");
  }, []);

  useEffect(() => {
    const el = chatBoxRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const createChatSession = async (): Promise<string> => {
    const body = visitorId ? { visitorId: Number(visitorId) } : {};
    const result = await apiRequest<{ sessionId: string }>(
      "/api/chat-sessions",
      {
        method: "POST",
        body: JSON.stringify(body),
      },
    );
    if (!isValidSessionId(result.sessionId)) {
      throw new Error("Server returned an invalid chat session ID.");
    }
    setSessionId(result.sessionId);
    localStorage.setItem("vidaChatSessionId", result.sessionId);
    return result.sessionId;
  };

  const ensureSession = async (): Promise<string> => {
    if (isValidSessionId(sessionId)) return sessionId;
    return createChatSession();
  };

  const submitMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "user",
        text: trimmed,
        timestamp: formatTime(),
      },
    ]);
    setInput("");
    setLoading(true);

    try {
      let activeId = await ensureSession();
      let result: VidaChatResponse;
      try {
        result = await apiRequest<VidaChatResponse>("/api/vida/chat", {
          method: "POST",
          body: JSON.stringify({ sessionId: activeId, message: trimmed }),
        });
      } catch (err: any) {
        if (!/session not found/i.test(err.message)) throw err;
        localStorage.removeItem("vidaChatSessionId");
        setSessionId(null);
        activeId = await createChatSession();
        result = await apiRequest<VidaChatResponse>("/api/vida/chat", {
          method: "POST",
          body: JSON.stringify({ sessionId: activeId, message: trimmed }),
        });
      }

      if (result.sessionId) {
        setSessionId(result.sessionId);
        localStorage.setItem("vidaChatSessionId", result.sessionId);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "bot",
          text: result.answer || "Vida couldn't generate a response just now.",
          timestamp: formatTime(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "bot",
          text: "I'm having trouble connecting right now. Please try again in a moment.",
          timestamp: formatTime(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSessionId(null);
    localStorage.removeItem("vidaChatSessionId");
    setMessages([
      {
        id: crypto.randomUUID(),
        role: "bot",
        text: "Chat refreshed! What would you like to know about Nibedita's portfolio?",
        timestamp: formatTime(),
      },
    ]);
  };

  return (
    <section id="vida" className="py-20">
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5b46f6]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#5b46f6]">
              <LuSparkles className="h-3.5 w-3.5" />
              Interactive Assistant
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14131a] sm:text-4xl">
              Meet Vida AI
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#645d75]">
            Ask quick questions about this space before requesting full
            portfolio access.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[28px] border border-[#e6e0f0] bg-white shadow-[0_24px_80px_rgba(41,38,56,0.08)]">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ece6f5] bg-white/90 px-6 py-4 backdrop-blur-md">
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#7656a5] to-[#5b46f6] text-white shadow-md shadow-[#5b46f6]/20">
                  <LuBot className="h-5 w-5" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-[#1f1b2e]">
                    Vida AI
                  </h3>
                  <span className="rounded-full bg-[#f4effa] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6a4ec2]">
                    Gemini
                  </span>
                </div>
                <p className="text-xs text-[#6f6980]">Online · Ready to help</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              title="New conversation"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e2dceb] bg-[#faf9fc] px-3.5 py-2 text-xs font-semibold text-[#4a435c] transition hover:border-[#6a4ec2]/40 hover:bg-white hover:text-[#6a4ec2] cursor-pointer"
            >
              <LuRotateCcw className="h-3.5 w-3.5" />
              New Chat
            </button>
          </div>

          {/* Messages Area (scrollable, scrollbar hidden) */}
          <div
            ref={chatBoxRef}
            data-chat-scroll="true"
            className="no-scrollbar flex h-[380px] flex-col gap-4 overflow-y-auto bg-gradient-to-b from-[#faf9fd] to-[#ffffff] p-5 sm:p-7"
          >
            {messages.map((m) => {
              const isUser = m.role === "user";
              return (
                <div
                  key={m.id}
                  className={`flex items-end gap-2.5 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-[#f1ecf8] text-[#6a4ec2]">
                      <LuSparkles className="h-3.5 w-3.5" />
                    </div>
                  )}

                  <div
                    className={`flex max-w-[82%] flex-col sm:max-w-[70%] ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    {isUser ? (
                      <div className="whitespace-pre-wrap rounded-2xl rounded-br-sm bg-gradient-to-r from-[#7656a5] to-[#5b46f6] px-4 py-3 text-sm leading-relaxed text-white shadow-md shadow-[#5b46f6]/15">
                        {m.text}
                      </div>
                    ) : (
                      <div className="rounded-2xl rounded-bl-sm border border-[#ece6f5] bg-white px-4 py-3 text-sm leading-relaxed text-[#292638] shadow-[0_4px_16px_rgba(41,38,56,0.04)] [&_p]:mb-2 [&_p:last-child]:mb-0 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_strong]:font-bold [&_strong]:text-[#1f1b2e]">
                        <ReactMarkdown>
                          {normalizeMarkdown(m.text)}
                        </ReactMarkdown>
                      </div>
                    )}
                    {m.timestamp && (
                      <span className="mt-1 px-1 text-[10px] font-medium text-[#9891aa]">
                        {m.timestamp}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-end gap-2.5">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-[#f1ecf8] text-[#6a4ec2]">
                  <LuSparkles className="h-3.5 w-3.5" />
                </div>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#ece6f5] bg-white px-4 py-3.5 shadow-[0_4px_16px_rgba(41,38,56,0.04)]">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#7656a5]/60 [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#7656a5]/60 [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#7656a5]/60" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#f0ebf6] bg-[#faf9fd]/70 px-5 py-3 sm:px-7">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#8a829e]">
              Try:
            </span>
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => submitMessage(prompt)}
                className="inline-flex items-center gap-1 rounded-full border border-[#e2dceb] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4a435c] transition hover:border-[#6a4ec2]/50 hover:bg-[#f6f3fc] hover:text-[#6a4ec2] disabled:opacity-50 cursor-pointer"
              >
                {prompt}
                <LuArrowUpRight className="h-3 w-3 opacity-60" />
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitMessage(input);
            }}
            className="border-t border-[#ece6f5] bg-white p-4 sm:px-6"
          >
            <div className="flex items-center gap-2 rounded-2xl border border-[#e2dceb] bg-[#faf9fc] p-1.5 pl-4 transition focus-within:border-[#6a4ec2] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6a4ec2]/10">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1000}
                placeholder="Ask Vida anything about this portfolio..."
                className="flex-1 bg-transparent py-2 text-sm text-[#1f1b2e] placeholder:text-[#9891aa] outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7656a5] to-[#5b46f6] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#5b46f6]/20 transition hover:opacity-95 disabled:opacity-45 cursor-pointer"
              >
                <span>Send</span>
                <LuSendHorizontal className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] text-[#8a829e]">
              <span className="inline-flex items-center gap-1">
                <LuShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Private portfolio data stays protected
              </span>
              <span>{input.length}/1000</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
