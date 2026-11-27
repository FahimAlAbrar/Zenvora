
"use client";

const products = [
  {
    id: 1,
    name: "Laptops",
    // image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    description: "Powerful laptops for work, gaming and everyday use.",
    price: "$100",
    discount: "10%",
  },
  {
    id: 2,
    name: "Computer Parts",
    // image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    description: "Upgrade your PC with quality computer components.",
    price: "$100",
    discount: "0%",
  },
  {
    id: 3,
    name: "Smartphones",
    // image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600",
    description: "Discover the latest smartphones and accessories.",
    price: "$100",
    discount: "7%",
  },
  {
    id: 4,
    name: "Desktop Networking",
    // image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600",
    description: "Networking devices and accessories for your setup.",
    price: "$100",
    discount: "10%",
  },
  {
    id: 5,
    name: "Tablets and eBooks",
    // image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
    description: "Explore tablets and devices for reading and entertainment.",
    price: "$100",
    discount: "5%",
  },
  {
    id: 6,
    name: "Storage and Hard Drives",
    // image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600",
    description: "Reliable storage solutions for all your digital files.",
    price: "$100",
    discount: "3%",
  },
];

const Deals = () => {
  return (
    <section className="w-full px-4 pt-7 pb-10 lg:px-[10.2%]">

      {/* Section Heading */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          The future in your hands
        </h2>

        <a
          href="#"
          className="text-xs font-semibold text-blue-600 hover:underline sm:text-sm"
        >
          See all
        </a>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">

        {products.map((product) => (
          <a
            href="#"
            key={product.id}
            className="group relative block min-w-0 overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gray-200 hover:shadow-lg"
          >

            {/* Product Image */}
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-[#f5f5f5] p-3 sm:p-4">

              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
              />

              {/* Discount Badge */}
              {product.discount !== "0%" && (
                <span className="absolute left-2 top-2 rounded-full bg-[#be261c] px-2 py-1 text-[10px] font-bold text-white sm:text-xs">
                  {product.discount} OFF
                </span>
              )}
            </div>

            {/* Product Information */}
            <div className="p-3">

              {/* Product Name */}
              <h3 className="line-clamp-1 text-xs font-semibold text-gray-900 transition-colors group-hover:text-blue-600 sm:text-sm">
                {product.name}
              </h3>

              {/* Description */}
              <p className="mt-1 line-clamp-2 min-h-[32px] text-[10px] leading-4 text-gray-500 sm:text-xs">
                {product.description}
              </p>

              {/* Price */}
              <div className="mt-3 flex items-center justify-between gap-1">
                <span className="text-sm font-bold text-gray-900 sm:text-base">
                  {product.price}
                </span>

                <span className="text-[10px] font-medium text-gray-500 sm:text-xs">
                  View Deal
                </span>
              </div>
            </div>
          </a>
        ))}

      </div>
    </section>
  );
};

export default Deals;
