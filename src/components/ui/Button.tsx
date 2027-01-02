import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

type SharedProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps & {
  href: string;
  onClick?: () => void;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white shadow-[var(--shadow-button)] hover:bg-primary-hover hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(13,42,20,0.32)]",
  secondary:
    "bg-secondary text-primary border border-primary/15 shadow-sm hover:border-primary hover:bg-secondary hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(13,42,20,0.16)]",
  ghost:
    "bg-white/10 text-white border border-white/30 hover:bg-white/20 hover:-translate-y-0.5",
};

function classes(variant: Variant, className?: string) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 py-3 text-[length:var(--text-button-size)] font-semibold leading-5 font-[family-name:var(--font-family-body)] capitalize transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-[var(--ease-out-expo)] hover:duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:active:scale-100 motion-reduce:transform-none",
    variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, className, variant = "primary" } = props;

  if ("href" in props && props.href) {
    const isExternal = /^https?:\/\//.test(props.href);
    if (isExternal) {
      return (
        <a
          href={props.href}
          onClick={props.onClick}
          className={classes(variant, className)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} onClick={props.onClick} className={classes(variant, className)}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button {...buttonProps} className={classes(variant, className)}>
      {children}
    </button>
  );
}
