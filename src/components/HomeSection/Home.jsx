"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Deals from "./Deals";
import Trending from "./Trending";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1600",
    title: "Don't miss out on insider perks",
    description:
      "Unlock amazing deals and exclusive offers. Discover something special today.",
    button: "Sign in",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1600",
    title: "Discover your next favorite look",
    description:
      "Explore trending fashion and find styles that make you stand out.",
    button: "Shop now",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600",
    title: "Upgrade your technology",
    description: "Find the latest gadgets and technology at amazing prices.",
    button: "Explore deals",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    title: "Upgrade your technology",
    description: "Find the latest gadgets and technology at amazing prices.",
    button: "Explore deals",
  },
];

const products = [
  {
    name: "Laptops",
    // image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    name: "Computer parts",
    // image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
  },
  {
    name: "Smartphones",
    // image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
  },
  {
    name: "Desktop networking",
    // image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500",
  },
  {
    name: "Tablets and eBooks",
    // image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
  },
  {
    name: "Storage and hard drives",
    // image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500",
  },
];

export default function HomeSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-white">
      {/* HERO CAROUSEL */}
      <div className="w-full px-4 lg:px-[10.2%] pt-5">
        <div className="relative w-full h-[350px] sm:h-[250px] md:h-[250px] lg:h-[350px] overflow-hidden rounded-xl group">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                currentSlide === index
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

              {/* Slide Content */}
              <div className="absolute inset-0 flex flex-col justify-center items-start px-6 sm:px-10 md:px-14 text-white">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold max-w-lg">
                  {slide.title}
                </h2>

                <p className="text-xs sm:text-sm mt-2 max-w-md">
                  {slide.description}
                </p>

                <button className="mt-5 bg-white text-black rounded-full px-6 py-2 text-xs sm:text-sm font-semibold hover:bg-gray-200 transition">
                  {slide.button}
                </button>
              </div>
            </div>
          ))}

          {/* Previous Button */}
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition z-10"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition z-10"
          >
            <ChevronRight size={22} />
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-4 right-5 flex items-center gap-2 z-10">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index ? "bg-white w-6" : "bg-white/60 w-2"
                }`}
              />
            ))}
          </div>
        </div>
      </div>



      {/* THE FUTURE IN YOUR HANDS */}
      <div className="w-full px-4 lg:px-[10.2%] pt-7 pb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          The future in your hands
        </h2>

        {/* Product Thumbnails */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {products.map((product) => (
            <a href="#" key={product.name} className="group block min-w-0">
              {/* Thumbnail Image */}
              <div className="w-full aspect-square bg-[#f5f5f5] rounded-lg overflow-hidden flex items-center justify-center p-2 transition-all duration-300 group-hover:shadow-md">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Product Name */}
              <p className="mt-2 text-[11px] sm:text-xs text-gray-800 font-medium text-left leading-tight group-hover:underline">
                {product.name}
              </p>
            </a>
          ))}
        </div>
      </div>


      <div className="w-full px-4 pb-8 lg:px-[10.2%]">
        <div className="flex min-h-40 flex-col justify-between gap-5 rounded-xl bg-gray-100 p-6 sm:flex-row sm:items-center sm:px-10 md:px-14">
          <div>
            <h2 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
              Shopping made easy
            </h2>
            <p className="mt-3 max-w-md text-sm text-gray-700 md:text-base">
              Enjoy reliability, secure deliveries and hassle-free returns.
            </p>
          </div>
          <button
            type="button"
            className="self-end whitespace-nowrap rounded-full bg-[#1a2955] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-500 sm:self-auto"
          >
            Start now
          </button>
        </div>
      </div> 

      {/* PROMOTIONAL AD */}
      <div className="w-full px-4 lg:px-[10.2%] pb-8">
        <a
          href="#"
          className="group relative flex h-[260px] sm:h-[220px] md:h-[280px] lg:h-[350px] w-full overflow-hidden rounded-xl bg-[#dfeee8]"
          aria-label="Shop the latest smart home technology"
        >
          <div className="relative z-10 flex w-full flex-col justify-center px-6 sm:w-[55%] sm:px-10 md:px-14">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#27705a]">
              Smart living
            </p>
            <h2 className="max-w-md text-2xl font-bold leading-tight text-gray-900 sm:text-3xl md:text-4xl">
              Make every room smarter
            </h2>
            <p className="mt-3 max-w-sm text-sm text-gray-700 md:text-base">
              Bring convenience home with connected devices for work, comfort,
              and everyday life.
            </p>
            <span className="mt-5 w-fit rounded-full bg-gray-900 px-6 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#3665f3] sm:text-sm">
              Shop smart devices
            </span>
          </div>

          <img
            src="https://images.unsplash.com/photo-1558002038-1055907df827?w=1200"
            alt="Smart home devices"
            className="absolute right-0 h-full w-full object-cover object-center sm:w-[50%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#dfeee8] via-[#dfeee8]/90 to-transparent sm:w-[62%]" />
        </a>
      </div>

      <Deals/>
      <Trending/>


    </section>
  );
}
