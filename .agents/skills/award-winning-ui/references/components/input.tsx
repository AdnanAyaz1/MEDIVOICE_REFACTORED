// Animated Input Component
// Usage: <AnimatedInput label="Email" type="email" />

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

export function AnimatedInput({
  label,
  type = 'text',
  error,
  disabled = false,
  className = '',
  ...props
}) {
  const inputRef = useRef(null);
  const labelRef = useRef(null);
  const containerRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  
  useEffect(() => {
    const input = inputRef.current;
    const labelEl = labelRef.current;
    const container = containerRef.current;
    
    if (!input || !labelEl) return;
    
    const handleFocus = () => {
      setIsFocused(true);
      gsap.to(labelEl, {
        y: -20,
        scale: 0.8,
        color: "#05275B",
        duration: 0.2,
        ease: "power2.out"
      });
      gsap.to(container, {
        borderColor: "#05275B",
        duration: 0.2
      });
    };
    
    const handleBlur = (e) => {
      setIsFocused(false);
      if (!e.target.value) {
        gsap.to(labelEl, {
          y: 0,
          scale: 1,
          color: "#6B7280",
          duration: 0.2,
          ease: "power2.out"
        });
      }
      gsap.to(container, {
        borderColor: error ? "#EF4444" : "#D1D5DB",
        duration: 0.2
      });
    };
    
    const handleChange = (e) => {
      setHasValue(!!e.target.value);
    };
    
    input.addEventListener('focus', handleFocus);
    input.addEventListener('blur', handleBlur);
    input.addEventListener('change', handleChange);
    
    // Check initial value
    if (input.value) {
      setHasValue(true);
      gsap.set(labelEl, {
        y: -20,
        scale: 0.8,
        color: "#05275B"
      });
    }
    
    return () => {
      input.removeEventListener('focus', handleFocus);
      input.removeEventListener('blur', handleBlur);
      input.removeEventListener('change', handleChange);
    };
  }, [error]);
  
  // Error shake animation
  useEffect(() => {
    if (error && containerRef.current) {
      gsap.fromTo(containerRef.current,
        { x: -5 },
        { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" }
      );
    }
  }, [error]);
  
  return (
    <div className={`relative ${className}`}>
      <div
        ref={containerRef}
        className={`
          relative border rounded-lg overflow-hidden
          transition-colors duration-200
          ${error ? 'border-red-500' : 'border-gray-200'}
          ${isFocused ? 'border-[#05275B]' : ''}
          ${disabled ? 'bg-gray-50' : 'bg-white'}
        `}
      >
        <label
          ref={labelRef}
          className="absolute left-4 top-3 text-gray-500 pointer-events-none origin-left"
          style={{ transformOrigin: 'left' }}
        >
          {label}
        </label>
        <input
          ref={inputRef}
          type={type}
          disabled={disabled}
          className={`
            w-full px-4 pt-6 pb-2 text-gray-900 bg-transparent
            focus:outline-none
            ${disabled ? 'cursor-not-allowed' : ''}
          `}
          {...props}
        />
      </div>
      
      {/* Error message */}
      {error && (
        <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

// Textarea variant
export function AnimatedTextarea({
  label,
  error,
  disabled = false,
  className = '',
  ...props
}) {
  const textareaRef = useRef(null);
  const labelRef = useRef(null);
  const containerRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  
  useEffect(() => {
    const textarea = textareaRef.current;
    const labelEl = labelRef.current;
    const container = containerRef.current;
    
    if (!textarea || !labelEl) return;
    
    const handleFocus = () => {
      setIsFocused(true);
      gsap.to(labelEl, {
        y: -20,
        scale: 0.8,
        color: "#05275B",
        duration: 0.2
      });
      gsap.to(container, {
        borderColor: "#05275B",
        duration: 0.2
      });
    };
    
    const handleBlur = (e) => {
      setIsFocused(false);
      if (!e.target.value) {
        gsap.to(labelEl, {
          y: 0,
          scale: 1,
          color: "#6B7280",
          duration: 0.2
        });
      }
      gsap.to(container, {
        borderColor: error ? "#EF4444" : "#D1D5DB",
        duration: 0.2
      });
    };
    
    textarea.addEventListener('focus', handleFocus);
    textarea.addEventListener('blur', handleBlur);
    
    return () => {
      textarea.removeEventListener('focus', handleFocus);
      textarea.removeEventListener('blur', handleBlur);
    };
  }, [error]);
  
  return (
    <div className={`relative ${className}`}>
      <div
        ref={containerRef}
        className={`
          relative border rounded-lg overflow-hidden
          ${error ? 'border-red-500' : 'border-gray-200'}
          ${isFocused ? 'border-[#05275B]' : ''}
        `}
      >
        <label
          ref={labelRef}
          className="absolute left-4 top-3 text-gray-500 pointer-events-none origin-left"
        >
          {label}
        </label>
        <textarea
          ref={textareaRef}
          disabled={disabled}
          className="w-full px-4 pt-6 pb-2 text-gray-900 bg-transparent focus:outline-none min-h-[120px] resize-none"
          {...props}
        />
      </div>
      
      {error && (
        <p className="mt-2 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}