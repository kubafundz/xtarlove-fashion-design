
"use client";

import { useState } from "react";
import Link from "next/link";

const whatsappNumber = "2348175531098";

export default function CustomOrderPage() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Men's Fashion");
  const [occasion, setOccasion] = useState("Everyday Wear");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");

  function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = `Hello XTARLOVE FASHION DESIGN!

I would like to make a custom outfit enquiry.

Customer name: ${name}
Fashion category: ${category}
Occasion: ${occasion}
Preferred completion date: ${date || "Not specified"}
Budget: ${budget || "Open to discussion"}

My design description:
${description}

Please contact me to discuss my design and the ordering process. Thank you!`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f3] text-[#211d19]">
      <div className="bg-[#211d19] py-2 text-center text-[10px] tracking-[0.3em] text-[#d7b77a]">
        XTARLOVE FASHION DESIGN · MADE JUST FOR YOU
      </div>

      <header className="border-b border-[#e9e1d5]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link href="/" className="font-serif text-xl tracking-[0.16em]">
            XTARLOVE
            <span className="block text-[9px] tracking-[0.35em] text-[#9b7950]">
              FASHION DESIGN
            </span>
          </Link>
          <Link href="/" className="text-xs tracking-widest hover:text-[#a27d4d]">
            BACK HOME
          </Link>
        </div>
      </header>

      <section className="bg-[#211d19] px-5 py-20 text-center text-white sm:py-24">
        <p className="text-[10px] tracking-[0.4em] text-[#d7b77a]">
          YOUR STYLE, YOUR CREATION
        </p>
        <h1 className="mt-5 font-serif text-5xl sm:text-6xl">
          Custom Order
          <span className="block italic text-[#d7b77a]">Studio</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/65">
          Tell us about the outfit you dream of wearing. Share your ideas and
          let's create something beautiful together.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[#a27d4d]">
            THE XTARLOVE EXPERIENCE
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight">
            Every great outfit starts with an idea.
          </h2>
          <p className="mt-6 text-sm leading-8 text-[#77716a]">
            Whether you're preparing for a wedding, celebration, business
            meeting or simply want a beautiful new outfit, we would love to
            hear about your vision.
          </p>

          <div className="mt-10 space-y-7">
            {[
              ["01", "Tell us your idea", "Choose your fashion category and occasion."],
              ["02", "Describe your design", "Share your preferred fabric, colour and style."],
              ["03", "Chat with XTARLOVE", "Send your enquiry directly to our WhatsApp."],
            ].map(([number, title, detail]) => (
              <div key={number} className="flex gap-4">
                <span className="font-serif text-2xl text-[#b28c56]">{number}</span>
                <div>
                  <h3 className="font-serif text-xl">{title}</h3>
                  <p className="mt-1 text-xs leading-6 text-[#77716a]">{detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-[#e5ded2] pt-7">
            <p className="text-[10px] tracking-[0.25em] text-[#a27d4d]">
              WHATSAPP ENQUIRIES
            </p>
            <p className="mt-3 text-lg">+234 817 553 1098</p>
          </div>
        </div>

        <div className="border border-[#e9e1d5] bg-white p-6 shadow-sm sm:p-10">
          <p className="text-[10px] tracking-[0.3em] text-[#a27d4d]">
            CUSTOM DESIGN REQUEST
          </p>
          <h2 className="mt-3 font-serif text-3xl">Tell us what you need</h2>
          <p className="mt-3 text-xs leading-6 text-[#77716a]">
            Complete the details below. Your enquiry will open in WhatsApp for
            you to review and send.
          </p>

          <form onSubmit={submitOrder} className="mt-8 space-y-6">
            <div>
              <label className="mb-2 block text-xs font-semibold">Your name *</label>
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="w-full border border-[#ddd5c8] bg-[#faf8f3] px-4 py-4 text-sm outline-none focus:border-[#a27d4d]"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold">Fashion category *</label>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full border border-[#ddd5c8] bg-[#faf8f3] px-3 py-4 text-sm outline-none focus:border-[#a27d4d]"
                >
                  <option>Men's Fashion</option>
                  <option>Women's Fashion</option>
                  <option>Wedding & Bridal</option>
                  <option>Ankara & African Fashion</option>
                  <option>Designer Shirts & Blouses</option>
                  <option>Traditional Wear</option>
                  <option>Children's Fashion</option>
                  <option>Alterations</option>
                  <option>Other Custom Design</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">Occasion *</label>
                <select
                  value={occasion}
                  onChange={(event) => setOccasion(event.target.value)}
                  className="w-full border border-[#ddd5c8] bg-[#faf8f3] px-3 py-4 text-sm outline-none focus:border-[#a27d4d]"
                >
                  <option>Everyday Wear</option>
                  <option>Wedding</option>
                  <option>Engagement</option>
                  <option>Traditional Ceremony</option>
                  <option>Birthday</option>
                  <option>Corporate / Business</option>
                  <option>Party / Special Event</option>
                  <option>Other Occasion</option>
                </select>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Preferred completion date
                </label>
                <input
                  type="date"
                  min="2026-11-30"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="w-full border border-[#ddd5c8] bg-[#faf8f3] px-3 py-4 text-sm outline-none focus:border-[#a27d4d]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Estimated budget (optional)
                </label>
                <input
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  placeholder="e.g. ₦50,000"
                  className="w-full border border-[#ddd5c8] bg-[#faf8f3] px-4 py-4 text-sm outline-none focus:border-[#a27d4d]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold">
                Describe your desired outfit *
              </label>
              <textarea
                required
                minLength={10}
                rows={6}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Tell us about your preferred design, fabric, colour, style and any special details..."
                className="w-full resize-y border border-[#ddd5c8] bg-[#faf8f3] px-4 py-4 text-sm leading-7 outline-none focus:border-[#a27d4d]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#218c55] px-6 py-5 text-xs font-bold tracking-[0.2em] text-white transition hover:bg-[#176b40]"
            >
              SEND MY ENQUIRY ON WHATSAPP ↗
            </button>

            <p className="text-center text-[10px] leading-5 text-[#91887c]">
              Your details will be placed into a WhatsApp message. Nothing is
              submitted to a website database.
            </p>
          </form>
        </div>
      </section>

      <footer className="bg-[#211d19] px-5 py-10 text-center text-white">
        <p className="font-serif text-xl tracking-[0.2em] text-[#d7b77a]">
          XTARLOVE
        </p>
        <p className="mt-2 text-[9px] tracking-[0.35em] text-white/60">
          FASHION DESIGN
        </p>
        <p className="mt-5 text-xs text-white/50">
          Elegance Tailored to Perfection.
        </p>
        <Link href="/" className="mt-5 inline-block text-xs text-[#d7b77a]">
          Back to Homepage
        </Link>
      </footer>
    </main>
  );
}
