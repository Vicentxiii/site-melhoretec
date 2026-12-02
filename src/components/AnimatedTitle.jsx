import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function AnimatedTitle({ lines, className = '' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const linhas = el.querySelectorAll('.line');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        linhas,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.11,
          delay: 0.08,
          clearProps: 'opacity,transform'
        }
      );
    }, el);

    /* Se o navegador suspender os frames, o título ainda termina visível */
    const seguranca = window.setTimeout(() => {
      gsap.set(linhas, { opacity: 1, y: 0, clearProps: 'opacity,transform' });
    }, 2500);

    return () => { window.clearTimeout(seguranca); ctx.revert(); };
  }, [lines]);

  return (
    <h1 ref={ref} className={`anim-lines ${className}`.trim()} aria-label={lines.join(' ')}>
      {lines.map((line, i) => <span className="line" key={`${line}-${i}`} aria-hidden="true">{line}</span>)}
    </h1>
  );
}
