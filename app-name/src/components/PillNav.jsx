import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

export default function PillNav({
  items = [],
  activeHref = '',
  className = '',
  ease = 'power2.easeOut',
  baseColor = '#000000',
  pillColor = '#ffffff',
  hoveredPillTextColor = '#000000',
  pillTextColor = '#ffffff'
}) {
  const circleRefs = useRef([]);
  const activeTweenRefs = useRef([]);

  const handleEnter = i => {
    const circle = circleRefs.current[i];
    if (!circle) return;

    activeTweenRefs.current[i]?.kill();

    activeTweenRefs.current[i] = gsap.to(circle, {
      scale: 1,
      duration: 0.6,
      ease,
      overwrite: 'auto'
    });
  };

  const handleLeave = i => {
    const circle = circleRefs.current[i];
    if (!circle) return;

    activeTweenRefs.current[i]?.kill();

    activeTweenRefs.current[i] = gsap.to(circle, {
      scale: 0,
      duration: 0.6,
      ease,
      overwrite: 'auto'
    });
  };

  useEffect(() => {
    // Ustaw początkowy stan kółek
    circleRefs.current.forEach(circle => {
      if (circle) {
        gsap.set(circle, { scale: 0 });
      }
    });
  }, []);

  return (
    <div className="flex justify-center">
      <nav
        className={`flex items-center bg-black/20 backdrop-blur-sm rounded-full px-2 py-2 ${className}`}
        style={{
          background: baseColor === 'transparent' ? 'rgba(0,0,0,0.2)' : baseColor
        }}>
        <ul className="flex items-center gap-1">
          {items.map((item, i) => {
            const isActive = activeHref === item.href;

            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="relative px-6 py-3 rounded-full text-sm font-medium transition-colors duration-200 overflow-hidden"
                  style={{
                    color: pillTextColor,
                    zIndex: 2
                  }}
                  onMouseEnter={() => handleEnter(i)}
                  onMouseLeave={() => handleLeave(i)}>
                  
                  {/* Animowane tło hover */}
                  <span
                    ref={el => (circleRefs.current[i] = el)}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'rgba(255,255,255,0.2)',
                      zIndex: -1
                    }}
                  />
                  
                  {/* Tekst */}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
