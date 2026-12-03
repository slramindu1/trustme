"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const CASE_STUDIES = [
  {
    brand: "Okanui",
    logo: "/images/6abbbd919635fc68b9b18540_logo-okanui.svg",
    image: "/images/6abb9fc984e80222d39d09de_81e178888c2d44ba77c264aa1ec84e67_cs-reviews--okanui.webp",
    stat: "230%",
    label: "revenue increase",
  },
  {
    brand: "Oliver Bonas",
    logo: "/images/6abbbd915c6734816fa83196_logo-bonas.svg",
    image: "/images/6abb9fc9cfbbc2050511da27_3a73d2cb5bd8806653141661c977dbdd_cs-reviews--bonas.webp",
    stat: "+123% YoY",
    label: "turnover growth",
  },
  {
    brand: "Stare",
    logo: "/images/6abbbd91e98850e9580cf653_logo-stare.svg",
    image: "/images/6abb9fc9e0d40ecd39de52e1_5e233be017419a494fa349c365a89188_cs-reviews--stare.webp",
    stat: "76%",
    label: "cost savings",
  },
];

interface BentoCard {
  id: string;
  mediaSrc: string;
  badgeSrc: string;
  badgeClass: string;
  alt: string;
  description: string;
  isVideo?: boolean;
}

interface BentoTab {
  id: string;
  title: string;
  subtitle: string;
  gridColsClass: string;
  columns: BentoCard[][];
}

const BENTO_TABS: BentoTab[] = [
  {
    id: "collect",
    title: "Collect reviews",
    subtitle:
      "Set up flows that ask at the right moment, in the format each customer is most likely to use, from a star rating email to a video upload.",
    gridColsClass: "md:grid-cols-3",
    columns: [
      // Column 1 (2 cards)
      [
        {
          id: "custom-flow",
          mediaSrc:
            "/images/68403c9d0b29131142c4877a_f0a8c146725560f6422bfa67df67820b_graphic-custom-flow-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c4877d_dfbd007f1b4356c519f7ae3899d452ce_graphic-custom-flow-badge.webp",
          badgeClass: "absolute z-20 max-w-[44%] top-[26%] right-[-7%] pointer-events-none",
          alt: "Custom Review Flows",
          description:
            "Trigger tailored review invitations based on order status, VIP tier, and channel.",
        },
        {
          id: "video-first",
          mediaSrc:
            "https://assets.reviews.io/img/multiplatform/webflow/reviewsio/homepage/videos/feature-video-first.mp4",
          badgeSrc:
            "/images/68403c9d0b29131142c48775_4ba25a557698ac7c524295442a6bedcb_graphic-video-first-badge.webp",
          badgeClass: "absolute z-20 max-w-[28%] top-[7%] right-[-9%] pointer-events-none",
          alt: "Video-First Reviews",
          description:
            "Capture authentic unboxing and testimonial videos directly from mobile shoppers.",
          isVideo: true,
        },
      ],
      // Column 2 (2 cards)
      [
        {
          id: "reputation-manager",
          mediaSrc:
            "/images/68403c9d0b29131142c4876d_67ebd7c3eab2c8aa731771cf60646645_graphic-reputation-manager.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48770_2c1b1c90daac3f22a85dff99aa646b2a_graphic-reputation-manager-badge.webp",
          badgeClass:
            "absolute z-20 max-w-[63%] h-[80px] top-[-0.25%] right-[-10%] object-contain pointer-events-none",
          alt: "Reputation Manager",
          description:
            "Route review invites across REVIEWS.io, Google Local, and Trustpilot effortlessly.",
        },
        {
          id: "product-reviews-collect",
          mediaSrc:
            "/images/68403c9d0b29131142c48768_b96e00dcfb93b81d6bd8ee4d66a25312_graphic-product-reviews-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c4876b_8cde0479e42abf8838c2b1777cc3ecad_graphic-product-reviews-badge.webp",
          badgeClass: "absolute z-20 max-w-[35%] top-[9%] right-[-6%] pointer-events-none",
          alt: "Product Reviews",
          description:
            "Gather verified SKU-level reviews with rich customer photos and fit attributes.",
        },
      ],
      // Column 3 (3 cards)
      [
        {
          id: "review-invitations",
          mediaSrc:
            "/images/68403c9d0b29131142c48763_82bf155d563d088b529d6e1cf389da8a_graphic-review-invitations-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48766_66b245ba896f70e280a6778feed343c9_graphic-review-invitations-badge.webp",
          badgeClass: "absolute z-20 max-w-[52%] top-[18%] right-[-10%] pointer-events-none",
          alt: "Review Invitations",
          description:
            "Boost response rates with frictionless in-email and SMS review forms.",
        },
        {
          id: "ai-replies",
          mediaSrc:
            "/images/68403c9d0b29131142c4875e_c1404fea4ac28f330e1edb1e017b00b0_graphic-ai-replies-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48761_6ed75db31fc1559d5747a072374cbe6f_graphic-ai-replies-badge.webp",
          badgeClass: "absolute z-20 max-w-[50%] top-[31%] right-[-10%] pointer-events-none",
          alt: "AI Replies",
          description:
            "Respond to customer feedback in seconds with brand-matched AI reply drafts.",
        },
        {
          id: "attributes",
          mediaSrc:
            "/images/68403c9d0b29131142c48759_7a170d6e61f999cc8cef17b8715c3821_graphic-product-company-attribute-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c4875c_9077cad5ae52485c09ad262226bdcaf1_graphic-product-company-attribute-badge.webp",
          badgeClass: "absolute z-20 max-w-[65%] top-[5%] left-[22%] pointer-events-none",
          alt: "Product & Company Attributes",
          description:
            "Collect structured sizing, quality, and buyer profile data with every review.",
        },
      ],
    ],
  },
  {
    id: "elevate",
    title: "Elevate conversions",
    subtitle:
      "Show the reviews that convert, directly on the pages where shoppers decide.",
    gridColsClass: "md:grid-cols-3",
    columns: [
      // Column 1 (3 cards: Social proof, Company reviews, Review photos)
      [
        {
          id: "social-proof",
          mediaSrc:
            "/images/68403c9d0b29131142c48754_390716f6083a038a2f587fb220310762_graphic-social-proof-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48757_d8326f1e37b3db84dff9f9f9a7111cd1_graphic-social-proof-badge.webp",
          badgeClass: "absolute z-20 max-w-[44%] top-[6%] left-[-6%] pointer-events-none",
          alt: "Social Proof",
          description:
            "Turn verified buyer reviews into branded social assets in one click.",
        },
        {
          id: "company-reviews-widgets",
          mediaSrc:
            "/images/68403c9d0b29131142c4874f_628d1cf5fd94d174b86deaaa1392d5f4_graphic-company-reviews-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48752_4bd6c8fdece1d6f7903429d4051d3d66_graphic-company-reviews-badge.webp",
          badgeClass: "absolute z-20 max-w-[56%] top-[-5%] left-[-6%] pointer-events-none",
          alt: "Company Reviews in Widgets",
          description:
            "Showcase your overall store rating and verified customer trust badges.",
        },
        {
          id: "review-photos",
          mediaSrc:
            "/images/68403c9d0b29131142c4873a_a38e9808cccd855336d4346cf9f0aad1_graphic-review-photos-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c4874d_d25d43eabb752b9b6c47f42be1bef163_graphic-review-photos-badge.webp",
          badgeClass: "absolute z-20 max-w-[48%] top-[10%] left-[-6%] pointer-events-none",
          alt: "Review Photos & Videos",
          description:
            "Showcase authentic customer photos right next to your Add to Cart button.",
        },
      ],
      // Column 2 (2 cards: Product reviews in widgets, Review nuggets)
      [
        {
          id: "product-reviews-elevate",
          mediaSrc:
            "/images/68403c9d0b29131142c48735_3bb5be470d5eb4352300a5341bbc8d36_graphic-product-reviews-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48738_ef358137e8bbf6631e8a5e6d8c5e6e44_graphic-product-reviews-badge.webp",
          badgeClass: "absolute z-20 max-w-[52%] top-[3%] right-[-6%] pointer-events-none",
          alt: "Product Reviews in Widgets",
          description:
            "Filterable, fast-loading review widgets engineered for higher PDP conversion.",
        },
        {
          id: "review-nuggets",
          mediaSrc:
            "/images/68403c9d0b29131142c48730_373eb57b3f21ac629542192608fff8b3_graphic-reviews-nuggets-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48733_08a60d8c0d3a8780b86e9198dd26d1a4_graphic-reviews-nuggets-badge.webp",
          badgeClass: "absolute z-20 max-w-[44%] top-[44%] right-[-6%] pointer-events-none",
          alt: "Review Nuggets",
          description:
            "Highlight punchy customer quotes at key checkout and cart decision points.",
        },
      ],
      // Column 3 (2 cards: Shoppable UGC widgets, Google Seller Ratings)
      [
        {
          id: "ugc-widgets",
          mediaSrc:
            "/images/68403c9d0b29131142c4872b_845e753e02df9f052736e19d7fb380ff_graphic-ugc-widgets-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c4872e_0e956ff0b93b8f440f949319a85c2baa_graphic-ugc-widgets-badge.webp",
          badgeClass: "absolute z-20 max-w-[48%] top-[5%] right-[-6%] pointer-events-none",
          alt: "Shoppable UGC Widgets",
          description:
            "Tag products inside customer lifestyle galleries so shoppers can buy directly.",
        },
        {
          id: "google-seller-ratings",
          mediaSrc:
            "/images/68403c9d0b29131142c48726_fa95a7df58fe8815fa5d1bbfbc61392b_graphic-google-seller-rating-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48729_bf686e308a0a40e45683a80a58df946d_graphic-seller-rating-badge.webp",
          badgeClass: "absolute z-20 max-w-[52%] top-[52%] right-[-6%] pointer-events-none",
          alt: "Google Seller Ratings",
          description:
            "Display verified star ratings in Google Ads & Shopping to lower CPC and boost CTR.",
        },
      ],
    ],
  },
  {
    id: "optimize",
    title: "Optimize experience",
    subtitle:
      "Gain insights, understand your customers better and enhance their shopping experience.",
    gridColsClass: "md:grid-cols-2",
    columns: [
      // Column 1 (3 cards: AI Assistant, Enriched Customer Profiles, NPS)
      [
        {
          id: "ai-assistant",
          mediaSrc:
            "/images/68403c9d0b29131142c48719_6adfb259559b3b70c3439b456dabfef3_graphic-ai-assistant-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c4871d_c29594d27be5e91e8ed80422ff467bf5_graphic-ai-assistant-badge.webp",
          badgeClass: "absolute z-20 max-w-[32%] top-[12%] left-[-4%] pointer-events-none",
          alt: "AI Assistant",
          description:
            "Ask natural-language questions across thousands of reviews for instant answers.",
        },
        {
          id: "surveys-reports-alt",
          mediaSrc:
            "/images/68403c9d0b29131142c4870b_b665b44bca0e839feb51caad9eda2ad9_graphic-customer-surveys-reports-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48714_c2f910e2bebaa0e81f04e96f43140a13_enriched-customer-badge.webp",
          badgeClass: "absolute z-20 max-w-[42%] top-[6%] left-[-4%] pointer-events-none",
          alt: "Enriched Customer Profiles",
          description:
            "Sync zero-party attributes straight into Klaviyo segments and personalized flows.",
        },
        {
          id: "nps",
          mediaSrc:
            "/images/68403c9d0b29131142c48705_9df741a4ed5d29c101e1fe95ece043bb_graphic-nps-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48709_b5ae683419d4df80f12949f2fc8b95c3_graphic-nps-media-badge.webp",
          badgeClass: "absolute z-20 max-w-[34%] top-[10%] left-[-4%] pointer-events-none",
          alt: "Net Promoter Score",
          description:
            "Monitor Net Promoter Score over time to turn detractors into loyal advocates.",
        },
      ],
      // Column 2 (3 cards: Customer Surveys, Survey Reports, Merchant Metrics)
      [
        {
          id: "surveys-widget",
          mediaSrc:
            "/images/68403c9d0b29131142c48715_f8f2e301926fffc6b13d5c7ac6ad84c1_graphic-customer-surveys-widget.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48718_64438a7934bbff26a5724943870ea9f6_graphic-survey-badge.webp",
          badgeClass: "absolute z-20 max-w-[36%] top-[3%] left-[24%] pointer-events-none",
          alt: "Customer Surveys",
          description:
            "Capture post-purchase attribution and customer preferences right on your thank-you page.",
        },
        {
          id: "surveys-reports-top",
          mediaSrc:
            "/images/68403da89cb0988abe600dbc_graphic-customer-surveys-reports-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c4870f_60e5ec3868924f49a16b5b26ad8102cd_graphic-survey-reports-badge.webp",
          badgeClass: "absolute z-20 max-w-[40%] top-[16%] right-[-4%] pointer-events-none",
          alt: "Customer Survey Reports",
          description:
            "Visualize survey completion rates and customer trends in clean executive reports.",
        },
        {
          id: "merchant-metrics",
          mediaSrc:
            "/images/68403c9d0b29131142c486ff_4124bd7f710808abc3e23878d5fff99f_graphic-merchant-metrics-media.webp",
          badgeSrc:
            "/images/68403c9d0b29131142c48703_6c6f1bd38f82924bb80179a6d852af2c_graphic-merchant-metrics-badge.webp",
          badgeClass: "absolute z-20 max-w-[34%] top-[10%] right-[-4%] pointer-events-none",
          alt: "Merchant Metrics",
          description:
            "Track collection velocity, conversion lift, and store-wide review performance.",
        },
      ],
    ],
  },
];

export function ProofInPerformance() {
  return (
    <section className="relative z-10 bg-transparent pt-4 pb-16 lg:pt-6 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-4">
          {/* Col 1: Heading & Copy */}
          <div className="pr-2">
            <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0A7E76]">
              Proof in performance
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-slate-900 lg:text-[28px]">
              How leading brands grow with REVIEWS.io
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Higher conversion, stronger revenue impact, and reviews that work
              harder.
            </p>
          </div>

          {/* Cols 2-4: Case Study Cards */}
          {CASE_STUDIES.map((cs) => (
            <a
              key={cs.brand}
              href="#results"
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl shadow-sm"
            >
              <img
                src={cs.image}
                alt={cs.brand}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                <img
                  src={cs.logo}
                  alt={cs.brand}
                  className="h-6 w-auto self-start object-contain brightness-0 invert"
                />
                <div>
                  <div className="font-display text-3xl font-bold leading-none tracking-tight">
                    {cs.stat}
                  </div>
                  <div className="mt-1.5 text-xs text-white/90">{cs.label}</div>
                  <div className="mt-3 flex items-center justify-between border-t border-white/40 pt-3 text-xs font-semibold text-white">
                    <span>Read story</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureBento() {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = BENTO_TABS[activeTab];

  return (
    <section id="features" className="relative z-10 overflow-hidden bg-transparent pt-8 pb-20 lg:pt-12 lg:pb-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Empowering you to drive growth
          </h2>
        </div>

        {/* 3 Interactive Tabs (Centered, Transparent Inactive, White Shadow Active) */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {BENTO_TABS.map((tab, idx) => {
            const isActive = idx === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`rounded-2xl px-6 py-6 text-center transition-all duration-300 ${
                  isActive
                    ? "bg-white shadow-[0_12px_32px_rgba(16,24,40,0.08)] ring-1 ring-white"
                    : "bg-transparent hover:bg-white/40"
                }`}
              >
                <div className="font-display text-base font-bold text-slate-900">
                  {tab.title}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {tab.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Soft Pastel Gradient Container + Exact Webflow 3-Column / 2-Column Bento Grid */}
        <div className="mx-auto mt-10 max-w-[1040px] rounded-3xl border border-white/80 bg-gradient-to-br from-[#d9f3ef]/80 via-[#f3f9f6]/90 to-[#fdf4dc]/80 p-6 shadow-sm lg:p-[2.5rem]">
          <div className={`grid grid-cols-1 items-start gap-[2.25rem] ${currentTab.gridColsClass}`}>
            {currentTab.columns.map((column, colIdx) => (
              <div
                key={`${currentTab.id}-col-${colIdx}`}
                className="flex flex-col gap-[2.25rem]"
              >
                  {column.map((card) => (
                    <div key={card.id} className="group relative">
                      {/* Floating Pill Badge at Exact Coordinate (Fades out on hover) */}
                      <img
                        src={card.badgeSrc}
                        alt={`${card.alt} badge`}
                        className={`${card.badgeClass} transition-opacity duration-500 group-hover:opacity-0`}
                      />

                      <div className="relative overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
                        {card.isVideo ? (
                          <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            src={card.mediaSrc}
                            className="block w-full rounded-2xl"
                          />
                        ) : (
                          <img
                            src={card.mediaSrc}
                            alt={card.alt}
                            className="block h-auto w-full rounded-2xl shadow-sm"
                          />
                        )}

                        {/* Frosted Teal Hover Overlay */}
                        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-br from-[#067c74c2] to-[#067c748f] p-6 text-white opacity-0 backdrop-blur-[15px] transition-opacity duration-500 group-hover:opacity-100">
                          <div className="font-display text-lg font-bold">{card.alt}</div>
                          <p className="mt-1.5 text-sm leading-relaxed text-white/95">
                            {card.description}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#feef7c]">
                            Learn more <ArrowRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}

export default function CaseStudiesAndBento() {
  return (
    <>
      <ProofInPerformance />
      <FeatureBento />
    </>
  );
}
