'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useScroll } from 'motion/react';
import { Vector3, type BufferGeometry } from 'three';
import { BRACO, criarBalanca, criarReflexos } from './modeloBalanca';
import { carregarJustica, criarJustica } from './modeloJustica';

const FOV = 20;
const TAN = Math.tan((FOV * Math.PI) / 360);
const ELEV = 0.17;
// A vaga reservada no layout mede 10,6 unidades de altura, com o alto da estátua a 0,2 do topo.
const VAGA_ALTURA = 10.6;
const VAGA_TOPO = 0.2;
const GIRO_ESTATUA = -0.95;

/** Onde a origem do modelo aparece na tela (px), quantos px vale uma unidade e o giro. */
type Pose = { u: number; x: number; y: number; giro: number };

const suave = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const entre = (a: Pose, b: Pose, t: number): Pose => ({
  u: Math.exp(mix(Math.log(a.u), Math.log(b.u), t)), // zoom de ritmo constante
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  giro: mix(a.giro, b.giro, t),
});

type Props = { calmo: boolean; aoFicarPronta: () => void };

function Modelo({ calmo, aoFicarPronta, partes }: Props & { partes: BufferGeometry[] }) {
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const { scrollY } = useScroll();
  const reflexos = useMemo(() => criarReflexos(gl), [gl]);
  const { tudo, travessao, pratos, descartar } = useMemo(() => criarBalanca(reflexos.texture), [reflexos]);
  const estatua = useMemo(() => criarJustica(partes, reflexos.texture), [partes, reflexos]);
  const avisou = useRef(false);
  const alvo = useMemo(() => new Vector3(), []);

  // travessão: mola amortecida; pratos: pêndulos; giro: segue o ponteiro
  const f = useRef({ ang: 0, vel: 0, alvo: 0, pend: 0, pendVel: 0, giro: 0, giroAlvo: 0, y: -1, tempo: 0 });

  useEffect(() => () => { reflexos.dispose(); descartar(); estatua.descartar(); }, [reflexos, descartar, estatua]);

  useEffect(() => {
    const palco = gl.domElement.closest<HTMLElement>('.palco')!;
    const s = f.current;
    if (!calmo) s.vel = 0.55; // chega oscilando e assenta

    const mover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const x = e.clientX / innerWidth - 0.5;
      s.alvo = -x * (calmo ? 0.1 : 0.2);
      s.giroAlvo = calmo ? 0 : x * 0.7;
      invalidate();
    };
    const sair = () => { s.alvo = 0; s.giroAlvo = 0; invalidate(); };
    const tocar = (e: PointerEvent) => {
      if (calmo || (e.target as Element).closest('a, button')) return;
      s.vel += e.clientX > innerWidth / 2 ? -0.6 : 0.6;
      invalidate();
    };
    palco.addEventListener('pointermove', mover);
    palco.addEventListener('pointerleave', sair);
    palco.addEventListener('pointerdown', tocar);
    const parar = scrollY.on('change', (y) => { if (y < palco.offsetHeight) invalidate(); });
    invalidate();
    return () => {
      palco.removeEventListener('pointermove', mover);
      palco.removeEventListener('pointerleave', sair);
      palco.removeEventListener('pointerdown', tocar);
      parar();
    };
  }, [calmo, gl, invalidate, scrollY]);

  useFrame(({ camera, size: { width: w, height: h } }, delta) => {
    const s = f.current;
    const dt = Math.min(delta, 0.032);
    // a rolagem empurra a balança: quanto mais rápida, mais ela pende; ao parar, oscila até assentar
    const y = scrollY.get();
    const ritmo = s.y < 0 ? 0 : Math.max(-1, Math.min(1, (y - s.y) / dt / 2200)) * (calmo ? 0.3 : 1);
    s.y = y;
    const acel = -11 * (s.ang - s.alvo) - (calmo ? 5 : 1.1) * s.vel + 15 * ritmo;
    s.vel += acel * dt;
    s.ang = Math.max(-0.42, Math.min(0.42, s.ang + s.vel * dt));
    s.pendVel += (-22 * s.pend - 1.3 * s.pendVel - acel * (calmo ? 0 : 0.22) - 13 * ritmo) * dt;
    s.pend += s.pendVel * dt;
    s.giro += (s.giroAlvo - s.giro) * (1 - Math.exp(-5 * dt));

    travessao.rotation.z = s.ang;
    pratos.forEach((p, i) => {
      const lado = i ? 1 : -1;
      p.position.set(lado * BRACO * Math.cos(s.ang), lado * BRACO * Math.sin(s.ang), 0);
      p.rotation.set(0, i ? 0.5 : 0, s.pend);
    });

    // 1. abertura: encaixa na vaga do layout
    const tela = gl.domElement.getBoundingClientRect();
    const vaga = document.querySelector('.vaga')!.getBoundingClientRect();
    const u = vaga.height / VAGA_ALTURA;
    let pose: Pose = { u, x: vaga.left - tela.left + vaga.width / 2, y: vaga.top - tela.top + VAGA_TOPO * u, giro: 0 };
    let naBalanca = false;
    let opacidade = 1;

    if (!calmo) {
      const larga = w > 900;
      const inicio = document.getElementById('inicio')!.offsetHeight;
      const frase = document.querySelector<HTMLElement>('.manifesto')!.offsetHeight;
      const comeco = inicio > h * 1.1 ? 0.45 : 0.18;
      const passo = Math.min(1, Math.max(0, ((y - inicio + h) / h - comeco) / (0.95 - comeco)));
      naBalanca = passo > 0.5;
      opacidade = suave((Math.abs(passo - 0.5) - 0.03) / 0.2);
      // 2. a câmera chega perto do rosto vendado, a luz se apaga e a balança assume
      const rosto: Pose = { u: u * 1.7, x: mix(pose.x, w * 0.5, 0.6), y: h * 0.24, giro: 0.75 };
      // 3. mergulho: o travessão cruza o alto da tela e a coluna desce à direita
      const perto: Pose = larga
        ? { u: h * 0.4, x: w * 0.84, y: h * 0.2, giro: 0.38 }
        : { u: h * 0.17, x: w * 0.62, y: h * 0.2, giro: 0.45 };
      // 4. recuo: a balança inteira, quase de perfil
      const perfil: Pose = larga
        ? { u: h * 0.09, x: w * 0.86, y: h * 0.19, giro: 1.25 }
        : { u: h * 0.036, x: w * 0.5, y: h * 0.16, giro: 0.7 };
      pose = naBalanca
        ? entre(entre({ ...perto, u: perto.u * 0.72, giro: perto.giro - 0.3 }, perto, suave((passo - 0.5) * 2)), perfil, suave((y - inicio * 1.05) / Math.max(1, frase - h * 0.95)))
        : entre(pose, rosto, suave(passo * 2));
    }

    tudo.visible = naBalanca;
    estatua.tudo.visible = !naBalanca;
    gl.domElement.style.opacity = String(opacidade);
    tudo.rotation.y = pose.giro + s.giro;
    // parada, ela gira devagar e o brilho corre pelo bronze
    const vivo = !calmo && !naBalanca;
    if (vivo) s.tempo += dt;
    estatua.mover(
      GIRO_ESTATUA + pose.giro + s.giro * 0.8 + Math.sin(s.tempo * 0.55) * 0.16,
      s.ang + Math.sin(s.tempo * 1.1) * (calmo ? 0 : 0.035),
      s.pend + Math.sin(s.tempo * 1.7) * (calmo ? 0 : 0.03),
      Math.sin(s.tempo * 0.4) * 0.9 + pose.giro,
    );
    const dist = h / pose.u / 2 / TAN;
    const dx = -(pose.x - w / 2) / pose.u;
    const dy = (pose.y - h / 2) / pose.u;
    alvo.set(dx, dy * Math.cos(ELEV), -dy * Math.sin(ELEV));
    camera.position.set(alvo.x, alvo.y + Math.sin(ELEV) * dist, alvo.z + Math.cos(ELEV) * dist);
    camera.lookAt(alvo);

    const energia = Math.abs(s.ang - s.alvo) + Math.abs(s.vel) + Math.abs(s.pend) + Math.abs(s.pendVel) + Math.abs(s.giroAlvo - s.giro);
    if (energia > 0.0015 || (vivo && y < document.getElementById('inicio')!.offsetHeight)) invalidate();
    if (!avisou.current) { avisou.current = true; requestAnimationFrame(aoFicarPronta); }
  });

  return <><primitive object={tudo} dispose={null} /><primitive object={estatua.tudo} dispose={null} /></>;
}

export default function Cena(props: Props) {
  const [partes, setPartes] = useState<BufferGeometry[]>();
  // se o arquivo não vier, a página segue com as imagens paradas
  useEffect(() => { carregarJustica().then(setPartes, () => {}); }, []);
  return (
    <Canvas className="cena" frameloop="demand" dpr={[1, 1.75]} camera={{ fov: FOV, near: 0.5, far: 120 }}>
      <directionalLight position={[-4, 6, 8]} intensity={1.6} />
      {partes && <Modelo {...props} partes={partes} />}
    </Canvas>
  );
}
