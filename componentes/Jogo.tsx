'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { categorias, pecas } from '@/conteudo';

const saida = [0.22, 1, 0.36, 1] as const;

export default function Jogo() {
  const [atual, setAtual] = useState(0);
  const [erradas, setErradas] = useState<string[]>([]);
  const [certa, setCerta] = useState(false);
  const papel = useRef<HTMLDivElement>(null);
  const comecou = useRef(false);

  const peca = pecas.at(atual) ?? null;
  const fim = atual === pecas.length;

  // leva o foco para a peça nova, para quem usa teclado ou leitor de tela
  useEffect(() => {
    if (comecou.current) papel.current?.focus({ preventScroll: true });
  }, [atual]);

  const ir = (i: number) => {
    comecou.current = true;
    setAtual(i);
    setErradas([]);
    setCerta(false);
  };
  const escolher = (c: string) => {
    if (!peca || certa || erradas.includes(c)) return;
    if (c === peca.classe) setCerta(true);
    else setErradas([...erradas, c]);
  };

  const recado = !peca || fim ? ''
    : certa ? `Certo: ${peca.classe.toLowerCase()}.`
    : erradas.length ? `Não é ${erradas.at(-1)!.toLowerCase()}. Tente outra categoria.`
    : `Peça ${atual + 1} de ${pecas.length}`;

  return (
    <div className="mesa">
      <div className={`pilha resta-${Math.min(2, pecas.length - atual)}`}>
        <AnimatePresence initial={false}>
          <motion.div
            key={atual}
            ref={papel}
            className="peca"
            tabIndex={-1}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -70, rotate: -4 }}
            transition={{ duration: 0.45, ease: saida }}
          >
            {peca && !fim ? (
              <>
                <p>{peca.trecho}</p>
                {certa && (
                  <motion.p className="explica" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: saida }}>
                    <strong>{peca.classe}.</strong> {peca.explica}
                  </motion.p>
                )}
              </>
            ) : (
              <>
                <p>Quatro peças classificadas. O Supremo criou um sistema de inteligência artificial para esse tipo de trabalho, e ele foi o tema do meu TCC.</p>
                <div className="acoes">
                  <a className="botao" href="#tcc">Ler sobre o TCC</a>
                  <button className="botao claro" type="button" onClick={() => ir(0)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
                    Recomeçar
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={fim ? 'controles fora' : 'controles'}>
        <div className="opcoes" role="group" aria-label="Categoria da peça">
          {categorias.map((c) => {
            const escolhida = certa && c === peca?.classe;
            return (
              <button
                key={c}
                type="button"
                className={escolhida ? 'escolhida' : undefined}
                aria-disabled={certa || erradas.includes(c) || undefined}
                onClick={() => escolher(c)}
              >
                {c}
              </button>
            );
          })}
        </div>
        <div className="retorno">
          <p role="status">{recado}</p>
          {certa && (
            <button className="botao" type="button" onClick={() => ir(atual + 1)}>
              {atual === pecas.length - 1 ? 'Concluir' : 'Próxima peça'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
