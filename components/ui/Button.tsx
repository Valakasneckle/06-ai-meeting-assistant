import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary: "gradient-btn text-white shadow-sm hover:opacity-90",
  secondary: "bg-[#0f172a] text-white hover:bg-[#1e293b]",
  ghost: "text-[#334155] hover:bg-[#f1f5f9]",
  outline: "border border-[#e2e8f0] text-[#0f172a] bg-white hover:border-[#bae6fd] hover:bg-[#f0f9ff]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "text-[13px] px-4 py-2 rounded-lg",
  md: "text-[14px] px-5 py-2.5 rounded-xl",
  lg: "text-[16px] px-8 py-4 rounded-2xl",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
