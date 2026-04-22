"use client";

import { motion } from "framer-motion";
import { Copy, LoaderCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { DilemmaCard } from "@/components/dilemma-card";
import { EXAMPLE_CARDS } from "@/lib/example-cards";

type GeneratedCard = {
  slug: string;
  story: string;
  imageUrl: string;
  createdAt: string;
};

type CoverCard = {
  input: string;
  story: string;
};

export default function Home() {
  const [dilemma, setDilemma] = useState("");
  const [card, setCard] = useState<GeneratedCard | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [coverCard, setCoverCard] = useState<CoverCard | null>(
    EXAMPLE_CARDS[0] ?? null,
  );

  const shareUrl = useMemo(() => {
    if (!card || typeof window === "undefined") return "";
    return `${window.location.origin}/d/${card.slug}`;
  }, [card]);

  useEffect(() => {
    async function loadCoverCard() {
      try {
        const response = await fetch("/api/examples");
        if (!response.ok) return;
        const data = (await response.json()) as { cards?: CoverCard[] };
        if (data.cards?.length) {
          setCoverCard(data.cards[0]);
        }
      } catch {
        // Keep fallback example when database examples are unavailable.
      }
    }

    void loadCoverCard();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setCard(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dilemma }),
      });

      const data = (await response.json()) as GeneratedCard & { error?: string };
      if (!response.ok) {
        throw new Error(data.error ?? "Onbekende fout.");
      }

      setCard(data);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Er ging iets mis. Probeer opnieuw.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function copyShareLink() {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <section className="space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-slate-600">
            <Sparkles className="h-4 w-4" />
            De Dilemmagenerator
          </div>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Een oproep tot morele moed, verpakt als deelbare dilemmakaart.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Claude schrijft een verhaal van circa 150 woorden, DALL-E 3 maakt een
            fotorealistisch beeld, en je ontvangt direct een unieke link.
          </p>
          <Link
            href="/voorbeelden"
            className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Upload voorbeeldbestand
          </Link>
        </div>

        {coverCard ? (
          <motion.article
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Coverkaart
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Morele moed begint met het benoemen van je dilemma.
            </h2>
            <p className="text-sm leading-7 text-slate-600">{coverCard.input}</p>
            <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
              {coverCard.story}
            </p>
            <a
              href="#generator"
              className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Maak nu je eigen dilemmakaart
            </a>
          </motion.article>
        ) : null}

        <form
          id="generator"
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <label htmlFor="dilemma" className="block text-sm font-medium text-slate-700">
            Schets je dilemma in drie zinnen
          </label>
          <textarea
            id="dilemma"
            value={dilemma}
            onChange={(event) => setDilemma(event.target.value)}
            rows={6}
            required
            className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
            placeholder="Beschrijf de situatie, de spanning en waarom kiezen lastig is..."
          />
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isLoading ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Genereren...
              </>
            ) : (
              "Genereer kaart"
            )}
          </button>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </form>

        {card ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={shareUrl}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Open deelpagina
              </a>
              <button
                type="button"
                onClick={copyShareLink}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <Copy className="h-4 w-4" />
                Kopieer link
              </button>
            </div>
            <DilemmaCard
              story={card.story}
              imageUrl={card.imageUrl}
              createdAt={card.createdAt}
            />
          </motion.div>
        ) : null}
      </section>
    </main>
  );
}
