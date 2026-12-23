'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';

const Cena = dynamic(() => import('./Cena'), { ssr: false });

/**
 * Abertura e frase dividem a mesma cena 3D: a estátua no topo e, quando escurece, a balança atrás da frase.
 * Sem WebGL ficam as imagens paradas; com movimento reduzido a cena não sai da abertura.
 */
export default function Palco({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const calmo = useReducedMotion();
  const [estado, setEstado] = useState<'imagem' | 'carregando' | 'pronta'>('imagem');

  useEffect(() => {
    if (document.createElement('canvas').getContext('webgl2')) setEstado('carregando');
    // sem o filme, a cena ocupa só a altura da abertura
    const palco = ref.current!;
    const medida = new ResizeObserver(([e]) => palco.style.setProperty('--alto', `${(e.target as HTMLElement).offsetHeight}px`));
    medida.observe(document.getElementById('inicio')!);
    return () => medida.disconnect();
  }, []);

  // a saída da abertura: os textos somem antes de o fundo escurecer
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => {
    const palco = ref.current!;
    if (y > palco.offsetHeight) return;
    const altura = document.getElementById('inicio')!.offsetHeight;
    const p = (y - altura + innerHeight) / innerHeight;
    const longa = altura > innerHeight * 1.1 ? 0.28 : 0; // no celular os textos ainda estão sendo lidos
    const faixa = (de: number, ate: number) => String(Math.min(1, Math.max(0, (p - de) / (ate - de))));
    palco.style.setProperty('--saida-textos', faixa(0.08 + longa, 0.32 + longa));
    palco.style.setProperty('--anoitece', faixa(0.25 + longa, 0.7 + longa / 2));
  });

  const pronta = estado === 'pronta';
  return (
    <div ref={ref} className={`palco${pronta ? ' viva' : ''}${pronta && !calmo ? ' filme' : ''}`}>
      <div className="fundo" aria-hidden="true">
        <div className="tela">
          <div className="noite" />
        </div>
      </div>
      {/* camada à parte: a estátua passa na frente do nome, e o nome na frente do fundo */}
      <div className="fundo frente" aria-hidden="true">
        <div className="tela">
          {estado !== 'imagem' && <Cena calmo={!!calmo} aoFicarPronta={() => setEstado('pronta')} />}
        </div>
      </div>
      {children}
    </div>
  );
}
