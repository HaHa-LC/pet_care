"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/reveal";

type Slide = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

type Note = {
  title: string;
  description: string;
};

type GalleryCarouselProps = {
  slides: Slide[];
  notes: Note[];
};

export function GalleryCarousel({ slides, notes }: GalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const autoplayId = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % slides.length);
    }, 4200);

    return () => window.clearInterval(autoplayId);
  }, [isPaused, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex((index + slides.length) % slides.length);
  };

  return (
    <>
      <Reveal>
        <div
          className="gallery-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
        >
          <div
            className="gallery-track"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <article key={slide.title} className="gallery-slide" aria-hidden={index !== currentIndex}>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 720px) 100vw, 1180px"
                  priority={index === 0}
                />
                <div className="gallery-copy">
                  <strong>{slide.title}</strong>
                  <p>{slide.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="gallery-controls">
            <button
              className="gallery-arrow"
              type="button"
              onClick={() => goToSlide(currentIndex - 1)}
              aria-label="Previous slide"
            >
              &#8249;
            </button>
            <div className="gallery-dots" aria-label="Store interior carousel">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  className={`gallery-dot${index === currentIndex ? " active" : ""}`}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Show ${slide.title}`}
                />
              ))}
            </div>
            <button
              className="gallery-arrow"
              type="button"
              onClick={() => goToSlide(currentIndex + 1)}
              aria-label="Next slide"
            >
              &#8250;
            </button>
          </div>
        </div>
      </Reveal>

      <div className="gallery-notes">
        {notes.map((note) => (
          <Reveal key={note.title}>
            <article className="gallery-note">
              <strong>{note.title}</strong>
              <p>{note.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
