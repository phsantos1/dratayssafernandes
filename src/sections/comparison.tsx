"use client";
/* eslint-disable @next/next/no-img-element -- mídia privada sem cache intermediário */

import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import { Action, Eyebrow } from "@/components/ui";
import type { ClinicalMedia } from "@/data/clinical-media";

const imageUrl = (base: string, label: "antes" | "depois", index: number) => `${base}/${label}-${index}.webp`;

export default function Comparison({ appointmentHref, media, attribution, preview }: {
  appointmentHref: string; media: ClinicalMedia; attribution?: string; preview: boolean;
}) {
  const cases = media.caseIds;
  const [current, setCurrent] = useState(cases[0]);
  const [percent, setPercent] = useState(50);
  const [failed, setFailed] = useState<number | null>(null);
  useEffect(() => {
    const node = document.getElementById("resultados");
    if (!node || cases.length < 2) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const next = cases[(cases.indexOf(current) + 1) % cases.length];
      for (const label of ["antes", "depois"] as const) {
        const photo = new Image();
        photo.src = imageUrl(media.base, label, next);
      }
      observer.disconnect();
    }, { rootMargin: "240px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [cases, current, media.base]);

  const select = (number: number) => {
    if (number === current) return;
    setCurrent(number);
    setPercent(50);
    setFailed(null);
  };

  const moveDivider = (event: PointerEvent<HTMLInputElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - bounds.left) / bounds.width;
    setPercent(Math.min(100, Math.max(0, Math.round(position * 100))));
  };

  return <section className="results" id="resultados" tabIndex={-1} aria-labelledby="results-title">
    <div className="wrap results-grid">
      <div data-reveal>
        <Eyebrow>{preview ? "Antes e depois · Prévia privada" : "Antes e depois"}</Eyebrow>
        <h2 id="results-title">Sorrisos que <em>contam histórias.</em></h2>
        <p>Cada sorriso é único. Cada cuidado também.</p>
        {cases.length > 1 && <div className="case-picker" role="group" aria-label="Selecionar caso">
          {cases.map((number) => <button type="button" key={number} aria-label={`Caso ${String(number).padStart(2, "0")}`} aria-pressed={current === number}
            onClick={() => select(number)}>{String(number).padStart(2, "0")}</button>)}
        </div>}
        <p id="comparison-instructions" className="case-instructions">Arraste o divisor ou use as setas do teclado.</p>
        <Action href={appointmentHref} className="section-appointment" variant="outline">Solicitar avaliação</Action>
      </div>
      <figure className="comparator">
        <div className="comparison-view" style={{ "--split": `${percent}%` } as CSSProperties}>
          {failed === current ? <p role="status" className="comparison-error">Imagens indisponíveis. Selecione outro caso.</p> :
            <div className="comparison-layer" key={current} data-case={current}>
              <img loading="lazy" alt={`Após o tratamento, caso ${current}`} src={imageUrl(media.base, "depois", current)} onError={() => setFailed(current)} />
              <div className="comparison-before">
                <img loading="lazy" alt={`Antes do tratamento, caso ${current}`} src={imageUrl(media.base, "antes", current)} onError={() => setFailed(current)} />
              </div>
              <div className="compare-labels" aria-hidden="true"><span>Antes</span><span>Depois</span></div>
              <span className="comparison-divider" aria-hidden="true"><i>↔</i></span>
              <input type="range" min={0} max={100} value={percent}
                aria-label="Posição da comparação" aria-describedby="comparison-instructions"
                aria-valuetext={`${percent}% antes e ${100 - percent}% depois`}
                onChange={(event) => setPercent(Number(event.target.value))}
                onPointerDown={(event) => {
                  if (event.button !== 0) return;
                  event.preventDefault();
                  event.currentTarget.focus({ preventScroll: true });
                  event.currentTarget.setPointerCapture(event.pointerId);
                  moveDivider(event);
                }}
                onPointerMove={(event) => {
                  if (event.currentTarget.hasPointerCapture(event.pointerId)) moveDivider(event);
                }}
              />
            </div>}
        </div>
        <figcaption>
          <span aria-live="polite">Caso {String(current).padStart(2, "0")} · {cases.indexOf(current) + 1} de {cases.length}</span>
          {attribution && <span className="comparison-credit">{attribution}</span>}
        </figcaption>
      </figure>
    </div>
  </section>;
}
