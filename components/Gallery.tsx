"use client";

import Image from "next/image";
import { useState, useCallback, useMemo } from "react";
import type { GalleryImage } from "@/lib/gallery";

type GalleryProps = {
  images: GalleryImage[];
  categories: string[];
};

export function Gallery({ images, categories }: GalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return images;
    return images.filter((img) => img.category === activeCategory);
  }, [images, activeCategory]);

  const open = useCallback((index: number) => setLightboxIndex(index), []);
  const close = useCallback(() => setLightboxIndex(null), []);

  if (images.length === 0) {
    return (
      <section className="bg-[#0a0a0a] py-20 px-4">
        <div className="mx-auto max-w-6xl text-center text-zinc-500">
          <p>
            No images in the gallery yet. Add images to{" "}
            <code className="text-zinc-400">public/gallery</code> or in{" "}
            <code className="text-zinc-400">public/gallery/portraits</code>,{" "}
            <code className="text-zinc-400">nature</code>,{" "}
            <code className="text-zinc-400">street</code>.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="gallery" className="bg-[#0a0a0a] py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif mb-12 text-center text-3xl font-light tracking-wide text-white md:text-4xl">
            Gallery
          </h2>

          {categories.length > 1 && (
            <div className="mb-10 flex flex-wrap justify-center gap-2 border-b border-zinc-800/50 pb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 text-sm font-medium tracking-wider transition-colors ${
                    activeCategory === cat
                      ? "border-b-2 border-white text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          <div
            className="columns-2 gap-4 sm:columns-3 lg:columns-3"
            style={{ columnFill: "balance" }}
          >
            {filteredImages.map((img, index) => (
              <button
                key={img.src}
                type="button"
                className="group mb-4 block w-full break-inside-avoid focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
                onClick={() => open(index)}
              >
                <span className="relative block overflow-hidden rounded-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </span>
              </button>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <p className="mt-8 text-center text-zinc-500">
              No images in this category yet.
            </p>
          )}
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={filteredImages}
          currentIndex={lightboxIndex}
          onClose={close}
          onNavigate={(i) => setLightboxIndex(i)}
        />
      )}
    </>
  );
}

function Lightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const prev = () =>
    onNavigate((currentIndex - 1 + images.length) % images.length);
  const next = () => onNavigate((currentIndex + 1) % images.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
        aria-label="Close lightbox"
      >
        <svg
          className="h-8 w-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {currentIndex > 0 && (
        <button
          type="button"
          onClick={prev}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white md:left-4"
          aria-label="Previous image"
        >
          <svg
            className="h-10 w-10"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      )}

      <div className="relative max-h-[90vh] max-w-[90vw]">
        <Image
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          width={1920}
          height={1080}
          className="max-h-[90vh] w-auto object-contain"
          sizes="90vw"
          priority
        />
      </div>

      {images.length > 1 && currentIndex < images.length - 1 && (
        <button
          type="button"
          onClick={next}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white md:right-4"
          aria-label="Next image"
        >
          <svg
            className="h-10 w-10"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      )}

      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/60">
        {currentIndex + 1} / {images.length}
      </p>
    </div>
  );
}
