import { NextResponse } from "next/server";

import { generateConversationCard } from "@/lib/ai";
import { CONVERSATION_CASES, CUSTOM_CASE_ID } from "@/lib/conversation-cards";
import { createConversationCardSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY ontbreekt op de server." },
        { status: 500 },
      );
    }

    const body = await request.json();
    const parsed = createConversationCardSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Ongeldige invoer." },
        { status: 400 },
      );
    }

    const source =
      parsed.data.caseId === CUSTOM_CASE_ID
        ? { customTopic: parsed.data.customTopic ?? "" }
        : CONVERSATION_CASES.find((item) => item.id === parsed.data.caseId);

    if (!source) {
      return NextResponse.json(
        { error: "Deze casus bestaat niet." },
        { status: 404 },
      );
    }

    const card = await generateConversationCard({
      context: parsed.data.context,
      source,
    });

    return NextResponse.json(card);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Genereren is mislukt. Probeer opnieuw." },
      { status: 500 },
    );
  }
}
