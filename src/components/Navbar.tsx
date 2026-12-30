import { Container } from "lucide-react";
import { useState } from "react";
import type { Language } from "../lib/translations";
import { translations } from "../lib/translations";
import NavbarDecor from "./NavbarDecor";
import "./christmas.css";

const Navbar = ({ language, setLanguage }: { language: Language; setLanguage: (l: Language) => void }) => {
  const t = translations[language];
  const [open, setOpen] = useState(false);

  const links = [
    { id: "Home", label: t["nav.home"], href: "#Home" },
    { id: "About", label: t["nav.about"], href: "#About" },
    { id: "Expériences", label: t["nav.experience"], href: "#Expériences" },
    { id: "Projects", label: t["nav.projects"], href: "#Projects" },
  ];

  return (
   <div className="flex items-center relative">
      <div className="flex justify-center md:justify-between px-4 md:px-40 left-0 p-4 top-0 fixed z-20 w-full bg-base-100/90 backdrop-blur items-center">
        <a
          href="#"
          className="flex items-center gap-2 font-bold text-2xl md:text-3xl"
          id="home"
        >
          <Container className="hidden sm:block text-warning" />
          Marcel<span className="text-warning">Dev</span>
        </a>

        <ul className="hidden md:flex gap-10 items-center">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="btn btn-sm btn-ghost focus:ring"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <div
            role="group"
            aria-label="Switch language"
            className="inline-flex items-stretch rounded-lg border-2 border-neutral overflow-hidden bg-base-100 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setLanguage("fr")}
              aria-pressed={language === "fr"}
              className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                language === "fr"
                  ? "bg-warning text-black"
                  : "bg-transparent opacity-60 hover:opacity-100"
              }`}
            >
              FR
            </button>
            <span
              aria-hidden="true"
              className="w-0.5 bg-neutral"
            />
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                language === "en"
                  ? "bg-warning text-black"
                  : "bg-transparent opacity-60 hover:opacity-100"
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-ghost md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <ul className="md:hidden absolute left-0 right-0 top-[72px] bg-base-100 shadow-lg p-4 space-y-2 z-30">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="btn btn-ghost w-full justify-start"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <NavbarDecor />
    </div>
  );
};

export default Navbar;