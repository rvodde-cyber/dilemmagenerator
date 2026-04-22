import { nanoid } from "nanoid";
import { NextResponse } from "next/server";

import { generateImage, generateStory } from "@/lib/ai";
import { db } from "@/lib/db";
import { EXAMPLE_CARDS } from "@/lib/example-cards";
import { createCardSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    if (!process.env.ANTHROPIC_API_KEY || !process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "API keys ontbreken. Controleer je .env." },
        { status: 500 },
      );
    }

    const body = await request.json();
    const parsed = createCardSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Ongeldige invoer." },
        { status: 400 },
      );
    }

    const dbExamples = await db.exampleCard.findMany({
      orderBy: { sortOrder: "asc" },
      select: {
        input: true,
        story: true,
      },
    });

    const story = await generateStory(
      parsed.data.dilemma,
      dbExamples.length ? dbExamples : EXAMPLE_CARDS,
    );
    const { imageUrl, imagePrompt } = await generateImage(story);
    const slug = nanoid(10);

    const card = await db.dilemmaCard.create({
      data: {
        slug,
        input: parsed.data.dilemma,
        story,
        imageUrl,
        imagePrompt,
      },
    });

    return NextResponse.json({
      slug: card.slug,
      story: card.story,
      imageUrl: card.imageUrl,
      createdAt: card.createdAt,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Genereren is mislukt. Probeer opnieuw." },
      { status: 500 },
    );
  }
}
