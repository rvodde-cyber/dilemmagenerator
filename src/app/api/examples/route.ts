import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { EXAMPLE_CARDS } from "@/lib/example-cards";

type UploadCard = {
  input: string;
  story: string;
};

function normalizeCards(raw: unknown): UploadCard[] {
  const payload =
    typeof raw === "object" &&
    raw !== null &&
    "cards" in raw &&
    Array.isArray((raw as { cards?: unknown[] }).cards)
      ? (raw as { cards: unknown[] }).cards
      : raw;

  if (!Array.isArray(payload)) {
    throw new Error("Bestand moet een JSON-array zijn of { cards: [] }.");
  }

  const cards = payload
    .map((item) => {
      if (
        typeof item === "object" &&
        item !== null &&
        "input" in item &&
        "story" in item &&
        typeof (item as { input: unknown }).input === "string" &&
        typeof (item as { story: unknown }).story === "string"
      ) {
        return {
          input: (item as { input: string }).input.trim(),
          story: (item as { story: string }).story.trim(),
        };
      }
      return null;
    })
    .filter((item): item is UploadCard => Boolean(item))
    .filter((item) => item.input.length > 0 && item.story.length > 0);

  if (cards.length === 0) {
    throw new Error("Geen geldige kaarten gevonden in het bestand.");
  }

  return cards;
}

export async function GET() {
  const cards = await db.exampleCard.findMany({
    orderBy: { sortOrder: "asc" },
    select: {
      input: true,
      story: true,
      sortOrder: true,
    },
  });

  if (cards.length > 0) {
    return NextResponse.json({
      cards,
      source: "database",
    });
  }

  return NextResponse.json({
    cards: EXAMPLE_CARDS.map((card, index) => ({ ...card, sortOrder: index })),
    source: "fallback",
  });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Upload een JSON-bestand met meerdere kaarten." },
        { status: 400 },
      );
    }

    const content = await file.text();
    const parsed = JSON.parse(content) as unknown;
    const cards = normalizeCards(parsed);

    await db.$transaction([
      db.exampleCard.deleteMany(),
      db.exampleCard.createMany({
        data: cards.map((card, index) => ({
          input: card.input,
          story: card.story,
          sortOrder: index,
        })),
      }),
    ]);

    return NextResponse.json({
      ok: true,
      count: cards.length,
      message:
        "Voorbeeldkaarten geupload. De eerste kaart wordt gebruikt als landings-cover.",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Upload mislukt. Controleer of je bestand geldige JSON bevat." },
      { status: 400 },
    );
  }
}
