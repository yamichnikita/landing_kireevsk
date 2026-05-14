"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-14 pt-28 md:px-12 md:pb-20 md:pt-32">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/images/hero-poster.webp"
      >
        <source src="/video/hero-main.webm" type="video/webm" />
        <source src="/video/hero-main.mp4" type="video/mp4" />
        <source src="/video/hero-main.mov" type="video/quicktime" />
        <source
          src="https://player.vimeo.com/external/434045526.sd.mp4?s=ea2d9980e5292e4f4f8cd4e4f7fa4f92e2e53c02&profile_id=164&oauth2_token_id=57447761"
          type="video/mp4"
        />
      </video>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[-12%] top-[12%] h-[34rem] w-[34rem] rounded-full bg-sunset/30 blur-[110px]"
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.28, 0.4, 0.28] }}
        transition={prefersReducedMotion ? undefined : { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[-8%] top-[8%] h-[30rem] w-[30rem] rounded-full bg-sand/20 blur-[100px]"
        animate={prefersReducedMotion ? undefined : { y: [0, -16, 0], x: [0, 12, 0] }}
        transition={prefersReducedMotion ? undefined : { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/45 to-forest/15" />
      <div className="hero-grid absolute inset-0 opacity-35" />

      <motion.div
        className="relative z-10 mx-auto w-full max-w-6xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.p
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-sand/95 backdrop-blur-sm md:text-sm"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Okunek Resort and Spa
        </motion.p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-ivory md:text-6xl">
          Перезагрузка на берегу Оби с эффектом полного отключения от города
        </h1>
        <p className="mt-6 max-w-2xl text-base text-ivory/90 md:text-xl">
          Премиальный отдых в природе в 2 часах от города: тишина леса, термы и сценарии на любые выходные.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button
            className="group gap-2 pr-4"
            onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
          >
            Забронировать домик
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </Button>
          <p className="text-sm text-ivory/80">Ответ менеджера за 15 минут</p>
        </div>

        <div className="mt-12 grid max-w-2xl gap-3 sm:grid-cols-3">
          {[
            { value: "4.9", label: "Оценка гостей", icon: Star },
            { value: "120+", label: "Сценариев отдыха", icon: Sparkles },
            { value: "2 часа", label: "От города", icon: ArrowDownRight }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              className="rounded-2xl border border-ivory/25 bg-ivory/10 p-4 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + index * 0.1, duration: 0.65 }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            >
              <item.icon className="h-4 w-4 text-sand" />
              <p className="mt-3 text-2xl font-semibold text-ivory">{item.value}</p>
              <p className="mt-1 text-xs text-ivory/80">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
