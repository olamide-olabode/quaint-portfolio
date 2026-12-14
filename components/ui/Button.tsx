import { ArrowUpRight } from "lucide-react";

type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "solid" | "line";
  icon?: React.ReactNode;
};

/**
 * Link-styled button. `solid` = off-white plate, `line` = hairline outline.
 * The icon nudges up-right on hover.
 */
export function Button({ variant = "solid", icon, className = "", children, ...rest }: ButtonProps) {
  const base =
    "group relative inline-flex items-center justify-between gap-6 overflow-hidden px-6 py-4 text-[0.9375rem] font-semibold tracking-[-0.01em] transition-colors duration-500 ease-cine";
  const styles =
    variant === "solid"
      ? "bg-paper text-ink hover:bg-white"
      : "text-paper ring-1 ring-inset ring-line-strong hover:ring-paper/60";
  return (
    <a className={`${base} ${styles} ${className}`} {...rest}>
      <span>{children}</span>
      <span className="relative block size-4 overflow-hidden" aria-hidden="true">
        <span className="absolute inset-0 transition-transform duration-500 ease-cine group-hover:-translate-y-full group-hover:translate-x-full">
          {icon ?? <ArrowUpRight className="size-4" strokeWidth={1.75} />}
        </span>
        <span className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-500 ease-cine group-hover:translate-x-0 group-hover:translate-y-0">
          {icon ?? <ArrowUpRight className="size-4" strokeWidth={1.75} />}
        </span>
      </span>
    </a>
  );
}
