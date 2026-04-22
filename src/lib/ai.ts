import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";

import { buildImagePrompt, buildStorySystemPrompt } from "@/lib/prompts";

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
