"use client";

import { useLanguage } from "@/i18n/LanguageContext";

export function Education() {
  const { t } = useLanguage();
  return (
    <section className="band alt" id="education">
      <div className="wrap">
        <h2>{t.educationTitle}</h2>
        <div className="edu-list">
          {t.education.map((item) => (
            <div className="edu" key={item.title}>
              <div className="ico" aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2a1300" strokeWidth="2" strokeLinejoin="round">
                  <path d="M2 9l10-5 10 5-10 5z" />
                  <path d="M6 11v5c3 2.5 9 2.5 12 0v-5" />
                </svg>
              </div>
              <div>
                <h3>{item.title}</h3>
                <div className="muted">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
