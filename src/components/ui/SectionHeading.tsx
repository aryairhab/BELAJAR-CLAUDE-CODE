export function SectionHeading({
  eyebrow, title, description, align = "left", as: Tag = "h2",
}: { eyebrow?: string; title: string; description?: string; align?: "left" | "center"; as?: "h1" | "h2" }) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <Tag className="text-[34px] sm:text-[44px] lg:text-[52px]">{title}</Tag>
      {description && <p className="mt-5 text-[17px] text-muted">{description}</p>}
    </div>
  );
}
