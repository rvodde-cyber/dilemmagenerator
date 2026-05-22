import { z } from "zod";

import { CARD_CONTEXT_IDS, CUSTOM_CASE_ID } from "@/lib/conversation-cards";

export const createCardSchema = z.object({
  dilemma: z
    .string()
    .min(30, "Beschrijf je dilemma in minimaal drie zinnen.")
    .max(1200, "Gebruik maximaal 1200 tekens."),
});

export const createConversationCardSchema = z
  .object({
    context: z.enum(CARD_CONTEXT_IDS),
    caseId: z.string().min(1, "Kies een casus."),
    customTopic: z.string().trim().max(1200, "Gebruik maximaal 1200 tekens.").optional(),
  })
  .superRefine((value, context) => {
    if (
      value.caseId === CUSTOM_CASE_ID &&
      (!value.customTopic || value.customTopic.length < 20)
    ) {
      context.addIssue({
        code: "custom",
        path: ["customTopic"],
        message: "Beschrijf je eigen onderwerp in minimaal 20 tekens.",
      });
    }
  });

export const anthropicConversationCardSchema = z.object({
  title: z.string().min(1).max(90),
  story: z.string().min(1).max(1400),
  closing_question: z.string().min(1).max(300),
  image_prompt: z.string().min(1).max(1000),
});
