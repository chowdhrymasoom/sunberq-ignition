import { useChat } from "@ai-sdk/react";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { DefaultChatTransport } from "ai";
import { ArrowUpRight, BatteryCharging, MessageCircle, MapPin, Phone, Sun } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import { AIBrand } from "@/components/AIBrand";
import { Logo } from "@/components/Logo";
import { quoteContextSchema, type QuoteContext } from "@/lib/sunberq-ai-context";

const PHONE = "+91 97193 58578";
const PHONE_HREF = "tel:+919719358578";
const VENDOR_DIRECTORY = "/vendors";

export const Route = createFileRoute("/sunberq-ai_/chat")({
  head: () => ({
    meta: [
      { title: "SunBERQ AI Conversation — Your Solar Advisor" },
      {
        name: "description",
        content:
          "Explore a solar system recommendation based on your SunBERQ estimate and get answers about panels, inverters, storage, and solar vendors.",
      },
      { property: "og:title", content: "SunBERQ AI Conversation — Your Solar Advisor" },
      {
        property: "og:description",
        content: "Talk through your SunBERQ solar estimate with a independent solar advisor.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SunberqAI,
});

const suggestions = [
  {
    icon: Sun,
    label: "Review my recommended system",
    prompt: "Explain the system size in my estimate and what configuration fits it.",
  },
  {
    icon: BatteryCharging,
    label: "Compare battery options",
    prompt: "Would battery backup make sense for my property and usage?",
  },
  {
    icon: MapPin,
    label: "Help me find a vendor",
    prompt: "Help me find a solar vendor near my property.",
  },
];

function readQuoteContext(state: unknown): QuoteContext | null {
  if (typeof state !== "object" || state === null || Array.isArray(state)) {
    return null;
  }

  const parsed = quoteContextSchema.safeParse(Reflect.get(state, "quoteContext"));
  return parsed.success ? parsed.data : null;
}

function formatRupees(value: number) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

function EstimateMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 py-1 sm:px-4 sm:py-2">
      <div className="text-[11px] font-medium text-muted-foreground sm:text-xs">{label}</div>
      <div className="mt-0.5 break-words font-display text-base font-bold text-foreground sm:mt-1 sm:text-lg">
        {value}
      </div>
    </div>
  );
}

function SunberqAI() {
  const location = useLocation();
  const [quoteContext, setQuoteContext] = useState<QuoteContext | null>(null);
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/sunberq-ai" }), []);
  const { messages, sendMessage, status, stop, error, clearError, regenerate } = useChat({
    transport,
  });

  useEffect(() => {
    setQuoteContext(readQuoteContext(location.state));
  }, [location.state]);

  useEffect(() => {
    if (status === "ready") {
      textareaRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  function sendQuestion(text: string) {
    const trimmed = text.trim();
    if (!trimmed || status === "submitted" || status === "streaming") return;

    clearError();
    setInput("");
    void sendMessage({ text: trimmed }, { body: { quoteContext } });
    requestAnimationFrame(() => textareaRef.current?.focus({ preventScroll: true }));
  }

  function handleSubmit(message: PromptInputMessage) {
    sendQuestion(message.text);
  }

  const latestMessageId = messages.at(-1)?.id;
  const isGenerating = status === "submitted" || status === "streaming";
  const estimate = quoteContext?.estimate;

  return (
    <section className="min-h-screen bg-background pb-16 pt-24 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-3 border-b border-border pb-4 sm:pb-5">
          <div className="flex min-w-0 items-center gap-3">
            <Logo variant="dark" size="sm" showWordmark={false} />
            <div className="min-w-0">
              <p className="text-sm font-bold">
                <AIBrand />
              </p>
              <h1 className="mt-1 text-xl font-bold leading-tight sm:text-3xl">
                Your solar advisor
              </h1>
            </div>
          </div>
          <Button asChild size="icon" variant="outline" className="shrink-0 sm:hidden">
            <a
              href={VENDOR_DIRECTORY}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find solar vendors"
              title="Open vendor discovery"
            >
              <MapPin aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="sm" variant="outline" className="hidden shrink-0 sm:inline-flex">
            <a href={VENDOR_DIRECTORY} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" />
              Find solar vendors
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </header>

        {quoteContext && (
          <section className="border-b border-border py-3 sm:py-4" aria-label="Your solar estimate">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-xs font-bold uppercase text-primary">Your estimate</p>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {quoteContext.propertyType ?? "Solar project"}
                  {quoteContext.pincode ? ` · ${quoteContext.pincode}` : ""}
                </p>
              </div>
              <Button asChild size="sm" variant="ghost">
                <Link to="/quote" state={{ quoteContext }}>
                  Edit estimate
                </Link>
              </Button>
            </div>
            {estimate ? (
              <div className="mt-2 grid grid-cols-2 gap-x-3 border-t border-border pt-1.5 sm:grid-cols-4 sm:divide-x sm:divide-border sm:border-t-0 sm:pt-0">
                <EstimateMetric label="Recommended system" value={`${estimate.systemKw} kW`} />
                <EstimateMetric
                  label="Illustrative investment*"
                  value={formatRupees(estimate.net)}
                />
                <EstimateMetric
                  label="Monthly savings*"
                  value={formatRupees(estimate.monthlySavings)}
                />
                <EstimateMetric
                  label="Illustrative battery*"
                  value={estimate.batteryKwh ? `${estimate.batteryKwh} kWh` : "Grid-tied"}
                />
              </div>
            ) : (
              <p className="mt-3 border-t border-border pt-3 text-sm text-muted-foreground">
                Your estimate details will appear here after the quote questions are complete.
              </p>
            )}
            <p className="mt-1 text-[11px] text-muted-foreground sm:mt-2 sm:text-xs">
              * Indicative only. Final design, cost, savings, and subsidy depend on a site survey
              and local DISCOM rules.
            </p>
          </section>
        )}

        <div className="mx-auto mt-4 flex h-[58vh] min-h-[400px] max-h-[720px] max-w-4xl flex-col overflow-hidden rounded-3xl border border-ai-border bg-card ai-callout sm:mt-6 sm:h-[54vh] sm:min-h-[480px]">
          <div className="flex items-center justify-between gap-3 border-b border-ai-border bg-ai-surface px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <Logo variant="dark" size="sm" showWordmark={false} />
              <div className="min-w-0">
                <p className="font-semibold">
                  <AIBrand />
                </p>
                <p className="text-xs text-muted-foreground">Solar systems, made clearer</p>
              </div>
            </div>
            <a
              href={PHONE_HREF}
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-foreground hover:text-primary sm:text-sm"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">{PHONE}</span>
              <span className="sm:hidden">Call SunBERQ</span>
            </a>
          </div>

          <Conversation className="min-h-0 flex-1">
            <ConversationContent className="mx-auto w-full max-w-3xl gap-5 p-4 sm:p-6">
              {messages.length === 0 ? (
                <>
                  <ConversationEmptyState
                    className="min-h-[130px] sm:min-h-[230px]"
                    icon={
                      <span className="rounded-2xl border border-ai-border bg-ai-surface px-5 py-3 text-xl">
                        <AIBrand />
                      </span>
                    }
                    title="I'm SunBERQ AI"
                    description={
                      quoteContext
                        ? "I have your solar estimate. Ask me about the recommended system, storage, or your next step."
                        : "Tell me about your property and electricity use, and I’ll help you explore solar options."
                    }
                  />
                  <div className="flex flex-wrap justify-center gap-1.5 px-1 pb-2 sm:gap-2">
                    {suggestions.map((suggestion) => (
                      <Button
                        key={suggestion.label}
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => sendQuestion(suggestion.prompt)}
                        disabled={isGenerating}
                      >
                        <suggestion.icon aria-hidden="true" />
                        {suggestion.label}
                      </Button>
                    ))}
                  </div>
                </>
              ) : (
                messages.map((message) => (
                  <Message from={message.role} key={message.id}>
                    <MessageContent
                      className={
                        message.role === "user"
                          ? "group-[.is-user]:bg-ai group-[.is-user]:text-ai-foreground"
                          : undefined
                      }
                    >
                      {message.parts.map((part, index) =>
                        part.type === "text" ? (
                          <MessageResponse
                            key={`${message.id}-${index}`}
                            isAnimating={
                              message.role === "assistant" &&
                              message.id === latestMessageId &&
                              status === "streaming"
                            }
                          >
                            {part.text}
                          </MessageResponse>
                        ) : null,
                      )}
                    </MessageContent>
                  </Message>
                ))
              )}

              {status === "submitted" && (
                <div className="flex items-center gap-3 px-2 py-2" aria-live="polite">
                  <Logo variant="dark" size="sm" showWordmark={false} />
                  <Shimmer className="text-sm text-ai" duration={2}>
                    SunBERQ AI is thinking
                  </Shimmer>
                </div>
              )}
            </ConversationContent>
            <ConversationScrollButton
              aria-label="Scroll to latest message"
              title="Scroll to latest message"
            />
          </Conversation>

          <div className="border-t border-border bg-background p-3 sm:p-4">
            {error && (
              <div
                className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm"
                role="status"
              >
                <p className="min-w-0 text-foreground">
                  The no-cost Groq limit may have been reached. Try later, or call SunBERQ at{" "}
                  {PHONE}.
                </p>
                <Button type="button" size="sm" variant="outline" onClick={() => void regenerate()}>
                  Try again
                </Button>
              </div>
            )}
            <PromptInput onSubmit={handleSubmit}>
              <PromptInputTextarea
                ref={textareaRef}
                aria-label="Message SunBERQ AI"
                placeholder="Ask about your system, savings, or storage…"
                value={input}
                onChange={(event) => setInput(event.currentTarget.value)}
                disabled={isGenerating}
                rows={2}
                className="min-h-14 max-h-36 text-sm focus-visible:ring-ai"
              />
              <PromptInputFooter className="justify-between border-t border-border px-3 py-2">
                <span className="text-xs text-muted-foreground">
                  This conversation isn't saved after you leave.
                </span>
                <PromptInputSubmit
                  className="bg-ai text-ai-foreground hover:bg-ai/90"
                  aria-label={isGenerating ? "Stop response" : "Send message"}
                  title={isGenerating ? "Stop response" : "Send message"}
                  status={status}
                  onStop={stop}
                  disabled={!input.trim() && !isGenerating}
                />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>

        <div className="mx-auto mt-4 flex max-w-4xl flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
            Independent guidance for your solar requirement
          </span>
          <Button asChild size="sm" variant="link" className="h-auto px-0 py-1">
            <a href="mailto:contact@sunberq.com">Email contact@sunberq.com</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
