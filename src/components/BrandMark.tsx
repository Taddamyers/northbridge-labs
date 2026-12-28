interface BrandMarkProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  className?: string;
}

export default function BrandMark({
  variant = "dark",
  showWordmark = true,
  className = "",
}: BrandMarkProps) {
  const isDarkBg = variant === "dark";
  const primaryStroke = isDarkBg ? "#FFFFFF" : "#0B2540";
  const subtextColor = isDarkBg ? "#94A3B8" : "#5C6F84";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 64 48"
        className="h-9 w-12 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        {/* Apex + network nodes */}
        <path
          d="M32 4L41 24H23L32 4Z"
          fill="#009FE3"
        />
        <line x1="20" y1="13" x2="32" y2="21" stroke="#009FE3" strokeWidth="2" />
        <line x1="44" y1="13" x2="32" y2="21" stroke={subtextColor} strokeWidth="2" />
        <circle cx="20" cy="13" r="3" fill="#009FE3" />
        <circle cx="44" cy="13" r="3" fill={subtextColor} />
        <circle cx="32" cy="21" r="3" fill="#009FE3" />

        {/* Suspension bridge towers & deck */}
        <path
          d="M6 34H58M16 18V43M48 18V43M12 43H20M44 43H52"
          stroke={primaryStroke}
          strokeWidth="3"
          strokeLinecap="square"
        />
        {/* Main cables */}
        <path
          d="M6 28C11 28 14 23 16 18M48 18C50 23 53 28 58 28M16 18C22 31 42 31 48 18"
          stroke={primaryStroke}
          strokeWidth="2.2"
        />
        {/* Vertical suspenders */}
        <path
          d="M22 24V34M28 27V34M32 28V34M36 27V34M42 24V34"
          stroke={primaryStroke}
          strokeWidth="1.6"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="font-heading text-sm font-extrabold tracking-[0.14em] md:text-base"
            style={{ color: primaryStroke }}
          >
            NORTHBRIDGE
          </span>
          <span
            className="mt-1 font-heading text-[10px] font-medium tracking-[0.34em]"
            style={{ color: subtextColor }}
          >
            LABS
          </span>
        </span>
      )}
    </span>
  );
}