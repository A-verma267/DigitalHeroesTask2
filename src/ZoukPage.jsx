import React, { useState, useCallback, useEffect } from "react";
import {
  Search,
  Store,
  Heart,
  User,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navLinks = [
  "BAGS",
  "BACKPACKS",
  "TRAVEL COLLECTION",
  "WALLETS",
  "ZOUK FOR MEN",
  "COLLECTIONS",
  "Z. BY ZOUK",
  "SALE",
];
// Replace each `image` with your actual asset path (e.g. "/images/slide-1.jpg")
// or an imported image. Everything else (badge, heading, cta) is per-slide
// so each of the 4 slides can carry its own copy.
const slides = [
  {
    image: "./slide1.avif",
    eyebrow: "Z. by zouk.",
    badge: "JUST LAUNCHED",
    heading: ["Art you", "can carry"],
    cta: "SHOP NOW",
  },
  {
    image: "./slide2.avif",
    eyebrow: "Z. by zouk.",
    badge: "NEW ARRIVAL",
    heading: ["Crafted for", "everyday"],
    cta: "EXPLORE NOW",
  },
  {
    image: "./slide3.avif",
    eyebrow: "Z. by zouk.",
    badge: "LIMITED EDITION",
    heading: ["Bags with", "a story"],
    cta: "DISCOVER",
  },
  {
    image: "./slide4.avif",
    eyebrow: "Z. by zouk.",
    badge: "TRENDING",
    heading: ["Wear it", "your way"],
    cta: "SHOP NOW",
  },
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  const goTo = useCallback((index) => {
    setCurrent((index + total) % total);
  }, [total]);

  const goPrev = useCallback(() => goTo(current - 1), [current, goTo]);
  const goNext = useCallback(() => goTo(current + 1), [current, goTo]);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % total), 6000);
    return () => clearInterval(id);
  }, [total]);

  // Helper: is this slide index "near" the current one (wrapping around the ends)?
  const isNearCurrent = (index) => {
    const diff = Math.min(
      Math.abs(index - current),
      total - Math.abs(index - current) // handles wraparound (e.g. last <-> first)
    );
    return diff <= 1;
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {slides.map((slide, index) => {
        if (!isNearCurrent(index)) return null; // don't mount far-away slides at all

        const isActive = index === current;

        return (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.heading.join(" ")}
              className="absolute inset-0 w-full h-full object-cover"
              loading={isActive ? "eager" : "lazy"}
              fetchpriority={isActive ? "high" : "auto"}
              decoding={isActive ? "sync" : "async"}
            />
            <div className="absolute inset-0 bg-black/20" />
            {/* badge / heading / cta JSX unchanged */}
          </div>
        );
      })}

      {/* Left arrow */}
      <button
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white transition-colors"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
      </button>

      {/* Right arrow */}
      <button
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white transition-colors"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              index === current
                ? "w-6 bg-[#d4af37]"
                : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default function ZoukPage() {
  return (
    <div className="w-full min-h-screen bg-white font-sans">
      {/* Top utility row */}
      <header className="w-full border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto flex items-center gap-4 sm:gap-8 px-4 sm:px-8 py-4">
          <div className="shrink-0">
            <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1a3c34]">
              zouk<span className="text-orange-500">.</span>
            </span>
          </div>

          <div className="flex-1 hidden sm:flex items-center border border-gray-200 rounded-full px-4 py-2.5 max-w-2xl mx-auto">
            <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder=""
              className="w-full outline-none text-sm text-gray-600 bg-transparent"
            />
          </div>

          <div className="flex items-center gap-4 sm:gap-6 ml-auto shrink-0 text-gray-700">
            <Store
              className="w-5 h-5 cursor-pointer hover:text-gray-900"
              strokeWidth={1.5}
            />
            <Heart
              className="w-5 h-5 cursor-pointer hover:text-gray-900"
              strokeWidth={1.5}
            />
            <User
              className="w-5 h-5 cursor-pointer hover:text-gray-900"
              strokeWidth={1.5}
            />
            <ShoppingBag
              className="w-5 h-5 cursor-pointer hover:text-gray-900"
              strokeWidth={1.5}
            />
          </div>
        </div>

        <div className="sm:hidden px-4 pb-3">
          <div className="flex items-center border border-gray-200 rounded-full px-4 py-2">
            <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search"
              className="w-full outline-none text-sm text-gray-600 bg-transparent"
            />
          </div>
        </div>

        <nav className="max-w-[1440px] mx-auto px-4 sm:px-8 pb-4">
          <ul className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 sm:gap-x-8">
            {navLinks.map((link) => (
              <li
                key={link}
                className="text-[13px] tracking-wide font-medium text-[#1a3c34] cursor-pointer hover:opacity-70 whitespace-nowrap"
              >
                {link}
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Full viewport hero carousel */}
      <HeroCarousel />

      {/* Bottom banner (below the fold, right after hero) */}
      <div className="w-full bg-[#4a0e0e] py-4 sm:py-5">
        <p className="text-center text-white text-sm sm:text-base tracking-[0.15em] font-light">
          MORE STYLES DROPPING SOON!
        </p>
      </div>
    </div>
  );
}
