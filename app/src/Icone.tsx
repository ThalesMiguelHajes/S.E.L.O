// Ícones de linha simples (sem emojis), herdam a cor do texto.
const P: Record<string, string> = {
  livro: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM4 19a2 2 0 0 1 2-2h13',
  dado: 'M4 4h16v16H4zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01',
  impressora: 'M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z',
  ajuda: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',
  estrela: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z',
  foto: 'M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  lapis: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  colar: 'M9 4h6v3H9zM7 5H5v16h14V5h-2',
  luz: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  cadeado: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  caveira: 'M12 3a8 8 0 0 0-5 14.2V21h10v-3.8A8 8 0 0 0 12 3zM9 11h.01M15 11h.01M10 21v-3M14 21v-3',
  espada: 'M14.5 3H21v6.5L9 21l-3-3zM5 16l3 3M3 21l3-3',
  raio: 'M13 2L4 14h7l-1 8 9-12h-7z',
  alerta: 'M12 3l10 18H2zM12 10v5M12 18h.01',
  ok: 'M4 12l5 5L20 6',
  cima: 'M6 15l6-6 6 6',
  baixo: 'M6 9l6 6 6-6',
  losango: 'M12 3l7 9-7 9-7-9z',
  mesa: 'M3 6h18M5 6v14M19 6v14M3 12h18',
  menu: 'M4 6h16M4 12h16M4 18h16',
};
export function Icone({ n, t = 16 }: { n: keyof typeof P | string; t?: number }) {
  return <svg className="icone" width={t} height={t} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>;
}
