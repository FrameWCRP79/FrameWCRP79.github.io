"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { projects } from "@/data/content";
import { Chips } from "./Chips";

export function Projects() {
  const { lang, t } = useLanguage();
  return (
    <section className="band" id="projects">
      <div className="wrap">
        <h2>{t.projectsTitle}</h2>
        <div className="grid">
          {projects.map((p) => (
            <article className="proj" key={p.title}>
              <div className="ico">{p.initials}</div>
              <span className="dom">{p.domain[lang]}</span>
              <h3>{p.title}</h3>
              <p>{p.description[lang]}</p>
              <Chips items={p.tags} />
              {p.links && (
                <div className="proj-links">
                  {p.links.live && (
                    <a href={p.links.live} target="_blank" rel="noopener noreferrer">
                      {t.viewSite} ↗
                    </a>
                  )}
                  {p.links.code && (
                    <a href={p.links.code} target="_blank" rel="noopener noreferrer">
                      {t.viewCode} ↗
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
