'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export function AnimatedHeading({
  text,
  className = '',
  as: Tag = 'h2',
}: AnimatedHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('.reveal-word');
      gsap.fromTo(
        words,
        {
          yPercent: 115,
          opacity: 0,
          rotateX: -35,
        },
        {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  const words = text.split(' ');

  return (
    <Tag ref={containerRef} className={className} style={{ perspective: '600px' }}>
      {words.map((word, index) => (
        <span
          key={index}
          className="inline-block overflow-hidden align-bottom mr-[0.28em] pb-1"
        >
          <span className="reveal-word inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  yOffset?: number;
}

export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.12,
  yOffset = 32,
}: StaggerContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.stagger-item');
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        {
          y: yOffset,
          opacity: 0,
          scale: 0.97,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: staggerDelay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [staggerDelay, yOffset]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}