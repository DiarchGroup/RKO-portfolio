"use client";

import { useRef, useState } from "react";
import { navigation } from "../lib/content";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return <header className="nav" onKeyDown={event => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      button.current?.focus();
    }
  }}>
    <a className="mark" href="#home" aria-label="Ranjan Kumarr Ojha, home" onClick={() => setOpen(false)}><i className="arch-glyph" />RKO</a>
    <button ref={button} className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Explore"} <span aria-hidden="true">{open ? "−" : "+"}</span></button>
    <nav id="primary-navigation" className={open ? "is-open" : ""} aria-label="Primary navigation"><ul>
      {navigation.map(item => <li key={item.href}><a href={item.href} onClick={() => setOpen(false)}>{item.label}</a></li>)}
    </ul></nav>
    <a className="pill" href="#contact" onClick={() => setOpen(false)}>Get in touch</a>
  </header>;
}
