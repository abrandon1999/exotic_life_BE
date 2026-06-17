import { z } from "zod";
export const profileSchema = z.object({
  firstName: z.string().min(1).max(255),
  lastName: z.string().min(1).max(255),
  gender: z.string().min(1).max(50),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  interests: z
    .string()
    .transform((value, ctx) => {
      try {
        const parsed = JSON.parse(value);

        if (
          !Array.isArray(parsed) ||
          !parsed.every((item) => typeof item === "string")
        ) {
          ctx.addIssue({
            code: "custom",
            message: "Interests must be a JSON string array",
          });
          return z.NEVER;
        }

        return parsed;
      } catch {
        ctx.addIssue({
          code: "custom",
          message: "Interests must be valid JSON",
        });
        return z.NEVER;
      }
    })
    .pipe(z.array(z.string().min(1)).max(50)),
});

export type ProfileBody = z.infer<typeof profileSchema>;
