"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";

const INTEGRATIONS = [
  {
    name: "Shopify",
    src: "/images/67acc0377f56ece6cff32620_a853f42a734bc81c10b26b337af01e12_graphic-tech-shopify.svg",
  },
  {
    name: "BigCommerce",
    src: "/images/67acc0377f56ece6cff32623_a09452a1521864c8d0efd9beb00444a1_graphic-tech-big-comm.svg",
  },
  {
    name: "Magento",
    src: "/images/67adc3c1936aa06cf30e9fe4_graphic-tech-magento.svg",
  },
  {
    name: "WooCommerce",
    src: "/images/67acc0387f56ece6cff32625_f88c86eb01fbbfe05763a99a7ee6aa24_graphic-tech-woo.svg",
  },
  {
    name: "Klaviyo",
    src: "/images/6a575b15784ea9056f34873e_4a5a6b78020521bedcfb5038096f619e_tech-klaviyo.png",
  },
  {
    name: "Gorgias",
    src: "/images/67adc3c2c910272f779b0df7_graphic-tech-gorgias.svg",
  },
  {
    name: "Dotdigital",
    src: "/images/67adc3c1d37b772e2907a8b8_graphic-tech-dotdigital.svg",
  },
  {
    name: "Attentive",
    src: "/images/67acc0387f56ece6cff32627_1f0fe564d6d8c4aa0dca4599c8323167_graphic-tech-attentive.svg",
  },
];

const FAQ_LEFT = [
  {
    q: "What is REVIEWS.io?",
    a: "REVIEWS.io is a customer review and UGC platform built for modern eCommerce brands. Capture verified company and product reviews, display customizable widgets, and feed ratings into Google and AI search.",
  },
  {
    q: "How much does REVIEWS.io cost, and is there a free trial?",
    a: "We offer flexible monthly plans with no long-term lock-in, plus a 14-day free trial with full access to review collection, widgets, and integrations—no credit card required.",
  },
  {
    q: "Can I use REVIEWS.io alongside Trustpilot, or switch from it?",
    a: "Yes. You can import your existing reviews in one click with zero SEO loss, or use Reputation Manager to route review invitations across multiple platforms.",
  },
  {
    q: "Do I own my reviews, and can I take them with me?",
    a: "Yes, 100%. You always retain full ownership of your collected reviews and can export them anytime.",
  },
];

const FAQ_RIGHT = [
  {
    q: "When should I send review invitations, and should I send a reminder?",
    a: "Most brands send invitations right after delivery is confirmed, followed by a single gentle reminder 5–7 days later to maximize response rates.",
  },
  {
    q: "What is a good review collection rate?",
    a: "On average, eCommerce brands using REVIEWS.io automated email and SMS flows achieve a 5%–15% review conversion rate.",
  },
  {
    q: "Can I ask past customers for reviews?",
    a: "Yes. You can upload historical order lists or trigger a one-time campaign to collect verified reviews from past buyers immediately.",
  },
];

const ORBITS = [
  {
    containerClass: "top-[0%] left-[18%]",
    logos: [
      { src: "/images/67acc0f0e577c0e8c98ac839_159650510373edd4ba39c8347cab0ec3_logo-hunter-gather.svg", alt: "Hunter & Gather" },
      { src: "/images/67acc0f0e577c0e8c98ac85e_8895e4c627c9216767b4691f81440fe7_logo-grid.svg", alt: "Grid" },
      { src: "/images/67acc0f0e577c0e8c98ac85f_6ebe9e739ed2122d85e1bb3571ae0444_logo-claw.svg", alt: "Claw" },
    ],
    secondOffset: "top-[-88%] left-[100%]",
  },
  {
    containerClass: "w-[84px] h-[84px] top-[22%] right-[-1%]",
    logos: [
      { src: "/images/67acc0efe6150440f9624b58_6a0aef7cd28c810ab77abbd9813ebfd0_logo-sc.svg", alt: "SC" },
      { src: "/images/67acc0f0e577c0e8c98ac860_24c7b60be2ff67940df99762270be93c_logo-tsc.svg", alt: "TSC" },
      { src: "/images/67acc0f0e577c0e8c98ac861_aeae719b4ae70799c57b97699cebaaca_logo-unblemish.svg", alt: "Unblemish" },
    ],
    secondOffset: "top-[-88%] left-[100%]",
  },
  {
    containerClass: "top-[25%] left-[1%]",
    logos: [
      { src: "/images/67acc0f0e577c0e8c98ac83a_cb389692b88c037c191afb2c1d11fa91_logo-kick-push.svg", alt: "Kick Push" },
      { src: "/images/67acc0f0e577c0e8c98ac862_a5c62fbe2c42c6f3b9333b861d25262e_logo-fox.svg", alt: "Fox" },
      { src: "/images/67acc0efe6150440f9624b74_65486e7010433d0a2d11848d708cea43_logo-crown.svg", alt: "Crown" },
    ],
    secondOffset: "top-[-88%] left-[100%]",
  },
  {
    containerClass: "top-[6%] left-[42%]",
    logos: [
      { src: "/images/67acc0efe6150440f9624b56_3d38902ce90e73932418b216a0dd5b45_logo-jimmys.svg", alt: "Jimmy's" },
      { src: "/images/67acc0efe6150440f9624b75_2c5da935334ca64b659285a9768d06bb_logo-loci.svg", alt: "Loci" },
      { src: "/images/67acc0efe6150440f9624b76_c1769ee790585af9883ce881279fcc74_logo-sheep.svg", alt: "Sheep Inc" },
    ],
    secondOffset: "top-[-88%] left-[100%]",
  },
  {
    containerClass: "top-[-11%] left-[58%]",
    logos: [
      { src: "/images/67acc0efe6150440f9624b54_e992d65b1ca06ec823ae9b6a83d9d480_logo-kess.svg", alt: "Kess" },
      { src: "/images/67acc0efe6150440f9624b77_8ec82d34cf0a15557f71135111fd4241_logo-warrior.svg", alt: "Warrior" },
    ],
    secondOffset: "top-[-40%] left-[125%]",
  },
  {
    containerClass: "top-[16%] right-[25%]",
    logos: [
      { src: "/images/67acc0efe6150440f9624b55_07f972ab4835857465d730f13e45e7d3_logo-snocks.svg", alt: "Snocks" },
      { src: "/images/67acc0efe6150440f9624b78_8e84ca4065a15a7861cdac70becae87a_logo-nakie.svg", alt: "Nakie" },
      { src: "/images/68f238d973951eb9a8e3ae54_0d9af7433e8ef8f1050daecada88de44_logo-cpaonline.png", alt: "CPA Online" },
    ],
    secondOffset: "top-[-88%] left-[100%]",
  },
  {
    containerClass: "top-[-5%] right-[6%]",
    logos: [
      { src: "/images/67acc0f0e577c0e8c98ac869_23e3ff5af578299911067ab2fc384d20_logo-mein.svg", alt: "Mein" },
    ],
    secondOffset: "top-[-88%] left-[100%]",
  },
];

const TESTIMONIAL_SLOTS = [
  {
    fanClass: "testimonial-fan-0",
    cards: [
      {
        quote:
          "“We are very happy with REVIEWS.io and the online assistance they provide. Very speedy and easy communication.”",
        name: "Greyston Bakery",
        logo: "/images/67addf89c30dba1cda4b8bbe_logo-greyston-test.svg",
      },
      {
        quote:
          '"We wanted a platform that gave us the features we needed at a fair price."',
        name: "Daniel Singh",
        logo: "/images/67addf8994c894fd7f6615da_logo-concrete-jungle-test.svg",
      },
    ],
  },
  {
    fanClass: "testimonial-fan-1 z-10",
    cards: [
      {
        quote:
          "“We use almost all of the widgets from REVIEWS.io. They're great at showcasing our products.”",
        name: "Zipster",
        logo: "/images/67addf891d7a758a345e6eac_logo-zipster-test.svg",
      },
      {
        quote:
          '"Our customers feel more appreciated when given options to share their thoughts."',
        name: "Wolfgang Fuchs",
        logo: "/images/67addf892257d52158de66db_logo-wolfgang-test.svg",
      },
    ],
  },
  {
    fanClass: "testimonial-fan-2 z-20",
    cards: [
      {
        quote:
          '"The team from REVIEWS.io is amazing. You can get in touch very easily and they help you super quick with your problem!"',
        name: "KRIOR",
        logo: "/images/67addf89dcbe8330e1d36283_logo-krior-test.svg",
      },
      {
        quote:
          '"We were using Yotpo but found REVIEWS.io better suited to our business needs."',
        name: "Tony Caruso",
        logo: "/images/67addf89a3db4e6cc34796d3_logo-caruso-test.svg",
      },
    ],
  },
  {
    fanClass: "testimonial-fan-3 z-10",
    cards: [
      {
        quote:
          "“Easy to use and helpful team when things get a bit too techy for me to understand!”",
        name: "Made By Coopers",
        logo: "/images/67addf8a1d50d9ba6bf1634c_logo-cooper-test.svg",
      },
      {
        quote:
          '"Our experience with REVIEWS.io has been incredible! We only wish we had switched to REVIEWS.io earlier!"',
        name: "Otto Mouton",
        logo: "/images/67addf893c8db63e6b76902a_logo-jimmy-joy-test.svg",
      },
    ],
  },
  {
    fanClass: "testimonial-fan-4",
    cards: [
      {
        quote:
          "“A complete platform to handle everything review related. Everything is documented on how to implement.”",
        name: "Ivanhoe Cycles",
        logo: "/images/67addf8a117f6c428df369cc_logo-ivan-hoe-test.svg",
      },
      {
        quote:
          '"Have had a great experience with REVIEWS.io, the support are terrific, have never let us down."',
        name: "Lovisa Degreef",
        logo: "/images/67addf8b0ef029c07464161f_logo-back-track-test.svg",
      },
    ],
  },
];

export default function IntegrationsFaqAndLove() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [orbitIndices, setOrbitIndices] = useState<number[]>(() => ORBITS.map(() => 0));
  const [slotStates, setSlotStates] = useState<boolean[]>(() => TESTIMONIAL_SLOTS.map(() => false));

  // 650ms random morphing across the 7 orbital logo badges
  useEffect(() => {
    let lastOrbit = -1;
    const multiLogoOrbits = ORBITS.map((o, i) => (o.logos.length > 1 ? i : -1)).filter((i) => i !== -1);

    const timer = setInterval(() => {
      const candidates = multiLogoOrbits.filter((i) => i !== lastOrbit);
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      lastOrbit = picked;
      setOrbitIndices((prev) =>
        prev.map((val, idx) => (idx === picked ? (val + 1) % ORBITS[idx].logos.length : val))
      );
    }, 650);

    return () => clearInterval(timer);
  }, []);

  // 4000ms sequential vertical slide-swap across the 5 testimonial slots; reset all after 5th completes
  useEffect(() => {
    let step = 0;
    const timer = setInterval(() => {
      if (step < TESTIMONIAL_SLOTS.length) {
        const target = step;
        setSlotStates((prev) => prev.map((val, idx) => (idx === target ? true : val)));
        step += 1;
      } else {
        setSlotStates(TESTIMONIAL_SLOTS.map(() => false));
        step = 0;
      }
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Section 6 (Part 2): Effortless Integrations + What's New Banner */}
      <section className="bg-white py-10 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Effortless Integrations Banner (No White Boxes Around Logos, Richer Mesh) */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#d8f1ed] via-[#eef7f5] to-[#fdf1d4] px-8 py-14 text-center">
            <img
              src="/images/67acafd875efc03c3f54dcf2_graphic-mesh-bg.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-multiply"
            />
            <div className="relative z-10">
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Effortless integrations
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
                REVIEWS.io connects seamlessly with numerous platforms and tools,
                empowering you to get the most out of customer feedback.
              </p>

              <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 items-center gap-x-10 gap-y-8 sm:grid-cols-4">
                {INTEGRATIONS.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center justify-center transition-transform hover:-translate-y-0.5"
                  >
                    <img
                      src={tool.src}
                      alt={tool.name}
                      className="mx-auto h-8 w-auto max-w-[140px] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What's New This Month Banner (Flush Right Thumbnail, Solid Teal Pill) */}
          <div className="mt-8 flex flex-col items-stretch justify-between overflow-hidden rounded-2xl bg-[#e2f5f1] sm:flex-row">
            <div className="flex flex-col justify-center p-6 sm:px-8 sm:py-7">
              <div>
                <span className="inline-block rounded-full bg-[#0A7E76] px-3 py-1 text-xs font-semibold text-white">
                  Product updates
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                What&apos;s new this month
              </h3>
              <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-slate-600">
                Discover the latest updates designed to help you collect more
                customer reviews, build trust, and increase conversions.
              </p>
              <a
                href="#updates"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0A7E76] underline underline-offset-4 hover:text-[#086962]"
              >
                Explore updates <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="w-full shrink-0 sm:w-[290px] md:w-[320px]">
              <img
                src="/images/d0bd7725a8176ccce934a967_ecddd65bee588808be60998b6a70559b_thumbRevAug.webp"
                alt="What's new this month"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 (Part 1): 2-Column FAQ Accordion */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-medium text-[#0A7E76]">
              Support
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Find answers to frequently asked questions about REVIEWS.io to help
              you better understand our features, services, and how we can
              support your needs.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 items-start gap-x-12 md:grid-cols-2">
            {[FAQ_LEFT, FAQ_RIGHT].map((column, colIdx) => (
              <div key={`faq-col-${colIdx}`} className="flex flex-col">
                {column.map((faq) => {
                  const isOpen = openFaq === faq.q;
                  return (
                    <div
                      key={faq.q}
                      className="border-b border-slate-200/80 py-2"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : faq.q)}
                        className="flex w-full items-center justify-between gap-4 py-3.5 text-left"
                      >
                        <span className="text-sm font-medium text-slate-900 sm:text-[15px]">
                          {faq.q}
                        </span>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-[#0A7E76] text-[#0A7E76]"
                              : "border-slate-300 text-slate-400"
                          }`}
                        >
                          <Plus
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isOpen ? "rotate-45" : ""
                            }`}
                          />
                        </span>
                      </button>
                      {isOpen && (
                        <p className="pb-3.5 text-sm leading-relaxed text-slate-600">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 (Part 2): Orbital "Brands love what we do" Section */}
      <section className="relative overflow-hidden bg-[#f9f5ff] pt-12 pb-0">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#d4efec] via-[#eef7f2] to-[#fbf4dc] opacity-90"
          aria-hidden="true"
        />
        <img
          src="/images/67acafd875efc03c3f54dcf2_graphic-mesh-bg.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-multiply"
        />

        {/* Top Header Row */}
        <div className="relative z-20 mx-auto mb-12 flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 lg:text-4xl">
              Brands love what we do
            </h2>
            <p className="mt-3 max-w-xl text-slate-600">
              Leverage authentic feedback and build trust with reviews that
              matter. Join thousands of businesses that are enhancing their
              reputation with genuine customer insights.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#demo"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#0A7E76] hover:text-[#0A7E76]"
            >
              Book demo
            </a>
            <a
              href="#trial"
              className="rounded-lg bg-[#0A7E76] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#086962]"
            >
              Get started
            </a>
          </div>
        </div>

        {/* Card & Logo Stage */}
        <div className="relative mx-auto min-h-[38rem] max-w-[80rem]">
          {/* iPhone + Concentric Rings Backdrop */}
          <div className="pointer-events-none absolute inset-0 m-auto mb-0 flex h-[40rem] justify-center overflow-visible">
            <img
              src="/images/67acc0f0e577c0e8c98ac859_8ee354e1804f084bdc8fa4aac16a5804_graphic-iphone-bg.webp"
              alt="REVIEWS.io mobile showcase with concentric rings"
              className="mx-auto mt-auto h-[40rem] w-auto object-cover select-none"
            />
          </div>

          {/* 7 Floating Brand Logo Orbits (Exact Coordinates & Offset Clones) */}
          {ORBITS.map((orbit, orbitIdx) => (
            <div
              key={orbit.containerClass}
              className={`absolute z-10 hidden lg:block rounded-full overflow-visible ${orbit.containerClass}`}
            >
              {orbit.logos.map((logo, logoIdx) => {
                const isActive = orbitIndices[orbitIdx] === logoIdx;
                const posClass =
                  logoIdx === 0
                    ? "relative z-10 w-[80px] h-[80px] bg-white rounded-full p-2.5 object-contain shadow-[0_20px_20px_rgba(0,0,0,0.08)]"
                    : logoIdx === 1
                    ? `absolute z-0 w-[70px] h-[70px] ${orbit.secondOffset} bg-white rounded-full p-2.5 object-contain shadow-[0_20px_20px_rgba(0,0,0,0.08)]`
                    : "absolute z-0 w-[60px] h-[60px] top-[-70%] left-[-95%] bg-white rounded-full p-2 object-contain shadow-[0_20px_20px_rgba(0,0,0,0.08)]";

                return (
                  <img
                    key={logo.alt}
                    src={logo.src}
                    alt={logo.alt}
                    className={`${posClass} transition-all duration-500 ease-[cubic-bezier(1,0,0.615,0.995)] ${
                      isActive ? "scale-100 opacity-100" : "scale-75 opacity-0 pointer-events-none"
                    }`}
                  />
                );
              })}
            </div>
          ))}

          {/* 5 Fanned Testimonial Card Containers */}
          <div className="relative z-20 pt-16 pb-16 lg:pt-0 lg:pb-0 lg:absolute lg:bottom-[8.5rem] lg:left-0 lg:right-0">
            <div className="flex flex-row flex-wrap lg:flex-nowrap items-center justify-center gap-[1rem] px-4 lg:px-[4rem]">
              {TESTIMONIAL_SLOTS.map((slot, slotIdx) => {
                const showSecond = slotStates[slotIdx];
                return (
                  <div
                    key={`slot-${slotIdx}`}
                    className={`relative flex h-[14.5rem] w-[220px] lg:w-full flex-col transition-transform duration-300 ${slot.fanClass}`}
                  >
                    {slot.cards.map((card, cardIdx) => {
                      const isPrimary = cardIdx === 0;
                      const stateClass = isPrimary
                        ? showSecond
                          ? "opacity-0 translate-y-[110%] pointer-events-none"
                          : "opacity-100 translate-y-0"
                        : showSecond
                        ? "top-[110%] opacity-100 -translate-y-[110%]"
                        : "top-[110%] opacity-0 translate-y-0 pointer-events-none";

                      return (
                        <div
                          key={card.name}
                          className={`absolute left-0 flex h-full w-full flex-col justify-between rounded-[1rem] bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all duration-[1500ms] ease-[cubic-bezier(1,0,0.615,0.995)] ${
                            isPrimary ? "top-0" : ""
                          } ${stateClass}`}
                        >
                          <div>
                            <img
                              src="/images/67acc0f0e577c0e8c98ac86a_cd1f98f3a54c19c768d818f37c83453a_graphic-testimonial-stars.svg"
                              alt="5 stars"
                              className="mb-3 h-3.5 w-auto object-contain"
                            />
                            <p className="text-[12.5px] leading-[1.45] text-slate-700">
                              {card.quote}
                            </p>
                          </div>
                          <div className="mt-3 flex items-center gap-2 pt-1">
                            <img
                              src={card.logo}
                              alt={card.name}
                              className="h-6 w-6 shrink-0 rounded-full object-contain"
                            />
                            <div className="flex min-w-0 items-center gap-1.5">
                              <span className="truncate text-xs font-semibold text-slate-900">
                                {card.name}
                              </span>
                              <img
                                src="/images/67acc0f0e577c0e8c98ac86b_5eb162fc81450542bd4a152edcce45b0_icon-checkmark.svg"
                                alt="Verified"
                                className="h-3.5 w-3.5 shrink-0 object-contain"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
