"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import StarField from "@/components/StarField";
import MessageBubble, { Message } from "@/components/MessageBubble";
import TypingIndicator from "@/components/TypingIndicator";
import SuggestedQuestions from "@/components/SuggestedQuestions";
import styles from "./page.module.css";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  const handleSubmit = useCallback(
    async (messageText?: string) => {
      const text = (messageText ?? input).trim();
      if (!text || isLoading) return;

      const userMessage: Message = { role: "user", content: text };
      const updatedMessages = [...messages, userMessage];

      setMessages(updatedMessages);
      setInput("");
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: updatedMessages }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Signal lost in deep space");
        }

        const data = await res.json();
        const assistantMessage: Message = {
          role: "assistant",
          content: data.content,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Signal lost in deep space. Please try again."
        );
        // Remove the user message on error so they can retry
        setMessages(messages);
      } finally {
        setIsLoading(false);
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    },
    [input, isLoading, messages]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSuggestion = (question: string) => {
    setInput(question);
    handleSubmit(question);
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
    inputRef.current?.focus();
  };

  const isEmpty = messages.length === 0;

  return (
    <div className={styles.root}>
      {/* Background */}
      <StarField />

      {/* Main layout */}
      <div className={styles.layout}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <span className={styles.logoEmoji}>🌌</span>
              <div className={styles.orbitRing} />
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>AstroMind</span>
              <span className={styles.logoTagline}>Space Exploration AI</span>
            </div>
          </div>

          <div className={styles.headerRight}>
            <div className={styles.statusBadge}>
              <span className={styles.statusDot} />
              <span>Online</span>
            </div>
            {!isEmpty && (
              <button className={styles.clearBtn} onClick={clearChat}>
                New Chat
              </button>
            )}
          </div>
        </header>

        {/* Chat area */}
        <main className={styles.chatArea}>
          {isEmpty ? (
            /* Welcome / Empty state */
            <div className={styles.emptyState}>
              <div className={styles.heroIcon}>
                <span className={styles.heroEmoji}>🚀</span>
                <div className={styles.heroRing1} />
                <div className={styles.heroRing2} />
              </div>
              <h1 className={styles.heroTitle}>
                Explore the <span className={styles.gradientText}>Universe</span>
              </h1>
              <p className={styles.heroSubtitle}>
                Ask AstroMind anything about space — from black holes to the Big Bang,
                from Mars missions to distant galaxies. The cosmos awaits.
              </p>
              <div className={styles.suggestedLabel}>
                <span>✦</span> Try asking...
              </div>
              <SuggestedQuestions onSelect={handleSuggestion} />
            </div>
          ) : (
            /* Messages */
            <div className={styles.messages}>
              {messages.map((msg, idx) => (
                <MessageBubble
                  key={idx}
                  message={msg}
                  isLatest={idx === messages.length - 1}
                />
              ))}
              {isLoading && <TypingIndicator />}
              {error && (
                <div className={styles.errorState}>
                  <span className={styles.errorIcon}>📡</span>
                  <div className={styles.errorContent}>
                    <p className={styles.errorTitle}>Signal lost in deep space</p>
                    <p className={styles.errorMsg}>{error}</p>
                    <button
                      className={styles.retryBtn}
                      onClick={() => handleSubmit(messages[messages.length - 1]?.content)}
                    >
                      🔄 Retry transmission
                    </button>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </main>

        {/* Input area */}
        <footer className={styles.inputArea}>
          {isEmpty && (
            <div className={styles.inputHint}>
              Press <kbd>Enter</kbd> to send · <kbd>Shift+Enter</kbd> for new line
            </div>
          )}
          <div className={styles.inputWrapper}>
            <textarea
              ref={inputRef}
              className={styles.textarea}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about black holes, missions, planets, stars..."
              rows={1}
              maxLength={2000}
              disabled={isLoading}
              id="chat-input"
            />
            <button
              className={`${styles.sendBtn} ${input.trim() && !isLoading ? styles.sendBtnActive : ""}`}
              onClick={() => handleSubmit()}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              id="send-button"
            >
              {isLoading ? (
                <span className={styles.sendLoading}>⟳</span>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>
          <p className={styles.footer}>
            AstroMind · Powered by Gemini · Built for explorers of the cosmos
          </p>
        </footer>
      </div>
    </div>
  );
}
