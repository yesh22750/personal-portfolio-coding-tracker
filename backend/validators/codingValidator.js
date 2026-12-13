import { z } from "zod";
export const codingSchema = z.object({
  title: z.string().min(1).max(180),
  platform: z.string().optional(),
  topic: z.string().min(1),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  problemUrl: z.string().url().or(z.literal("")).optional(),
  solutionUrl: z.string().url().or(z.literal("")).optional(),
  status: z.enum(["Solved", "Attempted", "Review"]).optional(),
  solvedAt: z.coerce.date().optional(),
  notes: z.string().max(3000).optional(),
});
