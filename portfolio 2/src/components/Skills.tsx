"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { pick, skills } from "@/data/content";
import { Chips } from "./Chips";

export function Skills() {
  const { lang, t } = useLanguage();
  return (
    <section className="band alt" id="skills">
      <div className="wrap">
        <h2>{t.skillsTitle}</h2>
        <div className="skills">
          {skills.map((group) => (
            <div className="sk" key={group.heading.en}>
              <h3>{group.heading[lang]}</h3>
              <Chips items={pick(group.items, lang)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
