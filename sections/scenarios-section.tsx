"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

const scenarios = [
  {
    id: "family",
    title: "Для семей",
    text: "Уютные домики, активности на свежем воздухе и спокойные семейные вечера."
  },
  {
    id: "romantic",
    title: "Для пар",
    text: "Приватность, SPA-ритуалы и ужин в атмосфере северной кинематографичности."
  },
  {
    id: "friends",
    title: "Для компаний",
    text: "Командные активности, open-air зона и насыщенный уикенд вне города."
  },
  {
    id: "corporate",
    title: "Для корпоратива",
    text: "Перезагрузка команды через природу, гастрономию и совместные сценарии."
  }
];

export function ScenariosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeScenario, setActiveScenario] = useState(scenarios[0]);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} className="bg-ivory px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="text-sm uppercase tracking-[0.2em] text-forest/70">
          Emotional Scenarios
        </p>
        <h2 data-reveal className="mt-4 max-w-3xl text-3xl font-semibold text-forest md:text-5xl">
          Выберите настроение своей поездки
        </h2>

        <div data-reveal className="mt-10 grid gap-3 md:grid-cols-4">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              className={cn(
                "rounded-xl border px-4 py-3 text-left text-sm transition",
                activeScenario.id === scenario.id
                  ? "border-sunset bg-sunset/10 text-forest"
                  : "border-forest/20 bg-white/60 text-forest/75 hover:border-forest/40"
              )}
              onClick={() => setActiveScenario(scenario)}
            >
              {scenario.title}
            </button>
          ))}
        </div>

        <motion.div
          key={activeScenario.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 rounded-2xl border border-forest/10 bg-white/70 p-7"
        >
          <h3 className="text-2xl font-semibold text-forest">{activeScenario.title}</h3>
          <p className="mt-3 max-w-2xl text-forest/80">{activeScenario.text}</p>
        </motion.div>
      </div>
    </section>
  );
}
