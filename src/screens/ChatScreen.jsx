import React, { useEffect, useRef, useState } from 'react';
import { Send, Phone, Calendar } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/mockData';
import { SafeImage } from '../components/ui/SafeImage';

const QUICK_REPLIES = [
  'Dry-hire alcohol list?',
  'Travel fee to Orlando?',
  'Custom drink menu',
  'Book bartending class',
];

function getAutoReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes('alcohol') || lower.includes('dry')) {
    return "Because we're dry-hire, you provide the spirits and we send an exact bottle & mixer list! Tap 'Alcohol Shopping Helper' in the menu anytime. 🍸";
  }
  if (lower.includes('travel') || lower.includes('orlando') || lower.includes('fee')) {
    return 'Sanford & nearby areas are $0 travel fee. Venues outside our local radius carry a flat $25 travel fee!';
  }
  if (lower.includes('class')) {
    return "Our Hands-On Bartending Classes are $50/guest and include shakers, mixers & garnishes — iconic for girls' nights! ✨";
  }
  return "Got it, glam! 💖 Ca'Twinkle or a Mixin & Fixin coordinator will confirm your custom drink menu details right away.";
}

export function ChatScreen({
  messages,
  onSendMessage,
  activeBooking,
  onOpenCallSheet,
  onOpenBookings,
}) {
  const [draft, setDraft] = useState('');
  const endRef = useRef(null);
  const founder = TEAM_MEMBERS[0];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const submitText = (text) => {
    const clean = text.trim();
    if (!clean) return;
    onSendMessage(clean, getAutoReply(clean));
    setDraft('');
  };

  return (
    <div className="flex flex-col flex-1 h-full min-h-0">
      {/* Contact Header */}
      <div className="shrink-0 bg-surface border-b border-border px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-11 h-11 rounded-2xl overflow-hidden border border-border shrink-0 bg-surface-low">
            <SafeImage
              src={founder.image}
              alt={founder.name}
              width={44}
              height={44}
              className="w-full h-full object-cover object-top"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-surface"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-bold text-ink truncate">{founder.name}</h1>
            <p className="text-[11px] text-muted truncate">
              Mixin &amp; Fixin Concierge • Replies fast ✨
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenCallSheet}
          aria-label="Call Mixin and Fixin"
          className="w-10 h-10 rounded-full bg-surface-low border border-border flex items-center justify-center text-ink hover:bg-surface-tint shrink-0"
        >
          <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
        </button>
      </div>

      {/* Booking Context Banner */}
      {activeBooking && (
        <button
          type="button"
          onClick={onOpenBookings}
          className="shrink-0 bg-surface-low border-b border-border px-4 py-2 flex items-center justify-between gap-2 text-left hover:bg-surface-tint transition"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Calendar className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-ink truncate">
              {activeBooking.packageName} • {activeBooking.date} ({activeBooking.id})
            </p>
          </div>
          <span className="text-[11px] font-bold text-primary shrink-0">View</span>
        </button>
      )}

      {/* Message Thread */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                  isUser
                    ? 'bg-primary text-on-primary rounded-br-sm'
                    : 'bg-surface text-ink border border-border rounded-bl-sm'
                }`}
              >
                <p>{msg.text}</p>
              </div>
              <span className="text-[10px] text-muted mt-1 px-1 tabular-nums">
                {msg.author} • {msg.time}
              </span>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Quick Reply Chips + Input */}
      <div className="shrink-0 px-4 pt-2 pb-[calc(5.25rem+var(--safe-bottom))] space-y-2.5 bg-bg/90 border-t border-border/70">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {QUICK_REPLIES.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => submitText(chip)}
              className="shrink-0 min-h-[36px] px-3 rounded-full bg-surface border border-border text-[11px] font-semibold text-ink hover:bg-surface-low inline-flex items-center gap-1"
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitText(draft);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            aria-label="Write a message"
            placeholder="Ask about drinks, setup, or your date..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="flex-1 min-h-[44px] rounded-full border border-border bg-surface px-4 text-xs text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 hover:opacity-95 active:scale-95 transition"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
