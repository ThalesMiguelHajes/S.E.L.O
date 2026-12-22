// Itens paranormais (Tabela 3.10, pág. 67) e Itens Amaldiçoados (págs. 144–151 do livro).
import type { Atributo } from '../rules';
import type { EquipCat } from './equipamentos';

export type Elemento = 'Sangue' | 'Morte' | 'Conhecimento' | 'Energia' | 'Medo' | 'Varia';
export type AlvoMaldicao = 'arma' | 'protecao' | 'acessorio';

export interface Maldicao {
  id: string; nome: string; elemento: Elemento; alvo: AlvoMaldicao; efeito: string;
  // efeitos automáticos
  danoExtra?: string; danoExtraMultiplica?: boolean; tipoExtra?: string;
  margemDobra?: boolean;
  defesa?: number;              // empunhada/vestida
  rd?: string;                  // texto de resistência
  pericia?: { nome: string; valor: number };
  atributo?: Atributo;          // +1 no atributo (não acumula)
  pe?: number; pv?: number; dt?: number; deslocamento?: number;
  ignoraCargaEm?: string;
  soCorpoACorpo?: boolean;
}

export const MALDICOES: Maldicao[] = [
  // ===== Armas =====
  { id: 'antielemento', nome: 'Antielemento', elemento: 'Conhecimento', alvo: 'arma', efeito: 'Contra criaturas de um elemento: gaste 2 PE; se acertar, +4d8 de dano.' },
  { id: 'ritualistica', nome: 'Ritualística', elemento: 'Conhecimento', alvo: 'arma', efeito: 'Armazena um ritual; ao acertar, descarrega como ação livre no alvo.' },
  { id: 'senciente', nome: 'Senciente', elemento: 'Conhecimento', alvo: 'arma', efeito: 'Movimento + 2 PE: a arma flutua e ataca sozinha 1x/rodada (1 PE/turno para manter).' },
  { id: 'empuxo', nome: 'Empuxo', elemento: 'Energia', alvo: 'arma', soCorpoACorpo: true, efeito: 'Pode ser arremessada (alcance curto, +1 dado de dano) e volta para você.' },
  { id: 'energetica', nome: 'Energética', elemento: 'Energia', alvo: 'arma', efeito: '2 PE por ataque: +5 no ataque, ignora RD e o dano vira Energia.' },
  { id: 'vibrante', nome: 'Vibrante', elemento: 'Energia', alvo: 'arma', efeito: 'Recebe a habilidade Ataque Extra (ou ela custa –1 PE).' },
  { id: 'consumidora', nome: 'Consumidora', elemento: 'Morte', alvo: 'arma', efeito: 'Alvos atingidos ficam lentos na cena. 2 PE: se acertar, alvo imóvel por 1 rodada.' },
  { id: 'erosiva', nome: 'Erosiva', elemento: 'Morte', alvo: 'arma', danoExtra: '1d8', tipoExtra: 'Morte', efeito: '+1d8 de dano de Morte. 2 PE: se acertar, 2d4 de Morte por 2 rodadas.' },
  { id: 'repulsora', nome: 'Repulsora', elemento: 'Morte', alvo: 'arma', defesa: 2, efeito: '+2 de Defesa empunhada. Ao bloquear, 2 PE para +5 de Defesa.' },
  { id: 'lancinante', nome: 'Lancinante', elemento: 'Sangue', alvo: 'arma', danoExtra: '1d8', danoExtraMultiplica: true, tipoExtra: 'Sangue', efeito: '+1d8 de dano de Sangue (multiplicado no crítico).' },
  { id: 'predadora', nome: 'Predadora', elemento: 'Sangue', alvo: 'arma', margemDobra: true, efeito: 'Anula camuflagem/cobertura leves, +1 categoria de alcance e margem de ameaça dobrada.' },
  { id: 'sanguinaria', nome: 'Sanguinária', elemento: 'Sangue', alvo: 'arma', efeito: 'Alvo fica sangrando (cumulativo). No crítico, alvo fraco e você ganha 2d10 PV temporários.' },
  // ===== Proteções =====
  { id: 'abascanta', nome: 'Abascanta', elemento: 'Conhecimento', alvo: 'protecao', efeito: '+5 em resistência contra rituais. 1x/cena, reação + PE do ritual para refleti-lo.' },
  { id: 'profetica', nome: 'Profética', elemento: 'Conhecimento', alvo: 'protecao', rd: 'Conhecimento 10', efeito: 'Resistência a Conhecimento 10. 2 PE: rerrola um teste de resistência.' },
  { id: 'sombria', nome: 'Sombria', elemento: 'Conhecimento', alvo: 'protecao', pericia: { nome: 'Furtividade', valor: 5 }, ignoraCargaEm: 'Furtividade', efeito: '+5 em Furtividade e ignora a penalidade de carga nela. Pode parecer roupa comum.' },
  { id: 'cinetica', nome: 'Cinética', elemento: 'Energia', alvo: 'protecao', defesa: 2, rd: 'Dano 2 (leve/escudo) ou 5 (pesada)', efeito: '+2 de Defesa e resistência a dano 2 (leve/escudo) ou 5 (pesada).' },
  { id: 'lepida', nome: 'Lépida', elemento: 'Energia', alvo: 'protecao', pericia: { nome: 'Atletismo', valor: 10 }, deslocamento: 3, efeito: '+10 em Atletismo e +3m de deslocamento. 2 PE: movimento sobrenatural.' },
  { id: 'voltaica', nome: 'Voltaica', elemento: 'Energia', alvo: 'protecao', rd: 'Energia 10', efeito: 'Resistência a Energia 10. Movimento + 2 PE: 2d6 de Energia nos adjacentes por turno.' },
  { id: 'letargica', nome: 'Letárgica', elemento: 'Morte', alvo: 'protecao', defesa: 2, efeito: '+2 de Defesa. 25% (leve/escudo) ou 50% (pesada) de ignorar dano extra de crítico e furtivo.' },
  { id: 'repulsiva', nome: 'Repulsiva', elemento: 'Morte', alvo: 'protecao', rd: 'Morte 10', efeito: 'Resistência a Morte 10. Movimento + 2 PE: quem te atacar corpo a corpo sofre 2d8 de Morte.' },
  { id: 'regenerativa', nome: 'Regenerativa', elemento: 'Sangue', alvo: 'protecao', rd: 'Sangue 10', efeito: 'Resistência a Sangue 10. Movimento + 1 PE: recupera 1d12 PV.' },
  { id: 'sadica', nome: 'Sádica', elemento: 'Sangue', alvo: 'protecao', efeito: '+1 em ataque e dano para cada 10 de dano sofrido desde seu último turno.' },
  // ===== Acessórios (utensílios e vestimentas) =====
  { id: 'conjuracao', nome: 'Conjuração', elemento: 'Conhecimento', alvo: 'acessorio', efeito: 'Contém um ritual de 1º círculo que você pode conjurar (ou ele custa –1 PE).' },
  { id: 'escudo-mental', nome: 'Escudo Mental', elemento: 'Conhecimento', alvo: 'acessorio', rd: 'Mental 10', efeito: 'Resistência mental 10.' },
  { id: 'reflexao', nome: 'Reflexão', elemento: 'Conhecimento', alvo: 'acessorio', efeito: '1x/rodada, PE do ritual para refleti-lo de volta.' },
  { id: 'sagacidade', nome: 'Sagacidade', elemento: 'Conhecimento', alvo: 'acessorio', atributo: 'INT', efeito: '+1 em Intelecto (não dá perícias).' },
  { id: 'carisma', nome: 'Carisma', elemento: 'Energia', alvo: 'acessorio', atributo: 'PRE', efeito: '+1 em Presença (não dá PE).' },
  { id: 'defesa', nome: 'Defesa', elemento: 'Energia', alvo: 'acessorio', defesa: 5, efeito: '+5 de Defesa.' },
  { id: 'destreza', nome: 'Destreza', elemento: 'Energia', alvo: 'acessorio', atributo: 'AGI', efeito: '+1 em Agilidade.' },
  { id: 'potencia', nome: 'Potência', elemento: 'Energia', alvo: 'acessorio', dt: 1, efeito: '+1 na DT das suas habilidades, poderes e rituais.' },
  { id: 'esforco', nome: 'Esforço Adicional', elemento: 'Morte', alvo: 'acessorio', pe: 5, efeito: '+5 PE (após um dia de uso).' },
  { id: 'disposicao', nome: 'Disposição', elemento: 'Sangue', alvo: 'acessorio', atributo: 'VIG', efeito: '+1 em Vigor.' },
  { id: 'pujanca', nome: 'Pujança', elemento: 'Sangue', alvo: 'acessorio', atributo: 'FOR', efeito: '+1 em Força.' },
  { id: 'vitalidade', nome: 'Vitalidade', elemento: 'Sangue', alvo: 'acessorio', pv: 15, efeito: '+15 PV (após um dia de uso).' },
  { id: 'protecao-elemental', nome: 'Proteção Elemental', elemento: 'Varia', alvo: 'acessorio', rd: 'um elemento 10', efeito: 'Resistência 10 contra um elemento (conta como item desse elemento).' },
];

export const maldicaoPorId = (id: string) => MALDICOES.find(m => m.id === id);

/** Quem oprime quem: Sangue > Conhecimento > Energia > Morte > Sangue. */
export const OPRIME: Partial<Record<Elemento, Elemento>> = { Sangue: 'Conhecimento', Conhecimento: 'Energia', Energia: 'Morte', Morte: 'Sangue' };
export const opostos = (a: Elemento, b: Elemento) => OPRIME[a] === b || OPRIME[b] === a;

export const PRECO_MALDICAO: Record<string, string> = {
  Conhecimento: 'Ao falhar em teste de Intelecto, perde 2 SAN por maldição de Conhecimento.',
  Energia: 'Ao falhar em teste de Agilidade, perde 2 SAN por maldição de Energia.',
  Morte: 'Ao falhar em teste de Presença, perde 2 SAN por maldição de Morte.',
  Sangue: 'Ao falhar em teste de Força ou Vigor, perde 2 SAN por maldição de Sangue.',
  Medo: 'Cada item de Medo tem um preço próprio definido pelo mestre.',
};
/** Atributos cujo teste falho cobra o preço. */
export const ATR_PRECO: Record<string, Atributo[]> = { Conhecimento: ['INT'], Energia: ['AGI'], Morte: ['PRE'], Sangue: ['FOR', 'VIG'] };

/** A 1ª maldição aumenta a categoria em II, as seguintes em I. */
export const categoriaMaldicoes = (n: number) => (n <= 0 ? 0 : n + 1);

const P = (nome: string, efeito: string, categoria = 2, espacos = 1): EquipCat => ({ nome, tipo: 'paranormal', categoria, espacos, efeito });
const E = (nome: string, elemento: Elemento, efeito: string, categoria = 2): EquipCat & { elemento: Elemento } =>
  ({ nome, tipo: 'amaldicoado', categoria, espacos: 1, efeito, elemento });

export const PARANORMAIS: EquipCat[] = [
  ...(['Sangue', 'Morte', 'Conhecimento', 'Energia'] as const).map(el => P(`Amarras de ${el}`,
    `Imobiliza criaturas vulneráveis a ${el}. Armadilha (ação completa + 2 PE, Reflexos DT Int) ou laçar (padrão + 1 PE, Vontade DT Agi).`)),
  P('Câmera de aura paranormal', 'Ação padrão + 1 PE: a foto revela auras paranormais na cor do elemento.'),
  ...(['Sangue', 'Morte', 'Conhecimento', 'Energia', 'Medo'] as const).map(el => P(`Componentes ritualísticos de ${el}`,
    `Necessários para conjurar rituais de ${el}.`, 0)),
  P('Emissor de pulsos paranormais', 'Ação completa + 1 PE: atrai criaturas de um elemento e afasta as do oposto (Vontade DT Pre).'),
  P('Escuta de ruídos paranormais', 'Ação completa + 2 PE: grava por 24h. +5 em Ocultismo para identificar criatura.'),
  P('Medidor de estabilidade da membrana', 'Treinado em Ocultismo: avalia o estado da Membrana numa área.'),
  ...(['Sangue', 'Morte', 'Conhecimento', 'Energia'] as const).map(el => P(`Scanner de manifestação paranormal de ${el}`,
    `Ação padrão, 1 PE/rodada: sabe a direção de manifestações de ${el} em alcance longo.`)),
];

export const AMALDICOADOS_ESPECIAIS: (EquipCat & { elemento: Elemento })[] = [
  E('Pérola de Sangue', 'Sangue', 'Movimento: +5 em testes de AGI, FOR e VIG na cena. Depois, Fortitude DT 20 ou fatigado (falha por 5+: parada cardíaca).'),
  E('Coração Pulsante', 'Sangue', 'Reação: reduz um dano à metade. Fortitude DT 15 (+5 por uso no dia) ou o item é destruído.'),
  E('Coroa de Espinhos', 'Sangue', 'Reação: converte dano mental em dano de Sangue. Não recupera SAN por descanso. Ativa após 1 semana.'),
  E('Frasco de Vitalidade', 'Sangue', '1 minuto: guarda até 20 PV do seu sangue. Ação padrão: bebe e recupera (Fortitude DT 20 ou enjoado).'),
  E('Punhos Enraivecidos', 'Sangue', 'Desarmado: +1d8 de Sangue e letal. Ao acertar, ataque extra pagando 2, 4, 6… PE.'),
  E('Seringa de Transfiguração', 'Sangue', 'Suga sangue de um alvo e transfigura outra pessoa na aparência dele por 1 dia.'),
  E('Amarras Mortais', 'Morte', 'Padrão + 2 PE: agarrar alvo Grande ou menor em alcance curto com +10. Movimento: puxa o alvo.'),
  E('Casaco de Lodo', 'Morte', 'Resistência a corte, impacto, Morte e perfuração 5; vulnerável a balístico e Energia.'),
  E('Coletora', 'Morte', 'Punhal. Ação completa: mata alguém morrendo e armazena 1d8 PE (máx. 20). Descanso sempre ruim.'),
  E('Crânio Espiral', 'Morte', 'Ação livre: +1 ação padrão na rodada. Vontade DT 15 (+5 por uso) ou envelhece 1d4 anos.'),
  E('Vislumbre do Fim', 'Morte', 'Movimento: vê a morte de alguém (tempo restante, pior resistência e vulnerabilidades).'),
  E('Frasco de Lodo', 'Morte', 'Ação padrão: ferida recente cura 6d8+20; ferida antiga, 50%: cura 3d8+10 ou causa 3d8+10 de Morte. Uso único.'),
  E('Anéis do Elo Mental', 'Conhecimento', 'Duas pessoas ligadas telepaticamente: Vontade usa o melhor das duas; dano mental e condições compartilhados.'),
  E('Lanterna Reveladora', 'Conhecimento', 'Padrão + 1 PE: luz com efeito de Terceiro Olho por uma cena. Atrai criaturas de Sangue.'),
  E('Máscara das Pessoas nas Sombras', 'Conhecimento', 'Resistência a Conhecimento 10. Movimento + 2 PE: viaja entre sombras em alcance médio.'),
  E('Munição Jurada', 'Conhecimento', 'Vinculada a um ser: +10 no ataque, margem dobrada e +6d12 de Conhecimento. –2 Defesa e ataque contra outros.'),
  E('Pergaminho da Pertinácia', 'Conhecimento', 'Padrão: 5 PE temporários na cena. Ocultismo DT 15 (+5 por uso) ou se desfaz.'),
  E('Arcabuz dos Moretti', 'Energia', 'Arma de fogo simples, uma mão, +2 no ataque, dano de Energia: 1d6 define 2d4/2d6/2d8/2d10/2d12/2d20. Curto, x3, sem munição.'),
  E('Bateria Reversa', 'Energia', 'Padrão + 2 PE: drena ou recarrega aparelhos. Ocultismo DT 15 (+5 por uso) ou explode (12d6 Energia em 3m).'),
  E('Peitoral da Segunda Chance', 'Energia', 'Ao chegar a 0 PV, gasta 5 PE e volta com 4d10 PV. Chance de 1 em 1d10 de morrer.'),
  E('Relógio de Arnaldo', 'Energia', '1x/rodada, 1 PE (+1 por uso no dia): rerrola um dado com resultado 1. Item único.'),
  E('Talismã da Sorte', 'Energia', 'Reação + 3 PE ao sofrer dano: 1d4 — 2–3 evita; 4 evita e queima; 1 sofre o dobro e queima.'),
  E('Teclado de Conexão Neural', 'Energia', '+10 para hackear, metade do tempo. 1d6 de dano mental por rodada de uso.'),
  E('Tela do Pesadelo', 'Energia', 'Padrão + 2 PE: quem tocar faz Vontade (DT +5) ou fica atordoado e sofre 4d6 mental por rodada.'),
  E('Veículo Energizado', 'Energia', 'Não usa combustível. Reação + Pilotagem DT 25: atravessa um objeto.'),
  E('Jaqueta de Veríssimo', 'Medo', 'Resistência a dano paranormal 15. Reação + 2 PE: recebe o dano no lugar de aliado adjacente. Item único.', 4),
  E('Dedo Decepado', 'Varia', 'Dá um poder paranormal do dono do dedo. Descanso: 1 em 1d4 não recupera nada. –10 em Diplomacia se visto.'),
  ...[1, 2, 3, 4].map(c => E(`Selo paranormal (${c}º círculo)`, 'Varia', 'Contém um ritual. Ação padrão: lê e conjura, depois vira cinzas. Precisa conhecer ou Ocultismo DT 20 + custo.', c)),
];
