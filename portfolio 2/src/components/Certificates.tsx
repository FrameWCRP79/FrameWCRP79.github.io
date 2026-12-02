"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { certificates } from "@/data/content";
import { asset } from "@/data/asset";
import { Lightbox, type LightboxImage } from "./Lightbox";

export function Certificates() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState<LightboxImage | null>(null);

  return (
    <section className="band" id="certificates">
      <div className="wrap">
        <h2>{t.certificatesTitle}</h2>
        <div className="certs">
          {certificates.map((c) => (
            <article className="cert" key={c.title}>
              <button type="button" className="thumb" aria-label={t.viewCertificate + c.title} onClick={() => setOpen({ src: asset(c.image), title: c.title })}>
                <Image src={asset(c.image)} alt={`Certificate — ${c.title}`} width={1400} height={990} />
              </button>
              <div className="meta">
                <h3>{c.title}</h3>
                <span className="by">{c.issuer}</span>
                <span className="by">{c.detail[lang]}</span>
                {c.verifyUrl && (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer">
                    {t.verify}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <Lightbox image={open} onClose={() => setOpen(null)} />
    </section>
  );
}
