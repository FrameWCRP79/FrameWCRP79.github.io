export type Lang = "en" | "th";
export type Localized<T = string> = Record<Lang, T>;

export interface Job {
  title: string;
  org: Localized;
  url?: string;
  period: Localized;
  current?: boolean;
  bullets: Localized<string[]>;
  tags: string[];
  photo?: { src: string; caption: Localized };
}

export interface Project {
  initials: string;
  domain: Localized;
  title: string;
  description: Localized;
  tags: string[];
  links?: { live?: string; code?: string };
}

export interface SkillGroup {
  heading: Localized;
  items: string[] | Localized<string[]>;
}

export interface Certificate {
  image: string;
  title: string;
  issuer: string;
  detail: Localized;
  verifyUrl?: string;
}

export const contact = {
  email: "watcharaporn.pdt@gmail.com",
  phone: "+66653893893",
  phoneDisplay: "(+66) 65-389-3893",
  linkedin: "https://www.linkedin.com/in/watcharaporn-pradidtaen-8a8535113/",
  github: "https://github.com/FrameWCRP79",
};

export const ui = {
  en: {
    nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", certificates: "Certificates", contact: "Contact" },
    skip: "Skip to content",
    status: "Frontend Developer · Big C Project via Entronica Co., Ltd. · since Nov 2026",
    name: "Watcharaporn Pradidtaen",
    altName: "วัชราภรณ์ ประดิษฐ์แท่น · “Frame”",
    role: "Frontend Engineer — React, Next.js & TypeScript",
    lead: "4+ years building web applications across retail, banking, travel and corporate sectors — from enterprise investment tools at SCB to customer-facing platforms. Recently added hands-on ISO/IEC 27001 and cybersecurity consulting experience.",
    ctaContact: "Get in touch",
    ctaExperience: "View experience",
    ctaResume: "Download résumé (PDF)",
    resumeFile: "Watcharaporn_Pradidtaen_Resume_EN.pdf",
    aboutTitle: "About me",
    about: [
      "I’m a frontend engineer based in Bangkok. I build interfaces that real teams rely on every day — investment and transaction workflows for relationship managers at a leading Thai bank, booking and content journeys for a large travel platform, and now Big C’s web platform.",
      "I care about reusable, component-based code, clean API integration and responsive layouts that hold up on every screen. I work closely with designers, QA, developers and business users to get features to production.",
      "In 2026 I also spent a few months as an IT consultant on ISO/IEC 27001 and cybersecurity compliance projects for public-sector clients. It gave me a practical feel for information security, risk and documentation — which I now bring back to frontend work. I’m currently learning Node.js to grow toward full-stack development.",
    ],
    facts: [
      { big: "4+ yrs", small: "building production web apps" },
      { big: "3 sectors", small: "banking & investment, retail, travel" },
      { big: "ISO 27001", small: "ISMS implementation training by BSI, plus hands-on consulting" },
      { big: "TH · EN", small: "Thai (native) · English: working knowledge (reading and writing at work); currently improving with daily Duolingo practice, with a focus on speaking in 2027" },
    ],
    experienceTitle: "Experience",
    projectsTitle: "Selected projects",
    viewSite: "View site",
    viewCode: "Source code",
    skillsTitle: "Skills",
    certificatesTitle: "Certificates",
    educationTitle: "Education",
    education: [
      {
        title: "Bachelor of Information Science",
        detail: "School of Information Technology, Institute of Social Technology · Suranaree University of Technology · Graduated 2021",
      },
      {
        title: "Upper Secondary · Science–Mathematics Program",
        detail: "Loei Anukul Witthaya School · Loei",
      },
      {
        title: "Lower Secondary · Science–English Program",
        detail: "Loei Pittayakom School · Loei",
      },
    ],
    contactTitle: "Let’s talk",
    contactLead: "Open to frontend roles and conversations about web projects. Thai (native) and English (working knowledge).",
    email: "Email",
    phone: "Phone",
    location: "Location",
    locationValue: "Bangkok, Thailand",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Select & copy",
    current: "Current",
    viewCertificate: "View certificate: ",
    verify: "Verify on Credly ↗",
    close: "Close",
    footer: "© 2026 Watcharaporn Pradidtaen · Built with Next.js & TypeScript",
  },
  th: {
    nav: { about: "เกี่ยวกับฉัน", experience: "ประสบการณ์", projects: "ผลงาน", skills: "ทักษะ", certificates: "ใบรับรอง", contact: "ติดต่อ" },
    skip: "ข้ามไปที่เนื้อหา",
    status: "Frontend Developer · โปรเจกต์ Big C ผ่าน Entronica Co., Ltd. · ตั้งแต่ พ.ย. 2569",
    name: "วัชราภรณ์ ประดิษฐ์แท่น",
    altName: "Watcharaporn Pradidtaen · “เฟรม”",
    role: "Frontend Engineer — React, Next.js และ TypeScript",
    lead: "ประสบการณ์พัฒนาเว็บแอปพลิเคชันกว่า 4 ปี ในธุรกิจค้าปลีก ธนาคาร ท่องเที่ยว และองค์กร ตั้งแต่ระบบงานลงทุนภายในของ SCB ไปจนถึงแพลตฟอร์มที่ให้บริการลูกค้าโดยตรง และล่าสุดมีประสบการณ์ทำงานจริงด้าน ISO/IEC 27001 และที่ปรึกษาความมั่นคงปลอดภัยไซเบอร์",
    ctaContact: "ติดต่อฉัน",
    ctaExperience: "ดูประสบการณ์",
    ctaResume: "ดาวน์โหลดเรซูเม่ (PDF)",
    resumeFile: "Watcharaporn_Pradidtaen_Resume_TH.pdf",
    aboutTitle: "เกี่ยวกับฉัน",
    about: [
      "ฉันเป็น Frontend Engineer อยู่ที่กรุงเทพฯ สร้างหน้าจอที่ทีมงานใช้งานจริงทุกวัน ทั้งระบบงานลงทุนและธุรกรรมสำหรับ Relationship Manager ของธนาคารชั้นนำ หน้าเนื้อหาและการจองของแพลตฟอร์มท่องเที่ยวขนาดใหญ่ และปัจจุบันคือเว็บแพลตฟอร์มของ Big C",
      "ให้ความสำคัญกับโค้ดแบบ Component ที่นำกลับมาใช้ซ้ำได้ การเชื่อมต่อ API ที่เป็นระเบียบ และเลย์เอาต์ Responsive ที่แสดงผลดีทุกหน้าจอ ทำงานใกล้ชิดกับดีไซเนอร์ QA นักพัฒนา และฝ่ายธุรกิจ เพื่อส่งฟีเจอร์ขึ้นระบบจริง",
      "ในปี 2569 ได้ทำงานเป็น IT Consultant อยู่ช่วงหนึ่ง ในโครงการ ISO/IEC 27001 และการปฏิบัติตามกฎหมายด้านไซเบอร์ให้หน่วยงานภาครัฐ ทำให้เข้าใจเรื่องความมั่นคงปลอดภัยสารสนเทศ ความเสี่ยง และการจัดทำเอกสารในทางปฏิบัติ ซึ่งนำกลับมาใช้ในงาน Frontend ได้ ปัจจุบันกำลังเรียนรู้ Node.js เพื่อพัฒนาไปสู่ Full-stack",
    ],
    facts: [
      { big: "4+ ปี", small: "พัฒนาเว็บแอปที่ใช้งานจริง" },
      { big: "3 กลุ่มธุรกิจ", small: "ธนาคารและการลงทุน ค้าปลีก ท่องเที่ยว" },
      { big: "ISO 27001", small: "ผ่านการอบรม ISMS จาก BSI และมีประสบการณ์ทำงานจริง" },
      { big: "TH · EN", small: "ไทย (เจ้าของภาษา) · อังกฤษ: ระดับใช้งานได้ (อ่านและเขียนในงาน) กำลังฝึกเพิ่มกับ Duolingo ทุกวัน และตั้งเป้าพัฒนาการพูดในปี 2570" },
    ],
    experienceTitle: "ประสบการณ์ทำงาน",
    projectsTitle: "ผลงานที่เลือกมา",
    viewSite: "ดูเว็บไซต์",
    viewCode: "ดูโค้ด",
    skillsTitle: "ทักษะ",
    certificatesTitle: "ใบรับรอง",
    educationTitle: "การศึกษา",
    education: [
      {
        title: "ปริญญาตรี สาขาวิชาเทคโนโลยีสารสนเทศ",
        detail: "สำนักวิชาเทคโนโลยีสังคม มหาวิทยาลัยเทคโนโลยีสุรนารี · สำเร็จการศึกษาปี 2564",
      },
      {
        title: "มัธยมศึกษาตอนปลาย · หลักสูตรวิทยาศาสตร์–คณิตศาสตร์",
        detail: "โรงเรียนเลยอนุกูลวิทยา · จังหวัดเลย",
      },
      {
        title: "มัธยมศึกษาตอนต้น · หลักสูตรวิทยาศาสตร์–ภาษาอังกฤษ",
        detail: "โรงเรียนเลยพิทยาคม · จังหวัดเลย",
      },
    ],
    contactTitle: "ติดต่อพูดคุย",
    contactLead: "เปิดรับโอกาสงานสาย Frontend และพูดคุยเรื่องโปรเจกต์เว็บ ภาษาไทย (เจ้าของภาษา) และภาษาอังกฤษ (ระดับใช้งานได้)",
    email: "อีเมล",
    phone: "โทร",
    location: "ที่อยู่",
    locationValue: "กรุงเทพฯ ประเทศไทย",
    copy: "คัดลอก",
    copied: "คัดลอกแล้ว",
    copyFailed: "เลือกแล้วคัดลอก",
    current: "ปัจจุบัน",
    viewCertificate: "ดูใบรับรอง: ",
    verify: "ตรวจสอบบน Credly ↗",
    close: "ปิด",
    footer: "© 2569 วัชราภรณ์ ประดิษฐ์แท่น · สร้างด้วย Next.js และ TypeScript",
  },
} satisfies Record<Lang, unknown>;

export type UIStrings = (typeof ui)["en"];

export const jobs: Job[] = [
  {
    title: "Frontend Developer (Big C Project)",
    org: { en: "Entronica Co., Ltd. · Outsourced to Big C", th: "Entronica Co., Ltd. · Outsource ประจำโปรเจกต์ Big C" },
    period: { en: "Nov 2026 – Present", th: "พ.ย. 2569 – ปัจจุบัน" },
    current: true,
    bullets: {
      en: [
        "Frontend developer on Big C’s customer-facing web platform (Next.js), in an AI-first team where all development is AI-assisted.",
        "Worked on the delivery-address service gate of the Big C website.",
        "Fixed frontend issues on Big C’s Opal frontend.",
        "Learning the Big C website’s business flows to deliver features that fit how the business works.",
        "Contribute to the platform revamp from the legacy Pages Router to the Next.js App Router.",
      ],
      th: [
        "นักพัฒนา Frontend ของเว็บแพลตฟอร์ม Big C ที่ให้บริการลูกค้า (Next.js) ในทีมที่ใช้ AI ช่วยพัฒนา 100%",
        "พัฒนาส่วน service gate ที่อยู่จัดส่งของเว็บ Big C",
        "แก้ไขปัญหาฝั่ง Frontend ของระบบ Opal ของ Big C",
        "เรียนรู้ business flow ของเว็บ Big C เพื่อพัฒนาฟีเจอร์ให้ตรงกับการทำงานจริงของธุรกิจ",
        "ร่วมปรับปรุงแพลตฟอร์มจาก Pages Router เดิมไปสู่ Next.js App Router",
      ],
    },
    tags: ["Next.js", "React", "TypeScript", "AI-assisted development"],
  },
  {
    title: "IT Consultant",
    org: { en: "Asian Intelligent Information Technology (AIIT) · Full-time", th: "Asian Intelligent Information Technology (AIIT) · พนักงานประจำ" },
    url: "https://www.a-iit.com/",
    period: { en: "Aug 2026 – Nov 2026", th: "ส.ค. 2569 – พ.ย. 2569" },
    bullets: {
      en: [
        "Supported ISO/IEC 27001:2022 ISMS implementation projects for Thai government agencies — project kickoff, scope definition, training plans and delivery milestones.",
        "Prepared risk assessments, Business Impact Analysis (BIA), organisational context documents and information-security policies.",
        "Supported a Cybersecurity Act compliance project based on NIST CSF 2.0, and joined cyber audits and audit-preparation work.",
      ],
      th: [
        "สนับสนุนโครงการจัดทำระบบ ISMS ตามมาตรฐาน ISO/IEC 27001:2022 ให้หน่วยงานภาครัฐ ทั้งการ Kickoff กำหนดขอบเขต แผนการอบรม และติดตามงานส่งมอบ",
        "จัดทำเอกสารประเมินความเสี่ยง Business Impact Analysis (BIA) บริบทขององค์กร และนโยบายความมั่นคงปลอดภัยสารสนเทศ",
        "สนับสนุนโครงการตาม พ.ร.บ.การรักษาความมั่นคงปลอดภัยไซเบอร์ โดยอ้างอิง NIST CSF 2.0 และร่วมงานตรวจประเมินด้านไซเบอร์และการเตรียมรับการตรวจ",
      ],
    },
    tags: ["ISO/IEC 27001:2022", "ISMS", "Risk assessment", "BIA", "NIST CSF 2.0"],
    photo: {
      src: "/photo-speaking.jpg",
      caption: { en: "Serving as MC at an ISO/IEC 27001 project event, 2026", th: "ทำหน้าที่พิธีกรในงานโครงการ ISO/IEC 27001 ปี 2569" },
    },
  },
  {
    title: "Software Engineer (SCB Project)",
    org: { en: "Extend IT Resource Co., Ltd.", th: "Extend IT Resource Co., Ltd." },
    period: { en: "Apr 2025 – Mar 2026", th: "เม.ย. 2568 – มี.ค. 2569" },
    bullets: {
      en: [
        "Developed and enhanced web applications supporting investment-related operations and transaction workflows within a leading financial institution.",
        "Built reusable frontend modules and business features with Next.js, React, TypeScript and Redux for day-to-day operational processes.",
        "Integrated APIs for investment services, account-related processes and internal business workflows.",
        "Collaborated with designers, developers, QA and business users to deliver production-ready enhancements.",
      ],
      th: [
        "พัฒนาและปรับปรุงเว็บแอปพลิเคชันที่รองรับงานด้านการลงทุนและขั้นตอนการทำธุรกรรมของสถาบันการเงินชั้นนำ",
        "สร้างโมดูล Frontend ที่นำกลับมาใช้ซ้ำได้และฟีเจอร์ทางธุรกิจด้วย Next.js, React, TypeScript และ Redux สำหรับงานปฏิบัติการประจำวัน",
        "เชื่อมต่อ API สำหรับบริการด้านการลงทุน กระบวนการเกี่ยวกับบัญชี และขั้นตอนงานภายใน",
        "ทำงานร่วมกับดีไซเนอร์ นักพัฒนา QA และผู้ใช้ฝั่งธุรกิจ เพื่อส่งมอบงานที่พร้อมขึ้นระบบจริง",
      ],
    },
    tags: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Axios"],
  },
  {
    title: "Front-End Developer",
    org: { en: "Search Engine Optimization Co., Ltd.", th: "Search Engine Optimization Co., Ltd." },
    period: { en: "Mar 2024 – Mar 2025", th: "มี.ค. 2567 – มี.ค. 2568" },
    bullets: {
      en: [
        "Developed web applications and digital experiences for online services, marketing initiatives and customer-facing platforms.",
        "Implemented responsive interfaces from business requirements and design specifications.",
        "Delivered new features and improvements to usability, performance and user experience.",
      ],
      th: [
        "พัฒนาเว็บแอปพลิเคชันสำหรับบริการออนไลน์ งานการตลาด และแพลตฟอร์มที่ให้บริการลูกค้า",
        "พัฒนาหน้าจอ Responsive ตาม Requirement ทางธุรกิจและแบบดีไซน์",
        "ส่งมอบฟีเจอร์ใหม่และปรับปรุงการใช้งาน ประสิทธิภาพ และประสบการณ์ผู้ใช้",
      ],
    },
    tags: ["React", "Responsive UI"],
  },
  {
    title: "Front-End Developer",
    org: { en: "SAI Software Solutions Technology Co., Ltd.", th: "SAI Software Solutions Technology Co., Ltd." },
    period: { en: "Aug 2021 – Feb 2024", th: "ส.ค. 2564 – ก.พ. 2567" },
    bullets: {
      en: [
        "Developed websites, web apps and digital platforms across travel, corporate and commercial sectors.",
        "Built reusable components and responsive solutions to improve consistency and maintainability across projects.",
        "Delivered travel content, service information, booking-related journeys and promotional landing pages.",
        "Integrated APIs and services for platform functionality and content delivery.",
      ],
      th: [
        "พัฒนาเว็บไซต์ เว็บแอป และแพลตฟอร์มดิจิทัลในธุรกิจท่องเที่ยว องค์กร และการค้า",
        "สร้าง Component ที่นำกลับมาใช้ซ้ำได้และหน้าจอ Responsive เพื่อให้หลายโปรเจกต์มีมาตรฐานเดียวกันและดูแลง่าย",
        "พัฒนาหน้าเนื้อหาท่องเที่ยว ข้อมูลบริการ ขั้นตอนการจอง และ Landing Page โปรโมชัน",
        "เชื่อมต่อ API และบริการต่าง ๆ เพื่อรองรับฟังก์ชันของแพลตฟอร์มและการแสดงเนื้อหา",
      ],
    },
    tags: ["React", "Vue.js", "PHP", "MySQL"],
  },
  {
    title: "Frontend Developer Intern",
    org: { en: "Betimes Solutions", th: "Betimes Solutions" },
    period: { en: "Mar 2021 – Jul 2021", th: "มี.ค. 2564 – ก.ค. 2564" },
    bullets: {
      en: [
        "Developed frontend components with Angular based on project requirements.",
        "Tested features, verified issues and reported findings to support application quality.",
      ],
      th: [
        "พัฒนา Component ฝั่ง Frontend ด้วย Angular ตาม Requirement ของโปรเจกต์",
        "ทดสอบระบบ ตรวจสอบปัญหา และรายงานผล เพื่อช่วยดูแลคุณภาพของแอปพลิเคชัน",
      ],
    },
    tags: ["Angular", "Testing"],
  },
];

export const projects: Project[] = [
  {
    initials: "PT",
    domain: { en: "Personal project · E-commerce · 2026", th: "โปรเจกต์ส่วนตัว · ร้านค้าออนไลน์ · 2569" },
    title: "petitethings.th Online Shop",
    description: {
      en: "Shop for vintage brand-name handkerchiefs with brand filters, LINE / Instagram ordering, and a back office where the seller uploads photos herself. Supabase with row-level security; tests run in CI.",
      th: "เว็บร้านผ้าเช็ดหน้าวินเทจแบรนด์เนม กรองตามแบรนด์ได้ สั่งซื้อผ่าน LINE / Instagram และมีหลังร้านให้ผู้ขายอัปรูปเอง ใช้ Supabase พร้อม Row Level Security และมีเทสต์รันอัตโนมัติใน CI",
    },
    tags: ["Next.js", "TypeScript", "Supabase", "Playwright", "Vercel"],
    links: { live: "https://petitethings-shop.vercel.app", code: "https://github.com/FrameWCRP79/petitethings-shop" },
  },
  {
    initials: "HG",
    domain: { en: "Personal project · Fintech / everyday · 2026", th: "โปรเจกต์ส่วนตัว · การเงินในชีวิตประจำวัน · 2569" },
    title: "HarnGan (หารกัน) — Bill Splitter",
    description: {
      en: "Installable web app (PWA) for splitting meals, trips and karaoke nights: four split modes (equal, by hours, by shares, exact), service charge + VAT, fewest-transfer settlement and PromptPay QR with the amount filled in. Money math in integer satang with unit tests; no backend — data stays on the device and friends get a read-only link.",
      th: "เว็บแอป (PWA) สำหรับหารค่าข้าว ทริป และคาราโอเกะ หารได้ 4 แบบ (เท่ากัน / ตามชั่วโมง / ตามส่วน / ใส่ยอดเอง) คิดเซอร์วิสชาร์จและ VAT หักลบให้โอนน้อยครั้งที่สุด และสร้าง QR พร้อมเพย์ที่ใส่ยอดให้ คำนวณเงินเป็นสตางค์พร้อม unit test ไม่มี backend ข้อมูลอยู่ในเครื่อง เพื่อนเปิดดูยอดผ่านลิงก์ได้",
    },
    tags: ["Next.js", "TypeScript", "PWA", "PromptPay QR", "Vitest"],
    links: { live: "https://framewcrp79.github.io/harngan/", code: "https://github.com/FrameWCRP79/harngan" },
  },
  {
    initials: "TP",
    domain: { en: "Personal project · Everyday tool · 2026", th: "โปรเจกต์ส่วนตัว · เครื่องมือในชีวิตประจำวัน · 2569" },
    title: "TaakPha (ตากผ้าได้ไหม) — Laundry Forecast",
    description: {
      en: "PWA that tells you when laundry will dry, from the live hourly forecast for your location: scores each hour on vapour pressure deficit, wind, sun and rain chance, finds the best window for clothes, bedding, toys or shoes, warns before rain and on high PM2.5, and tracks clothes already hung out. Calls the Open-Meteo APIs straight from the browser — no backend; pure, unit-tested drying model.",
      th: "เว็บแอป (PWA) บอกช่วงเวลาตากผ้าที่แห้งเร็วที่สุดจากพยากรณ์จริงรายชั่วโมงตามตำแหน่ง คิดคะแนนจากความแห้งของอากาศ ลม แดด และโอกาสฝน หาช่วงที่เหมาะกับเสื้อผ้า ผ้าห่ม ตุ๊กตา หรือรองเท้า เตือนก่อนฝนและเมื่อฝุ่น PM2.5 สูง และติดตามผ้าที่ตากอยู่ เรียก API ของ Open-Meteo จากเบราว์เซอร์ตรง ไม่มี backend โมเดลคำนวณมี unit test",
    },
    tags: ["Next.js", "TypeScript", "REST API", "PWA", "Vitest"],
    links: { live: "https://framewcrp79.github.io/taakpha/", code: "https://github.com/FrameWCRP79/taakpha" },
  },
  {
    initials: "BC",
    domain: { en: "Retail · 2026 – present", th: "ค้าปลีก · 2569 – ปัจจุบัน" },
    title: "Big C Web Platform",
    description: { en: "Frontend work on Big C’s retail website, including the move to the Next.js App Router.", th: "งาน Frontend ของเว็บไซต์ค้าปลีก Big C รวมถึงการย้ายไปใช้ Next.js App Router" },
    tags: ["Next.js", "App Router", "TypeScript"],
  },
  {
    initials: "SCB",
    domain: { en: "Banking & investment · 2025 – 2026", th: "ธนาคารและการลงทุน · 2568 – 2569" },
    title: "SCB Internal Investment Platform",
    description: { en: "Enterprise platform supporting investment operations and transaction workflows in a leading banking environment.", th: "แพลตฟอร์มระดับองค์กรที่รองรับงานลงทุนและขั้นตอนธุรกรรมภายในธนาคารชั้นนำ" },
    tags: ["Next.js", "Redux", "API integration"],
  },
  {
    initials: "GO",
    domain: { en: "Travel", th: "ท่องเที่ยว" },
    title: "Gother Travel Platform",
    description: { en: "Customer-facing travel content, booking support, service information and promotional pages for a large online travel platform.", th: "หน้าเนื้อหาท่องเที่ยว การจอง ข้อมูลบริการ และหน้าโปรโมชันของแพลตฟอร์มท่องเที่ยวออนไลน์ขนาดใหญ่" },
    tags: ["Responsive UI", "Components"],
  },
  {
    initials: "M",
    domain: { en: "Corporate", th: "องค์กร" },
    title: "MATA1999 Corporate Website",
    description: { en: "Responsive corporate website supporting company communication and online presence.", th: "เว็บไซต์องค์กรแบบ Responsive สำหรับการสื่อสารและภาพลักษณ์ออนไลน์ของบริษัท" },
    tags: ["Corporate site", "Responsive"],
  },
];

export const skills: SkillGroup[] = [
  { heading: { en: "Frontend engineering", th: "Frontend" }, items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "Tailwind CSS", "styled-components", "Vue.js", "Angular", "PHP"] },
  { heading: { en: "Practices", th: "แนวทางการพัฒนา" }, items: { en: ["Responsive web design", "Component-based architecture", "API integration (REST, Axios)"], th: ["Responsive Web Design", "Component-based Architecture", "การเชื่อมต่อ API (REST, Axios)"] } },
  { heading: { en: "Backend & data", th: "Backend และฐานข้อมูล" }, items: { en: ["REST API development", "Node.js (learning)", "MySQL", "Supabase (Postgres + Row Level Security)"], th: ["พัฒนา REST API", "Node.js (กำลังเรียนรู้)", "MySQL", "Supabase (Postgres + Row Level Security)"] } },
  { heading: { en: "Web platform", th: "ความสามารถของเว็บ (Web Platform)" }, items: { en: ["PWA (installable, offline-ready)", "Service Worker", "Geolocation API", "Web Share API"], th: ["PWA (ติดตั้งเป็นแอปได้ ใช้ออฟไลน์ได้)", "Service Worker", "Geolocation API", "Web Share API"] } },
  { heading: { en: "Testing & CI/CD", th: "การทดสอบและ CI/CD" }, items: { en: ["Vitest (unit tests)", "Playwright (end-to-end tests)", "GitHub Actions (test, build, deploy)"], th: ["Vitest (Unit Test)", "Playwright (End-to-End Test)", "GitHub Actions (เทสต์ บิลด์ และ Deploy อัตโนมัติ)"] } },
  { heading: { en: "Security & compliance", th: "ความมั่นคงปลอดภัยและ Compliance" }, items: { en: ["ISO/IEC 27001:2022 (ISMS)", "Risk assessment & BIA", "NIST CSF 2.0", "Policy documentation"], th: ["ISO/IEC 27001:2022 (ISMS)", "ประเมินความเสี่ยงและ BIA", "NIST CSF 2.0", "จัดทำเอกสารนโยบาย"] } },
  { heading: { en: "Tools", th: "เครื่องมือ" }, items: ["Git", "Docker", "Postman", "Figma", "Jira", "Confluence"] },
  { heading: { en: "AI-assisted development", th: "ใช้ AI ช่วยพัฒนา" }, items: ["ChatGPT", "Claude", "Cursor AI"] },
];

export const certificates: Certificate[] = [
  { image: "/certs/bsi-iso27001.jpg", title: "ISMS: Implementing ISO/IEC 27001:2022", issuer: "BSI Training Academy", detail: { en: "3 & 5 Aug 2026 · Cert. no. ENR-02058474", th: "3 และ 5 ส.ค. 2569 · เลขที่ ENR-02058474" } },
  { image: "/certs/dale-carnegie-cyber.jpg", title: "Enterprise Cybersecurity Mastery", issuer: "Dale Carnegie Thailand", detail: { en: "21 Sep 2026 · Certificate of Achievement", th: "21 ก.ย. 2569 · Certificate of Achievement" } },
  { image: "/certs/ais-aunjai-ai.jpg", title: "AIS Aunjai Cyber: AI Literacy", issuer: "AIS Aunjai Cyber", detail: { en: "6 Oct 2026 · Digital credential", th: "6 ต.ค. 2569 · Digital Credential" }, verifyUrl: "https://www.credly.com/badges/499e2ae5-f3d8-4370-82b9-44e8bb504c0a" },
];

/** Pick the right language when a value may or may not be localized. */
export function pick<T>(value: T[] | Localized<T[]>, lang: Lang): T[] {
  return Array.isArray(value) ? value : value[lang];
}
