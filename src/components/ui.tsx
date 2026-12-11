/* eslint-disable @next/next/no-img-element -- derivados locais com dimensões e recortes próprios */
import type { ComponentProps } from "react";

export function Brand() {
  return <a className="brand" href="#inicio">
    <img src="/media/simbolo.webp" width="42" height="42" alt="" />
    <span>Tayssa Fernandes<small>Dra. · Dentista</small></span>
  </a>;
}

export function Action({ children, variant = "gold", className = "", ...props }: ComponentProps<"a"> & {
  variant?: "gold" | "outline" | "plain" | "navy";
}) {
  return <a {...props} className={`action action-${variant} ${className}`}>
    <span>{children}</span><span className="action-arrow" aria-hidden="true">↗</span>
  </a>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
