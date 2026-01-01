import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  animation?: 'fade-up' | 'slide-left' | 'slide-right' | 'zoom-in' | 'rotate-up' | 'blur-in';
  delay?: number;
  style?: CSSProperties;
  className?: string;
}

export const ScrollReveal = ({ 
  children, 
  animation = 'fade-up', 
  delay = 0,
  style,
  className 
}: ScrollRevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const getAnimationStyles = (): CSSProperties => {
    const baseTransition = `all 1s cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}s`;
    
    if (!isVisible) {
      switch (animation) {
        case 'fade-up':
          return { opacity: 0, transform: 'translateY(60px)', transition: baseTransition };
        case 'slide-left':
          return { opacity: 0, transform: 'translateX(-80px)', transition: baseTransition };
        case 'slide-right':
          return { opacity: 0, transform: 'translateX(80px)', transition: baseTransition };
        case 'zoom-in':
          return { opacity: 0, transform: 'scale(0.9) translateY(30px)', transition: baseTransition };
        case 'rotate-up':
          return { opacity: 0, transform: 'translateY(60px) rotate(3deg)', transformOrigin: 'center bottom', transition: baseTransition };
        case 'blur-in':
          return { opacity: 0, filter: 'blur(20px)', transform: 'scale(1.1)', transition: baseTransition };
        default:
          return { opacity: 0, transition: baseTransition };
      }
    }

    return { 
      opacity: 1, 
      transform: 'none', 
      filter: 'none',
      transition: baseTransition 
    };
  };

  return (
    <div ref={ref} style={{ ...style, ...getAnimationStyles() }} className={className}>
      {children}
    </div>
  );
};
