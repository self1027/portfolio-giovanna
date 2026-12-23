'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import foto from '@/fotos/tcc.webp';

export default function FotoTcc() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);
  return (
    // quem observa a tela é o bloco de fora: recortado por inteiro, o de dentro nunca contaria como visível
    <motion.div className="moldura" ref={ref} initial="oculta" whileInView="visivel" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        className="foto"
        variants={{ oculta: { opacity: 0, y: 70 }, visivel: { opacity: 1, y: 0 } }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div style={{ y }}>
          <Image
            src={foto}
            alt="Giovanna segura o TCC encadernado, com o título sobre o Sistema Victor na capa."
            sizes="(max-width: 900px) 100vw, 45vw"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
