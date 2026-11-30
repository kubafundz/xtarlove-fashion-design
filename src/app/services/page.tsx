
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Bespoke Men's Suits",
    description:
      "Custom-tailored suits designed around your measurements, personality and occasion. From business suits to wedding and dinner suits.",
    image: "photo-1594938298603-c8148c4dae35",
    items: ["Business suits", "Wedding suits", "Three-piece suits", "Dinner jackets"],
  },
  {
    number: "02",
    title: "Wedding & Bridal Gowns",
    description:
      "Celebrate your special day in a beautiful bridal creation. Explore elegant gowns, reception dresses and custom bridal designs.",
    image: "photo-1595777457583-95e059d581b8",
    items: ["Wedding gowns", "Reception dresses", "Bridesmaid outfits", "Engagement dresses"],
  },
  {
    number: "03",
    title: "Ankara & African Fashion",
    description:
      "Beautiful African-inspired outfits combining vibrant fabrics, creative details and modern tailoring.",
    image: "photo-1539008835657-9e8e9680c956",
    items: ["Ankara dresses", "Matching couple outfits", "Aso Ebi", "African-inspired gowns"],
  },
  {
    number: "04",
    title: "Designer Shirts & Blouses",
    description:
      "Fresh shirt designs for men and women, from everyday elegance to distinctive statement pieces.",
    image: "photo-1591047139829-d91aecb6caea",
    items: ["Men's shirts", "Women's blouses", "Casual shirts", "Corporate shirts"],
  },
  {
    number: "05",
    title: "Traditional Men's Wear",
    description:
      "Distinctive traditional outfits tailored for celebrations, ceremonies and special occasions.",
    image: "photo-1529139574466-a303027c1d8b",
    items: ["Agbada", "Senator outfits", "Native sets", "Traditional wedding wear"],
  },
  {
    number: "06",
    title: "Alterations & Perfect Fitting",
    description:
      "Give your favourite outfit a better fit with careful adjustments and finishing.",
    image: "photo-1483985988355-763728e1935b",
    items: ["Size adjustments", "Length alterations", "Waist adjustments", "Finishing and repairs"],
  },
];

const whatsapp = (service: string) =>
  `https://wa.me/2348175531098?text=${encodeURIComponent(
    `Hello XTARLOVE FASHION DESIGN, I would like to enquire about ${service}. Please tell me more about your designs, prices and ordering process.`
  )}`;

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

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#faf8f3] text-[#211d19]">
      <div className="bg-[#211d19] px-4 py-2 text-center text-[10px] tracking-[0.25em] text-[#d7b77a]">
        XTARLOVE FASHION DESIGN · CRAFTED WITH LOVE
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
          <nav className="flex items-center gap-4 text-xs tracking-widest">
            <Link href="/" className="hidden hover:text-[#a27d4d] sm:block">HOME</Link>
            <Link href="/gallery" className="hidden hover:text-[#a27d4d] sm:block">GALLERY</Link>
            <a href={whatsapp("custom tailoring")} target="_blank" rel="noreferrer" className="rounded-full bg-[#211d19] px-5 py-3 text-[10px] text-white hover:bg-[#9b7950]">
              GET A QUOTE
            </a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#211d19] px-5 py-28 text-center text-white sm:py-36">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85"
            alt="Fashion studio inspiration"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <p className="text-[10px] tracking-[0.4em] text-[#d7b77a]">WHAT WE CREATE</p>
          <h1 className="mt-6 font-serif text-5xl leading-tight sm:text-7xl">
            Our Fashion
            <span className="block italic text-[#d7b77a]">Services</span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70">
            From perfectly fitted suits to breathtaking bridal gowns and
            beautiful African designs, we bring your fashion ideas to life.
          </p>
          <a href="#our-services" className="mt-9 inline-block bg-[#d7b77a] px-8 py-4 text-xs font-bold tracking-widest text-[#211d19] hover:bg-white">
            EXPLORE OUR SERVICES
          </a>
        </div>
      </section>

      <section id="our-services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-[10px] tracking-[0.35em] text-[#a27d4d]">TAILORED FOR YOU</p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Our Specialities</h2>
          <p className="mt-5 text-sm leading-7 text-[#77716a]">
            Every customer has a unique style. Choose the service you need and
            let's discuss your design.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.number} className="group grid overflow-hidden border border-[#e9e1d5] bg-white sm:grid-cols-2">
              <div className="relative min-h-[320px] overflow-hidden bg-[#eee8dd]">
                <Image
                  src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=900&q=85`}
                  alt={service.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-8">
                <p className="text-xs tracking-[0.3em] text-[#a27d4d]">{service.number} / XTARLOVE</p>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{service.title}</h3>
                <p className="mt-4 text-xs leading-7 text-[#77716a]">{service.description}</p>
                <ul className="mt-5 space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-2 text-xs text-[#655e55]">
                      <span className="text-[#a27d4d]">✦</span>{item}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsapp(service.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-3 border-b border-[#a27d4d] pb-2 text-[10px] font-bold tracking-widest text-[#795c39] hover:text-[#211d19]"
                >
                  ENQUIRE ON WHATSAPP <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#eee8dd] px-5 py-20 text-center">
        <p className="text-[10px] tracking-[0.35em] text-[#a27d4d]">YOUR IDEA, OUR CRAFT</p>
        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl sm:text-5xl">
          Have a special design in mind?
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#77716a]">
          Share your inspiration, preferred fabric and occasion. We'll discuss
          your custom design and how to bring it to life.
        </p>
        <a
          href={whatsapp("a custom fashion design")}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex rounded-full bg-[#218c55] px-8 py-4 text-sm font-semibold text-white hover:bg-[#176b40]"
        >
          CHAT WITH OUR DESIGNER
        </a>
        <p className="mt-4 text-xs text-[#77716a]">+234 817 553 1098</p>
      </section>

      <footer className="bg-[#211d19] px-5 py-10 text-center text-white">
        <p className="font-serif text-xl tracking-[0.2em] text-[#d7b77a]">XTARLOVE</p>
        <p className="mt-2 text-[9px] tracking-[0.35em] text-white/60">FASHION DESIGN</p>
        <p className="mt-5 text-xs text-white/50">Elegance Tailored to Perfection.</p>
        <Link href="/" className="mt-5 inline-block text-xs text-[#d7b77a] hover:text-white">Back to Homepage</Link>
      </footer>

      <a
        href={whatsapp("a fashion enquiry")}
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
