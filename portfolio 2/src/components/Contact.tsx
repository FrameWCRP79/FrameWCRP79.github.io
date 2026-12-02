"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { contact } from "@/data/content";

function CopyButton({ value }: { value: string }) {
  const { t } = useLanguage();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 1800);
  }

  return (
    <button type="button" className="copy" onClick={copy}>
      {state === "copied" ? t.copied : state === "failed" ? t.copyFailed : t.copy}
    </button>
  );
}

export function Contact() {
  const { t } = useLanguage();
  return (
    <section className="band contact" id="contact">
      <div className="wrap">
        <div>
          <h2>{t.contactTitle}</h2>
          <p className="clead">{t.contactLead}</p>
        </div>
        <div className="clist">
          <div className="crow">
            <span className="k">{t.email}</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <CopyButton value={contact.email} />
          </div>
          <div className="crow">
            <span className="k">{t.phone}</span>
            <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
            <CopyButton value={contact.phone} />
          </div>
          <div className="crow">
            <span className="k">LinkedIn</span>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/watcharaporn-pradidtaen</a>
          </div>
          <div className="crow">
            <span className="k">GitHub</span>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">github.com/FrameWCRP79</a>
          </div>
          <div className="crow">
            <span className="k">{t.location}</span>
            <span className="v">{t.locationValue}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return <footer>{t.footer}</footer>;
}
