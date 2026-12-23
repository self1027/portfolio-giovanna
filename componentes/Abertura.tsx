'use client';
import Image from 'next/image';
import { contato, resumo } from '@/conteudo';
import cartaz from '@/fotos/justica.webp';
import retrato from '@/fotos/giovanna.webp';
import Trajetoria from './Trajetoria';

export default function Abertura() {
  return (
    <section className="abertura" id="inicio">
      <h1>
        <span className="linha"><span>Giovanna</span></span> <span className="linha"><span>Fernandes</span></span>
      </h1>
      <p className="cargo">Auxiliar jurídica</p>

      <div className="chamada">
        <p className="resumo">{resumo}</p>
        <div className="acoes">
          <a className="botao" href={`mailto:${contato.email}`}>
            Enviar e-mail
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </a>
          <button className="botao claro" type="button" data-js onClick={() => window.print()}>Imprimir currículo</button>
        </div>
      </div>

      <div className="vaga" aria-hidden="true">
        <Image src={cartaz} alt="" sizes="(max-width: 1100px) 110vw, 70vw" preload />
      </div>

      <a className="destaque" href="#tcc">
        <Image src={retrato} alt="Giovanna sorri enquanto fala, de óculos e blusa preta." sizes="200px" preload />
        <span><strong>TCC com nota máxima</strong> <span>Inteligência artificial no STF</span> <em>Ver o TCC</em></span>
      </a>

      <Trajetoria />
    </section>
  );
}
