"use client";

import { useRef } from "react";
import Image from "next/image";
import { Trees, Waves, Flame } from "lucide-react";

import { Card } from "@/components/ui/card";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const natureScenes = [
  {
    icon: Trees,
    title: "Хвойный лес",
    text: "Медленный ритм, чистый воздух и приватность среди деревьев.",
    image: "/images/nature/nature-forest.webp"
  },
  {
    icon: Waves,
    title: "Вода и простор",
    text: "Прогулки вдоль Оби и тишина, которая переключает голову.",
    image: "/images/nature/nature-river.webp"
  },
  {
    icon: Flame,
    title: "Термы и тепло",
    text: "Вечерние ритуалы восстановления после насыщенного дня.",
    image: "/images/nature/nature-thermal.webp"
  }
];

export function NatureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} className="bg-forest px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="text-sm uppercase tracking-[0.2em] text-sand/90">
          Immersion in Nature
        </p>
        <h2 data-reveal className="mt-4 max-w-3xl text-3xl font-semibold text-ivory md:text-5xl">
          Лес, вода и тишина как главная роскошь выходных
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {natureScenes.map((scene) => (
            <Card key={scene.title} data-reveal className="group bg-ivory/5">
              <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl">
                <Image
                  src={scene.image}
                  alt={scene.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <Image
                  src="/images/nature/nature-overlay-fog.webp"
                  alt=""
                  fill
                  aria-hidden
                  className="object-cover opacity-40"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/45 to-transparent" />
              </div>
              <scene.icon className="h-8 w-8 text-sand" />
              <h3 className="mt-5 text-xl font-medium text-ivory">{scene.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">{scene.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
