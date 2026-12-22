// Tabelas 3.6–3.9 — Proteções, modificações, equipamento geral (livro págs. 62–66).
import type { Atributo } from '../rules';

export type TipoItem = 'arma' | 'protecao' | 'escudo' | 'acessorio' | 'explosivo' | 'operacional' | 'municao' | 'paranormal' | 'amaldicoado' | 'outro';

export interface EquipCat {
  nome: string;
  tipo: TipoItem;
  categoria: number;
  espacos: number;
  efeito: string;
  defesa?: number;
  rd?: string;                 // resistência a dano
  penCarga?: number;           // penalidade em perícias afetadas por carga
  bonusPericia?: { pericia: string; valor: number } | 'escolher';
  cargaExtra?: number;
  ataque?: { dano: string; tipo: string; dt?: { res: string; atr: Atributo; efeito: string }; alcance?: string; pericia?: string; critico?: string };
}

export const PROTECOES: EquipCat[] = [
  { nome: 'Proteção leve', tipo: 'protecao', categoria: 1, espacos: 2, defesa: 5, efeito: 'Jaqueta de couro pesada ou colete de kevlar.' },
  { nome: 'Proteção pesada', tipo: 'protecao', categoria: 2, espacos: 5, defesa: 10, rd: 'Balístico, corte, impacto e perfuração 2', penCarga: 5,
    efeito: 'Resistência a balístico, corte, impacto e perfuração 2. –5 em perícias com penalidade de carga.' },
  { nome: 'Escudo', tipo: 'escudo', categoria: 1, espacos: 2, defesa: 2, efeito: 'Empunhado numa mão. Acumula com a proteção. Conta como proteção pesada para proficiência.' },
];

export interface ModProt { id: string; nome: string; efeito: string; so?: 'leve' | 'pesada'; defesa?: number; espacos?: number; rd?: number }
export const MODS_PROTECAO: ModProt[] = [
  { id: 'antibombas', nome: 'Antibombas', efeito: '+5 em testes de resistência contra efeitos de área.', so: 'pesada' },
  { id: 'blindada', nome: 'Blindada', efeito: 'Aumenta a RD para 5 e o espaço em +1.', so: 'pesada', espacos: 1, rd: 5 },
  { id: 'discreta', nome: 'Discreta', efeito: '+5 em Crime para ocultar (mesmo sem treino) e reduz o espaço em –1. Não com Reforçada.', so: 'leve', espacos: -1 },
  { id: 'reforcada', nome: 'Reforçada', efeito: 'Aumenta a Defesa em +2 e o espaço em +1. Não com Discreta.', defesa: 2, espacos: 1 },
];

export interface ModAcess { id: string; nome: string; efeito: string }
export const MODS_ACESSORIO: ModAcess[] = [
  { id: 'aprimorado', nome: 'Aprimorado', efeito: 'O bônus em perícia aumenta para +5.' },
  { id: 'discreto', nome: 'Discreto', efeito: '+5 em Crime para ocultar e reduz o espaço em –1.' },
  { id: 'funcao', nome: 'Função adicional', efeito: '+2 em uma perícia adicional (escolha).' },
  { id: 'instrumental', nome: 'Instrumental', efeito: 'Funciona como um kit de perícia.' },
];

export const GERAIS: EquipCat[] = [
  // Acessórios
  { nome: 'Kit de perícia', tipo: 'acessorio', categoria: 0, espacos: 1, efeito: 'Necessário para algumas perícias; sem ele, –5 no teste.' },
  { nome: 'Utensílio', tipo: 'acessorio', categoria: 1, espacos: 1, bonusPericia: 'escolher', efeito: '+2 em uma perícia (exceto Luta e Pontaria). Precisa ser empunhado.' },
  { nome: 'Vestimenta', tipo: 'acessorio', categoria: 1, espacos: 1, bonusPericia: 'escolher', efeito: '+2 em uma perícia (exceto Luta e Pontaria). Máximo de duas vestimentas.' },
  // Explosivos
  { nome: 'Granada de atordoamento', tipo: 'explosivo', categoria: 0, espacos: 1, efeito: 'Raio 6m, alcance médio. Atordoados por 1 rodada.',
    ataque: { dano: '0', tipo: '—', alcance: 'Médio', dt: { res: 'Fortitude', atr: 'AGI', efeito: 'reduz para ofuscado e surdo por 1 rodada' } } },
  { nome: 'Granada de fragmentação', tipo: 'explosivo', categoria: 1, espacos: 1, efeito: 'Raio 6m, alcance médio. 8d6 de perfuração.',
    ataque: { dano: '8d6', tipo: 'P', alcance: 'Médio', dt: { res: 'Reflexos', atr: 'AGI', efeito: 'reduz à metade' } } },
  { nome: 'Granada de fumaça', tipo: 'explosivo', categoria: 0, espacos: 1, efeito: 'Raio 6m. Seres cegos e com camuflagem total por 2 rodadas.' },
  { nome: 'Granada incendiária', tipo: 'explosivo', categoria: 1, espacos: 1, efeito: 'Raio 6m, alcance médio. 6d6 de fogo e em chamas.',
    ataque: { dano: '6d6', tipo: 'Fogo', alcance: 'Médio', dt: { res: 'Reflexos', atr: 'AGI', efeito: 'reduz à metade e evita em chamas' } } },
  { nome: 'Mina antipessoal', tipo: 'explosivo', categoria: 1, espacos: 1, efeito: 'Cone de 6m, detonada a distância. Instalar: ação completa + Tática DT 15.',
    ataque: { dano: '12d6', tipo: 'P', alcance: 'Cone 6m', dt: { res: 'Reflexos', atr: 'INT', efeito: 'reduz à metade' } } },
  // Operacionais
  { nome: 'Algemas', tipo: 'operacional', categoria: 0, espacos: 1, efeito: 'Prende após agarrar. Escapar: Acrobacia DT 30.' },
  { nome: 'Arpéu', tipo: 'operacional', categoria: 0, espacos: 1, efeito: 'Prender: Pontaria DT 15. +5 em Atletismo para subir com corda.' },
  { nome: 'Bandoleira', tipo: 'operacional', categoria: 1, espacos: 1, efeito: '1x por rodada, sacar ou guardar um item como ação livre.' },
  { nome: 'Binóculos', tipo: 'operacional', categoria: 0, espacos: 1, efeito: '+5 em Percepção para observar coisas distantes.' },
  { nome: 'Bloqueador de sinal', tipo: 'operacional', categoria: 1, espacos: 1, efeito: 'Impede celulares em alcance médio de se conectarem.' },
  { nome: 'Cicatrizante', tipo: 'operacional', categoria: 1, espacos: 1, efeito: 'Ação padrão: cura 2d8+2 PV em você ou ser adjacente. Consumível.',
    ataque: { dano: '2d8+2', tipo: 'Cura' } },
  { nome: 'Corda', tipo: 'operacional', categoria: 0, espacos: 1, efeito: '10m. +5 em Atletismo para descer.' },
  { nome: 'Equipamento de sobrevivência', tipo: 'operacional', categoria: 0, espacos: 2, efeito: '+5 em Sobrevivência para acampar e orientar-se, mesmo sem treino.' },
  { nome: 'Lanterna tática', tipo: 'operacional', categoria: 1, espacos: 1, efeito: 'Cone de 9m. Ação de movimento: ofusca um ser em alcance curto por 1 rodada.' },
  { nome: 'Máscara de gás', tipo: 'operacional', categoria: 0, espacos: 1, efeito: '+10 em Fortitude contra efeitos de respiração.' },
  { nome: 'Mochila militar', tipo: 'operacional', categoria: 1, espacos: 0, cargaExtra: 2, efeito: 'Não ocupa espaço e aumenta a carga em +2.' },
  { nome: 'Óculos de visão térmica', tipo: 'operacional', categoria: 1, espacos: 1, efeito: 'Elimina penalidade por camuflagem.' },
  { nome: 'Pé de cabra', tipo: 'operacional', categoria: 0, espacos: 1, efeito: '+5 em Força para arrombar. Pode ser usado como bastão (1d6/1d8).',
    ataque: { dano: '1d6', tipo: 'I', pericia: 'Luta', critico: 'x2' } },
  { nome: 'Pistola de dardos', tipo: 'operacional', categoria: 1, espacos: 1, efeito: 'Alcance curto. Acerto: inconsciente até o fim da cena. 2 dardos.',
    ataque: { dano: '0', tipo: '—', alcance: 'Curto', pericia: 'Pontaria', dt: { res: 'Fortitude', atr: 'AGI', efeito: 'reduz para desprevenido e lento por 1 rodada' } } },
  { nome: 'Pistola sinalizadora', tipo: 'operacional', categoria: 0, espacos: 1, efeito: 'Arma de disparo leve, 2 cargas.',
    ataque: { dano: '2d6', tipo: 'Fogo', alcance: 'Curto', pericia: 'Pontaria', critico: 'x2' } },
  { nome: 'Soqueira', tipo: 'operacional', categoria: 0, espacos: 1, efeito: '+1 no dano desarmado e o torna letal. Aceita modificações de armas corpo a corpo.',
    ataque: { dano: '1d3+1', tipo: 'I', pericia: 'Luta', critico: 'x2' } },
  { nome: 'Spray de pimenta', tipo: 'operacional', categoria: 1, espacos: 1, efeito: 'Ser adjacente fica cego por 1d4 rodadas. 2 usos.',
    ataque: { dano: '0', tipo: '—', dt: { res: 'Fortitude', atr: 'AGI', efeito: 'evita' } } },
  { nome: 'Taser', tipo: 'operacional', categoria: 1, espacos: 1, efeito: 'Ser adjacente: 1d6 de eletricidade e atordoado 1 rodada. 2 usos.',
    ataque: { dano: '1d6', tipo: 'Eletricidade', dt: { res: 'Fortitude', atr: 'AGI', efeito: 'evita o atordoamento' } } },
  { nome: 'Traje hazmat', tipo: 'operacional', categoria: 1, espacos: 2, rd: 'Químico 10', efeito: '+5 em resistência contra efeitos ambientais e resistência a químico 10.' },
];

export const PERICIAS_CARGA = ['Acrobacia', 'Crime', 'Furtividade'];
