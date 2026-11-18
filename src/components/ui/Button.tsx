import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "destructive" | "link";
type Size = "md" | "sm";

const VARIANT: Record<Variant, string> = {
  // Ink text on Persimmon: white on Persimmon fails contrast (BRAND.md section 3).
  primary: "bg-persimmon text-ink",
  secondary: "border-[1.5px] border-field bg-white text-ink",
  destructive: "bg-haram-solid text-white",
  link: "font-sans! text-base! font-semibold! px-0! text-ember underline hover:text-ink",
};

const SIZE: Record<Size, string> = {
  // 56px on phones (BRAND.md touch target), compact 48px from lg up.
  md: "h-14 px-6 text-lg lg:h-12 lg:px-5 lg:text-[17px]",
  sm: "h-10 px-4 text-[15px]",
};

type Props = {
  variant?: Variant;
  size?: Size;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  type = "button",
  disabled,
  onClick,
  className = "",
  children,
}: Props) {
  const classes = `box-border inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-display font-extrabold no-underline disabled:cursor-not-allowed disabled:opacity-50 ${SIZE[size]} ${VARIANT[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
