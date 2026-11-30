
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const whatsappNumber = "2348175531098";

const categories = [
  "ALL DESIGNS",
  "MEN",
  "WOMEN",
  "WEDDING",
  "ANKARA",
  "SHIRTS",
  "TRADITIONAL",
  "CHILDREN",
];

const designs = [
  { title: "The Classic Gentleman", category: "MEN", description: "Elegant bespoke men's tailoring", image: "photo-1594938298603-c8148c4dae35" },
  { title: "The Bridal Dream", category: "WEDDING", description: "Beautiful wedding gown inspiration", image: "photo-1595777457583-95e059d581b8" },
  { title: "African Royalty", category: "ANKARA", description: "Contemporary African-inspired fashion", image: "photo-1539008835657-9e8e9680c956" },
  { title: "Modern Designer Shirt", category: "SHIRTS", description: "Smart and stylish shirt inspiration", image: "photo-1591047139829-d91aecb6caea" },
  { title: "The Elegant Lady", category: "WOMEN", description: "Beautiful feminine fashion", image: "photo-1539109136881-3be0616acf4b" },
  { title: "Traditional Excellence", category: "TRADITIONAL", description: "Distinctive African-inspired style", image: "photo-1529139574466-a303027c1d8b" },
  { title: "Evening Elegance", category: "WOMEN", description: "Sophisticated occasion wear", image: "photo-1566174053879-31528523f8ae" },
  { title: "Bridal Beauty", category: "WEDDING", description: "Timeless bridal inspiration", image: "photo-1519741497674-611481863552" },
  { title: "Contemporary Suit", category: "MEN", description: "Modern formalwear inspiration", image: "photo-1617137968427-85924c800a22" },
  { title: "Ankara Statement", category: "ANKARA", description: "Colourful African fabric inspiration", image: "photo-1490481651871-ab68de25d43d" },
  { title: "Fashion Shirt Style", category: "SHIRTS", description: "Modern shirt styling inspiration", image: "photo-1603252110481-7ba873bf42ab" },
  { title: "Fashion Portrait", category: "WOMEN", description: "A celebration of personal style", image: "photo-1515886657613-9f3515b0c78f" },
  { title: "Little Style", category: "CHILDREN", description: "Beautiful children's fashion inspiration", image: "photo-1519238263530-99bdd11df2ea" },

  { title: "Urban Gentleman", category: "MEN", description: "Contemporary men's fashion", image: "photo-1503342217505-b0a15ec3261c" },
  { title: "The Modern Bride", category: "WEDDING", description: "Elegant bridal style inspiration", image: "photo-1511285560929-80b456fea0bc" },
  { title: "African Print Beauty", category: "ANKARA", description: "Bold African-inspired clothing", image: "photo-1525507119028-ed4c629a60a3" },
  { title: "The Perfect Blouse", category: "WOMEN", description: "Stylish everyday elegance", image: "photo-1483985988355-763728e1935b" },
  { title: "Smart Casual Shirt", category: "SHIRTS", description: "A refined casual look", image: "photo-1523381210434-271e8be1f52b" },
  { title: "Royal Traditional Wear", category: "TRADITIONAL", description: "Classic traditional inspiration", image: "photo-1551232864-3f0890e580d9" },
  { title: "Wedding Guest Style", category: "WEDDING", description: "Beautiful occasion fashion", image: "photo-1511285560929-80b456fea0bc" },
  { title: "Chic Street Style", category: "WOMEN", description: "Modern fashion statement", image: "photo-1509631179647-0177331693ae" },
  { title: "The Executive Look", category: "MEN", description: "Sharp and confident tailoring", image: "photo-1618354691373-d851c5c3a990" },
  { title: "Ankara Glamour", category: "ANKARA", description: "Colourful contemporary style", image: "photo-1554412933-514a83d2f3c8" },
  { title: "Elegant Occasion Dress", category: "WOMEN", description: "Graceful occasion wear", image: "photo-1524504388940-b1c1722653e1" },
  { title: "Classic White Shirt", category: "SHIRTS", description: "A timeless wardrobe essential", image: "photo-1598033129183-c4f50c736f10" },
  { title: "African Celebration", category: "TRADITIONAL", description: "Traditional fashion inspiration", image: "photo-1550614000-4895a10e1bfd" },
  { title: "Beautiful Bridesmaid", category: "WEDDING", description: "Elegant bridal party inspiration", image: "photo-1519225421980-715cb0215aed" },
  { title: "Little Gentleman", category: "CHILDREN", description: "Smart children's occasion wear", image: "photo-1503919005314-30d93d07d823" },
  { title: "Mini Fashion Star", category: "CHILDREN", description: "Fun children's fashion inspiration", image: "photo-1519238263530-99bdd11df2ea" },
  { title: "The Fashion Icon", category: "WOMEN", description: "Confident and timeless style", image: "photo-1529626455594-4ff0802cfb7e" },
  { title: "The Modern Suit", category: "MEN", description: "Refined formal style", image: "photo-1598808503746-f34c53b9323e" },
  { title: "Ankara Elegance", category: "ANKARA", description: "African-inspired statement fashion", image: "photo-1534528741775-53994a69daeb" },
  { title: "The Dinner Dress", category: "WOMEN", description: "Elegant evening inspiration", image: "photo-1566206091558-7f218b696731" },
  { title: "Designer Casual Shirt", category: "SHIRTS", description: "Relaxed designer styling", image: "photo-1583743814966-8936f5b7be1a" },
  { title: "Traditional Royalty", category: "TRADITIONAL", description: "A distinguished traditional look", image: "photo-1520975958225-9e3b8f6a7b5b" },
  { title: "Bridal Collection", category: "WEDDING", description: "Romantic wedding inspiration", image: "photo-1591604466107-ec97de577aff" },
  { title: "Modern Fashion Muse", category: "WOMEN", description: "Contemporary feminine style", image: "photo-1485230895905-ec40ba36b9bc" },
  { title: "The Formal Gentleman", category: "MEN", description: "Classic men's formalwear", image: "photo-1507003211169-0a1dd7228f2d" },
  { title: "Ankara Celebration Style", category: "ANKARA", description: "Vibrant African fashion inspiration", image: "photo-1551488831-00ddcb6c6bd3" },
  { title: "The Stylish Shirt", category: "SHIRTS", description: "Clean modern shirt styling", image: "photo-1603252110481-7ba873bf42ab" },
  { title: "Young Fashion", category: "CHILDREN", description: "Children's style inspiration", image: "photo-1516627145497-ae6968895b74" },
  { title: "Luxury Evening Style", category: "WOMEN", description: "Sophisticated evening fashion", image: "photo-1515886657613-9f3515b0c78f" },
  { title: "Wedding Elegance", category: "WEDDING", description: "Beautiful wedding-day inspiration", image: "photo-1537633552985-df8429e8048b" },
  { title: "African Heritage", category: "TRADITIONAL", description: "Traditional style with elegance", image: "photo-1506794778202-cad84cf45f1d" },
  { title: "Modern Ankara Design", category: "ANKARA", description: "Contemporary African-inspired look", image: "photo-1529139574466-a303027c1d8b" },
  { title: "Everyday Gentleman", category: "MEN", description: "Relaxed and polished menswear", image: "photo-1519085360753-af0119f7cbe7" },
  { title: "Elegant Fashion Statement", category: "WOMEN", description: "Beautiful personal style inspiration", image: "photo-1508214751196-bcfd4ca60f91" },
  { title: "The Little Star", category: "CHILDREN", description: "Children's special occasion style", image: "photo-1503919005314-30d93d07d823" },
  { title: "The Signature Look", category: "SHIRTS", description: "A smart tailored look", image: "photo-1596755094514-f87e34085b2c" },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 70 70" className="h-12 w-12" fill="none">
      <path
        d="M35 58C28 50 9 39 9 23C9 8 27 5 35 19C43 5 61 8 61 23C61 39 42 50 35 58Z"
        stroke="#D7B77A"
        strokeWidth="2.5"
      />
      <path
        d="M35 17V53M22 30L35 41L48 30"
        stroke="#D7B77A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35 4L38 11L45 14L38 17L35 24L32 17L25 14L32 11L35 4Z"
        fill="#D7B77A"
      />
    </svg>
  );
}

function getWhatsAppLink(title: string) {
  const message = `Hello XTARLOVE Fashion Design, I saw "${title}" in your gallery and would like to enquire about having this design made.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("ALL DESIGNS");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredDesigns =
    activeCategory === "ALL DESIGNS"
      ? designs
      : designs.filter((design) => design.category === activeCategory);

  const selectedDesign =
    selectedIndex !== null ? filteredDesigns[selectedIndex] : null;

  function showPrevious() {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return current === 0 ? filteredDesigns.length - 1 : current - 1;
    });
  }

  function showNext() {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return current === filteredDesigns.length - 1 ? 0 : current + 1;
    });
  }

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filteredDesigns.length]);

  return (
    <main className="min-h-screen bg-[#faf8f3] text-[#211d19]">
      <div className="bg-[#211d19] px-4 py-2 text-center text-[10px] tracking-[0.25em] text-[#d7b77a]">
        XTARLOVE FASHION DESIGN · STYLE WITHOUT LIMITS
      </div>

      <header className="sticky top-0 z-40 border-b border-[#e9e1d5] bg-[#faf8f3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2">
            <BrandMark />
            <span>
              <span className="block font-serif text-xl tracking-[0.15em]">XTARLOVE</span>
              <span className="block text-[9px] tracking-[0.35em] text-[#9b7950]">FASHION DESIGN</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link href="/" className="hidden text-xs tracking-widest hover:text-[#a27d4d] sm:block">
              HOME
            </Link>
            <Link
              href="/order"
              className="rounded-full bg-[#211d19] px-5 py-3 text-[10px] tracking-widest text-white transition hover:bg-[#9b7950]"
            >
              CUSTOM ORDER
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#211d19] px-5 py-24 text-center text-white sm:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85"
            alt="Fashion editorial background"
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-[10px] tracking-[0.4em] text-[#d7b77a]">THE WORLD OF XTARLOVE</p>
          <h1 className="mt-6 font-serif text-5xl sm:text-7xl">
            The Fashion
            <span className="block italic text-[#d7b77a]">Gallery</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/70">
            Explore beautiful styles, elegant tailoring, stunning bridal inspiration and contemporary African fashion.
          </p>
          <a
            href="#designs"
            className="mt-9 inline-block bg-[#d7b77a] px-8 py-4 text-xs font-bold tracking-widest text-[#211d19] hover:bg-white"
          >
            EXPLORE OUR DESIGNS
          </a>
        </div>
      </section>

      <section id="designs" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 text-center">
          <p className="text-[10px] tracking-[0.35em] text-[#a27d4d]">FIND YOUR INSPIRATION</p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Discover Your Style</h2>
          <p className="mt-4 text-sm text-[#77716a]">
            Explore our collection of 50 style inspirations. Select any image to view it larger.
          </p>
          <p className="mt-2 text-xs font-semibold tracking-widest text-[#a27d4d]">
            {filteredDesigns.length} DESIGNS
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`border px-4 py-3 text-[9px] font-semibold tracking-widest transition sm:px-5 ${
                activeCategory === category
                  ? "border-[#211d19] bg-[#211d19] text-white"
                  : "border-[#dcd3c5] bg-transparent text-[#5e574e] hover:border-[#a27d4d]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDesigns.map((design, index) => (
            <article key={`${design.title}-${index}`} className="group">
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${design.title}`}
                className="relative block h-[420px] w-full cursor-zoom-in overflow-hidden bg-[#e9e1d5] text-left"
              >
                <Image
                  src={`https://images.unsplash.com/${design.image}?auto=format&fit=crop&w=900&q=85`}
                  alt={design.title}
                  fill
                  unoptimized
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 text-[10px] tracking-[0.25em] text-[#f0d8a8]">
                  {design.category}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-black/50 px-4 py-2 text-[9px] tracking-widest text-white opacity-0 transition group-hover:opacity-100">
                  VIEW IMAGE +
                </span>
              </button>

              <div className="flex items-start justify-between gap-3 border-b border-[#e5ded2] py-5">
                <div>
                  <h3 className="font-serif text-2xl">{design.title}</h3>
                  <p className="mt-2 text-xs text-[#77716a]">{design.description}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="mt-3 text-[10px] font-semibold tracking-widest text-[#a27d4d] hover:text-[#211d19]"
                  >
                    VIEW THIS DESIGN ↗
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View ${design.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c8b99f] text-lg text-[#9b7950] transition hover:bg-[#211d19] hover:text-white"
                >
                  ↗
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedDesign && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedDesign.title} image preview`}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-[#faf8f3] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#211d19] px-5 py-4 text-white">
              <div>
                <p className="text-[9px] tracking-[0.3em] text-[#d7b77a]">XTARLOVE COLLECTION</p>
                <p className="mt-1 text-xs text-white/70">
                  {selectedIndex !== null ? selectedIndex + 1 : 0} OF {filteredDesigns.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-2xl transition hover:bg-white hover:text-black"
              >
                ×
              </button>
            </div>

            <div className="relative min-h-0 flex-1 bg-[#171411]">
              <div className="relative h-[48vh] w-full sm:h-[62vh]">
                <Image
                  key={selectedDesign.image}
                  src={`https://images.unsplash.com/${selectedDesign.image}?auto=format&fit=max&w=1600&q=90`}
                  alt={selectedDesign.title}
                  fill
                  unoptimized
                  className="object-contain"
                  sizes="100vw"
                />
              </div>

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-3xl text-white transition hover:bg-[#d7b77a] hover:text-black"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-3xl text-white transition hover:bg-[#d7b77a] hover:text-black"
              >
                ›
              </button>
            </div>

            <div className="flex flex-col gap-4 bg-[#faf8f3] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <p className="text-[9px] font-semibold tracking-[0.3em] text-[#a27d4d]">
                  {selectedDesign.category}
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl">
                  {selectedDesign.title}
                </h3>
                <p className="mt-1 text-xs text-[#77716a]">
                  {selectedDesign.description}
                </p>
              </div>

              <a
                href={getWhatsAppLink(selectedDesign.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#218c55] px-6 py-4 text-[10px] font-bold tracking-widest text-white transition hover:bg-[#176b40]"
              >
                MAKE ENQUIRY ON WHATSAPP
              </a>
            </div>
          </div>
        </div>
      )}

      <section className="bg-[#eee8dd] px-5 py-20 text-center">
        <p className="text-[10px] tracking-[0.35em] text-[#a27d4d]">HAVE A DESIGN IN MIND?</p>
        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl sm:text-5xl">
          Let's create something made just for you.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#77716a]">
          Send us your inspiration and tell us about the outfit you would love to have tailored.
        </p>
        <Link
          href="/order"
          className="mt-8 inline-flex rounded-full bg-[#211d19] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#9b7950]"
        >
          START YOUR CUSTOM ORDER
        </Link>
        <a
          href="https://wa.me/2348175531098"
          target="_blank"
          rel="noreferrer"
          className="mt-4 block text-xs font-semibold text-[#218c55] hover:underline"
        >
          OR CHAT WITH US ON WHATSAPP
        </a>
        <p className="mt-4 text-xs text-[#77716a]">+234 817 553 1098</p>
      </section>

      <footer className="bg-[#211d19] px-5 py-9 text-center text-white">
        <p className="font-serif text-xl tracking-[0.2em] text-[#d7b77a]">XTARLOVE</p>
        <p className="mt-2 text-[9px] tracking-[0.35em] text-white/60">FASHION DESIGN</p>
        <p className="mt-5 text-xs text-white/50">Elegance Tailored to Perfection.</p>
        <Link href="/" className="mt-5 inline-block text-xs text-[#d7b77a] hover:text-white">
          Back to Homepage
        </Link>
      </footer>

      <a
        href="https://wa.me/2348175531098"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with XTARLOVE on WhatsApp"
        className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#218c55] text-2xl text-white shadow-xl hover:scale-110"
      >
        ◉
      </a>
    </main>
  );
}
