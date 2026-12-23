import * as T from 'three';

// Medidas em unidades próprias; o eixo do travessão é a origem.
export const BRACO = 3.6;
const ALTURA_PRATO = 3.7;
const RAIO_PRATO = 1.28;

type Ponto = [number, number];
type Ponto3 = [number, number, number];

/** Estúdio com caixas de luz, que é o que o cromo reflete. */
export function criarReflexos(gl: T.WebGLRenderer) {
  const estudio = new T.Scene();
  estudio.background = new T.Color(0x747479);
  const luz = (x: number, y: number, z: number, l: number, a: number, forca: number) => {
    const m = new T.Mesh(
      new T.PlaneGeometry(l, a),
      new T.MeshBasicMaterial({ color: new T.Color(forca, forca, forca), side: T.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    estudio.add(m);
  };
  luz(-9, 3, 6, 3, 14, 7);
  luz(10, 5, 3, 2.2, 14, 5);
  luz(0, 11, 2, 12, 3, 5);
  luz(3, -9, 5, 12, 4, 1.1);
  luz(-5, -8, 6, 9, 2.5, 2.4);
  luz(-4, 2, -10, 5, 10, 2.5);
  luz(5, 0, 10, 1.2, 9, 2.2);
  luz(-3, 7, 9, 3, 2, 4);
  const gerador = new T.PMREMGenerator(gl);
  const alvo = gerador.fromScene(estudio, 0.015);
  gerador.dispose();
  return alvo;
}

/** Sombra de contato, para a base pousar no chão. */
export function criarSombra(y: number, lado: number) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const d = g.createRadialGradient(128, 128, 40, 128, 128, 128);
  d.addColorStop(0, 'rgba(20,16,17,.6)');
  d.addColorStop(.3, 'rgba(20,16,17,.26)');
  d.addColorStop(.6, 'rgba(20,16,17,.07)');
  d.addColorStop(.82, 'rgba(20,16,17,.015)');
  d.addColorStop(1, 'rgba(24,18,19,0)');
  g.fillStyle = d;
  g.fillRect(0, 0, 256, 256);
  const m = new T.Mesh(
    new T.PlaneGeometry(lado, lado),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  return m;
}

const pecas = (metal: T.Material) => {
  const torno = (p: Ponto[], lados = 96) =>
    new T.Mesh(new T.LatheGeometry(new T.SplineCurve(p.map((a) => new T.Vector2(...a))).getPoints(p.length * 7), lados), metal);
  const tubo = (p: Ponto3[], raio: number, partes = 90) =>
    new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map((a) => new T.Vector3(...a))), partes, raio, 14), metal);
  const esfera = (x: number, y: number, z: number, raio: number) => {
    const m = new T.Mesh(new T.SphereGeometry(raio, 32, 24), metal);
    m.position.set(x, y, z);
    return m;
  };
  const argola = (x: number, y: number, z: number, raio: number, fio: number, giro = 0) => {
    const m = new T.Mesh(new T.TorusGeometry(raio, fio, 14, 48), metal);
    m.position.set(x, y, z);
    m.rotation.y = giro;
    return m;
  };
  return { torno, tubo, esfera, argola };
};

/** Prato pendurado por três correntes, com a origem no gancho. */
export function criarPrato(metal: T.Material, altura = ALTURA_PRATO) {
  const { torno, esfera, argola } = pecas(metal);
  const prato = new T.Group();
  prato.add(argola(0, -.12, 0, .12, .035, .9), esfera(0, -.3, 0, .09));
  const elo = new T.TorusGeometry(.062, .019, 8, 18);
  elo.scale(1, 1.55, 1);
  const cima = new T.Vector3(0, 1, 0);
  const matrizes: T.Matrix4[] = [];
  for (let k = 0; k < 3; k++) {
    const ang = (k * 2 * Math.PI) / 3 + .45;
    const de = new T.Vector3(0, -.33, 0);
    const ate = new T.Vector3(Math.cos(ang) * RAIO_PRATO, -altura, Math.sin(ang) * RAIO_PRATO);
    const dir = ate.clone().sub(de);
    const n = Math.round(dir.length() / .142);
    const giro = new T.Quaternion().setFromUnitVectors(cima, dir.clone().normalize());
    for (let i = 0; i <= n; i++) {
      const q = giro.clone().multiply(new T.Quaternion().setFromAxisAngle(cima, i % 2 ? Math.PI / 2 + .4 : .4));
      matrizes.push(new T.Matrix4().compose(de.clone().addScaledVector(dir, i / n), q, new T.Vector3(1, 1, 1)));
    }
    prato.add(esfera(ate.x, ate.y, ate.z, .07));
  }
  const corrente = new T.InstancedMesh(elo, metal, matrizes.length);
  matrizes.forEach((m, i) => corrente.setMatrixAt(i, m));
  const bacia = torno([
    [.001, -.5], [.35, -.48], [.75, -.36], [1.08, -.17], [1.26, .02], [1.33, .05], [1.35, .02], [1.31, -.03], [1.12, -.22],
    [.78, -.42], [.35, -.55], [.12, -.58], [.08, -.66], [.001, -.7],
  ]);
  bacia.position.y = -altura;
  prato.add(corrente, bacia);
  return prato;
}

export function criarBalanca(envMap: T.Texture) {
  const cromo = new T.MeshStandardMaterial({ color: 0xd2d1d3, metalness: 1, roughness: 0.17, envMap, side: T.DoubleSide });

  const { torno, tubo, esfera, argola } = pecas(cromo);

  const coluna = torno([
    [.001, .9], [.1, .86], [.17, .72], [.1, .58], [.13, .5], [.24, .42], [.27, .3], [.2, .2], [.3, .1], [.34, 0], [.3, -.12],
    [.18, -.24], [.2, -.36], [.3, -.44], [.2, -.54], [.13, -.7], [.14, -1.2], [.17, -2], [.2, -2.9], [.22, -3.4], [.34, -3.52],
    [.38, -3.62], [.28, -3.74], [.4, -3.95], [.46, -4.2], [.36, -4.5], [.2, -4.72], [.32, -4.84], [.22, -4.96], [.2, -5.4],
    [.24, -6], [.34, -6.4], [.55, -6.65], [1, -6.82], [1.45, -6.95], [1.6, -7.05], [1.62, -7.2], [1.5, -7.26], [1.75, -7.34],
    [1.95, -7.45], [1.96, -7.65], [1.9, -7.7],
  ]);

  const travessao = new T.Group();
  for (const s of [-1, 1]) {
    travessao.add(
      tubo([[0, .02, .22], [s * .7, .2, .2], [s * 1.5, .26, .12], [s * 2.4, .1, .05], [s * 3.1, .02, 0], [s * 3.45, .12, 0], [s * 3.62, .2, 0]], .085),
      tubo([[0, -.18, .22], [s * .6, -.2, .2], [s * 1.2, -.06, .14], [s * 1.8, .12, .1], [s * 2.3, .1, .05]], .05),
    );
    const voluta: Ponto3[] = Array.from({ length: 61 }, (_, i) => {
      const a = (i / 60) * Math.PI * 3.2;
      const r = .3 * (1 - i / 75);
      return [s * (1.02 + Math.cos(a) * r), .44 + Math.sin(a) * r, .15];
    });
    travessao.add(tubo(voluta, .04, 160), esfera(s * 2.4, .1, .05, .13), esfera(s * 3.62, .2, 0, .12), argola(s * BRACO, -.02, 0, .13, .035, .5));
  }
  const cubo = esfera(0, 0, .25, .4);
  cubo.scale.z = .6;
  travessao.add(cubo, argola(0, 0, .42, .27, .045), esfera(0, 0, .5, .12));

  const prato = criarPrato(cromo);
  const pratos = [prato, prato.clone()];
  const tudo = new T.Group();
  tudo.add(coluna, travessao, ...pratos, criarSombra(-7.71, 8.4));

  const descartar = () => {
    tudo.traverse((o) => { if (o instanceof T.Mesh) o.geometry.dispose(); });
    cromo.dispose();
  };
  return { tudo, travessao, pratos, descartar };
}
