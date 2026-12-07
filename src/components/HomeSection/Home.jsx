
"use client";

import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Truck,
  RefreshCcw,
} from "lucide-react";

import Deals from "./Deals";
import Trending from "./Trending";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1800",
    eyebrow: "EXCLUSIVE OFFERS",
    title: "Don't miss out on insider perks",
    description:
      "Unlock amazing deals and exclusive offers. Discover something special today.",
    button: "Sign in",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1800",
    eyebrow: "NEW COLLECTION",
    title: "Discover your next favorite look",
    description:
      "Explore trending fashion and find styles that make you stand out.",
    button: "Shop now",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1800",
    eyebrow: "LATEST TECHNOLOGY",
    title: "Upgrade your technology",
    description:
      "Find the latest gadgets and technology at amazing prices.",
    button: "Explore deals",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1800",
    eyebrow: "SMARTER CHOICES",
    title: "Technology made for everyday life",
    description:
      "Discover powerful devices and make your everyday life easier.",
    button: "Discover more",
  },
];

const products = [
  {
    name: "Laptops",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    name: "Computer Parts",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
  },
  {
    name: "Smartphones",
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
  },
  {
    name: "Networking",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500",
  },
  {
    name: "Tablets and eBooks",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
  },
  {
    name: "Storage and Drives",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500",
  },
];

export default function HomeSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full overflow-hidden bg-white">

      {/* HERO SLIDER */}

      <div className="w-full px-3 pt-0 lg:px-[3%] xl:px-[4%]">

        <div className="group relative h-[280px] w-full overflow-hidden rounded-xl sm:h-[220px] md:h-[280px] lg:h-[350px] xl:h-[380px]">

          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                currentSlide === index
                  ? "translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-8 opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-start justify-center px-6 text-white sm:px-12 md:px-16 lg:px-20 xl:px-24">

                <span className="mb-4 text-[10px] font-bold tracking-[0.25em] text-white/80 sm:text-xs">
                  {slide.eyebrow}
                </span>

                <h2 className="w-full max-w-4xl text-2xl font-bold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
                  {slide.title}
                </h2>

                <p className="mt-3 w-full max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                  {slide.description}
                </p>

                <button
                  type="button"
                  className="mt-6 flex items-center gap-3 rounded-full bg-white px-7 py-3 text-sm font-bold text-gray-900 transition-all hover:bg-gray-200 hover:shadow-lg sm:px-9"
                >
                  {slide.button}
                  <ArrowRight size={16} />
                </button>

              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2.5 text-black opacity-0 transition hover:bg-white group-hover:opacity-100"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2.5 text-black opacity-0 transition hover:bg-white group-hover:opacity-100"
          >
            <ChevronRight size={24} />
          </button>

          <div className="absolute bottom-5 right-5 z-10 flex items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-7 bg-white"
                    : "w-2 bg-white/60"
                }`}
              />
            ))}
          </div>

        </div>
      </div>

      {/* PRODUCT CATEGORIES */}

      <div className="w-full px-4 pb-9 pt-10 lg:px-[6%]">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              The future in your hands
            </h2>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Explore technology for your everyday needs.
            </p>
          </div>

          <a
            href="#deals"
            className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline sm:text-sm"
          >
            Explore all <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-5">

          {products.map((product) => (
            <a
              href="#"
              key={product.name}
              className="group min-w-0"
            >
              <div className="aspect-square overflow-hidden rounded-xl bg-[#f5f6f8] p-4 transition-all duration-300 group-hover:shadow-md">

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />

              </div>

              <p className="mt-3 text-xs font-semibold text-gray-800 transition-colors group-hover:text-blue-600 sm:text-sm">
                {product.name}
              </p>
            </a>
          ))}

        </div>
      </div>

      {/* BENEFITS BANNER */}

      <div className="w-full px-4 pb-9 lg:px-[6%]">

        <div className="grid grid-cols-1 gap-5 rounded-2xl bg-[#f5f6fa] p-6 sm:grid-cols-3 sm:p-8 lg:p-10">

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#3665f3]">
              <Truck size={23} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                Reliable Delivery
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Convenient shopping and delivery.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#3665f3]">
              <ShieldCheck size={23} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                Secure Shopping
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Shop with confidence and peace of mind.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#3665f3]">
              <RefreshCcw size={23} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                Easy Returns
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Hassle-free shopping experience.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* PROMOTIONAL BANNER */}

      <div className="w-full px-4 pb-10 lg:px-[6%]">

        <a
          href="#"
          className="group relative flex min-h-[300px] w-full overflow-hidden rounded-2xl bg-[#dfeee8] sm:min-h-[350px] lg:min-h-[420px]"
        >

          <div className="relative z-10 flex w-full flex-col justify-center px-6 py-10 sm:w-[65%] sm:px-12 lg:px-20">

            <span className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#27705a]">
              SMART LIVING
            </span>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Make every room smarter
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-gray-700 sm:text-base">
              Bring convenience home with connected devices for work,
              comfort, and everyday life.
            </p>

            <span className="mt-7 flex w-fit items-center gap-3 rounded-full bg-gray-900 px-7 py-3 text-sm font-semibold text-white transition-all group-hover:bg-[#3665f3]">
              Shop smart devices
              <ArrowRight size={17} />
            </span>

          </div>

          <img
            src="https://images.unsplash.com/photo-1558002038-1055907df827?w=1400"
            alt="Smart home technology"
            loading="lazy"
            className="absolute right-0 h-full w-full object-cover sm:w-[55%]"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#dfeee8] via-[#dfeee8]/90 to-transparent sm:w-[65%]" />

        </a>
      </div>

      {/* DEALS */}

      <div id="deals">
        <Deals />
      </div>

      {/* TRENDING */}

      <Trending />

    </section>
  );
}
