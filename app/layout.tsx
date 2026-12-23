import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { MotionConfig } from 'motion/react';
import { resumo } from '@/conteudo';
import './globals.css';

const archivo = localFont({
  src: './fontes/archivo.woff2',
  weight: '100 900',
  variable: '--archivo',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

const title = 'Giovanna Fernandes, auxiliar jurídica';

export const metadata: Metadata = {
  title,
  description: `${resumo} Busca vaga como auxiliar ou assistente jurídica.`,
  openGraph: { type: 'profile', locale: 'pt_BR', title, description: resumo },
};

export const viewport: Viewport = { themeColor: '#ebe8e7' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{'[style]{opacity:1!important;transform:none!important;clip-path:none!important}.classificar,[data-js]{display:none!important}'}</style>
        </noscript>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
