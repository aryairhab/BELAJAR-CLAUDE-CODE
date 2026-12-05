export function SectionHeading({
  title, description, align = "left", as: Tag = "h2",
}: { eyebrow?: string; title: string; description?: string; align?: "left" | "center"; as?: "h1" | "h2" }) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <Tag className="text-[clamp(34px,4.6vw,60px)] font-bold leading-[1] tracking-[-0.035em] text-balance">{title}</Tag>
      {description && <p className="mt-5 text-[17px] text-muted">{description}</p>}
    </div>
  );
}
