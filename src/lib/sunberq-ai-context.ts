import { z } from "zod";

const estimateSchema = z.object({
  systemKw: z.number().finite().nonnegative().max(5000),
  cost: z.number().finite().nonnegative().max(1_000_000_000),
  subsidy: z.number().finite().nonnegative().max(1_000_000_000),
  net: z.number().finite().nonnegative().max(1_000_000_000),
  monthlySavings: z.number().finite().nonnegative().max(1_000_000_000),
  paybackYears: z.number().finite().nonnegative().max(100),
  annualKwh: z.number().finite().nonnegative().max(1_000_000_000),
  co2: z.number().finite().nonnegative().max(1_000_000),
  batteryKwh: z.number().finite().nonnegative().max(5000),
});

export const quoteContextSchema = z.object({
  propertyType: z
    .enum(["Residential", "Commercial", "Industrial", "Agriculture", "Institution"])
    .nullable(),
  owns: z.enum(["own", "rent"]).nullable(),
  billRupees: z.number().finite().nonnegative().max(1_000_000_000).nullable(),
  pincode: z.string().trim().max(100),
  backup: z
    .enum(["No backup", "Critical loads only", "Whole home", "Industrial backup"])
    .nullable(),
  estimate: estimateSchema.nullable(),
});

export type QuoteContext = z.infer<typeof quoteContextSchema>;

declare module "@tanstack/history" {
  interface HistoryState {
    quoteContext?: QuoteContext;
  }
}

const messagePartSchema = z.object({ type: z.string() }).passthrough();

export const sunberqChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        parts: z.array(messagePartSchema),
      }),
    )
    .min(1),
  quoteContext: quoteContextSchema.nullable().optional(),
});
