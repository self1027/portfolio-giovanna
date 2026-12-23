'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const itens = [
  ['rotina', 'Rotina'],
  ['experiencia', 'Experiência'],
  ['tcc', 'TCC'],
  ['formacao', 'Formação'],
];

export default function Topo() {
  const [atual, setAtual] = useState('');
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    // a seção que cruza a linha a 40% da tela é a atual
    const vigia = new IntersectionObserver(
      (es) => es.forEach((e) => setAtual((a) => (e.isIntersecting ? e.target.id : a === e.target.id ? '' : a))),
      { rootMargin: '-40% 0px -60% 0px' },
    );
    itens.forEach(([id]) => vigia.observe(document.getElementById(id)!));
    return () => vigia.disconnect();
  }, []);

  return (
    <header className={aberto ? 'topo aberto' : 'topo'} onKeyDown={(e) => { if (e.key === 'Escape') setAberto(false); }}>
      <button className="menu" type="button" data-js aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
        {aberto ? 'Fechar' : 'Menu'}
      </button>
      <nav id="menu" aria-label="Principal">
        {itens.map(([id, nome]) => (
          <a key={id} href={`#${id}`} aria-current={atual === id ? 'true' : undefined} onClick={() => setAberto(false)}>
            {atual === id && (
              <motion.span className="pilula" layoutId="pilula" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />
            )}
            <span>{nome}</span>
          </a>
        ))}
      </nav>
      <a className="marca" href="#inicio">Giovanna Fernandes</a>
      <a className="botao escuro" href="#contato">Contato</a>
    </header>
  );
}
