interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : ""} space-y-3`}
    >
      <div
        className={`inline-flex items-center gap-2.5 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span
          className="h-0.5 w-6 bg-gradient-to-r from-[#0977D2] to-[#0FA5E9]"
          aria-hidden="true"
        />
        <span
          className={`text-xs font-bold uppercase tracking-[0.18em] ${
            isDark ? "text-[#0FA5E9]" : "text-[#0977D2]"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight ${
          isDark ? "text-white" : "text-[#071429]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            isDark ? "text-white/80" : "text-[#64748C]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
