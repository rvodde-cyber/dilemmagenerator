import { z } from "zod";

export const createCardSchema = z.object({
  dilemma: z
    .string()
    .min(30, "Beschrijf je dilemma in minimaal drie zinnen.")
    .max(1200, "Gebruik maximaal 1200 tekens."),
});
