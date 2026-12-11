"use client";

import { useEffect, useRef, useState } from "react";
import { Action, Eyebrow } from "@/components/ui";

const frames = [1, 2, 3, 4];

export default function CareMotion({ appointmentHref }: { appointmentHref: string }) {
  const section = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState<number[]>([]);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const preload = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && motion.matches) setReady(true);
    }, { rootMargin: "600px" });
    const playback = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting && motion.matches) setReady(true);
    }, { threshold: 0.09 });
    const onPreferenceChange = () => {
      if (motion.matches) setReady(true);
    };
    preload.observe(element);
    playback.observe(element);
    motion.addEventListener("change", onPreferenceChange);
    return () => {
      preload.disconnect();
      playback.disconnect();
      motion.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  const settled = frames.slice(1).every((frame) => loaded.includes(frame));
  const markSettled = (frame: number) => {
    setLoaded((previous) => previous.includes(frame) ? previous : [...previous, frame]);
  };

  return <section className="care" id="caremotion" ref={section} aria-labelledby="care-title">
    <div className="care-frames" aria-hidden="true" data-motion={settled} data-visible={visible}>
      {frames.slice(0, ready ? frames.length : 1).map((frame) => (
        <picture key={frame} data-frame={frame}>
          <source media="(max-width: 760px)" srcSet={`/media/care-${frame}-mobile.webp`} />
          <img src={`/media/care-${frame}.webp`} alt="" width="1480" height="833"
            fetchPriority={frame === 1 ? "low" : "auto"} decoding="async"
            onLoad={() => markSettled(frame)}
            onError={(event) => {
              event.currentTarget.style.visibility = "hidden";
              markSettled(frame);
            }}
          />
        </picture>
      ))}
    </div>
    <div className="wrap care-inner">
      <div className="care-copy" data-reveal>
        <Eyebrow>CareMotion</Eyebrow>
        <h2 id="care-title">Precisão <em>em</em><br /><em>movimento.</em></h2>
        <p>Uma escultura odontológica em porcelana, revelada em movimento.</p>
        <Action className="section-appointment" href={appointmentHref} variant="outline">Solicitar avaliação</Action>
      </div>
    </div>
  </section>;
}
