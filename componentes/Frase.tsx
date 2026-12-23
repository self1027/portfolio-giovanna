'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import detalhe from '@/fotos/detalhe.webp';

function Palavra({ children, progresso, de, ate }: { children: string; progresso: MotionValue<number>; de: number; ate: number }) {
  const opacity = useTransform(progresso, [de, ate], [0.24, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>;
}

/** A seção fica presa na tela enquanto a frase acende, palavra por palavra. */
export default function Frase({ texto, children }: { texto: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.45', 'end end'] });
  const palavras = texto.split(' ');
  const passo = 0.86 / palavras.length;
  return (
    <section className="manifesto" ref={ref} aria-label="Apresentação">
      <div className="preso">
        <Image className="still" src={detalhe} alt="" sizes="100vw" />
        <p className="frase">
          {palavras.map((p, i) => (
            <Palavra key={i} progresso={scrollYProgress} de={i * passo} ate={(i + 2) * passo}>{p}</Palavra>
          ))}
        </p>
        {children}
      </div>
    </section>
  );
}
