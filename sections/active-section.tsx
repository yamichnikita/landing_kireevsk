"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import "swiper/css";

const activeSlides = [
  {
    title: "Квадроциклы",
    image: "/images/active/active-quad.webp"
  },
  {
    title: "Эндуро",
    image: "/images/active/active-enduro.webp"
  },
  {
    title: "Верховая езда",
    image: "/images/active/active-horse.webp"
  },
  {
    title: "Рыбалка",
    image: "/images/active/active-fishing.webp"
  }
];

export function ActiveSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} className="bg-forest/95 px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="text-sm uppercase tracking-[0.2em] text-sand/90">
          Active Experience
        </p>
        <h2 data-reveal className="mt-4 max-w-3xl text-3xl font-semibold text-ivory md:text-5xl">
          Сценарии с динамикой: от эндуро до рыбалки на закате
        </h2>
        <div data-reveal className="mt-10">
          <Swiper spaceBetween={18} slidesPerView={1.12} breakpoints={{ 768: { slidesPerView: 2.2 } }}>
            {activeSlides.map((slide) => (
              <SwiperSlide key={slide.title}>
                <article className="overflow-hidden rounded-2xl border border-ivory/20 bg-ivory/10">
                  <div className="relative h-72 w-full">
                    <Image src={slide.image} alt={slide.title} fill className="object-cover" sizes="(max-width: 768px) 90vw, 45vw" />
                  </div>
                  <p className="px-5 py-4 text-lg text-ivory">{slide.title}</p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
