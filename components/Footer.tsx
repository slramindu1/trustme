import { Sparkles } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "PLATFORM",
    links: [
      { label: "Overview" },
      { label: "Reviews" },
      { label: "UGC" },
      { label: "Surveys" },
      { label: "Pricing" },
      { label: "Integrations" },
    ],
  },
  {
    title: "FEATURES",
    links: [
      { label: "Agentic Snippets", sparkle: true },
      { label: "AI Insights", sparkle: true },
      { label: "Product Reviews" },
      { label: "Company Reviews" },
      { label: "In-store Reviews" },
      { label: "Reputation Manager" },
      { label: "Google Seller Ratings" },
      { label: "Attributes" },
      { label: "Klaviyo Integration" },
      { label: "Trust-based discovery" },
      { label: "Product Updates" },
    ],
  },
  {
    title: "COMPARE",
    links: [
      { label: "Trustpilot" },
      { label: "Yotpo" },
      { label: "Okendo" },
      { label: "Stamped.io" },
      { label: "Trusted Shops" },
      { label: "Bazaarvoice" },
      { label: "Judge.me" },
      { label: "Loox" },
      { label: "Switch to REVIEWS.io" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "FAQs" },
      { label: "Blog" },
      { label: "Success Stories" },
      { label: "Video Guides" },
      { label: "Support Center" },
      { label: "Partner Directory" },
      { label: "Growth Playbook" },
      { label: "Hey AI, Learn About Us" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About Us" },
      { label: "Contact Us" },
      { label: "Careers" },
      { label: "Become a partner" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Impressum" },
      { label: "Terms & Conditions" },
      { label: "Privacy Policy" },
      { label: "Business Privacy Policy" },
      { label: "Fake Review Policy" },
      { label: "Data Protection" },
      { label: "Data Request" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#02201E] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 6 Link Columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#5EEAD4]/80">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 text-[13px] text-white/90 transition-colors hover:text-[#5EEAD4]"
                    >
                      <span>{link.label}</span>
                      {link.sparkle && (
                        <Sparkles className="h-3 w-3 text-[#2bffff]" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Klaviyo Partner Award Row */}
        <div className="mt-12">
          <img
            src="/images/6aa273a84a04414d7585be41_35dcf63619e1b2d10bf73c702684fa09_klaviyo-partners-award.webp"
            alt="Klaviyo Partner Award"
            className="h-14 w-auto object-contain"
          />
        </div>

        {/* Bottom Bar: 4 G2 Badges + White Ratings + Klaviyo Tech Partner (Left) & Socials + Copyright (Right) */}
        <div className="mt-10 flex flex-col items-start justify-between gap-8 border-t border-white/10 pt-8 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-5">
            {/* 4 G2 2026 Leader SVG Badges (%2520 so literal %20 in filename resolves cleanly) */}
            <div className="flex items-center gap-2.5">
              <img
                src="/images/69ce86a5aadb2d44fa5f23c5_222b0c7d03123453462d9af138ea2fd0_E-Commerce_Leader_Leader%25201.svg"
                alt="G2 E-Commerce Leader"
                className="h-12 w-auto object-contain"
              />
              <img
                src="/images/69ce86a5aadb2d44fa5f23c0_f549642cbf3fe83630e1a57c81aae6ae_OnlineReputationManagement_BestEstimatedROI_Mid-Market_Roi%25202.svg"
                alt="G2 Best Estimated ROI"
                className="h-12 w-auto object-contain"
              />
              <img
                src="/images/69ce86a5aadb2d44fa5f23c8_7097dbfd5d869945e3c9f71996f55861_ReviewManagement_HighPerformer_Mid-Market_HighPerformer%25201.svg"
                alt="G2 High Performer"
                className="h-12 w-auto object-contain"
              />
              <img
                src="/images/69ce86a5aadb2d44fa5f23c7_dafb198a824a155b9acf1b59abe7ecde_ReviewManagement_MostImplementable_Mid-Market_Total%25201.svg"
                alt="G2 Most Implementable"
                className="h-12 w-auto object-contain"
              />
            </div>

            {/* G2 White Rating */}
            <div className="flex flex-col gap-1">
              <img
                src="/images/69ce86a5aadb2d44fa5f23b9_bd9dd42b61b1decb5a7db0774ba9fc04_graphic-ratings-stars.svg"
                alt="4.8 stars"
                className="h-3.5 w-auto self-start object-contain"
              />
              <div className="flex items-center gap-1.5 text-[11px] text-white/90">
                <span>4.8 out of 5 rating on</span>
                <img
                  src="/images/69ce86a5aadb2d44fa5f23b7_f59ba42f1876440274ea1217581c483f_logo-g2-white.svg"
                  alt="G2"
                  className="h-4 w-auto object-contain"
                />
              </div>
            </div>

            {/* Shopify White Rating */}
            <div className="flex flex-col gap-1">
              <img
                src="/images/69ce86a5aadb2d44fa5f23b9_bd9dd42b61b1decb5a7db0774ba9fc04_graphic-ratings-stars.svg"
                alt="4.8 stars"
                className="h-3.5 w-auto self-start object-contain"
              />
              <div className="flex items-center gap-1.5 text-[11px] text-white/90">
                <span>4.8 out of 5 rating on</span>
                <img
                  src="/images/69ce86a5aadb2d44fa5f23be_b42a4c17cafd039466c770cea3e021a9_logo-shopify.svg"
                  alt="Shopify"
                  className="h-4 w-auto object-contain"
                />
              </div>
            </div>

            {/* Klaviyo Tech Partner */}
            <img
              src="/images/69fdfdc27b909f7cf08eeb01_aa00f95215c1ce8d2a69129730b82ffb_graphic-klaviyo-tech-partner.webp"
              alt="Klaviyo Tech Partner"
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* Right: Social Icons above Copyright */}
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="flex items-center gap-3.5 text-white/80">
              <a href="#" aria-label="Facebook" className="transition-colors hover:text-white">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                </svg>
              </a>
              <a href="#" aria-label="X" className="transition-colors hover:text-white">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="transition-colors hover:text-white">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-white">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className="transition-colors hover:text-white">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
                </svg>
              </a>
            </div>
            <p className="text-xs text-white/60">
              &copy; REVIEWS.io. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
