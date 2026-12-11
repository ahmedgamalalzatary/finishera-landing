import type { CSSProperties, ReactNode } from "react";

/** Each line slides up out of its own mask; the parent needs data-lines. */
export function Lines({ lines }: { lines: ReactNode[] }) {
  return lines.map((line, index) => (
    <span key={index} className="line">
      <span style={{ "--i": index } as CSSProperties}>{line}</span>
    </span>
  ));
}

/** Words that light up with scroll; the parent needs data-scrub. */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, index) => (
    <span key={index} className="word" style={{ "--w": (index / words.length).toFixed(3) } as CSSProperties}>
      {word}
      {index < words.length - 1 ? " " : ""}
    </span>
  ));
}

/** Letters that drop in one after another; the parent needs data-letters. */
export function Letters({ text }: { text: string }) {
  return [...text].map((letter, index) => (
    <span key={index} className="letter" style={{ "--i": index } as CSSProperties}>
      {letter}
    </span>
  ));
}

/** A small four-point sparkle, used as a separator. */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  );
}
