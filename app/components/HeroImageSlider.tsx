"use client";

import { useEffect, useRef, useState } from "react";

const SLIDES = [
  { src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1000&q=80", alt: "Freelancer working at a desk" },
  { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000&q=80", alt: "Freelancer working remotely" },
  { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80", alt: "Team collaborating on a project" },
  { src: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=1000&q=80", alt: "Professionals reviewing work together" },
  { src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&q=80", alt: "Freelancer working from home" },
];

const INTERVAL_MS = 4000;

export default function HeroImageSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  return (
    <div
      className="relative w-full h-[500px] rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-black/5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((slide, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 via-transparent to-transparent"></div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
