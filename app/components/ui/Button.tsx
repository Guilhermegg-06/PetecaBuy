import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "ghost";
  showArrow?: boolean;
};

export function Button({
  children,
  variant = "primary",
  showArrow = true,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a className={"button button--" + variant + " " + className} {...props}>
      <span>{children}</span>
      {showArrow && (
        <span className="button__icon" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      )}
    </a>
  );
}
