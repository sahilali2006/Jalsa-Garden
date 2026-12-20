"use client";

import {useHeroRotation} from "./HeroMessages";
import {Play} from "lucide-react";
import {pictures, type Picture} from "@/lib/content";

const slides = (Object.keys(pictures) as Picture[]).filter(
  name => name !== "lawn-night" && name !== "swing"
);

export default function HeroSlideshow() {
  const {step,paused,toggle}=useHeroRotation();
  const index=step % slides.length;

  return (
    <button type="button" className="photo hero-slides"
      aria-label={(paused ? "Play" : "Pause") + " slideshow. " + pictures[slides[index]].label}
      onClick={toggle}>
      {slides.map((name, i) => {
        // Keep the outgoing slide for the fade and preload the next photo.
        const distance = (i - index + slides.length) % slides.length;
        if (distance > 1 && distance !== slides.length - 1) return null;
        return (
          <svg key={name} aria-hidden="true" data-active={index === i}
            viewBox="0 0 1448 1086" preserveAspectRatio="xMidYMin slice">
            <image href={"/images/" + name + ".webp"} width={1448} height={1086} preserveAspectRatio="xMidYMid slice"/>
          </svg>
        );
      })}
      {paused && <Play size={28} aria-hidden="true"/>}
    </button>
  );
}
