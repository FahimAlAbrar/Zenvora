
"use client";

const categories = [
  {
    id: 1,
    name: "Laptops",
    description: "Powerful laptops for work and gaming.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    id: 2,
    name: "Smartphones",
    description: "Discover the latest mobile technology.",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
  },
  {
    id: 3,
    name: "Headphones",
    description: "Enjoy immersive premium audio.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 4,
    name: "Watches",
    description: "Stylish watches for every occasion.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 5,
    name: "Gaming",
    description: "Level up your gaming experience.",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500",
  },
  {
    id: 6,
    name: "Cameras",
    description: "Capture your favorite moments.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
  },
  {
    id: 7,
    name: "Tablets",
    description: "Devices for work and entertainment.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
  },
  {
    id: 8,
    name: "Accessories",
    description: "Complete your technology setup.",
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
  },
];

export default function Trending() {
  return (
    <section className="w-full px-4 pb-14 pt-8 lg:px-[6%]">

      <div className="mb-7">
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Trending Categories
        </h2>

        <p className="mt-2 text-xs text-gray-500 sm:text-sm">
          Explore popular categories and discover something new.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 lg:gap-x-6">

        {categories.map((category) => (
          <a
            href="#"
            key={category.id}
            className="group flex min-w-0 flex-col items-center text-center"
          >

            <div className="aspect-square w-full max-w-[165px] overflow-hidden rounded-full bg-[#f5f6f8] p-2 transition-all duration-300 group-hover:shadow-lg">

              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

            </div>

            <h3 className="mt-3 text-sm font-bold text-gray-900 transition-colors group-hover:text-blue-600">
              {category.name}
            </h3>

            <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-gray-500 sm:text-xs">
              {category.description}
            </p>

          </a>
        ))}

      </div>
    </section>
  );
}
