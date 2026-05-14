"use client";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/70 to-forest/40" />
      </div>

      <motion.div
        className="mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9 }}
      >
        <h2 className="text-3xl font-semibold text-ivory md:text-5xl">
          Устройте себе перезагрузку уже в эти выходные
        </h2>
        <p className="mt-5 text-base text-ivory/90 md:text-lg">
          Мы свяжемся с вами в течение 15 минут и поможем подобрать лучший сценарий отдыха.
        </p>
        <div className="mt-9">
          <Button onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}>
            Забронировать домик
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
