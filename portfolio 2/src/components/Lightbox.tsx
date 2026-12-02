"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface LightboxImage {
  src: string;
  title: string;
}

/** Full-screen image viewer built on the native <dialog> element (Esc and backdrop click close it). */
export function Lightbox({ image, onClose }: { image: LightboxImage | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (image && !dlg.open) dlg.showModal();
    if (!image && dlg.open) dlg.close();
  }, [image]);

  return (
    <dialog ref={ref} aria-label={image?.title} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="bar">
        <span>{image?.title}</span>
        <button type="button" aria-label={t.close} onClick={onClose}>
          ✕
        </button>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {image && <img src={image.src} alt={image.title} />}
    </dialog>
  );
}
