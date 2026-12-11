"use client";

import { useEffect, useRef, useState } from "react";
import { Brand, Action } from "./ui";

export interface NavItem { id: string; label: string }

export default function Header({ links, book }: { links: NavItem[]; book: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1001px)");
    const onResize = () => { if (wide.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <div className="header-inner wrap">
        <Brand />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <Action className="header-book" href={book} variant="outline">Agendar avaliação</Action>
        <a className="header-mobile-book" href={book} onClick={() => setOpen(false)}>Agendar</a>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Menu"} ref={toggle} onClick={() => setOpen(!open)}>
          <span className="nav-toggle-label" aria-hidden="true">{open ? "Fechar" : "Menu"}</span>
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
      <div ref={menu} className="mobile-menu" id="menu-mobile" hidden={!open}>
        <nav aria-label="Navegação móvel">
          {links.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={() => {
            setOpen(false);
            document.getElementById(id)?.focus({ preventScroll: true });
          }}>{label}<span aria-hidden="true">↗</span></a>)}
        </nav>
      </div>
    </header>
  );
}
