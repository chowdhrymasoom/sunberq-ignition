import { z } from "zod";
import { quoteContextSchema } from "@/lib/sunberq-ai-context";

export const enquiryRequestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 8 && digits.length <= 15;
    }, "Enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email().max(254)]).optional(),
  quoteContext: quoteContextSchema,
  source: z.enum(["quote", "contact", "vendor"]).default("quote"),
  website: z.literal("").optional(),
});

export type EnquiryRequest = z.infer<typeof enquiryRequestSchema>;
