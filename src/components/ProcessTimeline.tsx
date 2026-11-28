"use client";

import { useEffect, useRef } from "react";
import { scroll } from "motion/react";

const stages = [
  { title: "Rozmowa", text: "Poznajemy Twoje potrzeby, działkę, budżet i oczekiwania. Ustalamy, jakie decyzje trzeba podjąć na początku." },
  { title: "Analiza", text: "Czytamy dokumenty i uważnie oglądamy miejsce. Sprawdzamy warunki formalne, nasłonecznienie, otoczenie i ograniczenia." },
  { title: "Koncepcja", text: "Rysujemy możliwe układy i omawiamy ich konsekwencje. Wybrany wariant rozwijamy w spójną koncepcję przestrzeni." },
  { title: "Projekt", text: "Opracowujemy dokumentację w uzgodnionym zakresie. Dopracowujemy materiały, wymiary, instalacje i detale." },
  { title: "Realizacja", text: "Wspieramy inwestycję w zakresie ustalonym w umowie. W razie potrzeby konsultujemy rozwiązania z wykonawcami i sprawdzamy próbki na miejscu." },
];

export function ProcessTimeline() {
  const timeline = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const target = timeline.current;
    if (!target) return;

    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;

    const syncProgress = () => {
      stop?.();
      stop = preference.matches
        ? scroll((progress) => target.style.setProperty("--process-progress", String(progress)), {
            target,
            offset: ["start 65%", "end 48%"],
          })
        : undefined;
    };

    syncProgress();
    preference.addEventListener("change", syncProgress);
    return () => {
      stop?.();
      preference.removeEventListener("change", syncProgress);
    };
  }, []);

  return (
    <ol className="process-timeline" ref={timeline}>
      {stages.map(({ title, text }, index) => (
        <li key={title}>
          <div className="stage-number" aria-hidden="true">0{index + 1}</div>
          <div className="stage-copy"><h2>{title}</h2><p>{text}</p></div>
        </li>
      ))}
      <li className="process-axis" aria-hidden="true">
        <span />
      </li>
    </ol>
  );
}
