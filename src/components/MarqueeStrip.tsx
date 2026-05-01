"use client";

interface MarqueeStripProps {
  direction?: "left" | "right";
  speed?: "slow" | "normal" | "fast";
  className?: string;
  items?: string[];
  variant?: "light" | "dark" | "gold";
}

const defaultItems = [
  "SANTÉ", "CRUNCH", "NATUREL", "PREMIUM", "APÉRO",
  "SUPERFOOD", "SANS GLUTEN", "VÉGAN", "PROTÉINES", "BIHAR",
];

export default function MarqueeStrip({
  direction = "left",
  speed = "normal",
  className = "",
  items = defaultItems,
  variant = "light",
}: MarqueeStripProps) {
  const speedMap = { slow: "60s", normal: "35s", fast: "20s" };
  const duration = speedMap[speed];

  const variantStyles = {
    light: {
      bg: "bg-secondary/50",
      text: "text-foreground/40",
      separator: "text-accent/30",
    },
    dark: {
      bg: "bg-primary",
      text: "text-primary-foreground/30",
      separator: "text-gold/40",
    },
    gold: {
      bg: "bg-accent/10",
      text: "text-accent/60",
      separator: "text-accent/30",
    },
  };

  const styles = variantStyles[variant];
  const content = items.join(" · ");
  const duplicated = `${content} · ${content} · ${content} · ${content}`;

  return (
    <div className={`${styles.bg} overflow-hidden py-3 sm:py-4 ${className}`}>
      <div
        className="whitespace-nowrap flex"
        style={{
          animation: `${direction === "left" ? "marquee-left" : "marquee-right"} ${duration} linear infinite`,
        }}
      >
        <span className={`text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.3em] uppercase ${styles.text} inline-block pr-8`}>
          {duplicated}
        </span>
        <span className={`text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.3em] uppercase ${styles.text} inline-block pr-8`}>
          {duplicated}
        </span>
      </div>
    </div>
  );
}
