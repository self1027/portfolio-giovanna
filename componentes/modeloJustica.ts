import * as T from 'three';
import { criarPrato, criarSombra } from './modeloBalanca';

// O arquivo está em milímetros, com 199,55 de altura; na cena a estátua tem perto de 10 unidades.
const ESCALA = 0.05;
const TOPO = 199.55;
const HASTE = new T.Vector3(27.6, 172, 10.2);
const GANCHO = { x: 21.2, y: -29.5 };

/** Lê public/justica.bin: posições em diferenças, sombra das dobras e índices, por partes. */
export async function carregarJustica() {
  const r = await fetch('/justica.bin');
  if (!r.ok || !r.body) throw new Error('Estátua indisponível');
  const b = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const dv = new DataView(b.buffer);
  let o = 0;
  const plano = (n: number) => {
    const a = Uint16Array.from({ length: n }, (_, i) => b[o + i] | (b[o + n + i] << 8));
    o += n * 2;
    return a;
  };
  return [0, 1].map(() => {
    const nv = dv.getUint32(o, true);
    const nt = dv.getUint32(o + 4, true);
    o += 8;
    const pos = new Float32Array(nv * 3);
    for (let k = 0; k < 3; k++) {
      let soma = 0;
      plano(nv).forEach((d, i) => { soma += (d >>> 1) ^ -(d & 1); pos[i * 3 + k] = soma * 0.0125; });
    }
    const cor = new Float32Array(nv * 3);
    for (let i = 0; i < nv; i++) cor.fill(0.1 + 0.9 * (b[o + i] / 255) ** 1.5, i * 3, i * 3 + 3);
    o += nv;
    let vistos = 0;
    const indices = plano(nt * 3).map((c) => (c ? vistos - c : vistos++));
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setAttribute('color', new T.BufferAttribute(cor, 3));
    g.setIndex(new T.BufferAttribute(indices, 1));
    g.computeVertexNormals();
    return g;
  });
}

/** Justiça de olhos vendados; o travessão gira na haste e os pratos pendem dele. */
export function criarJustica([corpoGeo, travessaoGeo]: T.BufferGeometry[], envMap: T.Texture) {
  const base = { color: 0xb87a55, metalness: 1, roughness: 0.34, envMap, side: T.DoubleSide };
  const bronze = new T.MeshStandardMaterial({ ...base, vertexColors: true });
  const liso = new T.MeshStandardMaterial({ ...base, color: 0x9a6243 });

  const corpo = new T.Group();
  corpo.scale.setScalar(ESCALA);
  const figura = new T.Group();
  figura.position.set(-36, -TOPO, 62);
  const peca = new T.Mesh(travessaoGeo, bronze);
  peca.position.copy(HASTE).negate();
  const travessao = new T.Group();
  travessao.position.copy(HASTE);
  travessao.add(peca);
  const pratos = [0, 1].map(() => {
    const p = criarPrato(liso, 6);
    p.scale.setScalar(7.4);
    return p;
  });
  figura.add(new T.Mesh(corpoGeo, bronze), travessao, ...pratos);
  corpo.add(figura);

  const tudo = new T.Group();
  tudo.add(corpo, criarSombra(-TOPO * ESCALA - 0.01, 7));

  /** `giro` vira o corpo; o travessão compensa e fica de frente para quem vê. */
  const mover = (giro: number, ang: number, pend: number, brilho: number) => {
    bronze.envMapRotation.y = liso.envMapRotation.y = brilho;
    corpo.rotation.y = giro;
    travessao.rotation.set(0, -giro * 0.8, ang, 'YXZ');
    pratos.forEach((p, i) => {
      p.position.set(i ? GANCHO.x : -GANCHO.x, GANCHO.y, 0).applyEuler(travessao.rotation).add(HASTE);
      p.rotation.set(0, i * 0.5 - giro * 0.8, pend, 'YXZ');
    });
  };
  const descartar = () => {
    tudo.traverse((o) => { if (o instanceof T.Mesh) o.geometry.dispose(); });
    bronze.dispose();
    liso.dispose();
  };
  return { tudo, mover, descartar };
}
