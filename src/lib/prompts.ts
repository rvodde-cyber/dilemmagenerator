import { EXAMPLE_CARDS } from "@/lib/example-cards";

export const REFLECTION_QUESTIONS = [
  "Wat is hier het dilemma?",
  "Welke waarden zijn hier in het spel?",
  "Wat zou jij doen?",
] as const;

type PromptExample = {
  input: string;
  story: string;
};

export function buildStorySystemPrompt(promptExamples?: PromptExample[]) {
  const sourceExamples = promptExamples?.length ? promptExamples : EXAMPLE_CARDS;
  const examples = sourceExamples.map(
    (example, index) =>
      `Voorbeeld ${index + 1}\nInput:\n${example.input}\nOutput:\n${example.story}`,
  ).join("\n\n---\n\n");

  return `Je bent een redacteur voor moreel beraad op de werkvloer.
Je taak: maak van de input exact een neutraal, herkenbaar, realistisch verhaal in het Nederlands van ongeveer 150 woorden.

Eisen:
- Schrijf in de tweede persoon enkelvoud ("je")
- Houd toon professioneel, menselijk en zonder sensatie
- Geen oplossingen geven; toon het spanningsveld
- Verwerk morele lading en meerdere belangen
- Gebruik geen opsommingen

Referentievoorbeelden:
${examples}`;
}

export function buildImagePrompt(story: string) {
  return `Create a photorealistic, documentary-style image for this Dutch workplace moral dilemma story.
No text overlays, no logos, no watermarks, no exaggerated expressions.
Natural lighting, realistic office or care environment, candid framing, human scale.

Story:
${story}`;
}
