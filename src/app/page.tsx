"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  MapPin,
  Palette,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const WORKS = [
  {
    id: "w1",
    title: "Firth of Forth at Dusk",
    medium: "Oil & Cold Wax on Linen · 100 × 120 cm",
    category: "Landscapes",
    price: "£1,450",
    image: "/images/queenstreet-editorial.jpg",
  },
  {
    id: "w2",
    title: "New Town Winter Light",
    medium: "Impasto Oil on Board · 80 × 80 cm",
    category: "Landscapes",
    price: "£920",
    image: "/images/queenstreet-hero.jpg",
  },
  {
    id: "w3",
    title: "Cobalt & Ochre Study IV",
    medium: "Mixed Media on Archival Paper · 70 × 90 cm",
    category: "Mixed Media",
    price: "£680",
    image: "/images/queenstreet-editorial.jpg",
  },
  {
    id: "w4",
    title: "Bespoke Private Commission",
    medium: "Tailored Scale & Palette for Interiors",
    category: "Commissions",
    price: "From £750",
    image: "/images/queenstreet-hero.jpg",
  },
];

export default function QueenStreetHome() {
  const [filter, setFilter] = useState("All");
  const [sent, setSent] = useState(false);
  const [visitor, setVisitor] = useState({ name: "", email: "", note: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);

  const filtered =
    filter === "All" ? WORKS : WORKS.filter((w) => w.category === filter);

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#141923]">
      {/* Museum Header */}
      <header className="sticky top-0 z-50 border-b border-[#141923]/10 bg-[#F4EFE6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2243B6] text-[#F4EFE6]">
              <Palette className="h-4 w-4" />
            </div>
            <div>
              <span className="font-serif block text-xl font-medium">
                Queen Street Art Studio
              </span>
              <span className="block text-[10px] uppercase tracking-[0.24em] text-[#A64B2A]">
                39b Queen Street · Edinburgh EH2
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-[#141923]/70 md:flex">
            <a href="#catalogue" className="hover:text-[#2243B6]">
              Catalogue
            </a>
            <a href="#visit" className="hover:text-[#2243B6]">
              Private Viewing
            </a>
          </nav>

          <a
            href="#visit"
            className="rounded-full bg-[#141923] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4EFE6] transition hover:bg-[#2243B6]"
          >
            Enquire
          </a>
        </div>
      </header>

      {/* Gallery Hero */}
      <section ref={heroRef} className="pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2243B6]/25 bg-white/70 px-4 py-1.5 text-xs font-medium text-[#2243B6]">
                <Star className="h-3.5 w-3.5 fill-[#A64B2A] text-[#A64B2A]" />
                <span>5.0★ Edinburgh New Town Independent Gallery</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: EASE }}
                className="font-serif mt-6 text-5xl leading-[1.03] font-normal tracking-tight sm:text-7xl"
              >
                Original contemporary art, painted in the heart of{" "}
                <span className="italic text-[#2243B6]">Edinburgh</span>.
              </motion.h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-sm leading-relaxed text-[#141923]/75 sm:text-base">
                Step inside 39b Queen Street to experience expressive Scottish
                landscapes, tactile mixed media, and bespoke commissions crafted
                under northern skylight.
              </p>
              <a
                href="#catalogue"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2243B6] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4EFE6] transition hover:bg-[#141923]"
              >
                Browse Available Works <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-[2rem] border border-[#141923]/10 shadow-2xl shadow-[#141923]/10">
            <motion.img
              style={{ scale: imgScale }}
              src="/images/queenstreet-hero.jpg"
              alt="Sunlit Georgian art gallery interior on Queen Street Edinburgh"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Filterable Exhibition Catalogue */}
      <section id="catalogue" className="border-y border-[#141923]/10 bg-[#ECE5D8] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A64B2A]">
                Studio Collection
              </span>
              <h2 className="font-serif mt-2 text-4xl font-normal sm:text-5xl">
                Available Originals &amp; Commissions
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Landscapes", "Mixed Media", "Commissions"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    filter === cat
                      ? "bg-[#2243B6] text-[#F4EFE6]"
                      : "border border-[#141923]/15 bg-[#F4EFE6] text-[#141923]/75 hover:border-[#2243B6]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((work) => (
                <motion.div
                  layout
                  key={work.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="group overflow-hidden rounded-3xl border border-[#141923]/10 bg-[#F4EFE6]"
                >
                  <div className="overflow-hidden">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-end justify-between p-7">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A64B2A]">
                        {work.category}
                      </span>
                      <h3 className="font-serif mt-1 text-2xl font-medium">
                        {work.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#141923]/65">
                        {work.medium}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-2xl text-[#2243B6]">
                        {work.price}
                      </p>
                      <a
                        href="#visit"
                        className="mt-1 inline-block text-xs font-semibold uppercase tracking-[0.14em] underline underline-offset-4"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Visit & Commission Form */}
      <section id="visit" className="py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="rounded-[2.25rem] border border-[#141923]/10 bg-white/80 p-8 shadow-xl shadow-[#141923]/5 sm:p-12">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#2243B6]">
                <Sparkles className="h-3.5 w-3.5" /> 39b Queen St, Edinburgh EH2 3NH
              </span>
              <h2 className="font-serif mt-3 text-4xl font-normal">
                Arrange a Private Viewing or Commission
              </h2>
              <p className="mt-2 text-sm text-[#141923]/70">
                Call{" "}
                <a href="tel:+441312202073" className="font-semibold underline">
                  +44 131 220 2073
                </a>{" "}
                or follow{" "}
                <a
                  href="https://instagram.com/queen_street_art_studio"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#2243B6] underline"
                >
                  @queen_street_art_studio
                </a>
                .
              </p>
            </div>

            {sent ? (
              <div className="mt-8 rounded-2xl bg-[#2243B6] p-8 text-center text-[#F4EFE6]">
                <Check className="mx-auto h-9 w-9" />
                <h3 className="font-serif mt-3 text-2xl">
                  Thank you, {visitor.name}.
                </h3>
                <p className="mt-2 text-sm text-[#F4EFE6]/85">
                  We have received your gallery enquiry and will reply shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-8 grid gap-5 sm:grid-cols-2"
              >
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={visitor.name}
                  onChange={(e) =>
                    setVisitor({ ...visitor, name: e.target.value })
                  }
                  className="rounded-xl border border-[#141923]/15 bg-[#F4EFE6] px-4 py-3.5 text-sm outline-none focus:border-[#2243B6]"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  value={visitor.email}
                  onChange={(e) =>
                    setVisitor({ ...visitor, email: e.target.value })
                  }
                  className="rounded-xl border border-[#141923]/15 bg-[#F4EFE6] px-4 py-3.5 text-sm outline-none focus:border-[#2243B6]"
                />
                <textarea
                  rows={3}
                  placeholder="Which artwork or commission size are you interested in?"
                  value={visitor.note}
                  onChange={(e) =>
                    setVisitor({ ...visitor, note: e.target.value })
                  }
                  className="rounded-xl border border-[#141923]/15 bg-[#F4EFE6] px-4 py-3.5 text-sm outline-none focus:border-[#2243B6] sm:col-span-2"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#141923] py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4EFE6] transition hover:bg-[#2243B6] sm:col-span-2"
                >
                  Send Studio Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#141923]/10 bg-[#141923] py-8 text-xs text-[#F4EFE6]/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Queen Street Art Studio · Edinburgh</p>
          <p className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#A64B2A]" /> 39b Queen St, EH2 3NH
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-[#A64B2A]" /> +44 131 220 2073
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
