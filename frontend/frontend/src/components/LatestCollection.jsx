import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContextProvider";

const LatestCollection = () => {
  const { products, backendUrl } = useContext(ShopContext);

  // React to changes in products
  useEffect(() => {
    // Example: you could log or perform other side effects
    console.log("Products updated:", products);
  }, [products]); // dependency array includes products

  return (
    <section className="py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-r from-[#933757]/5 via-white to-[#933757]/5 relative overflow-hidden">
      {/* Magical background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#933757] rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#933757] rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-yellow-300/30 rounded-full blur-2xl animate-pulse"></div>
      </div>
      
      {/* Floating magical elements */}
      <div className="absolute top-16 right-16 text-2xl animate-sparkle">✨</div>
      <div className="absolute bottom-16 left-16 text-xl animate-sparkle" style={{animationDelay: '1.5s'}}>⭐</div>
      <div className="absolute top-1/3 left-8 text-lg animate-sparkle" style={{animationDelay: '2s'}}>✨</div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-[#933757]/10 rounded-full mb-4">
            <span className="text-[#933757] text-sm font-semibold">✨ New Arrivals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#933757] to-[#7a2d47] mb-4">
            Latest Collection
          </h2>
          <p className="mt-2 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our newest fashion pieces — carefully curated for the modern woman
          </p>
        </div>

        <div
          className="mt-6 sm:mt-8 flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 sm:pb-3"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {products.filter(p => p.latest === true).slice(0, 12).map((item, index) => {
            const fakeDiscount = 10 + ((index * 7) % 25);
            const stars = 4 + ((index % 10) > 6 ? 1 : 0);
            const candidate = Array.isArray(item.images)
              ? item.images[0]
              : Array.isArray(item.image)
              ? item.image[0]
              : item.image;
            const isAbsolute = typeof candidate === 'string' && /^https?:\/\//i.test(candidate);
            const imageUrl = candidate
              ? isAbsolute
                ? candidate
                : `${backendUrl}${candidate.startsWith('/') ? '' : '/'}${candidate}`
              : '/placeholder.png';

            return (
              <Link
                key={item._id}
                to={`/product/${item._id}`}
                className="snap-start flex-shrink-0 w-[70%] xs:w-[60%] sm:w-[45%] md:w-[30%] lg:w-[22%] bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={item.name}
                    className="w-full h-44 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Enhanced discount badge */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold bg-[#933757] text-white shadow-lg">
                      -{fakeDiscount}%
                    </span>
                    <span className="px-2 py-1 rounded-full text-[9px] bg-white/90 text-[#933757] font-semibold">
                      New
                    </span>
                  </div>
                  
                  {/* Quick action buttons */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-8 h-8 bg-white/90 hover:bg-[#933757] rounded-full flex items-center justify-center transition-colors duration-200 shadow-lg">
                      <span className="text-[#933757] group-hover:text-white text-sm">♡</span>
                    </button>
                    <button className="w-8 h-8 bg-white/90 hover:bg-[#933757] rounded-full flex items-center justify-center transition-colors duration-200 shadow-lg">
                      <span className="text-[#933757] group-hover:text-white text-sm">👁</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 truncate mb-2 group-hover:text-[#933757] transition-colors duration-300">
                    {item.name}
                  </h3>
                  
                  {/* Enhanced rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex text-amber-400 text-xs sm:text-sm">
                      {"★".repeat(stars)}
                      <span className="text-gray-300">
                        {"★".repeat(5 - stars)}
                      </span>
                    </div>
                    <span className="text-[10px] sm:text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      (200+)
                    </span>
                  </div>
                  
                  {/* Enhanced pricing */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-base sm:text-lg font-bold text-[#933757]">
                        ₹{item.price}
                      </span>
                      <span className="text-xs sm:text-sm text-gray-400 line-through">
                        ₹{Math.round(item.price * (1 + fakeDiscount / 100))}
                      </span>
                    </div>
                    <button className="px-3 py-1 bg-[#933757]/10 hover:bg-[#933757] text-[#933757] hover:text-white text-xs font-semibold rounded-full transition-all duration-300 transform hover:scale-105">
                      Add
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LatestCollection;
