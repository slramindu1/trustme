"use client";

import EditorialReveal from "./EditorialReveal";

interface SafetyGuide {
  id: string;
  meta: string;
  title: string;
  image: string;
  alt: string;
}

const SAFETY_GUIDES: SafetyGuide[] = [
  {
    id: "fake-instagram-stores",
    meta: "November 2026  |  14 Verified Cases",
    title: "HOW TO SPOT FAKE INSTAGRAM STORES IN SRI LANKA",
    image: "/images/guides/guide-fake-ig-stores.jpg",
    alt: "Verifying a mobile payment receipt and merchant profile beside a delivery parcel",
  },
  {
    id: "visa-agency-red-flags",
    meta: "December 2026  |  9 Verified Cases",
    title: "INSIDE VISA AGENCY RED FLAGS & ADVANCE FEE TRAPS",
    image: "/images/guides/guide-visa-red-flags.jpg",
    alt: "Passport, visa application folder, and stamped travel itinerary on a desk",
  },
];

export default function SafetyGuidesSection() {
  return (
    <section
      id="safety-guides"
      aria-label="Safety guides and featured investigations"
      className="py-24 max-w-[1320px] mx-auto px-6 md:px-10 bg-[#F8FAFC]"
    >
      {/* Centered-left stacked Serif heading */}
      <div className="max-w-md mx-auto mb-16">
        <EditorialReveal variant="heading">
          <h2 className="font-serif text-4xl md:text-5xl uppercase text-[#0F172A] leading-[1.05]">
            SAFETY
            <br />
            GUIDES
          </h2>
        </EditorialReveal>
        <EditorialReveal variant="fade" delay={0.1}>
          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            Learn how to spot fake payment slips, verify Sri Lankan business
            registrations, and protect yourself from common online service
            scams.
          </p>
        </EditorialReveal>
      </div>

      {/* 2-Column Overlapping Cutout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
        {SAFETY_GUIDES.map((guide, index) => (
          <EditorialReveal key={guide.id} variant="card" delay={index * 0.08}>
            <article className="group">
              <a
                href={`#guide-${guide.id}`}
                className="block overflow-hidden rounded-none"
              >
                <img
                  src={guide.image}
                  alt={guide.alt}
                  className="w-full aspect-[4/3] object-cover rounded-none transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </a>

              {/* Overlapping Bottom-Left #F8FAFC Cutout Box */}
              <div className="bg-[#F8FAFC] pt-6 pr-8 pb-2 -mt-20 mr-12 relative z-10">
                <p className="text-[11px] font-medium text-slate-500">
                  {guide.meta}
                </p>
                <h3 className="font-serif text-xl md:text-2xl text-[#0F172A] uppercase leading-snug mt-2">
                  <a
                    href={`#guide-${guide.id}`}
                    className="hover:text-[#0D7A6B] transition-colors"
                  >
                    {guide.title}
                  </a>
                </h3>
                <a
                  href={`#guide-${guide.id}`}
                  className="inline-block mt-4 text-xs font-bold tracking-wider uppercase text-[#0D7A6B] underline underline-offset-4 hover:text-[#0F172A] transition-colors"
                >
                  READ MORE
                </a>
              </div>
            </article>
          </EditorialReveal>
        ))}
      </div>

      {/* Bottom Divider Row */}
      <div className="mt-14 flex items-center gap-6">
        <div className="h-[1px] flex-1 bg-slate-200" />
        <a
          href="#safety-guides"
          className="border border-slate-300 hover:border-[#0D7A6B] hover:bg-[#0D7A6B] hover:text-white text-[#0F172A] text-xs font-semibold tracking-wider uppercase px-8 py-3.5 rounded-full transition-colors shrink-0"
        >
          BROWSE ALL
        </a>
      </div>
    </section>
  );
}
