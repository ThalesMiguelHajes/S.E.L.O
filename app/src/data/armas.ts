// Tabela 3.3 (Armas) e 3.4 (Munições) — Livro de Regras v1.3, págs. 56–59.

export type Proficiencia = 'Simples' | 'Tática' | 'Pesada';
export type Grupo = 'Corpo a corpo – Leve' | 'Corpo a corpo – Uma mão' | 'Corpo a corpo – Duas mãos'
  | 'Disparo – Duas mãos' | 'Fogo – Leve' | 'Fogo – Uma mão' | 'Fogo – Duas mãos';

export interface ArmaCat {
  nome: string;
  prof: Proficiencia;
  grupo: Grupo;
  categoria: number;
  dano: string;          // "1d8" ou "1d8/1d10" (uma mão / duas mãos)
  critico: string;       // como no livro: "19", "x3", "19/x3"
  alcance: string;       // "", "Curto", "Médio", "Longo"
  tipo: string;          // C, I, P, B, Fogo
  espacos: number;
  municao?: string;
  especial?: string;
}

const L: [string, Proficiencia, Grupo, number, string, string, string, string, number, string?, string?][] = [
  // Simples
  ['Coronhada', 'Simples', 'Corpo a corpo – Leve', 0, '1d4/1d6', 'x2', '', 'I', 0, , 'Golpe com arma de fogo: 1d4 (leve) ou 1d6 (duas mãos).'],
  ['Faca', 'Simples', 'Corpo a corpo – Leve', 0, '1d4', '19', 'Curto', 'C', 1, , 'Pode ser arremessada.'],
  ['Martelo', 'Simples', 'Corpo a corpo – Leve', 0, '1d6', 'x2', '', 'I', 1],
  ['Punhal', 'Simples', 'Corpo a corpo – Leve', 0, '1d4', 'x3', '', 'P', 1],
  ['Bastão', 'Simples', 'Corpo a corpo – Uma mão', 0, '1d6/1d8', 'x2', '', 'I', 1, , '1d8 se usado com duas mãos.'],
  ['Machete', 'Simples', 'Corpo a corpo – Uma mão', 0, '1d6', '19', '', 'C', 1],
  ['Lança', 'Simples', 'Corpo a corpo – Uma mão', 0, '1d6', 'x2', 'Curto', 'P', 1, , 'Pode ser arremessada.'],
  ['Cajado', 'Simples', 'Corpo a corpo – Duas mãos', 0, '1d6/1d6', 'x2', '', 'I', 2, , 'Arma dupla: pode atacar com as duas pontas.'],
  ['Arco', 'Simples', 'Disparo – Duas mãos', 0, '1d6', 'x3', 'Médio', 'P', 2, 'Flechas'],
  ['Besta', 'Simples', 'Disparo – Duas mãos', 0, '1d8', '19', 'Médio', 'P', 2, 'Flechas'],
  ['Pistola', 'Simples', 'Fogo – Leve', 1, '1d12', '18', 'Curto', 'B', 1, 'Balas curtas'],
  ['Revólver', 'Simples', 'Fogo – Leve', 1, '2d6', '19/x3', 'Curto', 'B', 1, 'Balas curtas'],
  ['Fuzil de caça', 'Simples', 'Fogo – Duas mãos', 1, '2d8', '19/x3', 'Médio', 'B', 2, 'Balas longas'],
  // Táticas
  ['Machadinha', 'Tática', 'Corpo a corpo – Leve', 0, '1d6', 'x3', 'Curto', 'C', 1, , 'Pode ser arremessada.'],
  ['Nunchaku', 'Tática', 'Corpo a corpo – Leve', 0, '1d8', 'x2', '', 'I', 1],
  ['Corrente', 'Tática', 'Corpo a corpo – Uma mão', 0, '1d8', 'x2', '', 'I', 1],
  ['Espada', 'Tática', 'Corpo a corpo – Uma mão', 1, '1d8/1d10', '19', '', 'C', 1, , '1d10 se usada com duas mãos.'],
  ['Florete', 'Tática', 'Corpo a corpo – Uma mão', 1, '1d6', '18', '', 'C', 1],
  ['Machado', 'Tática', 'Corpo a corpo – Uma mão', 1, '1d8', 'x3', '', 'C', 1],
  ['Maça', 'Tática', 'Corpo a corpo – Uma mão', 1, '2d4', 'x2', '', 'I', 1],
  ['Acha', 'Tática', 'Corpo a corpo – Duas mãos', 1, '1d12', 'x3', '', 'C', 2],
  ['Gadanho', 'Tática', 'Corpo a corpo – Duas mãos', 1, '2d4', 'x4', '', 'C', 2],
  ['Katana', 'Tática', 'Corpo a corpo – Duas mãos', 1, '1d10', '19', '', 'C', 2],
  ['Marreta', 'Tática', 'Corpo a corpo – Duas mãos', 1, '3d4', 'x2', '', 'I', 2],
  ['Montante', 'Tática', 'Corpo a corpo – Duas mãos', 1, '2d6', '19', '', 'C', 2],
  ['Motosserra', 'Tática', 'Corpo a corpo – Duas mãos', 1, '3d6', 'x2', '', 'C', 2, , 'Cada 6 no dano rola +1 dado. –O no ataque. Ligar gasta ação de movimento.'],
  ['Arco composto', 'Tática', 'Disparo – Duas mãos', 1, '1d10', 'x3', 'Médio', 'P', 2, 'Flechas'],
  ['Balestra', 'Tática', 'Disparo – Duas mãos', 1, '1d12', '19', 'Médio', 'P', 2, 'Flechas'],
  ['Submetralhadora', 'Tática', 'Fogo – Uma mão', 1, '2d6', '19/x3', 'Curto', 'B', 1, 'Balas curtas', 'Automática.'],
  ['Espingarda', 'Tática', 'Fogo – Duas mãos', 1, '4d6', 'x3', 'Curto', 'B', 2, 'Cartuchos'],
  ['Fuzil de assalto', 'Tática', 'Fogo – Duas mãos', 2, '2d10', '19/x3', 'Médio', 'B', 2, 'Balas longas', 'Automática.'],
  ['Fuzil de precisão', 'Tática', 'Fogo – Duas mãos', 3, '2d10', '19/x3', 'Longo', 'B', 2, 'Balas longas'],
  // Pesadas
  ['Bazuca', 'Pesada', 'Fogo – Duas mãos', 3, '10d8', 'x2', 'Médio', 'I', 2, 'Foguete', 'Dano em área.'],
  ['Lança-chamas', 'Pesada', 'Fogo – Duas mãos', 3, '6d6', 'x2', 'Curto', 'Fogo', 2, 'Combustível', 'Dano em linha.'],
  ['Metralhadora', 'Pesada', 'Fogo – Duas mãos', 2, '2d12', '19/x3', 'Médio', 'B', 2, 'Balas longas', 'Exige FOR 4 ou apoiar no tripé (ação de movimento); senão –5 no ataque. Automática.'],
];

export const ARMAS: ArmaCat[] = L.map(([nome, prof, grupo, categoria, dano, critico, alcance, tipo, espacos, municao, especial]) =>
  ({ nome, prof, grupo, categoria, dano, critico, alcance, tipo, espacos, municao, especial }));

export const ARMAS_ESPECIAIS: ArmaCat[] = [
  { nome: 'Ataque desarmado', prof: 'Simples', grupo: 'Corpo a corpo – Leve', categoria: 0, dano: '1d3', critico: 'x2', alcance: '', tipo: 'I', espacos: 0, especial: 'Dano não letal.' },
  { nome: 'Arma improvisada', prof: 'Simples', grupo: 'Corpo a corpo – Uma mão', categoria: 0, dano: '1d6', critico: 'x2', alcance: '', tipo: 'I', espacos: 1, especial: '–O no teste de ataque.' },
];

export const MUNICOES = [
  { nome: 'Balas curtas', categoria: 0, espacos: 1 },
  { nome: 'Balas longas', categoria: 1, espacos: 1 },
  { nome: 'Cartuchos', categoria: 1, espacos: 1 },
  { nome: 'Combustível', categoria: 1, espacos: 1 },
  { nome: 'Flechas', categoria: 0, espacos: 1 },
  { nome: 'Foguete', categoria: 1, espacos: 1 },
];

export const TIPOS_DANO: Record<string, string> = { C: 'Corte', I: 'Impacto', P: 'Perfuração', B: 'Balístico', Fogo: 'Fogo' };

/** "19/x3" → { margem: 19, mult: 3 } */
export function parseCritico(c: string) {
  const margem = Number(c.match(/^(\d{2})/)?.[1] ?? 20);
  const mult = Number(c.match(/x(\d)/)?.[1] ?? 2);
  return { margem, mult };
}

/** Corpo a corpo e armas de arremesso somam FOR no dano. */
export const somaForca = (a: ArmaCat) => a.grupo.startsWith('Corpo a corpo');
export const periciaDaArma = (a: ArmaCat) => (a.grupo.startsWith('Corpo a corpo') ? 'Luta' : 'Pontaria');
