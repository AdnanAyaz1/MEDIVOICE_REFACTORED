// Animated Card Component with 3D tilt effect
// Usage: <AnimatedCard><CardContent /></AnimatedCard>

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

export function AnimatedCard({ 
  children, 
  tilt = true,
  hover = true,
  className = '' 
}) {
  const cardRef = useRef(null);
  const contentRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    const card = cardRef.current;
    if (!card || !tilt) return;
    
    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.3,
        ease: "power2.out",
        transformPerspective: 1000
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
      setIsHovered(false);
    };
    
    const handleMouseEnter = () => {
      setIsHovered(true);
    };
    
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    card.addEventListener('mouseenter', handleMouseEnter);
    
    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
      card.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [tilt]);
  
  useEffect(() => {
    if (!hover) return;
    
    const card = cardRef.current;
    const content = contentRef.current;
    
    if (isHovered) {
      gsap.to(card, {
        y: -5,
        boxShadow: "0 20px 40px rgba(5, 39, 91, 0.15)",
        duration: 0.3,
        ease: "power2.out"
      });
      
      if (content) {
        gsap.to(content, {
          y: -2,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    } else {
      gsap.to(card, {
        y: 0,
        boxShadow: "0 4px 6px rgba(5, 39, 91, 0.05)",
        duration: 0.3,
        ease: "power2.out"
      });
      
      if (content) {
        gsap.to(content, {
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    }
  }, [isHovered, hover]);
  
  return (
    <div
      ref={cardRef}
      className={`
        relative bg-white rounded-2xl overflow-hidden
        border border-gray-100
        transition-colors duration-300
        ${className}
      `}
      style={{ 
        perspective: 1000,
        transformStyle: 'preserve-3d'
      }}
    >
      <div ref={contentRef}>
        {children}
      </div>
    </div>
  );
}

// Card sub-components
export function CardHeader({ children, className = '' }) {
  return (
    <div className={`p-6 border-b border-gray-100 ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = '' }) {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`p-6 border-t border-gray-100 ${className}`}>
      {children}
    </div>
  );
}