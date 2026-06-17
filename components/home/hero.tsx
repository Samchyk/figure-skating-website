"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function HomeHero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      if (!bgRef.current) return;
      const y = window.scrollY;
      bgRef.current.style.transform = `translateY(${y * 0.3}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden flex items-end">
      {/* Parallax background */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-skater.png"
          alt="Figure skater in motion on ice"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07101f] via-[rgba(7,16,31,0.55)] to-[rgba(7,16,31,0.3)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(7,16,31,0.7)] via-transparent to-transparent" />
      </div>

      {/* Vertical label */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 writing-vertical-rl text-[10px] tracking-[0.4em] uppercase text-[var(--silver)] font-sans select-none hidden md:block"
        aria-hidden="true"
        style={{ opacity: mounted ? 1 : 0, transition: "opacity 1s 1.2s" }}
      >
        The Art of Ice
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 right-8 hidden md:flex flex-col items-center gap-2"
        aria-hidden="true"
        style={{ opacity: mounted ? 1 : 0, transition: "opacity 1s 1.4s" }}
      >
        <div className="w-px h-16 bg-gradient-to-b from-[var(--soft-blue)] to-transparent animate-float" />
        <span className="text-[9px] tracking-[0.3em] uppercase text-[var(--silver)] font-sans">
          Scroll
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10  md: w-full">
        <div
          className="max-w-3xl"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 1s 0.3s, transform 1s 0.3s",
          }}
        >
          <p
            className="text-[var(--soft-blue)] text-[11px] tracking-[0.5em] uppercase font-sans font-medium mb-5"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.8s 0.5s, transform 0.8s 0.5s",
            }}
          >
            Canada &mdash; A Nation on Ice
          </p>

          <h1
            className="font-display font-bold text-[var(--ice)] leading-[1.05] text-balance"
            style={{
              fontSize: "clamp(3rem, 9vw, 7.5rem)",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.9s 0.7s, transform 0.9s 0.7s",
            }}
          >
            Grace. <span className="text-stroke-blue">Power.</span>
            <br />
            Precision.
          </h1>

          <p
            className="mt-6 text-[var(--ice-dim)] text-lg md:text-xl leading-relaxed font-sans font-light max-w-xl"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.8s 1s, transform 0.8s 1s",
            }}
          >
            Discover the world of figure skating — where athletic discipline
            meets artistic expression on Canadian ice.
          </p>

          <div
            className="flex flex-wrap gap-4 mt-10"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.8s 1.2s, transform 0.8s 1.2s",
            }}
          >
            <Link
              href="/what-is-skating"
              className="inline-flex items-center gap-3 bg-[var(--soft-blue)] text-[var(--navy)] font-sans font-semibold text-sm px-7 py-3.5 hover:bg-[var(--ice)] transition-all duration-300 group"
            >
              Begin Exploring
              <span
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </Link>
            <Link
              href="/history"
              className="inline-flex items-center gap-3 glass text-[var(--ice)] font-sans font-medium text-sm px-7 py-3.5 hover:bg-[rgba(184,212,240,0.08)] transition-all duration-300"
            >
              Our History
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <div
          className="mt-16 pt-8 border-t border-[rgba(184,212,240,0.12)] grid grid-cols-3 gap-6 max-w-lg"
          style={{
            opacity: mounted ? 1 : 0,
            transition: "opacity 0.8s 1.5s",
          }}
        >
          {[
            { value: "150+", label: "Years of History" },
            { value: "4", label: "Disciplines" },
            { value: "∞", label: "Possibilities" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-[var(--soft-blue)] text-2xl md:text-3xl font-bold">
                {stat.value}
              </p>
              <p className="text-[var(--silver)] text-[11px] tracking-widest uppercase font-sans mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
