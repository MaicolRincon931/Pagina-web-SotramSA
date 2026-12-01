import { useState, useEffect, type RefObject } from 'react';

/**
 * Hook personalizado que detecta cuando un elemento es visible en el viewport
 * @param ref - Referencia al elemento que queremos observar
 * @param threshold - Porcentaje del elemento que debe ser visible (0-1)
 * @param rootMargin - Margen alrededor del viewport
 * @returns boolean - true cuando el elemento es visible
 */
export function useInView(
  ref: RefObject<HTMLElement | null>,
  threshold: number = 0.1,
  rootMargin: string = '0px'
): boolean {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Actualiza el estado cuando la visibilidad cambia
        setIntersecting(entry.isIntersecting);
      },
      {
        rootMargin,
        threshold,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, threshold, rootMargin]);

  return isIntersecting;
}