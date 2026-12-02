"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { jobs } from "@/data/content";
import { asset } from "@/data/asset";
import { Chips } from "./Chips";
import { Lightbox, type LightboxImage } from "./Lightbox";

export function Experience() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState<LightboxImage | null>(null);

  return (
    <section className="band alt" id="experience">
      <div className="wrap">
        <h2>{t.experienceTitle}</h2>
        <ol className="tl">
          {jobs.map((job) => (
            <li className={`job${job.current ? " now" : ""}`} key={job.title + job.period.en}>
              <div className="top">
                <h3>
                  {job.title}
                  {job.current && <span className="tag">{t.current}</span>}
                </h3>
                <span className="when">{job.period[lang]}</span>
              </div>
              <div className="org">
                {job.url ? (
                  <a href={job.url} target="_blank" rel="noopener noreferrer">
                    {job.org[lang]}
                  </a>
                ) : (
                  job.org[lang]
                )}
              </div>
              <ul>
                {job.bullets[lang].map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <Chips items={job.tags} />
              {job.photo && (
                <figure className="shot">
                  <button type="button" onClick={() => setOpen({ src: asset(job.photo!.src), title: job.photo!.caption[lang] })}>
                    <Image src={asset(job.photo.src)} alt={job.photo.caption[lang]} width={460} height={560} />
                  </button>
                  <figcaption>{job.photo.caption[lang]}</figcaption>
                </figure>
              )}
            </li>
          ))}
        </ol>
      </div>
      <Lightbox image={open} onClose={() => setOpen(null)} />
    </section>
  );
}
