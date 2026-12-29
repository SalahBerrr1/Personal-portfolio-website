"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Send, X } from "lucide-react";
import { profile } from "@/data/profile";

const MAX_LENGTH = 300;

const ALLOWED_TARGETS = new Set([
  "hero",
  "about",
  "project",
  "from-linkedin",
  "media",
  "certificates",
  "contact",
]);

const QUICK_CHIPS = [
  { label: "Projects", target: "project" },
  { label: "Skills", target: "about" },
  { label: "CV", action: "cv" },
  { label: "Contact", target: "contact" },
];

const EXAMPLE_QUESTIONS = [
  "What AI projects has Salah built?",
  "What does his logo mean?",
  "What languages does he speak?",
  "Tell me about Dash",
];

const ASSISTANT_NAME = profile.assistant?.name || "Sala";
const ASSISTANT_HEADER = profile.assistant?.headerTitle || "Sala · AI assistant";
const ASSISTANT_BUBBLE_TEXT =
  profile.assistant?.bubbleText ||
  "Hi, I'm Sala, Salah's AI assistant. Ask me if you need help!";
const ASSISTANT_BUTTON_AVATAR =
  profile.assistant?.buttonAvatar || "/images/salah-wave.jpg";

const IS_SALAH_AVATAR = ASSISTANT_BUTTON_AVATAR.includes("salah-wave");

const TORSO_CLIP_PATH = IS_SALAH_AVATAR
  ? "polygon(0% 59%, 34% 59%, 34% 56%, 58% 56%, 58% 57%, 67% 57%, 67% 77%, 100% 77%, 100% 100%, 0% 100%)"
  : "polygon(0% 64%, 37% 64%, 37% 58%, 55% 58%, 55% 64%, 70% 64%, 70% 74%, 100% 74%, 100% 100%, 0% 100%)";

const HEAD_CLIP_PATH = IS_SALAH_AVATAR
  ? "polygon(0% 0%, 67% 0%, 67% 57%, 58% 57%, 45% 63%, 34% 59%, 0% 59%)"
  : "polygon(0% 0%, 70% 0%, 70% 64%, 55% 64%, 46% 62%, 37% 64%, 0% 64%)";

const HAND_CLIP_PATH = IS_SALAH_AVATAR
  ? "inset(38% 0% 21% 67%)"
  : "inset(44% 0% 25% 70%)";

const HAND_ORIGIN = IS_SALAH_AVATAR ? "85% 78%" : "79% 74%";

function SalaAnimatedAvatar({ sizes = "112px", alt = `${ASSISTANT_NAME} waving`, masked = false }) {
  return (
    <div
      className={`relative w-full h-full animate-sala-body ${masked ? "drop-shadow-[0_6px_18px_rgba(0,0,0,0.9)]" : ""
        }`}
      style={
        masked
          ? {
            WebkitMaskImage:
              "radial-gradient(circle at 50% 50%, black 60%, transparent 82%)",
            maskImage:
              "radial-gradient(circle at 50% 50%, black 60%, transparent 82%)",
          }
          : undefined
      }
    >
      {/* Torso & Neck Base Layer (head and hand regions cut out) */}
      <Image
        src={ASSISTANT_BUTTON_AVATAR}
        alt={alt}
        fill
        sizes={sizes}
        style={{
          clipPath: TORSO_CLIP_PATH,
        }}
        className="object-cover select-none pointer-events-none"
      />

      {/* Animated Head Layer (gentle friendly head tilt from the neck) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-sala-head pointer-events-none select-none"
      >
        <Image
          src={ASSISTANT_BUTTON_AVATAR}
          alt=""
          fill
          sizes={sizes}
          style={{
            clipPath: HEAD_CLIP_PATH,
          }}
          className="object-cover select-none pointer-events-none"
        />
      </div>

      {/* Animated Hand-Only Layer (pivoting at the wrist) */}
      <div
        aria-hidden="true"
        style={{ transformOrigin: HAND_ORIGIN }}
        className="absolute inset-0 animate-hand-wave pointer-events-none select-none"
      >
        <Image
          src={ASSISTANT_BUTTON_AVATAR}
          alt=""
          fill
          sizes={sizes}
          style={{
            clipPath: HAND_CLIP_PATH,
          }}
          className="object-cover select-none pointer-events-none"
        />
      </div>
    </div>
  );
}

const INITIAL_MESSAGES = [
  {
    id: "greeting",
    role: "assistant",
    text:
      profile.assistant?.greeting ||
      "Hi, I'm Sala, Salah's AI assistant. Ask me about his work.",
  },
];

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isBubbleDismissed, setIsBubbleDismissed] = useState(false);
  const [isBubbleVisible, setIsBubbleVisible] = useState(false);
  const [isBubbleHovered, setIsBubbleHovered] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const hasShownBubbleRef = useRef(false);

  // Periodically float the greeting bubble in and out while closed
  useEffect(() => {
    if (isOpen || isBubbleDismissed || isBubbleHovered) return;

    const delay = isBubbleVisible
      ? 6000
      : hasShownBubbleRef.current
        ? 5000
        : 1200;

    const timer = setTimeout(() => {
      if (!isBubbleVisible) {
        hasShownBubbleRef.current = true;
      }
      setIsBubbleVisible((prev) => !prev);
    }, delay);

    return () => clearTimeout(timer);
  }, [isOpen, isBubbleDismissed, isBubbleHovered, isBubbleVisible]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Auto-scroll messages to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isSending]);

  // Focus input when opened on desktop
  useEffect(() => {
    if (isOpen && typeof window !== "undefined" && window.innerWidth >= 640) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const navigateToTarget = useCallback((targetId) => {
    if (!targetId || !ALLOWED_TARGETS.has(targetId)) return;

    const el = document.getElementById(targetId);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "start" });

    // Brief visual highlight on the target section
    el.classList.add(
      "ring-1",
      "ring-white/50",
      "rounded-2xl",
      "transition-all",
      "duration-500"
    );
    setTimeout(() => {
      el.classList.remove("ring-1", "ring-white/50", "rounded-2xl");
    }, 1500);

    // Close panel on mobile after navigating
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setIsOpen(false);
    }
  }, []);

  const handleChipClick = useCallback(
    (chip) => {
      if (chip.action === "cv") {
        window.open(
          profile.links?.resumePdf || "/Salah-Berredjem_resume.pdf",
          "_blank",
          "noopener,noreferrer"
        );
        if (typeof window !== "undefined" && window.innerWidth < 768) {
          setIsOpen(false);
        }
        return;
      }

      if (chip.target) {
        navigateToTarget(chip.target);
      }
    },
    [navigateToTarget]
  );

  const sendMessage = useCallback(
    async (rawText) => {
      const trimmed = rawText.trim();
      if (!trimmed || isSending) return;

      const userMsg = {
        id: `user-${Date.now()}`,
        role: "user",
        text: trimmed.slice(0, MAX_LENGTH),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsSending(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userMsg.text }),
        });

        const data = await res.json().catch(() => null);
        const replyText =
          data?.answer ||
          "Sorry, I couldn't respond right now. Use the quick buttons below or jump to Contact.";

        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            text: replyText,
          },
        ]);

        if (data?.target && ALLOWED_TARGETS.has(data.target)) {
          navigateToTarget(data.target);
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: "assistant",
            text: "Network error — the quick buttons below still work, or you can jump directly to Contact.",
          },
        ]);
      } finally {
        setIsSending(false);
      }
    },
    [isSending, navigateToTarget]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Panel */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Portfolio Assistant"
          className="fixed bottom-20 left-3 right-3 sm:left-auto sm:right-6 z-[70] sm:w-[370px] max-h-[75vh] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <header className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/60 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="relative h-9 w-9 rounded-full overflow-hidden bg-black border border-white/30 shrink-0 animate-box-flash">
                <SalaAnimatedAvatar sizes="36px" alt={ASSISTANT_NAME} />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-white animate-text-flash">
                {ASSISTANT_HEADER}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={`Close ${ASSISTANT_NAME}`}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </header>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3 min-h-[180px]">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <p
                    dir="auto"
                    className={`max-w-[85%] px-3.5 py-2.5 text-xs font-normal leading-[1.7] ${isUser
                      ? "bg-white text-black rounded-2xl rounded-br-sm"
                      : "bg-white/[0.06] border border-white/15 text-neutral-200 rounded-2xl rounded-bl-sm"
                      }`}
                  >
                    {msg.text}
                  </p>
                </div>
              );
            })}

            {messages.length === 1 && !isSending && (
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-500 px-1">
                  Try asking
                </p>
                <div className="flex flex-col items-start gap-1.5">
                  {EXAMPLE_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      className="text-left px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.1] border border-white/15 hover:border-white/40 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isSending && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white/[0.06] border border-white/15 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* 4 Quick-Action Chips (scroll directly, no AI call) */}
          <div className="px-4 py-2.5 border-t border-white/10 flex flex-wrap items-center gap-1.5 bg-black/40 shrink-0">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => handleChipClick(chip)}
                className="px-3 py-1 rounded-full bg-white/[0.05] hover:bg-white hover:text-black border border-white/20 text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-200 transition-colors duration-150 cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-white/10 bg-black/70 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, MAX_LENGTH))}
              maxLength={MAX_LENGTH}
              placeholder="Ask in EN, FR, or AR..."
              aria-label="Ask a question"
              disabled={isSending}
              className="flex-1 min-w-0 h-10 px-3.5 rounded-xl bg-white/[0.05] border border-white/15 focus:border-white/50 text-xs sm:text-sm text-white placeholder:text-neutral-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="Send message"
              className="h-10 w-10 shrink-0 rounded-xl bg-white text-black hover:bg-neutral-200 disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
            >
              <Send size={15} />
            </button>
          </form>
        </section>
      )}

      {/* Floating speech bubble emerging from Sala (from the right) when closed */}
      {!isOpen && !isBubbleDismissed && (
        <div
          onMouseEnter={() => setIsBubbleHovered(true)}
          onMouseLeave={() => setIsBubbleHovered(false)}
          aria-hidden={!isBubbleVisible}
          className={`fixed bottom-7 right-[6.75rem] sm:bottom-9 sm:right-[8.25rem] z-[70] max-w-[205px] sm:max-w-[240px] origin-bottom-right transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isBubbleVisible
            ? "opacity-100 translate-x-0 translate-y-0 scale-100"
            : "opacity-0 translate-x-7 translate-y-2 scale-75 pointer-events-none"
            }`}
        >
          <div className={isBubbleVisible ? "animate-bubble-float" : ""}>
            <div
              className={`relative bg-black/95 backdrop-blur-md border border-white/30 hover:border-white/60 text-white rounded-2xl rounded-br-sm px-3.5 py-2.5 pr-7 shadow-[0_10px_30px_rgba(0,0,0,0.85)] transition-colors ${isBubbleVisible ? "animate-box-flash" : ""
                }`}
            >
              <button
                type="button"
                tabIndex={isBubbleVisible ? 0 : -1}
                onClick={() => setIsOpen(true)}
                className="text-left text-[11px] sm:text-xs leading-snug text-neutral-100 hover:text-white cursor-pointer block focus:outline-none"
              >
                {ASSISTANT_BUBBLE_TEXT}
              </button>

              <button
                type="button"
                tabIndex={isBubbleVisible ? 0 : -1}
                onClick={() => setIsBubbleDismissed(true)}
                aria-label="Dismiss greeting message"
                className="absolute top-1.5 right-1.5 p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={11} />
              </button>

              {/* Speech bubble pointer toward Sala */}
              <span
                aria-hidden="true"
                className="absolute -right-[6px] bottom-3 w-2.5 h-2.5 rotate-45 bg-black border-r border-t border-white/30"
              />
            </div>
          </div>
        </div>
      )}

      {/* Floating Assistant Trigger (Animated character in black circle when closed, round X when open) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? `Close ${ASSISTANT_NAME}` : `Open ${ASSISTANT_NAME}`}
        aria-expanded={isOpen}
        className={
          isOpen
            ? "fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[70] h-12 w-12 rounded-full bg-black hover:bg-neutral-900 text-white border border-white/35 hover:border-white animate-box-flash flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            : "group fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[70] w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-black border border-white/25 hover:border-white/60 overflow-hidden p-0 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        }
      >
        {isOpen ? (
          <X size={20} strokeWidth={2.25} />
        ) : (
          <SalaAnimatedAvatar sizes="112px" />
        )}
      </button>
    </>
  );
}
