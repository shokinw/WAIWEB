import React from "react";
import banner from "../assets/banner.png"; // make sure the path is correct

const Banner = () => {
  return (
    <div
      className="w-full py-4 sm:py-6 md:py-8 text-white text-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${banner})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Enhanced overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#933757]/80 via-[#933757]/60 to-[#933757]/80"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-3">
          <span className="text-white text-sm font-semibold">✨ Limited Time Offer</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold drop-shadow-lg mb-2">
          Sueño Collection
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto drop-shadow-md">
          Dream in style with our exclusive collection
        </p>
        
        {/* Animated elements */}
        <div className="mt-4 flex items-center gap-4">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-white/70 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
          <div className="w-2 h-2 bg-white/50 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
