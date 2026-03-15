'use client';

import React, { memo, useCallback, useEffect, useRef } from 'react';

interface GlowingEffectProps {
  blur?: number;
  spread?: number;
  proximity?: number;
  inactiveZone?: number;
  movementDuration?: number;
  borderWidth?: number;
  glow?: boolean;
  variant?: 'default' | 'light';
  disabled?: boolean;
}

const GlowingEffect = memo(
  ({
    blur = 10,
    spread = 30,
    proximity = 120,
    inactiveZone = 0.55,
    movementDuration = 1.6,
    borderWidth = 1,
    glow = true,
    variant = 'default',
    disabled = true,
  }: GlowingEffectProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const pointerRef = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef<number>();

    const handleMouseMove = useCallback(
      (e: MouseEvent) => {
        if (disabled || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      },
      [disabled]
    );

    const handleMouseLeave = useCallback(() => {
      if (disabled || !containerRef.current) return;

      pointerRef.current = { x: 0, y: 0 };
    }, [disabled]);

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, [handleMouseMove, handleMouseLeave]);

    useEffect(() => {
      if (disabled || !containerRef.current) return;

      const container = containerRef.current;
      const glowElement = container.querySelector('[data-glow]') as HTMLElement;

      if (!glowElement) return;

      const animate = () => {
        const { x, y } = pointerRef.current;
        const rect = container.getBoundingClientRect();

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const distX = x - centerX;
        const distY = y - centerY;
        const distance = Math.sqrt(distX * distX + distY * distY);

        const isNear = distance < proximity;
        const isInInactiveZone =
          distance < rect.width * inactiveZone && distance < rect.height * inactiveZone;

        if (!isNear || isInInactiveZone) {
          glowElement.style.opacity = '0';
        } else {
          const angle = Math.atan2(distY, distX);
          const offsetX = Math.cos(angle) * (proximity - distance);
          const offsetY = Math.sin(angle) * (proximity - distance);

          glowElement.style.opacity = '1';
          glowElement.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        }

        animationFrameRef.current = requestAnimationFrame(animate);
      };

      animationFrameRef.current = requestAnimationFrame(animate);

      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }, [disabled, proximity, inactiveZone]);

    const glowColor = variant === 'light' ? '#fef3c7' : '#0ea5e9';

    return (
      <div
        ref={containerRef}
        className="relative h-full w-full"
        style={{
          perspective: '1000px',
        }}
      >
        <div
          data-glow
          className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity"
          style={{
            opacity: 0,
            transitionDuration: `${movementDuration}s`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: `${spread * 2}px`,
              height: `${spread * 2}px`,
              background: glow
                ? `radial-gradient(circle, ${glowColor}40, transparent 70%)`
                : `radial-gradient(circle, ${glowColor}20, transparent 70%)`,
              filter: `blur(${blur}px)`,
              borderWidth: `${borderWidth}px`,
              borderColor: glowColor,
              borderStyle: 'solid',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    );
  }
);

GlowingEffect.displayName = 'GlowingEffect';

export { GlowingEffect };
