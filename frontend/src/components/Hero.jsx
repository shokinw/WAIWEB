import React from "react";
import p17 from "../assets/p17.jpg";
import Billie from "../assets/Billie.png";

const Hero = () => {
  return (
    <section className="w-full relative">
      {/* 🔹 Full-screen hero with navbar floating on top */}
      <div
        className="w-full h-screen bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url(${p17})` }}
      >
        {/* 🔹 Optional overlay for better text readability if needed */}
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* 🔹 Hero content can go here if needed */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Add any hero text or content here */}
        </div>
      </div>

      {/* 🔹 Bottom image (Billie) */}
      <div className="w-full">
        <img
          src={Billie}
          alt="Billie Banner"
          className="w-full object-cover h-auto"
        />
      </div>
    </section>
  );
};

export default Hero;
