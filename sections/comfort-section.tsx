"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, Utensils, HeartPulse } from "lucide-react";

import { Card } from "@/components/ui/card";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const comforts = [
  {
    icon: Sparkles,
    title: "SPA-зона",
    description: "Термальные ритуалы, приватные программы и мягкий вечерний light."
  },
  {
    icon: Utensils,
    title: "Ресторан",
    description: "Сезонное меню, локальные продукты и камерная подача у воды."
  },
  {
    icon: HeartPulse,
    title: "Массаж и восстановление",
    description: "Персональные сессии для полного перезапуска после городского темпа."
  }
];

export function ComfortSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} className="bg-ivory px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="text-sm uppercase tracking-[0.2em] text-forest/70">
          Premium Comfort
        </p>
        <h2 data-reveal className="mt-4 max-w-3xl text-3xl font-semibold text-forest md:text-5xl">
          Комфорт, который ощущается как частный retreat
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {comforts.map((item) => (
            <motion.div key={item.title} whileHover={{ y: -6, rotateX: 2 }} transition={{ duration: 0.35 }}>
              <Card data-reveal className="h-full border-forest/10 bg-white/70">
                <item.icon className="h-8 w-8 text-sunset" />
                <h3 className="mt-5 text-xl font-medium text-forest">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-forest/75">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
