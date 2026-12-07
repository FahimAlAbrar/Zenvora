
"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronUp, MessageCircle } from "lucide-react";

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

      <h3 className="mb-4 text-sm font-bold text-gray-900">
        {section.title}
      </h3>

      <ul className="space-y-3">
        {section.links.map((link) => (
          <li key={link}>
            <Link
              href="#"
              className="text-xs leading-5 text-gray-600 transition hover:text-blue-700 hover:underline"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>

      {section.secondaryTitle && (
        <div className="mt-8">

          <h3 className="mb-4 text-sm font-bold text-gray-900">
            {section.secondaryTitle}
          </h3>

          {section.social ? (
            <div className="space-y-3">

              <Link
                href="https://www.facebook.com/eBay"
                className="flex items-center gap-2 text-xs text-gray-600 hover:text-blue-700 hover:underline"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-500 font-bold text-white">
                  f
                </span>
                Facebook
              </Link>

              <Link
                href="https://x.com/eBay"
                className="flex items-center gap-2 text-xs text-gray-600 hover:text-blue-700 hover:underline"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-500 text-[10px] font-bold text-white">
                  X
                </span>
                X (Twitter)
              </Link>

            </div>
          ) : (
            <ul className="space-y-3">
              {section.secondaryLinks?.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-xs text-gray-600 hover:text-blue-700 hover:underline"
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
        <div className="mt-8">

          <h3 className="mb-4 text-sm font-bold text-gray-900">
            {section.thirdTitle}
          </h3>

          <div className="relative w-full max-w-[220px]">

            <select
              defaultValue="Bangladesh"
              aria-label="Select country"
              className="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 pr-10 text-sm text-gray-700 outline-none transition focus:border-blue-600"
            >
              <option>Bangladesh</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
            </select>

            <ChevronUp
              size={15}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-180 text-gray-500"
            />

          </div>
        </div>
      )}
    </div>
  );
}

export default function Footer() {
  const [showTop, setShowTop] = useState(true);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative w-full border-t border-gray-200 bg-[#f7f7f7]">

      <div className="mx-auto w-full max-w-[1800px] px-5 pb-10 pt-12 sm:px-8 lg:px-[7%] xl:px-[8%]">

        {/* FOOTER COLUMNS */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-10">

          {footerSections.map((section) => (
            <FooterColumn
              key={section.title}
              section={section}
            />
          ))}

        </div>

        {/* COPYRIGHT */}
        <div className="mt-12 border-t border-gray-200 pt-6">

          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[11px] leading-5 text-gray-600">

            <span>
              Copyright © 1995-2026 eBay Inc. All Rights Reserved.
            </span>

            {legalLinks.map((link, index) => (
              <span
                key={link}
                className="inline-flex items-center gap-2"
              >
                <Link
                  href="#"
                  className="text-[#0654ba] underline hover:text-blue-900"
                >
                  {link}
                </Link>

                {index === 7 && <span>✓×</span>}
                {index === 8 && <span>ⓘ</span>}

                {index !== legalLinks.length - 1 && (
                  <span>,</span>
                )}
              </span>
            ))}

          </div>

        </div>
      </div>

      {/* FLOATING BUTTONS */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 shadow-lg transition hover:-translate-y-1 hover:bg-gray-100"
        >
          <ChevronUp size={23} />
        </button>

        <button
          type="button"
          aria-label="Help"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 shadow-lg transition hover:-translate-y-1 hover:bg-gray-100"
        >
          <MessageCircle size={21} />
        </button>

      </div>

    </footer>
  );
}
