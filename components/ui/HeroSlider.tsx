"use client";

import { useEffect, useRef, useState } from "react";

const images = [
  "/Toronto_img_1_sm.jpg",
  "/Toronto_img_2_sm.jpg",
  "/Toronto_img_3_sm.jpg",
  "/Toronto_img_4_sm.jpg",
];

const INTERVAL_MS = 5000;
const FADE_MS = 1200;

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Direct DOM updates for smooth parallax — no React re-renders on scroll
  useEffect(() => {
    const onScroll = () => {
      const offset = `translateY(${window.scrollY * 0.4}px)`;
      layerRefs.current.forEach((el) => {
        if (el) el.style.transform = offset;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((a) => (a + 1) % images.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((src, i) => (
        <div
          key={src}
          ref={(el) => { layerRefs.current[i] = el; }}
          className="absolute bg-cover bg-center bg-no-repeat"
          style={{
            top: "-30%",
            bottom: "-30%",
            left: 0,
            right: 0,
            backgroundImage: `url(${src})`,
            opacity: i === active ? 1 : 0,
            transition: `opacity ${FADE_MS}ms ease-in-out`,
            willChange: "transform, opacity",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-navy-950/72" />
    </div>
  );
}
