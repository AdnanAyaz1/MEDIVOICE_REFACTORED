// Animated Navigation Component
// Usage: <AnimatedNav items={navItems} />

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

export function AnimatedNav({ 
  items = [], 
  logo = null,
  cta = null,
  className = '' 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const mobileMenuRef = useRef(null);
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Animate mobile menu
  useEffect(() => {
    if (!mobileMenuRef.current) return;
    
    if (isOpen) {
      gsap.fromTo(mobileMenuRef.current,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.3, ease: "power2.out" }
      );
      
      // Stagger menu items
      const menuItems = mobileMenuRef.current.querySelectorAll('a');
      gsap.fromTo(menuItems,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.05, duration: 0.3, ease: "power2.out" }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut"
      });
    }
  }, [isOpen]);
  
  // Animate nav on scroll
  useEffect(() => {
    if (!navRef.current) return;
    
    gsap.to(navRef.current, {
      backgroundColor: scrolled ? "rgba(255, 255, 255, 0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(10px)" : "none",
      boxShadow: scrolled ? "0 4px 20px rgba(0, 0, 0, 0.05)" : "none",
      duration: 0.3
    });
  }, [scrolled]);
  
  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          {logo && (
            <div className="flex-shrink-0">
              {logo}
            </div>
          )}
          
          {/* Desktop menu */}
          <div ref={menuRef} className="hidden md:flex items-center space-x-8">
            {items.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-gray-600 hover:text-[#05275B] transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#05275B] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          
          {/* CTA button */}
          {cta && (
            <div className="hidden md:block">
              {cta}
            </div>
          )}
          
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-gray-600 transform transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-full h-0.5 bg-gray-600 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-gray-600 transform transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div
        ref={mobileMenuRef}
        className="md:hidden overflow-hidden"
        style={{ height: 0, opacity: 0 }}
      >
        <div className="px-6 py-4 space-y-4 bg-white/95 backdrop-blur-lg">
          {items.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="block text-gray-600 hover:text-[#05275B] transition-colors duration-200"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          {cta && (
            <div className="pt-4">
              {cta}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

// Nav item type: { label: string, href: string }