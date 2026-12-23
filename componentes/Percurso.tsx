'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';

/** Ao lado dos estágios, o ano do que está sendo lido fica preso na tela e troca com a rolagem. */
export default function Percurso({ anos, titulo, children }: { anos: string[]; titulo: React.ReactNode; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.55', 'end 0.55'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const artigos = [...ref.current!.querySelectorAll('article')];
    // vale o último estágio cujo título já subiu até a altura do ano, mesmo quando a página salta
    const ler = () => setAtual(Math.max(0, artigos.filter((a) => a.getBoundingClientRect().top < innerHeight * 0.72).length - 1));
    ler();
    addEventListener('scroll', ler, { passive: true });
    return () => removeEventListener('scroll', ler);
  }, []);

  return (
    <>
      <div className="lateral">
        {titulo}
        <p className="ano" aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={atual}
              initial={{ y: '70%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-70%', opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {anos[atual]}
            </motion.span>
          </AnimatePresence>
        </p>
      </div>
      <div className="percurso" ref={ref}>
        <motion.span className="feito" style={{ scaleY }} aria-hidden="true" />
        {children}
      </div>
    </>
  );
}
