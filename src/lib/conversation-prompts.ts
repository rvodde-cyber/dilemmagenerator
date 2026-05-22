import {
  CARD_CONTEXTS,
  type CardContextId,
  type ConversationCase,
} from "@/lib/conversation-cards";

type BuildConversationPromptInput = {
  context: CardContextId;
  source: Pick<ConversationCase, "title" | "text"> | { customTopic: string };
};

export function getConversationSourceText(
  source: BuildConversationPromptInput["source"],
) {
  if ("customTopic" in source) {
    return source.customTopic;
  }

  return `Titel: ${source.title}\n\n${source.text}`;
}

export function buildConversationCardPrompt({
  context,
  source,
}: BuildConversationPromptInput) {
  const contextConfig = CARD_CONTEXTS[context];
  const sourceText = getConversationSourceText(source);

  return `Je bent expert in het schrijven van gesprekskaarten voor moreel beraad in de zorg en het onderwijs.

Schrijf een gesprekskaart op basis van onderstaande casus. Regels:
- Maximaal 150 woorden (verhaal, exclusief titel en afsluitvraag)
- Herkenbare situatie -> moreel of praktisch dilemma
- Toon: empathisch, prikkelend, uitnodigend tot gesprek
- Sluit af met PRECIES een krachtige open vraag
- Schrijftaal: Nederlands
- Setting: ${contextConfig.promptSetting}

Geef je antwoord UITSLUITEND als geldig JSON-object, geen markdown, geen extra tekst:
{
  "title": "pakkende titel max 8 woorden",
  "story": "verhaal max 150 woorden",
  "closing_question": "een krachtige open vraag",
  "image_prompt": "English cinematic photo prompt for Midjourney/DALL-E, no text in image, ${contextConfig.imagePromptHint}"
}

CASUS:
${sourceText}`;
}
