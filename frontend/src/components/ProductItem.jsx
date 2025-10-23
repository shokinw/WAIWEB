import React, { useState, useRef } from 'react';
import MagicSuccessMessage from './MagicSuccessMessage';
import { playAddToCartSound, playSuccessSound } from '../utils/soundEffects';

const MagicAddToCart = ({ onAddToCart, disabled, children, className = "", productName = "Item" }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const buttonRef = useRef(null);

  const createHearts = () => {
    const newHearts = [];
    for (let i = 0; i < 4; i++) {
      newHearts.push({
        id: Date.now() + i,
        left: 20 + Math.random() * 60,
        delay: i * 0.2,
        emoji: ['☁️', '💜', '✨', '🛒'][i % 4]
      });
    }
    setHearts(newHearts);

    // Clear hearts after animation
    setTimeout(() => setHearts([]), 2500);
  };

  const handleClick = async () => {
    if (disabled || isAnimating) return;

    setIsAnimating(true);
    
    // Play sound effects
    playAddToCartSound();
    
    // Create magical hearts effect
    createHearts();
    
    // Add cloud magic classes to button
    if (buttonRef.current) {
      buttonRef.current.classList.add('sparkle-magic', 'cloud-bounce');
      
      // Remove classes after animation
      setTimeout(() => {
        if (buttonRef.current) {
          buttonRef.current.classList.remove('sparkle-magic', 'cloud-bounce');
        }
      }, 1000);
    }

    // Call the actual add to cart function
    try {
      await onAddToCart();
      // Play success sound
      setTimeout(() => playSuccessSound(), 200);
      // Show success message after successful add
      setShowSuccessMessage(true);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }

    // Reset animation state
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  return (
    <div className="relative inline-block">
      {/* Floating cloud hearts only */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-cloud-heart"
          style={{
            left: `${heart.left}%`,
            top: '50%',
            animationDelay: `${heart.delay}s`
          }}
        >
          {heart.emoji}
        </div>
      ))}

      {/* Magic button */}
      <button
        ref={buttonRef}
        onClick={handleClick}
        disabled={disabled || isAnimating}
        className={`relative overflow-hidden transition-all duration-300 ${className} ${
          isAnimating ? 'btn-magic-success' : ''
        }`}
      >
        {isAnimating ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin">✨</span>
            <span>Adding Magic...</span>
          </span>
        ) : (
          children
        )}
      </button>

      {/* Magic Success Message */}
      <MagicSuccessMessage 
        show={showSuccessMessage}
        message={`${productName} Added!`}
        onComplete={() => setShowSuccessMessage(false)}
      />
    </div>
  );
};

export default MagicAddToCart;
