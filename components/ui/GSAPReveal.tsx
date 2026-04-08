'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type RevealType = 'left' | 'right' | 'center' | 'card' | 'image' | 'button';

interface GSAPRevealProps {
  children: React.ReactNode;
  type?: RevealType;
  delay?: number;
  duration?: number;
  stagger?: number;
  className?: string;
  triggerOnce?: boolean;
}

export default function GSAPReveal({
  children,
  type = 'center',
  delay = 0,
  duration = 0.8,
  stagger = 0,
  className = '',
  triggerOnce = true,
}: GSAPRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)"
    }, (context) => {
      // @ts-ignore
      const { isMobile } = context.conditions;
      
      let initX = 0;
      let initY = 0;
      let initScale = 1;
      let initOpacity = 0.8;

      // Define presets based on instructions
      switch (type) {
        case 'left':
          initX = isMobile ? -40 : -80;
          break;
        case 'right':
          initX = isMobile ? 40 : 80;
          break;
        case 'center':
          initY = 40;
          break;
        case 'card':
          initY = 40;
          break;
        case 'image':
          initScale = 0.95;
          initX = type === 'image' ? (isMobile ? -40 : -80) : 0; // Images slide from left by default per rules
          break;
        case 'button':
          initY = 10;
          break;
      }

      // Determine starting values
      const initialStore = {
        opacity: initOpacity,
        x: initX,
        y: initY,
        scale: initScale,
      };

      gsap.fromTo(
        el,
        initialStore,
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: duration,
          delay: delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: triggerOnce ? 'play none none none' : 'play none none reverse',
          },
          stagger: stagger,
        }
      );
    });

    return () => mm.revert();
  }, [type, delay, duration, stagger, triggerOnce]);

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform, opacity' }}>
      {children}
    </div>
  );
}
