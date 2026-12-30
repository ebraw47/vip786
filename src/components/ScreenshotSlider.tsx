"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type SliderShot = {
  src: string;
  alt: string;
  caption: string;
};

export default function ScreenshotSlider({
  shots,
  label,
}: {
  shots: SliderShot[];
  label: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(shots.length > 1);

  const syncButtons = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < max - 4);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    syncButtons();
    track.addEventListener("scroll", syncButtons, { passive: true });
    window.addEventListener("resize", syncButtons);
    return () => {
      track.removeEventListener("scroll", syncButtons);
      window.removeEventListener("resize", syncButtons);
    };
  }, [shots.length]);

  const scrollByPage = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(track.clientWidth * 0.78, 180);
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  if (shots.length === 0) return null;

  return (
    <div className="shot-slider">
      <button
        type="button"
        className="shot-slider__btn shot-slider__btn--prev"
        aria-label="Previous screenshots"
        disabled={!canPrev}
        onClick={() => scrollByPage(-1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M15.5 5.5L9 12l6.5 6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        ref={trackRef}
        className="shot-slider__track"
        aria-label={label}
      >
        {shots.map((shot) => (
          <figure key={`${shot.src}-${shot.caption}`} className="shot-slider__item">
            <Image
              src={shot.src}
              alt={shot.alt}
              width={360}
              height={640}
              className="shot-slider__img"
              sizes="(max-width: 640px) 72vw, 240px"
            />
            <figcaption>{shot.caption}</figcaption>
          </figure>
        ))}
      </div>

      <button
        type="button"
        className="shot-slider__btn shot-slider__btn--next"
        aria-label="Next screenshots"
        disabled={!canNext}
        onClick={() => scrollByPage(1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M8.5 5.5L15 12l-6.5 6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
