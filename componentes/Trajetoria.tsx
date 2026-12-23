'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { trajetoria } from '@/conteudo';

const fim = Math.max(...trajetoria.map((t) => t.inicio + t.meses));
const total = trajetoria.reduce((s, t) => s + t.meses, 0);
const anos = Math.floor(total / 12);
const pct = (meses: number) => `${(meses / fim) * 100}%`;
const marcos = [['2024', 0], ['2025', 11], ['2026', 23]] as const;
const nomes = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
/** O mês 0 da linha do tempo é fevereiro de 2024. */
const nomeDoMes = (m: number) => `${nomes[(m + 1) % 12]} ${2024 + Math.floor((m + 1) / 12)}`;

/** Cada barra é uma régua: ocupa os meses em que a experiência aconteceu, um traço por mês. */
export default function Trajetoria() {
  const [ativo, setAtivo] = useState(trajetoria.length - 1);
  const [mes, setMes] = useState<number | null>(null);
  return (
    <div className="trajetoria">
      <h2><strong>{anos} anos e {total % 12} meses</strong> de experiência jurídica</h2>
      <div
        className="grafico"
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return;
          const r = e.currentTarget.getBoundingClientRect();
          setMes(Math.min(fim - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * fim))));
        }}
        onPointerLeave={() => setMes(null)}
      >
        {marcos.map(([ano, mes]) => (
          <span key={ano} className="marco" style={{ '--x': pct(mes) } as React.CSSProperties} aria-hidden="true">{ano}</span>
        ))}
        {trajetoria.map((t, i) => (
          <button
            key={t.onde}
            type="button"
            className={i === ativo ? 'ativo' : undefined}
            aria-pressed={i === ativo}
            onPointerEnter={() => setAtivo(i)}
            onFocus={() => setAtivo(i)}
            onClick={() => setAtivo(i)}
          >
            <span>{t.onde}</span>{' '}
            <span className="trilho" style={{ '--x': pct(t.inicio), '--l': pct(t.meses), '--n': t.meses } as React.CSSProperties}>
              <span className="barra">{t.meses > 5 && `${t.meses} meses`}</span>
              {t.meses <= 5 && <span className="fora">{t.meses} meses</span>}
            </span>
          </button>
        ))}
        {mes !== null && <span className="cursor" style={{ '--x': pct(mes + 0.5) } as React.CSSProperties} aria-hidden="true"><b>{nomeDoMes(mes)}</b></span>}
      </div>
      <p className="info" role="status">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={ativo}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {trajetoria[ativo].info}
          </motion.span>
        </AnimatePresence>
      </p>
    </div>
  );
}
