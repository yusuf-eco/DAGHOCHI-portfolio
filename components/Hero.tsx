"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.25;

  return (
    <section className="relative flex min-h-screen min-w-full items-center justify-center overflow-hidden px-6">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0"
        style={{ transform: `translate3d(0, ${parallaxOffset * 0.35}px, 0)` }}
      >
        <Image
          src="/hero-bg.jpeg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
      </div>

      {/* Dark gradient overlay for readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/85"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <h1 className="font-serif text-4xl font-light tracking-[0.32em] text-white drop-shadow-sm md:text-5xl lg:text-6xl">
          ALHABIB HSSEINE
        </h1>
        <p className="mt-4 font-serif text-base font-light italic tracking-wide text-zinc-300 md:text-lg">
          Capturing the Soul of Structures & Stories
        </p>
        <p className="mt-6 text-sm tracking-[0.3em] text-zinc-400 uppercase">
          Photography
        </p>
        <Link
          href="#gallery"
          className="mt-12 inline-block text-xs tracking-widest text-zinc-400 transition-colors hover:text-white"
        >
          View Gallery
        </Link>
      </div>
    </section>
  );
}
