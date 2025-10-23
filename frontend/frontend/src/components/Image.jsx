import React from "react";
import heroImage from "../assets/p20.jpg"; // keep your image here

export default function Hero() {
  return (
    <section className="relative w-full">
      {/* Wrapper controls responsive height with clamp(min, preferred, max) */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: "clamp(220px, 35vh, 420px)" }}
      >
        <img
          src={heroImage}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
        />

        {/* Enhanced gradient overlay with brand color */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-[#933757]/20 to-[#933757]/60" />

        {/* Magical floating elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-[#933757]/20 rounded-full blur-xl animate-pulse floating"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 bg-white/10 rounded-full blur-lg animate-bounce floating"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-yellow-300/20 rounded-full blur-lg animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-pink-300/20 rounded-full blur-md animate-sparkle"></div>
        
        {/* Star field effects */}
        <div className="star-field absolute top-20 right-20 text-2xl animate-sparkle">✨</div>
        <div className="star-field absolute bottom-32 left-16 text-xl animate-sparkle" style={{animationDelay: '1s'}}>⭐</div>
        <div className="star-field absolute top-1/2 right-8 text-lg animate-sparkle" style={{animationDelay: '2s'}}>✨</div>

        {/* centered text with enhanced styling */}
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block px-4 py-2 bg-[#933757]/20 backdrop-blur-sm rounded-full border border-[#933757]/30 mb-4">
              <span className="text-[#933757] text-sm font-semibold">✨ New Collection</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white drop-shadow-2xl mb-6">
              Fashion Forward
            </h1>
            <p className="mt-3 text-base sm:text-lg md:text-xl text-white/95 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
              Curated collections just for you — elevate your fashion game with premium quality.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="btn-magical text-white px-8 py-3 rounded-full font-semibold text-base shadow-lg hover:shadow-xl transform hover:-translate-y-1 magical-hover">
                <span className="flex items-center gap-2">
                  <span>🛍️</span>
                  <span>Shop Now</span>
                </span>
              </button>
              <button className="border-2 border-white/50 hover:border-[#933757] text-white hover:text-[#933757] px-8 py-3 rounded-full font-semibold text-base transition-all duration-300 backdrop-blur-sm magical-hover">
                <span className="flex items-center gap-2">
                  <span>👀</span>
                  <span>View Collection</span>
                </span>
              </button>
            </div>
            
            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-[#933757]">✓</span>
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#933757]">✓</span>
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#933757]">✓</span>
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
