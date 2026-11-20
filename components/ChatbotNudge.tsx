"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, MessageCircle, Send, X } from "lucide-react";
import { whatsappChatbotUrl } from "@/lib/whatsapp";

const DISMISSED_KEY = "ali_chatbot_nudge_dismissed";
const WHATSAPP_CHATBOT_URL = whatsappChatbotUrl;
const OPEN_WEBSITE_CHAT_EVENT = "ali-open-website-chat";

export function ChatbotNudge() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(DISMISSED_KEY) === "true") return;

    const timer = window.setTimeout(() => setIsVisible(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  const dismiss = () => {
    window.sessionStorage.setItem(DISMISSED_KEY, "true");
    setIsVisible(false);
  };

  const openWebsiteChat = () => {
    window.dispatchEvent(new Event(OPEN_WEBSITE_CHAT_EVENT));
    dismiss();
  };

  return (
    <div className="fixed bottom-24 right-4 z-[70] w-[calc(100vw-2rem)] max-w-sm sm:bottom-28 sm:right-6">
      <div className="relative rounded-2xl border border-brand-accent/40 bg-brand-card/95 p-4 shadow-soft backdrop-blur">
        <button
          type="button"
          aria-label="Dismiss chatbot prompt"
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-brand-dim hover:bg-white/10"
          onClick={dismiss}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex gap-3 pr-8">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-accent/40 bg-brand-accent/10 text-brand-accent">
            <MessageCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">Try Ali's chatbot</p>
            <p className="mt-1 text-sm leading-relaxed text-brand-dim">
              Ask on WhatsApp, or chat here on the website about AI, automation, projects, or hiring.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <a
            href={WHATSAPP_CHATBOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent min-h-10 rounded-2xl text-sm"
            onClick={dismiss}
          >
            <Send className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            className="btn min-h-10 rounded-2xl text-sm"
            onClick={openWebsiteChat}
          >
            <MessageCircle className="h-4 w-4" />
            Chat Here
          </button>
        </div>

        <div className="mt-3 flex items-center justify-end gap-2 text-xs text-brand-dim">
          <span>Website chat is below</span>
          <ArrowDownRight className="h-5 w-5 text-brand-accent" aria-hidden="true" />
        </div>

        <div className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 border-b border-r border-brand-accent/40 bg-brand-card" />
      </div>
    </div>
  );
}
