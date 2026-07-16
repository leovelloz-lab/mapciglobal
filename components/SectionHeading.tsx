type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeading({ eyebrow, title, description, align = "left", dark = false }: Props) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</span>
      )}
      <h2
        className={`mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-balance ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-7 ${dark ? "text-white/70" : "text-steel"}`}>{description}</p>
      )}
    </div>
  );
}
