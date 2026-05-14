"use client";

import { FormEvent, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface BookingFormState {
  checkIn: string;
  checkOut: string;
  guests: string;
  stayType: string;
  comment: string;
}

const initialState: BookingFormState = {
  checkIn: "",
  checkOut: "",
  guests: "",
  stayType: "family",
  comment: ""
};

export function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  useScrollReveal(sectionRef);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.checkIn || !form.checkOut || !form.guests) {
      setError("Заполните даты и количество гостей.");
      return;
    }

    setSuccess("Заявка отправлена. Мы свяжемся с вами в течение 15 минут.");
    setForm(initialState);
  };

  return (
    <section id="booking" ref={sectionRef} className="bg-forest px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="text-sm uppercase tracking-[0.2em] text-sand/90">
          Booking Section
        </p>
        <h2 data-reveal className="mt-4 text-3xl font-semibold text-ivory md:text-5xl">
          Забронируйте домик на ближайшие выходные
        </h2>
        <form data-reveal onSubmit={onSubmit} className="mt-10 rounded-2xl bg-ivory p-6 md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label htmlFor="checkIn">Дата заезда</Label>
              <Input
                id="checkIn"
                type="date"
                value={form.checkIn}
                onChange={(event) => setForm((state) => ({ ...state, checkIn: event.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="checkOut">Дата выезда</Label>
              <Input
                id="checkOut"
                type="date"
                value={form.checkOut}
                onChange={(event) => setForm((state) => ({ ...state, checkOut: event.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="guests">Количество гостей</Label>
              <Input
                id="guests"
                type="number"
                min={1}
                max={12}
                value={form.guests}
                onChange={(event) => setForm((state) => ({ ...state, guests: event.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="stayType">Тип отдыха</Label>
              <Select
                id="stayType"
                value={form.stayType}
                onChange={(event) => setForm((state) => ({ ...state, stayType: event.target.value }))}
              >
                <option value="family">Family</option>
                <option value="romantic">Romantic</option>
                <option value="corporate">Corporate</option>
                <option value="active">Active vacation</option>
              </Select>
            </div>
          </div>
          <div className="mt-5">
            <Label htmlFor="comment">Комментарий</Label>
            <Textarea
              id="comment"
              placeholder="Например, нужен домик с видом на воду и SPA-программой."
              value={form.comment}
              onChange={(event) => setForm((state) => ({ ...state, comment: event.target.value }))}
            />
          </div>
          {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}
          {success ? <p className="mt-4 text-sm text-forest">{success}</p> : null}
          <div className="mt-6">
            <Button type="submit">Отправить заявку</Button>
          </div>
        </form>
      </div>
    </section>
  );
}
