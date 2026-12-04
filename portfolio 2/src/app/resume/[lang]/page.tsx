// Print-friendly résumé, generated from the same data as the website.
// scripts/make-pdf.mjs prints /resume/en/ and /resume/th/ to PDF during the deploy,
// so the "Download résumé (PDF)" button always matches the site.
import type { Metadata } from "next";
import { certificates, contact, jobs, pick, projects, skills, ui, type Lang } from "@/data/content";

const SITE = "https://framewcrp79.github.io";
const LANGS: Lang[] = ["en", "th"];

const extra = {
  en: { summary: "Summary", languages: "Languages", languagesValue: "Thai (native) · English: working knowledge (reading and writing at work); currently improving with daily Duolingo practice, with a focus on speaking in 2027", portfolio: "Portfolio" },
  th: { summary: "สรุปโปรไฟล์", languages: "ภาษา", languagesValue: "ไทย (เจ้าของภาษา) · อังกฤษ: ระดับใช้งานได้ (อ่านและเขียนในงาน) กำลังฝึกเพิ่มกับ Duolingo ทุกวัน และตั้งเป้าพัฒนาการพูดในปี 2570", portfolio: "พอร์ตโฟลิโอ" },
} satisfies Record<Lang, unknown>;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "th" ? "เรซูเม่ — วัชราภรณ์ ประดิษฐ์แท่น" : "Résumé — Watcharaporn Pradidtaen",
    robots: { index: false },
  };
}

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default async function Resume({ params }: { params: Promise<{ lang: string }> }) {
  const lang: Lang = (await params).lang === "th" ? "th" : "en";
  const t = ui[lang];
  const x = extra[lang];
  const name = lang === "th" ? "วัชราภรณ์ ประดิษฐ์แท่น (เฟรม)" : "Watcharaporn (Frame) Pradidtaen";

  return (
    <main className="cv" lang={lang}>
      <style>{css}</style>
      <header>
        <h1>{name}</h1>
        <p className="role">{t.role}</p>
        <p className="cv-contact">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.phoneDisplay}</span>
          <span>{t.locationValue}</span>
          <a href={contact.linkedin}>{strip(contact.linkedin).replace(/-8a8535113$/, "")}</a>
          <a href={contact.github}>{strip(contact.github)}</a>
          <a href={SITE}>
            {x.portfolio}: {strip(SITE)}
          </a>
        </p>
      </header>

      <section>
        <h2>{x.summary}</h2>
        <p>{t.lead}</p>
      </section>

      <section>
        <h2>{t.experienceTitle}</h2>
        {jobs.map((job) => (
          <article key={job.title + job.period.en}>
            <div className="row">
              <h3>
                {job.title} <span className="org">· {job.org[lang]}</span>
              </h3>
              <span className="when">{job.period[lang]}</span>
            </div>
            <ul>
              {job.bullets[lang].map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section>
        <h2>{t.projectsTitle}</h2>
        {projects.filter((p) => p.links?.live).map((p) => (
          <article key={p.title}>
            <div className="row">
              <h3>
                {p.title} <span className="org">· {p.domain[lang]}</span>
              </h3>
            </div>
            <p>{p.description[lang]}</p>
            {p.links?.live && (
              <p className="link">
                <a href={p.links.live}>{strip(p.links.live)}</a>
              </p>
            )}
          </article>
        ))}
      </section>

      <section>
        <h2>{t.skillsTitle}</h2>
        <dl className="cv-skills">
          {skills.map((g) => (
            <div key={g.heading.en}>
              <dt>{g.heading[lang]}</dt>
              <dd>{pick(g.items, lang).join(" · ")}</dd>
            </div>
          ))}
          <div>
            <dt>{x.languages}</dt>
            <dd>{x.languagesValue}</dd>
          </div>
        </dl>
      </section>

      <section>
        <h2>{t.certificatesTitle}</h2>
        <ul>
          {certificates.map((c) => (
            <li key={c.title}>
              <b>{c.title}</b> — {c.issuer} · {c.detail[lang]}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{t.educationTitle}</h2>
        {t.education.map((e) => (
          <p key={e.title} className="cv-edu">
            <b>{e.title}</b>
            <br />
            {e.detail}
          </p>
        ))}
      </section>
    </main>
  );
}

const css = `
@page{size:A4;margin:14mm 15mm}
html,body{background:#fff!important;color:#1d1d1f!important;color-scheme:light}
.cv{max-width:800px;margin:0 auto;padding:32px 24px;font:10.5pt/1.5 var(--f-body),var(--f-thai),system-ui,sans-serif;color:#1d1d1f;background:#fff}
.cv[lang=th]{font-family:var(--f-thai),var(--f-body),sans-serif}
.cv a{color:#a02f5a;text-decoration:none}
.cv header{border-bottom:2px solid #c0436f;padding-bottom:10px;margin-bottom:6px}
.cv h1{font:700 22pt/1.15 var(--f-display),var(--f-thai),sans-serif;margin:0;color:#1d1d1f}
.cv .role{font-weight:600;color:#a02f5a;margin:4px 0 6px;font-size:11.5pt}
.cv .cv-contact{display:flex;flex-wrap:wrap;gap:2px 14px;margin:0;font-size:9.5pt;color:#444}
.cv h2{font:700 12pt/1.3 var(--f-display),var(--f-thai),sans-serif;text-transform:uppercase;letter-spacing:.04em;color:#a02f5a;margin:14px 0 6px;padding-bottom:3px;border-bottom:1px solid #f0d3de}
.cv[lang=th] h2{text-transform:none;letter-spacing:0}
.cv h3{font:600 10.5pt/1.35 var(--f-body),var(--f-thai),sans-serif;margin:0}
.cv .org{font-weight:400;color:#555}
.cv .row{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.cv .when{flex:none;font-size:9.5pt;color:#555;white-space:nowrap}
.cv article{margin:0 0 9px;break-inside:avoid}
.cv p{margin:2px 0}
.cv ul{margin:3px 0 0;padding-left:18px}
.cv li{margin:1px 0}
.cv .link{font-size:9.5pt}
.cv .cv-skills{margin:0;display:grid;gap:3px}
.cv .cv-skills div{display:grid;grid-template-columns:170px 1fr;gap:10px}
.cv dt{font-weight:600}.cv dd{margin:0}
.cv .cv-edu{margin:0 0 6px}
.cv section{break-inside:auto}
.cv h2{break-after:avoid}
@media print{.cv{padding:0;max-width:none}}
`;
