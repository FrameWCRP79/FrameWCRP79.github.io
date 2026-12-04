"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import { contact } from "@/data/content";
import { asset } from "@/data/asset";

export function Hero() {
  const { t } = useLanguage();
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="status">
            <i />
            <span>{t.status}</span>
          </span>
          <h1>{t.name}</h1>
          <div className="thai">{t.altName}</div>
          <p className="role">{t.role}</p>
          <p className="lead">{t.lead}</p>
          <div className="btns">
            <a className="btn pri" href="#contact">{t.ctaContact}</a>
            <a className="btn sec" href="#experience">{t.ctaExperience}</a>
            <a className="btn sec" href={asset(`/${t.resumeFile}`)} download={t.resumeFile}>
              ⬇ {t.ctaResume}
            </a>
            <a className="btn sec" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="btn sec" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="pic">
          <Image src={asset("/photo-profile.jpg")} alt="Watcharaporn (Frame) Pradidtaen" width={900} height={1034} priority />
          <div className="pb code" aria-hidden="true">
            <b>&lt;Frontend /&gt;</b>
            <span>React · Next.js · TypeScript</span>
          </div>
          <div className="pb sec" aria-hidden="true">
            <svg width="26" height="26" viewBox="-20 -24 40 50">
              <path d="M0-20 L16-13 V2 C16 13 8 19 0 23 C-8 19-16 13-16 2 V-13 Z" fill="#fff" />
              <path d="M-7 1 L-2 7 L8-5" fill="none" stroke="#b8862b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>ISO/IEC 27001</span>
          </div>
        </div>
      </div>
    </header>
  );
}
