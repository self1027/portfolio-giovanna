import Link from 'next/link';

export const metadata = { title: 'Página não encontrada | Giovanna Fernandes' };

export default function NaoEncontrada() {
  return (
    <main className="creditos">
      <h1>Página não encontrada</h1>
      <div className="autores">
        <p>O endereço pode ter mudado ou estar incompleto.</p>
        <Link className="botao" href="/">Ir para o início</Link>
      </div>
    </main>
  );
}
