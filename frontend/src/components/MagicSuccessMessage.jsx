import React, { useState, useEffect } from 'react';

const MagicSuccessMessage = ({ show, message, onComplete }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        onComplete && onComplete();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div
        className="cloud-success-message bg-white/95 backdrop-blur-sm p-6 animate-fadeInUp cloud-bubble-float"
        style={{ minWidth: '280px', maxWidth: '320px' }}
      >
        <div className="text-center">
          <div className="text-5xl mb-3 cloud-bounce">☁️</div>
          <h2 className="text-xl font-bold text-[#933757] mb-2">{message}</h2>
          <p className="text-sm text-gray-600 mb-3">
            Your item has been added to cart!
          </p>
          <div className="flex justify-center space-x-3">
            <span className="text-xl animate-sparkle text-[#933757]">✨</span>
            <span
              className="text-xl animate-sparkle text-[#933757]"
              style={{ animationDelay: '0.2s' }}
            >
              💜
            </span>
            <span
              className="text-xl animate-sparkle text-[#933757]"
              style={{ animationDelay: '0.4s' }}
            >
              🛒
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagicSuccessMessage;
