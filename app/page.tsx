import Image from 'next/image';
import Link from 'next/link';
import Abertura from '@/componentes/Abertura';
import FotoTcc from '@/componentes/FotoTcc';
import Frase from '@/componentes/Frase';
import Jogo from '@/componentes/Jogo';
import Palco from '@/componentes/Palco';
import Percurso from '@/componentes/Percurso';
import Surge, { Traco } from '@/componentes/Surge';
import Topo from '@/componentes/Topo';
import { areas, campos, certificados, contato, experiencia, frase, rotina } from '@/conteudo';
import prato from '@/fotos/prato.webp';

export default function Pagina() {
  return (
    <>
      <a className="pular" href="#rotina">Ir para o conteúdo</a>
      <Topo />

      <main>
        <Palco>
          <Abertura />
          <Frase texto={frase}>
            <dl className="campos">
              {campos.map(([nome, valor]) => (
                <div key={nome}><dt>{nome}</dt><dd>{valor}</dd></div>
              ))}
            </dl>
          </Frase>
        </Palco>

        <section className="rotina" id="rotina">
          <Surge como="h2">O que já faço na rotina jurídica</Surge>
          <dl>
            {rotina.map((r) => (
              <Surge key={r.titulo} className="tarefa">
                <dt>{r.titulo}</dt>
                <dd>{r.texto}</dd>
                <dd className="icone" aria-hidden="true"><Traco caminhos={r.icone} /></dd>
              </Surge>
            ))}
          </dl>
        </section>

        <section className="experiencia" id="experiencia">
          <Percurso anos={experiencia.map((e) => e.ano)} titulo={<Surge como="h2">Experiência</Surge>}>
            {experiencia.map((e) => (
              <Surge como="article" key={e.onde}>
                <header>
                  <h3>{e.onde}</h3>
                  <p>{e.funcao}</p> <p className="periodo">{e.periodo}</p>
                </header>
                <ul>{e.feitos.map((f) => <li key={f}>{f}</li>)}</ul>
              </Surge>
            ))}
          </Percurso>
        </section>

        <section className="classificar" id="classificar">
          <Surge className="texto">
            <h2>Que peça é esta?</h2>
            <p>Na digitalização dos autos, cada peça precisa entrar na categoria certa. Tente com quatro trechos fictícios.</p>
          </Surge>
          <Jogo />
        </section>

        <section className="tcc" id="tcc">
          <FotoTcc />
          <div className="tese">
            <Surge como="h2">Se a máquina separa as peças, quem confere?</Surge>
            <Surge como="p" ordem={1}>
              O Victor é a ferramenta de inteligência artificial do Supremo Tribunal Federal criada para apoiar a triagem de
              recursos. Meu TCC pergunta o que precisa ser transparente quando um sistema assim entra no processo judicial.
            </Surge>
            <Surge como="p" ordem={2}>
              <cite>Sistema Victor no STF: desafios de transparência no uso da inteligência artificial no processo judicial</cite>{' '}
              Apresentado em 1º de dezembro de 2026 e aprovado com nota máxima.
            </Surge>
            <Surge como="ul" ordem={3} aria-label="Temas da pesquisa">
              <li>Transparência algorítmica</li>
              <li>Critérios de classificação</li>
              <li>Supervisão humana</li>
            </Surge>
          </div>
        </section>

        <section className="formacao" id="formacao">
          <Surge como="h2">Formação</Surge>
          <Surge className="curso">
            <h3>Bacharelado em Direito</h3>
            <p>UniToledo Wyden, Araçatuba<br />2022 a 2026</p>
          </Surge>
          <Surge ordem={1}>
            <h3>Áreas de estudo e prática</h3>
            <ul>{areas.map((a) => <li key={a}>{a}</li>)}</ul>
          </Surge>
          <Surge ordem={2}>
            <h3>Certificados</h3>
            <ul>{certificados.map((c) => <li key={c}>{c}</li>)}</ul>
          </Surge>
          <Surge ordem={1}>
            <h3>Idioma</h3>
            <p>Inglês, básico a intermediário</p>
          </Surge>
          <Surge ordem={2}>
            <h3>Congresso</h3>
            <p>
              Em dezembro de 2026, viajei de Castilho ao Guarujá para o II Congresso da Jovem Advocacia da OAB Guarujá. Assisti a
              palestras sobre reforma tributária, games e eSports e audiência trabalhista.
            </p>
          </Surge>
        </section>
      </main>

      <footer className="contato" id="contato">
        <Image className="prato" src={prato} alt="" sizes="(max-width: 900px) 120vw, 60vw" />
        <Surge como="h2">Tem uma vaga no jurídico? Vamos conversar.</Surge>
        <Surge como="p" ordem={1}><a href={`mailto:${contato.email}`}>{contato.email}</a></Surge>
        <Surge como="p" ordem={2}><a href={contato.linkedin}>linkedin.com/in/giovanna-fernandess</a></Surge>
        <ul className="rodape">
          <li>Site por <a href="https://www.murilod.dev/">Murilo Dias</a></li>
          <li><Link href="/creditos">Créditos</Link></li>
        </ul>
      </footer>
    </>
  );
}
