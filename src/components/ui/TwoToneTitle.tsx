interface TwoToneTitleProps {
  /** Wrap the coloured words in asterisks: "Proven results, *trusted coverage*" */
  text: string;
  /** Lighter blue for photos and blue panels */
  onDark?: boolean;
}

/** Splits a title in two colours. Unmarked titles colour their last half. */
export function TwoToneTitle({ text, onDark = false }: TwoToneTitleProps) {
  const parts = text.includes("*") ? text.split("*") : splitInHalf(text);

  return parts.map((part, i) =>
    i % 2 ? (
      <span
        key={i}
        className={onDark ? "text-accent-light" : "text-accent"}
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function splitInHalf(text: string): string[] {
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  if (cut === words.length) return [text];
  return [`${words.slice(0, cut).join(" ")} `, words.slice(cut).join(" ")];
}
