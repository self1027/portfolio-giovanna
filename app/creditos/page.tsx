import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import estatua from '@/fotos/justica.webp';

const title = 'Créditos | Giovanna Fernandes';
export const metadata: Metadata = { title, description: 'Quem fez o site e a estátua da Justiça.', openGraph: { title } };

export default function Creditos() {
  return (
    <main className="creditos">
      <h1><span className="linha"><span>Créditos</span></span></h1>
      <Image className="estatua" src={estatua} alt="Estátua da Justiça em bronze, vendada, com a balança e a espada." sizes="(max-width: 900px) 100vw, 60vw" preload />
      <div className="autores">
        <section>
          <h2><a href="https://www.murilod.dev/">Murilo Dias</a></h2>
          <p>Desenvolveu este site.</p>
        </section>
        <section>
          <h2><a href="https://www.thingiverse.com/thing:4915843">jimjimjimmyjim</a></h2>
          <p>
            Criou a estátua original, “old lady justice”, publicada no Thingiverse com a
            licença <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br">Creative Commons Atribuição (CC BY)</a>. Aqui ela
            foi alterada: ganhou acabamento em bronze e uma balança que se move.
          </p>
        </section>
        <Link className="botao" href="/">Voltar ao site</Link>
      </div>
    </main>
  );
}
