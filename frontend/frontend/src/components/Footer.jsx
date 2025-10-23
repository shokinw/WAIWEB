import React from "react";
import logo from "../assets/logo.png";
import razorpay from "../assets/razorpay_logo.png";
import stripe from "../assets/stripe_logo.png";

const Footer = () => {
  const linkSections = [
    {
      title: "Quick Links",
      links: ["Home", "Best Sellers", "Offers & Deals", "Contact Us", "FAQs"],
    },
    {
      title: "Need Help?",
      links: [
        "Delivery Information",
        "Return & Refund Policy",
        "Payment Methods",
        "Track your Order",
        "Contact Us",
      ],
    },
    {
      title: "Follow Us",
      links: ["Instagram", "Twitter", "Facebook", "YouTube"],
    },
  ];

  return (
    <footer className="px-6 md:px-12 lg:px-24 bg-gradient-to-br from-[#933757] via-[#7a2d47] to-[#5a1f2e] text-white relative overflow-hidden">
      {/* Magical background effects */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.2),transparent_50%)]"></div>
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400"></div>
      
      {/* Floating particles */}
      <div className="absolute top-10 left-10 w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
      <div className="absolute top-20 right-20 w-1 h-1 bg-yellow-300 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-20 left-20 w-1.5 h-1.5 bg-pink-300 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-10 right-10 w-1 h-1 bg-purple-300 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>

      {/* Top Section */}
      <div className="relative flex flex-col md:flex-row items-start justify-between gap-8 py-12">
        {/* Logo & Description */}
        <div className="max-w-xs text-center md:text-left mx-auto md:mx-0">
          <img
            className="w-28 md:w-36 mx-auto md:mx-0 drop-shadow-lg"
            src={logo}
            alt="Company Logo"
          />
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            We are committed to delivering the best shopping experience with
            high-quality products, easy exchanges, and 24/7 customer support.
          </p>

          {/* Enhanced Socials */}
          <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
            {[
              { name: "Instagram", icon: "📷" },
              { name: "Twitter", icon: "🐦" },
              { name: "Facebook", icon: "📘" },
              { name: "YouTube", icon: "📺" }
            ].map((social, i) => (
              <a
                key={i}
                href="#"
                className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white/90 hover:text-white text-sm transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              >
                <span className="text-base">{social.icon}</span>
                <span className="hidden sm:inline">{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Enhanced Links */}
        <div className="flex flex-wrap justify-center md:justify-between w-full md:w-[55%] gap-8">
          {linkSections.map((section, index) => (
            <div key={index} className="text-center md:text-left">
              <h3 className="font-bold text-lg mb-4 text-white border-b border-white/20 pb-2">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-white/80 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center gap-2 group"
                    >
                      <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Bottom Section */}
      <div className="relative border-t border-white/20 py-6 text-center">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/80">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-white">WAI Fashion</span>. All Rights
            Reserved.
          </p>

          {/* Enhanced Payments */}
          <div className="flex items-center gap-4">
            <span className="text-white/60 text-sm">Secure Payments:</span>
            <div className="flex items-center gap-3">
              <img src={razorpay} alt="Razorpay" className="h-6 opacity-90 hover:opacity-100 transition-opacity duration-300" />
              <span className="text-white/40">•</span>
              <img src={stripe} alt="Stripe" className="h-6 opacity-90 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
        
        {/* Trust badges */}
        <div className="mt-4 flex flex-wrap justify-center items-center gap-6 text-white/70 text-xs">
          <div className="flex items-center gap-1">
            <span>🔒</span>
            <span>SSL Secured</span>
          </div>
          <div className="flex items-center gap-1">
            <span>🚚</span>
            <span>Free Shipping</span>
          </div>
          <div className="flex items-center gap-1">
            <span>↩️</span>
            <span>Easy Returns</span>
          </div>
          <div className="flex items-center gap-1">
            <span>⭐</span>
            <span>4.9/5 Rating</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
