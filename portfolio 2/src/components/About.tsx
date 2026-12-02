"use client";

import { useLanguage } from "@/i18n/LanguageContext";

export function About() {
  const { t } = useLanguage();
  return (
    <section className="band" id="about">
      <div className="wrap about">
        <div>
          <h2>{t.aboutTitle}</h2>
          {t.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="facts">
          {t.facts.map((f) => (
            <div className="fact" key={f.big}>
              <b>{f.big}</b>
              <span>{f.small}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
