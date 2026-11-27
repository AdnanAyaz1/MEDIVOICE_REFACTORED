// Animated Button Component
// Usage: <AnimatedButton variant="primary">Click me</AnimatedButton>

import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function AnimatedButton({ 
  children, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  loading = false,
  onClick 
}) {
  const buttonRef = useRef(null);
  const rippleRef = useRef(null);
  
  useEffect(() => {
    const button = buttonRef.current;
    if (!button || disabled) return;
    
    const handleMouseEnter = () => {
      gsap.to(button, {
        scale: 1.05,
        duration: 0.2,
        ease: "power2.out"
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(button, {
        scale: 1,
        duration: 0.2,
        ease: "power2.inOut"
      });
    };
    
    const handleMouseDown = () => {
      gsap.to(button, {
        scale: 0.95,
        duration: 0.1
      });
    };
    
    const handleMouseUp = () => {
      gsap.to(button, {
        scale: 1.05,
        duration: 0.1
      });
    };
    
    const handleClick = (e) => {
      // Create ripple effect
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement("span");
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        pointer-events: none;
        width: 0;
        height: 0;
      `;
      button.appendChild(ripple);
      
      const size = Math.max(rect.width, rect.height);
      gsap.set(ripple, {
        width: size,
        height: size,
        x: x - size / 2,
        y: y - size / 2,
        scale: 0
      });
      
      gsap.to(ripple, {
        scale: 2,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => ripple.remove()
      });
      
      onClick?.(e);
    };
    
    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('mouseleave', handleMouseLeave);
    button.addEventListener('mousedown', handleMouseDown);
    button.addEventListener('mouseup', handleMouseUp);
    button.addEventListener('click', handleClick);
    
    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('mouseleave', handleMouseLeave);
      button.removeEventListener('mousedown', handleMouseDown);
      button.removeEventListener('mouseup', handleMouseUp);
      button.removeEventListener('click', handleClick);
    };
  }, [disabled, onClick]);
  
  const variants = {
    primary: 'bg-[#05275B] text-white hover:bg-[#031D45]',
    secondary: 'bg-white text-[#05275B] border border-[#05275B]/20 hover:bg-gray-50',
    ghost: 'bg-transparent text-[#05275B] hover:bg-[#05275B]/5',
    danger: 'bg-red-500 text-white hover:bg-red-600'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  
  return (
    <button
      ref={buttonRef}
      className={`
        relative overflow-hidden rounded-full font-medium
        transition-colors duration-200
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
      disabled={disabled || loading}
      style={{ transformOrigin: 'center' }}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
}