import { ImageIcon } from "lucide-react";

import {
  CARD_CONTEXTS,
  FIXED_REFLECTION_QUESTIONS,
  type CardContextId,
  type GeneratedConversationCard,
} from "@/lib/conversation-cards";

type ConversationCardPreviewProps = {
  card: GeneratedConversationCard;
  context: CardContextId;
};

export function ConversationCardPreview({
  card,
  context,
}: ConversationCardPreviewProps) {
  const contextConfig = CARD_CONTEXTS[context];
  const tagClass =
    context === "ETZ"
      ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
      : "bg-amber-50 text-amber-900 ring-amber-200";

  return (
    <article className="overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_24px_80px_-48px_rgba(15,23,42,0.5)]">
      <header className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
          Gesprekskaart
        </p>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${tagClass}`}
        >
          {contextConfig.shortLabel}
        </span>
      </header>

      <div className="space-y-6 p-5 sm:p-6">
        <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-black/10 bg-stone-100 text-center text-sm text-stone-500">
          <ImageIcon className="h-9 w-9 text-stone-400" strokeWidth={1.5} />
          <span>Voeg hier een afbeelding in met Midjourney, DALL-E of stockfoto</span>
        </div>

        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold leading-tight text-stone-950 sm:text-3xl">
            {card.title}
          </h2>
          <p className="text-base leading-8 text-stone-700">{card.story}</p>
          <blockquote className="rounded-r-2xl border-l-4 border-blue-300 bg-blue-50 px-5 py-4 font-serif text-lg italic leading-7 text-blue-800">
            {card.closingQuestion}
          </blockquote>
        </div>

        <div className="space-y-2">
          {FIXED_REFLECTION_QUESTIONS.map((question) => (
            <p key={question} className="text-sm font-semibold text-stone-900">
              {question}
            </p>
          ))}
        </div>

        <div className="rounded-2xl border border-black/10 bg-stone-100 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
            Afbeeldingsprompt
          </p>
          <p className="text-sm leading-6 text-stone-600">{card.imagePrompt}</p>
        </div>
      </div>
    </article>
  );
}
