"use client";

import { useState } from "react";

function LeafMark() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 32 32">
      <path d="M25.5 5.5C14 5.2 6.2 9.5 6.2 18.2c0 4.4 3.2 7.2 7.2 7.2 8.7 0 13-7.8 12.1-19.9Z" fill="currentColor" />
      <path d="M7 27c3.5-6.4 7.4-10.4 14.3-14.4" stroke="#fff" strokeWidth="1.8" />
    </svg>
  );
}

const links = [
  { href: "#broadcast", label: "Өдөр тутмын мэдээ" },
  { href: "#game", label: "Тоглоом" },
  { href: "#sorting", label: "Хогоо ангилъя" },
  { href: "#about", label: "Бидний тухай" },
  { href: "#work", label: "Бидний ажил" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="masthead">
        <div className="page-width masthead-inner">
          <a className="brand" href="#home" aria-label="EcoClub нүүр хуудас">
            <span className="brand-mark"><LeafMark /></span>
            <span className="brand-name">eco<span>club</span></span>
          </a>
          <p className="masthead-tagline">Сургуулиасаа эхэлье<br />бага багаар, хамтдаа.</p>
          <a className="masthead-link" href="#work">БИДНИЙ АЖИЛ <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="nav-band">
        <div className="page-width nav-inner">
          <button
            aria-expanded={open}
            aria-label={open ? "Цэс хаах" : "Цэс нээх"}
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            type="button"
          >
            <span /><span />
          </button>
          <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Үндсэн цэс">
            {links.map((link) => (
              <a href={link.href} key={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a className="nav-join" href="#join" onClick={() => setOpen(false)}>
              Нэгдэх <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
