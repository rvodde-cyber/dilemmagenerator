import Anthropic from "@anthropic-ai/sdk";
import type { Message } from "@anthropic-ai/sdk/resources/messages";
import OpenAI from "openai";

import {
  type CardContextId,
  type ConversationCase,
  type GeneratedConversationCard,
} from "@/lib/conversation-cards";
import { buildConversationCardPrompt } from "@/lib/conversation-prompts";
import { buildImagePrompt, buildStorySystemPrompt } from "@/lib/prompts";
import { anthropicConversationCardSchema } from "@/lib/validation";

type StoryExample = {
  input: string;
  story: string;
};

export async function generateStory(input: string, examples?: StoryExample[]) {
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  const response = await anthropic.messages.create({
    model: "claude-3-5-sonnet-latest",
    max_tokens: 500,
    system: buildStorySystemPrompt(examples),
    messages: [{ role: "user", content: input }],
  });

  const textPart = response.content.find((part) => part.type === "text");
  if (!textPart || !("text" in textPart)) {
    throw new Error("Claude kon geen verhaal genereren.");
  }

  return textPart.text.trim();
}

type ConversationCardInput = {
  context: CardContextId;
  source: Pick<ConversationCase, "title" | "text"> | { customTopic: string };
};

function extractTextFromAnthropicResponse(response: Message) {
  const text = response.content
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("")
    .trim();

  if (!text) {
    throw new Error("Claude kon geen gesprekskaart genereren.");
  }

  return text;
}

function parseConversationCard(rawResponse: string): GeneratedConversationCard {
  const cleaned = rawResponse.replace(/```(?:json)?|```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Claude gaf geen geldig JSON-object terug.");
  }

  const payload = JSON.parse(cleaned.slice(start, end + 1)) as unknown;
  const parsed = anthropicConversationCardSchema.parse(payload);

  return {
    title: parsed.title.trim(),
    story: parsed.story.trim(),
    closingQuestion: parsed.closing_question.trim(),
    imagePrompt: parsed.image_prompt.trim(),
  };
}

export async function generateConversationCard({
  context,
  source,
}: ConversationCardInput): Promise<GeneratedConversationCard> {
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  const response = await anthropic.messages.create({
    model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-20250514",
    max_tokens: 1000,
    messages: [
      {
        role: "user",
        content: buildConversationCardPrompt({ context, source }),
      },
    ],
  });

  return parseConversationCard(extractTextFromAnthropicResponse(response));
}

export async function generateImage(story: string) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = buildImagePrompt(story);
  const image = await openai.images.generate({
    model: "dall-e-3",
    prompt,
    size: "1024x1024",
  });

  const imageUrl = image.data?.[0]?.url;
  if (!imageUrl) {
    throw new Error("Afbeelding genereren is mislukt.");
  }

  return {
    imageUrl,
    imagePrompt: prompt,
  };
}
