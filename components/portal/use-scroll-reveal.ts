import { useEffect, useRef } from 'react';

export function useScrollReveal() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    root.current.querySelectorAll('.section h2, .cards article, .steps article, .preview, .privacy, .faq, .release').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return root;
}
