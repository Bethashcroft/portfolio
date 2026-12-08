import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

interface ExternalLinkProps {
  href: string;
  className?: string;
  arrow?: boolean;
  children: ReactNode;
}

export function ExternalLink({ href, className, arrow = false, children }: ExternalLinkProps) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      {arrow && <ArrowUpRight size={13} aria-hidden="true" />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
