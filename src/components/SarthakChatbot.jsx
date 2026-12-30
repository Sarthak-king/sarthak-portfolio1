import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Check,
  Copy,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  CHATBOT_META,
  getFollowUpSuggestions,
} from '../data/sarthakKnowledge';

const INITIAL_WELCOME = {
  id: 'welcome',
  role: 'assistant',
  content: CHATBOT_META.welcomeMessage,
  isWelcome: true,
};

/**
 * Renders safe lightweight inline formatting (**bold**, `code`) without dangerouslySetInnerHTML.
 */
function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-indigo-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

/**
 * Safe lightweight markdown block renderer (paragraphs & bullet lists).
 */
function MessageContent({ text }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-2">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        const isList = lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l.trim()));

        if (isList) {
          return (
            <ul key={bIdx} className="list-disc space-y-1 pl-4">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInline(line.trim().replace(/^[-*•]\s+/, ''))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx} className="whitespace-pre-wrap">
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {lIdx > 0 && <br />}
                {renderInline(line)}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export default function SarthakChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_WELCOME]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorInfo, setErrorInfo] = useState(null); // { code, message, retryText }
  const [copiedId, setCopiedId] = useState(null);
  const [followUps, setFollowUps] = useState([]);

  const endRef = useRef(null);
  const textareaRef = useRef(null);
  const abortRef = useRef(null);

  const hasConversation = messages.length > 1;

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isLoading, errorInfo, isOpen]);

  // Focus input when opened on desktop
  useEffect(() => {
    if (isOpen && window.matchMedia('(pointer: fine)').matches) {
      const t = setTimeout(() => textareaRef.current?.focus(), 200);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // Auto-resize textarea height cleanly
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 108)}px`;
  }, [input]);

  const sendMessage = async (rawText) => {
    const content = (rawText ?? input).trim();
    if (!content || isLoading) return;

    setInput('');
    setErrorInfo(null);

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setFollowUps([]);
    setIsLoading(true);

    // Build history payload (excluding welcome message)
    const apiMessages = nextMessages
      .filter((m) => !m.isWelcome)
      .map(({ role, content: text }) => ({ role, content: text }));

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorInfo({
          code: data?.code || 'ERROR',
          message:
            data?.error ||
            'Sarthak AI is temporarily unavailable. Please try again shortly.',
          retryText: content,
        });
        return;
      }

      if (!data?.reply) {
        setErrorInfo({
          code: 'EMPTY_RESPONSE',
          message: 'The AI service returned an empty reply. Please try again.',
          retryText: content,
        });
        return;
      }

      const aiMsg = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
      };

      setMessages((prev) => [...prev, aiMsg]);

      const askedSet = new Set(
        nextMessages
          .filter((m) => m.role === 'user')
          .map((m) => m.content.toLowerCase())
      );
      setFollowUps(getFollowUpSuggestions(content, askedSet));
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setErrorInfo({
        code: 'NETWORK_ERROR',
        message:
          'Unable to reach the AI backend endpoint (/api/chat). Make sure the server is running and try again.',
        retryText: content,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleClear = () => {
    if (abortRef.current) abortRef.current.abort();
    setMessages([INITIAL_WELCOME]);
    setInput('');
    setErrorInfo(null);
    setFollowUps([]);
    setIsLoading(false);
  };

  const handleRetry = () => {
    if (!errorInfo?.retryText || isLoading) return;
    const retryText = errorInfo.retryText;
    // Remove last user message before re-sending so conversation doesn't duplicate it
    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last?.role === 'user' && last.content === retryText) {
        return prev.slice(0, -1);
      }
      return prev;
    });
    setErrorInfo(null);
    setTimeout(() => sendMessage(retryText), 0);
  };

  const handleCopy = async (msg) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked silently
    }
  };

  return (
    <>
      {/* Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label={`${CHATBOT_META.name} — ${CHATBOT_META.tagline}`}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-3 z-[65] flex h-[min(78svh,600px)] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0a0c14]/[0.94] shadow-[0_28px_80px_-16px_rgba(0,0,0,0.9),0_0_48px_-20px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl sm:bottom-24 sm:right-6 sm:h-[min(620px,calc(100vh-124px))] sm:w-[404px]"
          >
            {/* Header */}
            <div className="relative flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-gradient-to-r from-blue-500/[0.09] via-indigo-500/[0.08] to-violet-500/[0.1] px-4 py-3.5 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-blue-500/30 to-violet-500/30 text-indigo-100 shadow-[0_6px_18px_-6px_rgba(99,102,241,0.7)]">
                  <Sparkles className="h-[18px] w-[18px]" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0a0c14] bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-[15px] font-semibold tracking-[-0.02em] text-white">
                    {CHATBOT_META.name}
                  </h3>
                  <p className="truncate text-[11.5px] text-zinc-400">
                    {CHATBOT_META.tagline}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={!hasConversation && !errorInfo}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Sarthak AI"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.1] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';

                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      isUser ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border ${
                        isUser
                          ? 'border-blue-400/30 bg-blue-500/20 text-blue-200'
                          : 'border-indigo-400/25 bg-gradient-to-br from-blue-500/20 to-violet-500/25 text-indigo-200'
                      }`}
                    >
                      {isUser ? (
                        <User className="h-3.5 w-3.5" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`group relative max-w-[82%] ${
                        isUser ? 'items-end' : 'items-start'
                      } flex flex-col`}
                    >
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                          isUser
                            ? 'rounded-tr-md bg-gradient-to-br from-blue-600/90 to-indigo-600/90 text-white shadow-[0_8px_24px_-10px_rgba(79,70,229,0.65)]'
                            : 'rounded-tl-md border border-white/[0.08] bg-white/[0.045] text-zinc-200'
                        }`}
                      >
                        <MessageContent text={msg.content} />
                      </div>

                      {/* Copy response button on assistant messages */}
                      {!isUser && !msg.isWelcome && (
                        <button
                          type="button"
                          onClick={() => handleCopy(msg)}
                          aria-label="Copy AI response"
                          className="mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-200"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Suggested Initial Questions */}
              {!hasConversation && !isLoading && (
                <div className="pt-1">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {CHATBOT_META.suggestedQuestions.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="rounded-xl border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-left text-xs text-zinc-300 transition-all duration-200 hover:border-indigo-400/40 hover:bg-indigo-500/15 hover:text-white"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-gradient-to-br from-blue-500/20 to-violet-500/25 text-indigo-200">
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-white/[0.08] bg-white/[0.045] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-300 [animation-delay:-0.25s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-300 [animation-delay:-0.12s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-300" />
                  </div>
                </div>
              )}

              {/* Graceful API / Config Error Banner */}
              {errorInfo && (
                <div
                  role="alert"
                  className="rounded-2xl border border-amber-400/25 bg-amber-500/[0.08] p-3.5 text-xs leading-relaxed text-amber-100/95"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <div className="space-y-2">
                      <p>{errorInfo.message}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleRetry}
                          className="rounded-full border border-amber-300/35 bg-amber-400/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-amber-100 transition-colors hover:bg-amber-400/25"
                        >
                          Retry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Follow-up Suggestions */}
              {hasConversation && !isLoading && !errorInfo && followUps.length > 0 && (
                <div className="pt-1">
                  <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                    Follow-ups
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {followUps.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-300 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/15 hover:text-white"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input Composer */}
            <div className="shrink-0 border-t border-white/[0.08] bg-black/30 p-3 sm:p-3.5">
              <div className="flex items-end gap-2 rounded-2xl border border-white/[0.1] bg-white/[0.035] p-1.5 pl-3.5 transition-colors focus-within:border-indigo-400/45 focus-within:bg-white/[0.05]">
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  maxLength={1200}
                  placeholder="Ask about Sarthak's projects, skills..."
                  aria-label="Message Sarthak AI"
                  className="max-h-[108px] flex-1 resize-none bg-transparent py-2 text-[13.5px] leading-snug text-white placeholder-zinc-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 text-white shadow-[0_6px_16px_-4px_rgba(99,102,241,0.65)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center font-mono text-[9.5px] tracking-[0.06em] text-zinc-500">
                Enter to send · Shift + Enter for new line
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Launcher Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Sarthak AI assistant' : 'Open Sarthak AI assistant'}
        aria-expanded={isOpen}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="group fixed bottom-4 right-4 z-[65] flex h-14 w-14 items-center justify-center rounded-full p-[1.5px] shadow-[0_14px_38px_-10px_rgba(99,102,241,0.75)] sm:bottom-6 sm:right-6"
        style={{
          background: 'linear-gradient(135deg, #60a5fa 0%, #818cf8 50%, #a78bfa 100%)',
        }}
      >
        <div className="relative flex h-full w-full items-center justify-center rounded-full bg-[#0b0d17] text-indigo-100 transition-colors group-hover:bg-[#111526]">
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -60, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 60, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -45, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="relative"
              >
                <MessageSquare className="h-5 w-5 text-indigo-200" />
                <Sparkles className="absolute -right-2 -top-2 h-3 w-3 text-blue-300" />
              </motion.span>
            )}
          </AnimatePresence>

          {!isOpen && (
            <span className="absolute right-1 top-1 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
            </span>
          )}
        </div>
      </motion.button>
    </>
  );
}
