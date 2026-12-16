"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const WORKS = [
  {
    id: "01",
    title: "Firth of Forth at Dusk",
    medium: "Oil & Cold Wax on Belgian Linen",
    size: "100 × 120 cm",
    price: "£1,450",
    image: "/images/queenstreet-editorial.jpg",
  },
  {
    id: "02",
    title: "Georgian Winter Light",
    medium: "Impasto Oil on Birch Panel",
    size: "80 × 80 cm",
    price: "£920",
    image: "/images/queenstreet-hero.jpg",
  },
  {
    id: "03",
    title: "Ultramarine & Ochre Study",
    medium: "Mixed Media on Archival Cotton",
    size: "70 × 90 cm",
    price: "£680",
    image: "/images/queenstreet-editorial.jpg",
  },
  {
    id: "04",
    title: "Private Commission",
    medium: "Bespoke Scale & Palette",
    size: "By Consultation",
    price: "From £750",
    image: "/images/queenstreet-hero.jpg",
  },
];

export default function QueenStreetMuseum() {
  const [inspecting, setInspecting] = useState<(typeof WORKS)[0] | null>(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#121212] selection:bg-[#1D39A8] selection:text-[#F8F6F2]">
      {/* Museum Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#121212]/12 bg-[#F8F6F2]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.24em] lg:px-12">
          <a href="#" className="font-medium">
            Queen Street Art Studio
          </a>
          <span className="hidden text-[#121212]/50 md:block">
            39B QUEEN STREET · NEW TOWN, EDINBURGH EH2
          </span>
          <a
            href="#viewing"
            className="border-b border-[#121212] pb-0.5 transition hover:border-[#1D39A8] hover:text-[#1D39A8]"
          >
            Private Viewing
          </a>
        </div>
      </header>

      {/* Exhibition Poster Hero */}
      <section className="pt-12 pb-24 lg:pt-20 lg:pb-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: EASE }}
            className="font-serif text-[clamp(3.2rem,9.5vw,9.2rem)] leading-[0.88] font-normal tracking-[-0.03em]"
          >
            QUEEN STREET
          </motion.h1>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-t border-[#121212]/15 pt-4 text-[11px] uppercase tracking-[0.22em] text-[#121212]/60">
            <span>CONTEMPORARY FINE ART GALLERY &amp; WORKING STUDIO</span>
            <span>EDINBURGH EH2 3NH · +44 131 220 2073</span>
          </div>

          <div className="mt-14 grid items-end gap-10 lg:grid-cols-12">
            <div className="overflow-hidden bg-[#EAE5DC] lg:col-span-8">
              <img
                src="/images/queenstreet-hero.jpg"
                alt="Queen Street Art Studio Georgian gallery room in Edinburgh"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="border-l border-[#121212]/15 pl-6 lg:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#1D39A8]">
                ROOM 01 · CURRENT HANG
              </p>
              <p className="font-serif mt-4 text-2xl leading-[1.35]">
                Original oil paintings, tactile mixed media, and bespoke works
                created under Edinburgh&apos;s northern skylight.
              </p>
              <a
                href="#catalogue"
                className="mt-6 inline-block border-b border-[#121212] pb-1 text-[11px] uppercase tracking-[0.22em] hover:border-[#1D39A8] hover:text-[#1D39A8]"
              >
                View Catalogue ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Archival Wall Grid — Click to Open Fullscreen Viewing Room */}
      <section
        id="catalogue"
        className="border-y border-[#121212]/12 bg-[#EFECE5] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex items-end justify-between border-b border-[#121212]/15 pb-6">
            <h2 className="font-serif text-4xl font-normal sm:text-5xl">
              Available Works
            </h2>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#121212]/55">
              CLICK ANY WORK TO INSPECT
            </span>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {WORKS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setInspecting(w)}
                className="group text-left"
              >
                <div className="overflow-hidden bg-[#E2DDD3]">
                  <img
                    src={w.image}
                    alt={w.title}
                    className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between border-b border-[#121212]/15 pb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#1D39A8]">
                      NO. {w.id}
                    </span>
                    <h3 className="font-serif mt-1 text-2xl">{w.title}</h3>
                    <p className="mt-1 text-xs text-[#121212]/60">
                      {w.medium} · {w.size}
                    </p>
                  </div>
                  <span className="font-serif text-xl">{w.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Viewing Room Modal */}
      <AnimatePresence>
        {inspecting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspecting(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/90 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-w-5xl gap-8 bg-[#F8F6F2] p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <img
                  src={inspecting.image}
                  alt={inspecting.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#1D39A8]">
                    PLATE {inspecting.id}
                  </span>
                  <h3 className="font-serif mt-2 text-3xl">
                    {inspecting.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#121212]/70">
                    {inspecting.medium}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#121212]/50">
                    {inspecting.size}
                  </p>
                  <p className="font-serif mt-6 text-3xl text-[#1D39A8]">
                    {inspecting.price}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-[#121212]/15 pt-5">
                  <a
                    href="#viewing"
                    onClick={() => setInspecting(null)}
                    className="bg-[#121212] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F8F6F2]"
                  >
                    Enquire About Work
                  </a>
                  <button
                    onClick={() => setInspecting(null)}
                    className="text-xs uppercase tracking-[0.2em] text-[#121212]/60"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Private Viewing Sheet */}
      <section id="viewing" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#1D39A8]">
            39B QUEEN STREET, EDINBURGH EH2 3NH
          </p>
          <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
            Private Viewings &amp; Commissions
          </h2>

          {sent ? (
            <p className="font-serif mt-8 border-t border-[#121212] pt-6 text-2xl italic">
              Thank you, {form.name}. We will reply to {form.email} shortly.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-10 space-y-7"
            >
              <input
                required
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border-b border-[#121212]/30 bg-transparent pb-3 text-base outline-none focus:border-[#1D39A8]"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border-b border-[#121212]/30 bg-transparent pb-3 text-base outline-none focus:border-[#1D39A8]"
              />
              <input
                type="text"
                placeholder="Artwork title or commission dimensions"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                className="w-full border-b border-[#121212]/30 bg-transparent pb-3 text-base outline-none focus:border-[#1D39A8]"
              />
              <button
                type="submit"
                className="border border-[#121212] bg-[#121212] px-9 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F8F6F2] transition hover:bg-transparent hover:text-[#121212]"
              >
                Request Viewing
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-[#121212]/12 py-8 text-[10px] uppercase tracking-[0.24em] text-[#121212]/50">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-12">
          <span>© {new Date().getFullYear()} QUEEN STREET ART STUDIO</span>
          <span>+44 131 220 2073 · @QUEEN_STREET_ART_STUDIO</span>
        </div>
      </footer>
    </div>
  );
}
