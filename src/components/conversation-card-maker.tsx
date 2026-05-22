"use client";

import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Globe2,
  Hospital,
  LoaderCircle,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { type FormEvent, useMemo, useState } from "react";

import { ConversationCardPreview } from "@/components/conversation-card-preview";
import {
  CARD_CONTEXTS,
  CONVERSATION_CASES,
  CUSTOM_CASE_ID,
  FIXED_REFLECTION_QUESTIONS,
  type CardContextId,
  type GeneratedConversationCard,
} from "@/lib/conversation-cards";

type GenerateResponse = GeneratedConversationCard & {
  error?: string;
};

export function ConversationCardMaker() {
  const [context, setContext] = useState<CardContextId>("ETZ");
  const [selectedCaseId, setSelectedCaseId] = useState(CONVERSATION_CASES[0].id);
  const [customTopic, setCustomTopic] = useState("");
  const [card, setCard] = useState<GeneratedConversationCard | null>(null);
  const [cardContext, setCardContext] = useState<CardContextId>("ETZ");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCase = useMemo(
    () => CONVERSATION_CASES.find((item) => item.id === selectedCaseId),
    [selectedCaseId],
  );

  async function generateCard(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const requestedContext = context;
    const requestedCaseId = selectedCaseId;
    const requestedCustomTopic = customTopic;
    setError(null);
    setCopied(false);
    setIsLoading(true);
    setCard(null);

    try {
      const response = await fetch("/api/conversation-cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          context: requestedContext,
          caseId: requestedCaseId,
          customTopic:
            requestedCaseId === CUSTOM_CASE_ID ? requestedCustomTopic : undefined,
        }),
      });

      const data = (await response.json()) as GenerateResponse;

      if (!response.ok) {
        throw new Error(data.error ?? "Genereren is mislukt.");
      }

      setCard({
        title: data.title,
        story: data.story,
        closingQuestion: data.closingQuestion,
        imagePrompt: data.imagePrompt,
      });
      setCardContext(requestedContext);
    } catch (generateError) {
      setError(
        generateError instanceof Error
          ? generateError.message
          : "Er ging iets mis. Probeer opnieuw.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function copyCard() {
    if (!card) return;

    await navigator.clipboard.writeText(
      [
        card.title,
        "",
        card.story,
        "",
        card.closingQuestion,
        "",
        ...FIXED_REFLECTION_QUESTIONS,
      ].join("\n"),
    );

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
      <motion.form
        id="generator"
        onSubmit={generateCard}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="rounded-[28px] border border-black/10 bg-white p-5 shadow-[0_24px_80px_-54px_rgba(15,23,42,0.5)] sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
              Nieuwe kaart genereren
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-stone-950">
              Kies context en casus
            </h2>
          </div>
          <Sparkles className="h-5 w-5 text-blue-700" />
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {(["ETZ", "ALGEMEEN"] as const).map((contextId) => {
            const isActive = context === contextId;
            const Icon = contextId === "ETZ" ? Hospital : Globe2;

            return (
              <button
                key={contextId}
                type="button"
                onClick={() => setContext(contextId)}
                className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "border-blue-700 bg-blue-700 text-white shadow-lg shadow-blue-900/10"
                    : "border-black/10 bg-stone-50 text-stone-600 hover:border-black/20 hover:bg-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {CARD_CONTEXTS[contextId].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-2">
          {CONVERSATION_CASES.map((caseItem, index) => {
            const isActive = selectedCaseId === caseItem.id;

            return (
              <button
                key={caseItem.id}
                type="button"
                onClick={() => setSelectedCaseId(caseItem.id)}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                  isActive
                    ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                    : "border-black/10 bg-stone-50 text-stone-700 hover:border-black/20 hover:bg-white"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isActive
                      ? "bg-emerald-800 text-white"
                      : "bg-black/5 text-stone-600"
                  }`}
                >
                  {index + 1}
                </span>
                <span>{caseItem.title}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setSelectedCaseId(CUSTOM_CASE_ID)}
            className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
              selectedCaseId === CUSTOM_CASE_ID
                ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                : "border-black/10 bg-stone-50 text-stone-700 hover:border-black/20 hover:bg-white"
            }`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                selectedCaseId === CUSTOM_CASE_ID
                  ? "bg-emerald-800 text-white"
                  : "bg-black/5 text-stone-600"
              }`}
            >
              +
            </span>
            <span>Eigen onderwerp...</span>
          </button>
        </div>

        {selectedCaseId === CUSTOM_CASE_ID ? (
          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-semibold text-stone-700">
              Beschrijf het dilemma of de situatie
            </span>
            <textarea
              value={customTopic}
              onChange={(event) => setCustomTopic(event.target.value)}
              rows={5}
              className="w-full resize-none rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm leading-6 text-stone-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              placeholder="Beschrijf het dilemma of de situatie..."
            />
          </label>
        ) : selectedCase ? (
          <div className="mt-5 rounded-2xl border border-black/10 bg-stone-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
              Geselecteerde casus
            </p>
            <p className="mt-2 line-clamp-4 text-sm leading-6 text-stone-600">
              {selectedCase.text}
            </p>
          </div>
        ) : null}

        {error ? (
          <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isLoading}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/10 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          {isLoading ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Kaart wordt gegenereerd...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Genereer gesprekskaart
            </>
          )}
        </button>
      </motion.form>

      <div className="space-y-4">
        {isLoading ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[28px] border border-black/10 bg-white p-8 text-center shadow-sm"
          >
            <div className="mx-auto mb-4 flex w-max gap-2">
              {[0, 1, 2].map((item) => (
                <span
                  key={item}
                  className="h-2.5 w-2.5 animate-pulse rounded-full bg-blue-700"
                  style={{ animationDelay: `${item * 150}ms` }}
                />
              ))}
            </div>
            <p className="text-sm text-stone-500">Kaart wordt gegenereerd...</p>
          </motion.div>
        ) : null}

        {card ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-3"
          >
            <ConversationCardPreview card={card} context={cardContext} />
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={copyCard}
                className="flex items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    Gekopieerd
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Kopieren
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => void generateCard()}
                className="flex items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
              >
                <RefreshCw className="h-4 w-4" />
                Opnieuw genereren
              </button>
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
