import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
  hoverable?: boolean;
};

export function Card({
  children,
  className = "",
  as: Tag = "div",
  hoverable = true,
}: CardProps) {
  return (
    <Tag
      className={[
        "group rounded-[var(--radius-card)] border border-border bg-surface shadow-[var(--shadow-card)]",
        hoverable
          ? "transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)] motion-reduce:transform-none"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
