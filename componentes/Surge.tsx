'use client';
import { motion, type HTMLMotionProps, type Variants } from 'motion/react';

const saida = [0.22, 1, 0.36, 1] as const;

const bloco: Variants = {
  oculto: { opacity: 0, y: 28 },
  visivel: (ordem: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: ordem * 0.08, ease: saida },
  }),
};
const linha: Variants = {
  oculto: { pathLength: 0 },
  visivel: (ordem: number) => ({ pathLength: 1, transition: { duration: 1.2, delay: 0.3 + ordem * 0.12, ease: saida } }),
};

type Props = HTMLMotionProps<'div'> & { como?: 'div' | 'h2' | 'p' | 'ul' | 'article'; ordem?: number };

/** Bloco que sobe e aparece uma vez, quando entra na tela. */
export default function Surge({ como = 'div', ordem = 0, ...resto }: Props) {
  const Tag = motion[como] as typeof motion.div;
  return (
    <Tag
      variants={bloco}
      custom={ordem}
      initial="oculto"
      whileInView="visivel"
      viewport={{ once: true, margin: '0px 0px -4% 0px' }}
      {...resto}
    />
  );
}

/** Ícone desenhado a traço; segue a entrada do Surge em que está. */
export function Traco({ caminhos }: { caminhos: string[] }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {caminhos.map((d, i) => <motion.path key={d} d={d} variants={linha} custom={i} />)}
    </svg>
  );
}
