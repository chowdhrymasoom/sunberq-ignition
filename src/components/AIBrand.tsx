import { Sparkles } from "lucide-react";

/** Highlights the advisor name without changing the surrounding accessible text. */
export function AIBrand() {
  return (
    <span className="ai-brand">
      SunBERQ <span className="ai-brand-tag">AI</span>
      <Sparkles className="ai-brand-sparkles" aria-hidden="true" />
    </span>
  );
}

export function AIText({ text }: { text: string }) {
  return text
    .split(/(SunBERQ\s*AI)/gi)
    .map((part, index) => (/^SunBERQ\s*AI$/i.test(part) ? <AIBrand key={index} /> : part));
}
