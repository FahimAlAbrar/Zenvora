
"use client";

import Link from "next/link";

const footerSections = [
  {
    title: "Buy",
    links: [
      "Registration",
      "Bidding & buying help",
      "Stores",
      "Creator Collections",
      "eBay for Charity",
      "Charity Shop",
      "Seasonal Sales and events",
    ],
  },
  {
    title: "Sell",
    links: [
      "Start selling",
      "How to sell",
      "Business sellers",
      "Affiliates",
    ],
    secondaryTitle: "Tools & apps",
    secondaryLinks: [
      "Developers",
      "Security center",
      "Site map",
    ],
  },
  {
    title: "eBay companies",
    links: ["TCGplayer"],
    secondaryTitle: "Stay connected",
    social: true,
  },
  {
    title: "About eBay",
    links: [
      "Company info",
      "News",
      "Deferred Prosecution Agreement with District of Massachusetts",
      "Investors",
      "Careers",
      "Diversity & Inclusion",
      "Global Impact",
      "Government relations",
      "Advertise with us",
      "Policies",
      "Verified Rights Owner (VeRO) Program",
      "eCI Licenses",
      "Product Safety Tips",
    ],
  },
  {
    title: "Help & Contact",
    links: [
      "Seller Center",
      "Contact Us",
      "eBay Returns",
      "eBay Money Back Guarantee",
    ],
    secondaryTitle: "Community",
    secondaryLinks: [
      "Announcements",
      "eBay Community",
      "eBay for Business Podcast",
    ],
    thirdTitle: "eBay Sites",
  },
];

const legalLinks = [
  "Accessibility",
  "User Agreement",
  "Privacy",
  "Consumer Health Data",
  "Payments Terms of Use",
  "Cookies",
  "CA Privacy Notice",
  "Your Privacy Choices",
  "AdChoice",
];

function FooterColumn({ section }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-3 text-[12px] font-bold text-black">
        {section.title}
      </h3>

      <ul className="space-y-[9px]">
        {section.links.map((link) => (
          <li key={link}>
            <Link
              href="#"
              className="text-[12px] leading-[18px] text-[#555] hover:underline"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>

      {section.secondaryTitle && (
        <div className="mt-7">
          <h3 className="mb-3 text-[12px] font-bold text-black">
            {section.secondaryTitle}
          </h3>

          {section.social ? (
            <div className="space-y-2">
              <Link
                href="https://www.facebook.com/eBay"
                className="flex items-center gap-1.5 text-[12px] text-[#555] hover:underline"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#777] text-[12px] font-bold text-white">
                  f
                </span>
                Facebook
              </Link>

              <Link
                href="https://x.com/eBay"
                className="flex items-center gap-1.5 text-[12px] text-[#555] hover:underline"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#777] text-[10px] font-bold text-white">
                  X
                </span>
                X (Twitter)
              </Link>
            </div>
          ) : (
            <ul className="space-y-[9px]">
              {section.secondaryLinks?.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-[12px] text-[#555] hover:underline"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {section.thirdTitle && (
        <div className="mt-7">
          <h3 className="mb-4 text-[12px] font-bold text-black">
            {section.thirdTitle}
          </h3>

          <div className="relative">
            <select
              defaultValue="United States"
              aria-label="Select country"
              className="h-10 w-[220px] max-w-full appearance-none rounded-lg border border-[#999] bg-white pl-14 pr-8 text-[14px] text-[#555] outline-none focus:border-black"
            >
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>Bangladesh</option>
            </select>

            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg">
              🇺🇸
            </span>

            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative w-full border-t border-[#ccc] bg-[#f7f7f7]">
      <div className="mx-auto max-w-[1508px] px-6 pb-10 pt-12 sm:px-8 lg:px-0">

        {/* Footer columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-10">
          {footerSections.map((section) => (
            <FooterColumn
              key={section.title}
              section={section}
            />
          ))}
        </div>

        {/* Copyright and legal links */}
        <div className="mt-9 flex flex-wrap items-center gap-x-1 gap-y-1 text-[11px] leading-5 text-[#333]">
          <span>
            Copyright © 1995-2026 eBay Inc. All Rights Reserved.
          </span>

          {legalLinks.map((link, index) => (
            <span key={link} className="inline-flex items-center gap-1">
              <Link
                href="#"
                className="text-[#0654ba] underline hover:text-[#003399]"
              >
                {link}
              </Link>

              {index === 7 && (
                <span className="text-[#0654ba]">✓×</span>
              )}

              {index === 8 && (
                <span className="text-[#0654ba]">ⓘ</span>
              )}

              {index !== legalLinks.length - 1 && (
                <span>,</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Floating action buttons */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-black shadow-md transition hover:bg-gray-100"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m5 14 7-7 7 7" />
          </svg>
        </button>

        <button
          aria-label="Help"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[22px] text-[#333] shadow-md transition hover:bg-gray-100"
        >
          ?
        </button>
      </div>
    </footer>
  );
}
