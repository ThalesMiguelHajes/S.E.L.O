// Tabela 3.5 — Modificações para armas (pág. 61 do livro). Cada modificação aumenta a categoria do item em I.

export type AlvoMod = 'cac' | 'fogo' | 'municao';

export interface ModArma {
  id: string;
  nome: string;
  alvo: AlvoMod[];      // cac = corpo a corpo e disparo; fogo = armas de fogo; municao = munição da arma de fogo
  efeito: string;
  ataque?: number;      // bônus no teste
  dano?: number;        // bônus fixo no dano
  margem?: number;      // aumenta a margem de ameaça (19 → 17 com +2)
  mult?: number;        // +multiplicador de crítico
  dadoExtra?: number;   // dados extras do mesmo tipo
  danoExtra?: string;   // dados extras de outro tipo (ex.: 2d6)
  espacos?: number;
}

export const MODS_ARMA: ModArma[] = [
  { id: 'certeira', nome: 'Certeira', alvo: ['cac'], efeito: '+2 em testes de ataque.', ataque: 2 },
  { id: 'cruel', nome: 'Cruel', alvo: ['cac'], efeito: '+2 em rolagens de dano.', dano: 2 },
  { id: 'discreta', nome: 'Discreta', alvo: ['cac', 'fogo'], efeito: '+5 em testes para ser ocultada e reduz o espaço em –1.', espacos: -1 },
  { id: 'perigosa', nome: 'Perigosa', alvo: ['cac'], efeito: '+2 em margem de ameaça.', margem: 2 },
  { id: 'tatica', nome: 'Tática', alvo: ['cac', 'fogo'], efeito: 'Pode sacar como ação livre.' },
  { id: 'alongada', nome: 'Alongada', alvo: ['fogo'], efeito: '+2 em testes de ataque.', ataque: 2 },
  { id: 'calibre', nome: 'Calibre Grosso', alvo: ['fogo'], efeito: 'Aumenta o dano em mais um dado do mesmo tipo.', dadoExtra: 1 },
  { id: 'compensador', nome: 'Compensador', alvo: ['fogo'], efeito: 'Anula penalidade por rajadas.' },
  { id: 'ferrolho', nome: 'Ferrolho Automático', alvo: ['fogo'], efeito: 'A arma se torna automática.' },
  { id: 'laser', nome: 'Mira Laser', alvo: ['fogo'], efeito: '+2 em margem de ameaça.', margem: 2 },
  { id: 'telescopica', nome: 'Mira Telescópica', alvo: ['fogo'], efeito: 'Aumenta alcance da arma e da habilidade Ataque Furtivo.' },
  { id: 'silenciador', nome: 'Silenciador', alvo: ['fogo'], efeito: 'Reduz em –OO a penalidade em Furtividade para se esconder após atacar.' },
  { id: 'calor', nome: 'Visão de Calor', alvo: ['fogo'], efeito: 'Ignora camuflagem.' },
  { id: 'dumdum', nome: 'Dum dum (munição)', alvo: ['municao'], efeito: '+1 em multiplicador de crítico.', mult: 1 },
  { id: 'explosiva', nome: 'Explosiva (munição)', alvo: ['municao'], efeito: 'Aumenta o dano em +2d6.', danoExtra: '2d6' },
];

export const modPorId = (id: string) => MODS_ARMA.find(m => m.id === id);

/** Soma os efeitos de uma lista de modificações (iguais não se acumulam). */
export function somarMods(ids: string[]) {
  const ms = [...new Set(ids)].map(modPorId).filter(Boolean) as ModArma[];
  return {
    ataque: ms.reduce((s, m) => s + (m.ataque ?? 0), 0),
    dano: ms.reduce((s, m) => s + (m.dano ?? 0), 0),
    margem: ms.reduce((s, m) => s + (m.margem ?? 0), 0),
    mult: ms.reduce((s, m) => s + (m.mult ?? 0), 0),
    dadoExtra: ms.reduce((s, m) => s + (m.dadoExtra ?? 0), 0),
    danoExtra: ms.map(m => m.danoExtra).filter(Boolean) as string[],
    espacos: ms.reduce((s, m) => s + (m.espacos ?? 0), 0),
    categoria: ms.length,
    nomes: ms.map(m => m.nome),
  };
}

/** "2d6" + 1 dado extra → "3d6" (só o primeiro termo de dados). */
export function adicionarDados(expr: string, n: number) {
  if (!n) return expr;
  return expr.replace(/(\d*)d(\d+)/i, (_, q, f) => `${Number(q || 1) + n}d${f}`);
}
