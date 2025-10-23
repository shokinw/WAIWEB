import React from "react";
import p10 from "../assets/p10.jpg";
import p11 from "../assets/p11.jpg";
import p12 from "../assets/p12.jpg";
import p13 from "../assets/p13.jpg";
import p14 from "../assets/p14.jpg";

const NewsletterBox = () => {
  const images = [p10, p11, p12, p13, p14];

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-r from-[#933757]/5 via-white to-[#933757]/5 relative overflow-hidden">
      {/* Magical background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 right-10 w-32 h-32 bg-[#933757] rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-[#933757] rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-pink-300/30 rounded-full blur-2xl animate-pulse"></div>
      </div>
      
      {/* Magical floating elements */}
      <div className="absolute top-20 left-20 text-2xl animate-sparkle">✨</div>
      <div className="absolute bottom-20 right-20 text-xl animate-sparkle" style={{animationDelay: '1s'}}>⭐</div>
      <div className="absolute top-1/3 right-8 text-lg animate-sparkle" style={{animationDelay: '2s'}}>✨</div>
      
      {/* Title */}
      <div className="text-center max-w-4xl mx-auto mb-12 relative">
        <div className="inline-block px-6 py-3 bg-[#933757]/10 rounded-full mb-6">
          <span className="text-[#933757] text-sm font-semibold">✨ Featured Collection</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#933757] to-[#7a2d47] mb-4">
          WAI Fashion
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover our curated collection of premium fashion pieces designed for the modern woman
        </p>
      </div>

      {/* Enhanced horizontal scroll gallery */}
      <div className="overflow-x-auto no-scrollbar py-4 relative">
        <div className="flex gap-8 min-w-max px-4">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative flex-shrink-0 w-72 sm:w-80 md:w-96 rounded-3xl shadow-xl cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 group"
            >
              <img
                src={img}
                alt={`Gallery ${idx + 1}`}
                className="w-full h-96 object-cover rounded-3xl transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#933757]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center rounded-3xl p-6">
                <div className="text-center">
                  <span className="text-white font-bold text-xl mb-2 block">
                    View Collection
                  </span>
                  <button className="px-6 py-2 bg-white text-[#933757] rounded-full font-semibold hover:bg-[#933757] hover:text-white transition-all duration-300 transform hover:scale-105">
                    Explore Now
                  </button>
                </div>
              </div>
              
              {/* Floating badge */}
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#933757] text-white text-sm font-semibold rounded-full shadow-lg">
                New
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter signup */}
      <div className="mt-16 max-w-2xl mx-auto text-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-[#933757]/20">
          <h3 className="text-2xl font-bold text-[#933757] mb-4">Stay in Style</h3>
          <p className="text-gray-600 mb-6">Get the latest fashion trends and exclusive offers delivered to your inbox</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 border border-[#933757]/30 rounded-full focus:outline-none focus:ring-2 focus:ring-[#933757] focus:border-transparent"
            />
            <button className="btn-magical text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 magical-hover">
              <span className="flex items-center gap-2">
                <span>📧</span>
                <span>Subscribe</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterBox;
