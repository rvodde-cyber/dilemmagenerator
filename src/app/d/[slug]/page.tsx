import Link from "next/link";
import { notFound } from "next/navigation";

import { DilemmaCard } from "@/components/dilemma-card";
import { db } from "@/lib/db";

type DilemmaPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function DilemmaSharePage({ params }: DilemmaPageProps) {
  const { slug } = await params;

  const card = await db.dilemmaCard.findUnique({
    where: { slug },
  });

  if (!card) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-lg font-semibold text-slate-900">Dilemmagenerator</h1>
        <Link
          href="/"
          className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
        >
          Maak nieuwe kaart
        </Link>
      </div>
      <DilemmaCard
        story={card.story}
        imageUrl={card.imageUrl}
        createdAt={card.createdAt.toISOString()}
      />
    </main>
  );
}
