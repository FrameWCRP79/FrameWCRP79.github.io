"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Lang } from "@/data/content";

const SECTIONS = ["about", "experience", "projects", "skills", "certificates", "contact"] as const;
const LANGS: { code: Lang; label: string }[] = [
  { code: "th", label: "ไทย" },
  { code: "en", label: "EN" },
];

export function Nav() {
  const { lang, t, setLang } = useLanguage();
  const [active, setActive] = useState<string>("");

  // Highlight the menu item for the section currently in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...SECTIONS, "education"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#about">
        {t.skip}
      </a>
      <nav aria-label="Main">
        <div className="wrap">
          <a className="me" href="#top">
            Frame P.
          </a>
          <div className="links">
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : undefined}>
                {t.nav[id]}
              </a>
            ))}
          </div>
          <div className="lang" role="group" aria-label="Language / ภาษา">
            {LANGS.map(({ code, label }) => (
              <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
