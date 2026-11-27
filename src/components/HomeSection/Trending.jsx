
"use client";

import React from "react";

const categories = [
  {
    id: 1,
    name: "Laptops",
    description: "Discover powerful laptops for work, study and gaming.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    id: 2,
    name: "Smartphones",
    description: "Explore the latest smartphones and mobile technology.",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
  },
  {
    id: 3,
    name: "Headphones",
    description: "Enjoy immersive sound with premium audio devices.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 4,
    name: "Watches",
    description: "Find stylish watches for every occasion.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 5,
    name: "Gaming",
    description: "Level up your experience with gaming essentials.",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500",
  },
  {
    id: 6,
    name: "Cameras",
    description: "Capture your favorite moments with quality cameras.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
  },
  {
    id: 7,
    name: "Tablets",
    description: "Discover versatile tablets for work and entertainment.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
  },
  {
    id: 8,
    name: "Accessories",
    description: "Complete your setup with useful tech accessories.",
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
  },
];

const Trending = () => {
  return (
    <section className="w-full px-4 pt-7 pb-10 lg:px-[10.2%]">

      {/* Section Heading */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Trending Categories
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Explore popular categories and discover something new.
          </p>
        </div>

        {/* <a
          href="#"
          className="shrink-0 text-xs font-semibold text-blue-600 hover:underline sm:text-sm"
        >
          Explore all
        </a> */}
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 lg:gap-x-5">

        {categories.map((category) => (
          <a
            href="#"
            key={category.id}
            className="group flex min-w-0 flex-col items-center text-center"
          >

            {/* Category Image */}
            <div className="aspect-square w-full max-w-[150px] overflow-hidden rounded-full bg-[#f5f5f5] p-2 transition-all duration-300 group-hover:shadow-lg">

              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

            </div>

            {/* Category Name */}
            <h3 className="mt-3 text-sm font-bold text-gray-900 transition-colors group-hover:text-blue-600">
              {category.name}
            </h3>

            {/* Category Description */}
            <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-gray-500 sm:text-xs">
              {category.description}
            </p>

          </a>
        ))}

      </div>
    </section>
  );
};

export default Trending;
