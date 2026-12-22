import { penDefesa } from './data/condicoes';
import { somarMods } from './data/modificacoes';
import { MODS_PROTECAO, MODS_ACESSORIO } from './data/equipamentos';
import { maldicaoPorId, categoriaMaldicoes, opostos, type Maldicao, type Elemento } from './data/maldicoes';
// Regras de Ordem Paranormal RPG (Livro de Regras v1.3) — uso privado da mesa.

export type Atributo = 'AGI' | 'FOR' | 'INT' | 'PRE' | 'VIG';
export const ATRIBUTOS: { id: Atributo; nome: string }[] = [
  { id: 'AGI', nome: 'Agilidade' },
  { id: 'FOR', nome: 'Força' },
  { id: 'INT', nome: 'Intelecto' },
  { id: 'PRE', nome: 'Presença' },
  { id: 'VIG', nome: 'Vigor' },
];

export const PERICIAS: { nome: string; atr: Atributo }[] = [
  { nome: 'Acrobacia', atr: 'AGI' },
  { nome: 'Adestramento', atr: 'PRE' },
  { nome: 'Artes', atr: 'PRE' },
  { nome: 'Atletismo', atr: 'FOR' },
  { nome: 'Atualidades', atr: 'INT' },
  { nome: 'Ciências', atr: 'INT' },
  { nome: 'Crime', atr: 'AGI' },
  { nome: 'Diplomacia', atr: 'PRE' },
  { nome: 'Enganação', atr: 'PRE' },
  { nome: 'Fortitude', atr: 'VIG' },
  { nome: 'Furtividade', atr: 'AGI' },
  { nome: 'Iniciativa', atr: 'AGI' },
  { nome: 'Intimidação', atr: 'PRE' },
  { nome: 'Intuição', atr: 'PRE' },
  { nome: 'Investigação', atr: 'INT' },
  { nome: 'Luta', atr: 'FOR' },
  { nome: 'Medicina', atr: 'INT' },
  { nome: 'Ocultismo', atr: 'INT' },
  { nome: 'Percepção', atr: 'PRE' },
  { nome: 'Pilotagem', atr: 'AGI' },
  { nome: 'Pontaria', atr: 'AGI' },
  { nome: 'Profissão', atr: 'INT' },
  { nome: 'Reflexos', atr: 'AGI' },
  { nome: 'Religião', atr: 'PRE' },
  { nome: 'Sobrevivência', atr: 'INT' },
  { nome: 'Tática', atr: 'INT' },
  { nome: 'Tecnologia', atr: 'INT' },
  { nome: 'Vontade', atr: 'PRE' },
];

export const GRAUS = [
  { nome: 'Destreinado', bonus: 0 },
  { nome: 'Treinado', bonus: 5 },
  { nome: 'Veterano', bonus: 10 },
  { nome: 'Expert', bonus: 15 },
];

export type ClasseId = 'combatente' | 'especialista' | 'ocultista';
export const CLASSES: Record<ClasseId, {
  nome: string; pv: number; pvNex: number; pe: number; peNex: number;
  san: number; sanNex: number; pericias: string; extras: number;
}> = {
  combatente: { nome: 'Combatente', pv: 20, pvNex: 4, pe: 2, peNex: 2, san: 12, sanNex: 3,
    pericias: 'Luta ou Pontaria e Fortitude ou Reflexos', extras: 1 },
  especialista: { nome: 'Especialista', pv: 16, pvNex: 3, pe: 3, peNex: 3, san: 16, sanNex: 4,
    pericias: '—', extras: 7 },
  ocultista: { nome: 'Ocultista', pv: 12, pvNex: 2, pe: 4, peNex: 4, san: 20, sanNex: 5,
    pericias: 'Ocultismo e Vontade', extras: 3 },
};

export const ORIGENS: { nome: string; pericias: string[]; poder: string }[] = [
  ['Acadêmico', 'Ciências,Investigação', 'Saber é Poder'],
  ['Agente de Saúde', 'Intuição,Medicina', 'Técnica Medicinal'],
  ['Amnésico', '', 'Vislumbres do Passado'],
  ['Artista', 'Artes,Enganação', 'Magnum Opus'],
  ['Atleta', 'Acrobacia,Atletismo', '110%'],
  ['Chef', 'Fortitude,Profissão', 'Ingrediente Secreto'],
  ['Criminoso', 'Crime,Furtividade', 'O Crime Compensa'],
  ['Cultista Arrependido', 'Ocultismo,Religião', 'Traços do Outro Lado'],
  ['Desgarrado', 'Fortitude,Sobrevivência', 'Calejado'],
  ['Engenheiro', 'Profissão,Tecnologia', 'Ferramenta Favorita'],
  ['Executivo', 'Diplomacia,Profissão', 'Processo Otimizado'],
  ['Investigador', 'Investigação,Percepção', 'Faro para Pistas'],
  ['Lutador', 'Luta,Reflexos', 'Mão Pesada'],
  ['Magnata', 'Diplomacia,Pilotagem', 'Patrocinador da Ordem'],
  ['Mercenário', 'Iniciativa,Intimidação', 'Posição de Combate'],
  ['Militar', 'Pontaria,Tática', 'Para Bellum'],
  ['Operário', 'Fortitude,Profissão', 'Ferramenta de Trabalho'],
  ['Policial', 'Percepção,Pontaria', 'Patrulha'],
  ['Religioso', 'Religião,Vontade', 'Acalentar'],
  ['Servidor Público', 'Intuição,Vontade', 'Espírito Cívico'],
  ['Teórico da Conspiração', 'Investigação,Ocultismo', 'Eu Já Sabia'],
  ['T.I.', 'Investigação,Tecnologia', 'Motor de Busca'],
  ['Trabalhador Rural', 'Adestramento,Sobrevivência', 'Desbravador'],
  ['Trambiqueiro', 'Crime,Enganação', 'Impostor'],
  ['Universitário', 'Atualidades,Investigação', 'Dedicação'],
  ['Vítima', 'Reflexos,Vontade', 'Cicatrizes Psicológicas'],
].map(([nome, p, poder]) => ({ nome, pericias: p ? p.split(',') : [], poder }));

export const NEX_VALORES = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 99];

export interface Agente {
  id: string;
  nome: string;
  jogador: string;
  classe: ClasseId;
  origem: string;
  nex: number;
  atributos: Record<Atributo, number>;
  graus: Record<string, number>; // perícia -> índice em GRAUS
  bonusPericia: Record<string, number>;
  atual: { pv: number; pe: number; san: number };
  defesaEquip: number;
  defesaOutros: number;
  deslocamento: string;
  protecao: string;
  resistencias: string;
  prestigio: number;
  trilha: string;
  ataques: Ataque[];
  inventario: Item[];
  habilidades: Habilidade[];
  descricao: { aparencia: string; personalidade: string; historico: string; objetivo: string };
  notas: string;
  condicoes?: string[];
  /** Vezes que escolheu Transcender: não ganha SAN naquele NEX. */
  transcender?: number;
  /** Elemento de afinidade (NEX 50%). */
  afinidade?: string;
  foto?: string;
}

export interface Item {
  nome: string; espacos: number; categoria: number; id?: string;
  tipo?: import('./data/equipamentos').TipoItem;
  equipado?: boolean;
  defesa?: number; rd?: string; penCarga?: number; cargaExtra?: number; efeito?: string;
  protTipo?: 'leve' | 'pesada';
  pericias?: string[];          // acessório: perícia principal [+ função adicional]
  modsItem?: string[];          // modificações de proteção/acessório
  maldicoes?: string[];         // ids de MALDICOES
  elemento?: string;            // itens amaldiçoados especiais
}

export interface Ataque { nome: string; pericia: string; bonus: number; dano: string; critico: string; alcance: string; especial: string; tipo?: string; somaFor?: boolean; bonusDano?: number; mods?: string[]; alvoMod?: 'cac' | 'fogo'; itemId?: string; semTeste?: boolean; dt?: { res: string; atr: Atributo; efeito: string } }
export interface Habilidade { nome: string; tipo: 'Habilidade' | 'Poder' | 'Ritual'; elemento: string; circulo: number; custo: string; pagina: string; descricao: string; ritual?: string }

export const ELEMENTOS = ['Sangue', 'Morte', 'Conhecimento', 'Energia', 'Medo'];
export const SOMENTE_TREINADA = ['Adestramento', 'Artes', 'Ciências', 'Crime', 'Ocultismo', 'Pilotagem', 'Profissão', 'Religião', 'Tática', 'Tecnologia'];
export const PENALIDADE_CARGA = ['Acrobacia', 'Crime', 'Furtividade'];

export const PATENTES = [
  { pp: 0, nome: 'Recruta', credito: 'Baixo', limite: [2, 0, 0, 0] },
  { pp: 20, nome: 'Operador', credito: 'Médio', limite: [3, 1, 0, 0] },
  { pp: 50, nome: 'Agente especial', credito: 'Médio', limite: [3, 2, 1, 0] },
  { pp: 100, nome: 'Oficial de operações', credito: 'Alto', limite: [3, 3, 2, 1] },
  { pp: 200, nome: 'Agente de elite', credito: 'Ilimitado', limite: [3, 3, 3, 2] },
];
export const patente = (pp: number) => [...PATENTES].reverse().find(p => pp >= p.pp)!;

export function nivelNex(nex: number) {
  return Math.max(1, NEX_VALORES.indexOf(nex) + 1);
}

/** Categoria e espaços do item somando as modificações da arma ligada a ele. */
export function itemEfetivo(a: Agente, i: Item) {
  const atk = i.id ? a.ataques.find(x => x.itemId === i.id) : undefined;
  const m = somarMods(atk?.mods ?? []);
  const mi = [...new Set(i.modsItem ?? [])];
  const mp = MODS_PROTECAO.filter(x => mi.includes(x.id));
  const nomesItem = [...mp.map(x => x.nome), ...MODS_ACESSORIO.filter(x => mi.includes(x.id)).map(x => x.nome)];
  const discreto = mi.includes('discreto') ? -1 : 0;
  const defesa = i.defesa !== undefined ? i.defesa + mp.reduce((s, x) => s + (x.defesa ?? 0), 0) : undefined;
  const rd = mi.includes('blindada') ? 'Balístico, corte, impacto e perfuração 5' : i.rd;
  // acessório: bônus por perícia
  const bonus: Record<string, number> = {};
  if (i.tipo === 'acessorio' && i.pericias?.[0]) {
    bonus[i.pericias[0]] = mi.includes('aprimorado') ? 5 : 2;
    if (mi.includes('funcao') && i.pericias[1]) bonus[i.pericias[1]] = 2;
  }
  const mald = (i.maldicoes ?? []).map(maldicaoPorId).filter(Boolean) as Maldicao[];
  for (const x of mald) if (x.pericia) bonus[x.pericia.nome] = Math.max(bonus[x.pericia.nome] ?? 0, x.pericia.valor);
  const pesada = i.protTipo === 'pesada';
  const defMald = mald.reduce((s, x) => s + (x.defesa ?? 0), 0);
  return {
    mald, nMald: mald.length + (i.tipo === 'amaldicoado' ? 1 : 0),
    defesaMald: i.defesa === undefined ? defMald : 0,
    rdsMald: mald.map(x => x.id === 'cinetica' ? `Dano ${pesada ? 5 : 2}` : x.rd).filter(Boolean) as string[],
    categoria: Math.min(4, i.categoria + m.categoria + mi.length + categoriaMaldicoes(mald.length)),
    espacos: Math.max(0, i.espacos + m.espacos + mp.reduce((s, x) => s + (x.espacos ?? 0), 0) + discreto),
    mods: [...m.nomes, ...nomesItem], defesa: defesa !== undefined ? defesa + defMald : undefined, rd, bonus,
  };
}

export function derivados(a: Agente) {
  const c = CLASSES[a.classe];
  const n = nivelNex(a.nex) - 1;
  const { VIG, PRE } = a.atributos;
  const eq = equipamento(a);
  return {

    // Cultista Arrependido: começa com metade da SAN inicial da classe; os ganhos por NEX são normais (p. 17).
    sanMax: (a.origem === 'Cultista Arrependido' ? Math.floor(c.san / 2) : c.san) + (n - (a.transcender ?? 0)) * c.sanNex + (a.origem === 'Vítima' ? n + 1 : 0),
    // Universitário (Dedicação): limite de PE por turno +1 (p. 21).
    pePorRodada: nivelNex(a.nex) + (a.origem === 'Universitário' ? 1 : 0),
    ...eq,
    pvMax: c.pv + VIG + n * (c.pvNex + VIG) + eq.pvExtra + (a.origem === 'Desgarrado' ? n + 1 : 0),
    peMax: c.pe + PRE + n * (c.peNex + PRE) + eq.peExtra
      + (a.origem === 'Universitário' ? 1 + NEX_VALORES.filter(v => v <= a.nex && v >= 15 && (v / 5) % 2 === 1).length : 0),
    defesa: eq.defesa + (a.origem === 'Policial' ? 2 : 0) - penDefesa(a),
    dtRituais: 10 + nivelNex(a.nex) + eq.atr.PRE + eq.dtExtra,
    patente: patente(a.prestigio),
  };
}

/** Defesa, carga, resistências e bônus/penalidades vindos do inventário. */
export function equipamento(a: Agente) {
  const efs = a.inventario.map(i => ({ i, e: itemEfetivo(a, i) }));
  const eq = efs.filter(x => x.i.equipado);
  // itens ativos para maldições: vestidos/empunhados, ou armas e outros que não se "vestem"
  const ativos = efs.filter(x => x.i.equipado || !['protecao', 'escudo', 'acessorio'].includes(x.i.tipo ?? ''));
  const ms = ativos.flatMap(x => x.e.mald);
  const atrBonus: Partial<Record<Atributo, number>> = {};
  for (const m of ms) if (m.atributo) atrBonus[m.atributo] = 1; // não acumulam
  const atr = Object.fromEntries(Object.entries(a.atributos).map(([k, v]) => [k, v + (atrBonus[k as Atributo] ?? 0)])) as Record<Atributo, number>;
  const { FOR } = a.atributos;
  const maxM = (f: (m: Maldicao) => number | undefined) => Math.max(0, ...ms.map(m => f(m) ?? 0));
  // preço da maldição: todas as maldições de itens que você aceitou (no inventário)
  const porElemento: Record<string, number> = {};
  for (const x of efs) {
    for (const m of x.e.mald) porElemento[m.elemento] = (porElemento[m.elemento] ?? 0) + 1;
    if (x.i.tipo === 'amaldicoado' && x.i.elemento) porElemento[x.i.elemento] = (porElemento[x.i.elemento] ?? 0) + 1;
  }
  const avisos: string[] = [];
  for (const x of efs) {
    const els = [...new Set(x.e.mald.map(m => m.elemento))] as Elemento[];
    for (const e1 of els) for (const e2 of els) if (e1 < e2 && opostos(e1, e2)) avisos.push(`${x.i.nome}: ${e1} e ${e2} são elementos opostos e não podem estar no mesmo item.`);
  }
  const temAmaldicoado = efs.some(x => x.e.nMald > 0);
  if (temAmaldicoado && a.prestigio < 50) avisos.push('Itens amaldiçoados só são liberados a partir de Agente especial (50 PP).');
  const prot = eq.filter(x => x.i.tipo === 'protecao').sort((x, y) => (y.e.defesa ?? 0) - (x.e.defesa ?? 0))[0];
  const escudo = eq.filter(x => x.i.tipo === 'escudo').sort((x, y) => (y.e.defesa ?? 0) - (x.e.defesa ?? 0))[0];
  const defesaItens = (prot?.e.defesa ?? 0) + (escudo?.e.defesa ?? 0) + ativos.reduce((s, x) => s + x.e.defesaMald, 0);
  const carga = (FOR === 0 ? 2 : FOR * 5) + efs.reduce((s, x) => s + (x.i.cargaExtra ?? 0), 0);
  const espacosUsados = efs.reduce((s, x) => s + x.e.espacos, 0);
  const sobrecarregado = espacosUsados > carga;
  const penCarga = eq.reduce((s, x) => s + (x.i.penCarga ?? 0), 0) + (sobrecarregado ? 5 : 0);
  const bonusItens: Record<string, number> = {};
  for (const x of ativos) for (const [p, v] of Object.entries(x.e.bonus)) bonusItens[p] = Math.max(bonusItens[p] ?? 0, v);
  const ignoraCarga = ms.map(m => m.ignoraCargaEm).filter(Boolean) as string[];
  return {
    defesaItens,
    defesa: 10 + atr.AGI + defesaItens + a.defesaEquip + a.defesaOutros - (sobrecarregado ? 5 : 0),
    carga, espacosUsados, sobrecarregado, penCarga, bonusItens, ignoraCarga, atr, atrBonus,
    pvExtra: maxM(m => m.pv), peExtra: maxM(m => m.pe), dtExtra: maxM(m => m.dt), deslocExtra: maxM(m => m.deslocamento),
    porElemento, avisos,
    protecoes: eq.filter(x => x.i.tipo === 'protecao' || x.i.tipo === 'escudo').map(x => x.i.nome),
    rds: [...eq.map(x => x.e.rd), ...ativos.flatMap(x => x.e.rdsMald)].filter(Boolean) as string[],
  };
}

/** DT de habilidades/itens: 10 + limite de PE + atributo. */
export const dtDe = (a: Agente, atr: Atributo) => { const e = equipamento(a); return 10 + nivelNex(a.nex) + e.atr[atr] + e.dtExtra; };

export function novoAgente(): Agente {
  return {
    id: crypto.randomUUID(), nome: 'Novo Agente', jogador: '', classe: 'combatente',
    origem: 'Acadêmico', nex: 5,
    atributos: { AGI: 1, FOR: 1, INT: 1, PRE: 1, VIG: 1 },
    graus: {}, bonusPericia: {}, atual: { pv: 21, pe: 3, san: 12 },
    defesaEquip: 0, defesaOutros: 0, deslocamento: '9m', protecao: '', resistencias: '', prestigio: 0, trilha: '',
    ataques: [], inventario: [], habilidades: [],
    descricao: { aparencia: '', personalidade: '', historico: '', objetivo: '' }, notas: '',
  };
}

/** Completa fichas antigas/importadas com os campos novos. */
export function normalizar(x: Partial<Agente> & { rituais?: { nome: string; circulo: number; elemento: string; descricao: string }[]; defesaExtra?: number; inventario?: { nome: string; espacos: number; categoria: number; dano?: string; critico?: string }[] }): Agente {
  const a = { ...novoAgente(), ...x } as Agente & typeof x;
  if (x.rituais && !x.habilidades) a.habilidades = x.rituais.map(r => ({ ...r, tipo: 'Ritual' as const, custo: '', pagina: '' }));
  if (x.defesaExtra !== undefined && x.defesaEquip === undefined) a.defesaEquip = x.defesaExtra;
  const inv = (x.inventario ?? []) as { nome: string; dano?: string; critico?: string }[];
  if (!x.ataques && inv.length) a.ataques = inv.filter(i => i.dano)
    .map(i => ({ nome: i.nome, pericia: 'Luta', bonus: 0, dano: i.dano!, critico: i.critico ?? '', alcance: '', especial: '' }));
  a.inventario = a.inventario.map(i => { const { dano: _d, critico: _c, ...r } = i as Item & { dano?: string; critico?: string }; return r; });
  a.descricao = { ...novoAgente().descricao, ...a.descricao };
  delete a.rituais; delete a.defesaExtra;
  return a;
}
