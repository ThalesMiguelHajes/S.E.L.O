// Apêndice: condições (Livro de Regras v1.3) e Tabela 5.1 (efeitos de insanidade).
import type { Agente } from '../rules';
export const CONDICOES: Record<string, string> = {
 "Abalado": "O personagem sofre – O em testes. Se ficar abalado novamente, em vez disso fica apavorado. Condição de medo.",
 "Agarrado": "O personagem fica desprevenido e imóvel, sofre – O em testes de ataque e só pode atacar com armas leves. Um personagem fazendo um ataque à distância contra um alvo envolvido na manobra agarrar tem 50% de chance de acertar o alvo errado. Condição de paralisia.",
 "Alquebrado": "O custo em pontos de esforço das habilidades e dos rituais do personagem aumenta em +1. Condição mental.",
 "Apavorado": "O personagem sofre – OO em testes de perícia e deve fugir da fonte do medo da maneira mais eficiente possível (mas pode parar de fazê-lo assim que a perder de vista ou se afastar mais do que alcance médio). Se não puder, poderá agir, mas não poderá se aproximar voluntariamente da fonte do medo. Condição de medo.",
 "Asfixiado": "O personagem não pode respirar. Um personagem asfixiado pode prender a respiração por um número de rodadas igual ao seu Vigor. Depois disso, deve fazer um teste de Fortitude por rodada (DT 5 + 5 por teste anterior). Se falhar, cai inconsciente e perde 1d6 PV por rodada até respirar novamente ou morrer.",
 "Atordoado": "O personagem fica desprevenido e não pode fazer ações. Condição mental.",
 "Caído": "Deitado no chão. O personagem sofre – OO em ataques corpo a corpo e seu deslocamento é reduzido a 1,5m. Além disso, sofre –5 na Defesa contra ataques corpo a corpo, mas recebe +5 na Defesa contra ataques à distância.",
 "Cego": "O personagem fica desprevenido e lento, não pode fazer testes de Percepção para observar e sofre – OO em testes de perícias baseadas em Agilidade ou Força. Todos os alvos de seus ataques recebem camuflagem total. Você é considerado cego enquanto estiver em uma área de escuridão total, a menos que algo lhe permita perceber no escuro. Condição de sentidos.",
 "Confuso": "O personagem comporta-se de modo aleatório. Role 1d6 no início de seus turnos: 1) Movimenta-se em uma direção escolhida por uma rolagem de 1d8; 2-3) Não pode fazer ações e fica balbuciando de forma incoerente; 4-5) Usa a arma que estiver empunhando para atacar o ser mais próximo, ou a si mesmo se estiver sozinho (nesse caso, apenas role o dano); 6) A condição termina e pode agir normalmente. Condição mental.",
 "Debilitado": "O personagem sofre – OO em testes de Agilidade, Força e Vigor. Se o personagem ficar debilitado novamente, em vez disso fica inconsciente.",
 "Desprevenido": "Despreparado para reagir. O personagem sofre –5 na Defesa e – O Reflexos. Você fica desprevenido contra inimigos que não possa perceber.",
 "Doente": "Sob efeito de uma doença.",
 "Em Chamas": "O personagem está pegando fogo. No início de seus turnos, sofre 1d6 pontos de dano de fogo. O personagem pode gastar uma ação padrão para apagar o fogo com as mãos. Imersão em água também apaga as chamas.",
 "Enjoado": "O personagem só pode realizar uma ação padrão ou de movimento (não ambas) por rodada.",
 "Enlouquecendo": "Se iniciar três turnos enlouquecendo na mesma cena (não necessariamente consecutivos), você fica insano — seu personagem se torna um NPC. A condição pode ser encerrada com um teste de Diplomacia (DT 20 +5 por vez que já tiver sido acalmado na cena) ou por qualquer efeito que cure pelo menos 1 de Sanidade.",
 "Enredado": "O personagem fica lento, vulnerável e sofre – O em testes de ataque. Condição de paralisia.",
 "Envenenado": "Varia de acordo com o veneno. Pode ser outra condição (por exemplo, fraco ou enjoado) ou dano recorrente (por exemplo, 1d12 pontos de dano de veneno por rodada). A descrição do veneno determina a duração dele (caso nada seja dito, a condição dura pela cena). Dano recorrente de condições envenenado sempre se acumula (mesmo se as condições ou fontes que as causam forem iguais).",
 "Esmorecido": "O personagem sofre – OO em testes de Intelecto e Presença. Condição mental.",
 "Exausto": "O personagem fica debilitado, lento e vulnerável. Se ficar exausto novamente, em vez disso fica inconsciente. Condição de fadiga.",
 "Fascinado": "Com a atenção presa em alguma coisa. O personagem sofre – OO em Percepção e não pode fazer ações, exceto observar aquilo que o fascinou. Qualquer ação hostil contra o personagem anula esta condição. Balançar um ser fascinado para tirá-lo desse estado gasta uma ação padrão. Condição mental.",
 "Fatigado": "O personagem fica fraco e vulnerável. Se o personagem ficar fatigado novamente, em vez disso fica exausto. Condição de fadiga.",
 "Fraco": "O personagem sofre – O em testes de Agilidade, Força e Vigor. Se ficar fraco novamente, em vez disso fica debilitado.",
 "Frustrado": "O personagem sofre – O em testes de Intelecto e Presença. Se ficar frustrado novamente, em vez disso fica esmorecido. Condição mental.",
 "Imóvel": "Todas as formas de deslocamento do personagem são reduzidas a 0m. Condição de paralisia.",
 "Inconsciente": "O personagem fica indefeso e não pode fazer ações, incluindo reações. Balançar um ser para acordá-lo gasta uma ação padrão.",
 "Indefeso": "O personagem é considerado desprevenido, mas sofre –10 na Defesa, falha automaticamente em testes de Reflexos e pode sofrer golpes de misericórdia. A menos que especificado o contrário, condições terminam no fim da cena.",
 "Lento": "Todas as formas de deslocamento do personagem são reduzidas à metade (arredonde para baixo para o primeiro incremento de 1,5m) e ele não pode correr ou fazer investidas. Condição de paralisia.",
 "Machucado": "O personagem tem metade ou menos de seus pontos de vida totais.",
 "Morrendo": "Com 0 pontos de vida. Se iniciar três turnos morrendo na mesma cena (não necessariamente consecutivos), você morre. A condição pode ser encerrada com um teste de Medicina (DT 20 +5 por vez que já tiver sido estabilizado na cena) ou por efeitos específicos.",
 "Ofuscado": "O personagem sofre – O em testes de ataque e de Percepção. Condição de sentidos.",
 "Paralisado": "O personagem fica imóvel e indefeso e só pode realizar ações puramente mentais. Condição de paralisia.",
 "Pasmo": "O personagem não pode fazer ações. Condição mental.",
 "Perturbado": "Na primeira vez que isso acontece em uma cena, você recebe um efeito de insanidade (veja a p. 111).",
 "Petrificado": "O personagem fica inconsciente e recebe resistência a dano 10.",
 "Sangrando": "Com um ferimento aberto. No início de seus turnos, o personagem deve fazer um teste de Vigor (DT 20). Se passar, estabiliza e remove essa condição. Se falhar, perde 1d6 pontos de vida e continua sangrando. Também é possível estabilizar alguém com uma ação completa e um teste de Medicina (DT 20).",
 "Surdo": "O personagem não pode fazer testes de Percepção para ouvir e sofre – OO em testes de Iniciativa. Além disso, é considerado em condição ruim para lançar rituais. Condição de sentidos.",
 "Surpreendido": "Não ciente de seus inimigos. O personagem fica desprevenido e não pode fazer ações.",
 "Vulnerável": "O personagem sofre –2 na Defesa."
};

/** Penalidade em dados (–O = um dado a menos) por condição. */
export function penDados(a: Agente, atr: string, tipo: 'atributo' | 'pericia' | 'ataque', pericia = ''): number {
  const c = new Set(a.condicoes ?? []);
  let p = 0;
  if (c.has('Abalado')) p += 1;
  if (c.has('Apavorado') && tipo !== 'atributo') p += 2;
  if (['AGI', 'FOR', 'VIG'].includes(atr)) p += c.has('Debilitado') || c.has('Exausto') ? 2 : c.has('Fraco') || c.has('Fatigado') ? 1 : 0;
  if (['INT', 'PRE'].includes(atr)) p += c.has('Esmorecido') ? 2 : c.has('Frustrado') ? 1 : 0;
  if (tipo === 'ataque' && (c.has('Agarrado') || c.has('Enredado') || c.has('Ofuscado'))) p += 1;
  if (pericia === 'Percepção' && (c.has('Ofuscado'))) p += 1;
  if (pericia === 'Percepção' && c.has('Fascinado')) p += 2;
  // Cego: –OO em testes de perícias de Agilidade ou Força (não em testes de atributo puros).
  if (c.has('Cego') && tipo !== 'atributo' && ['AGI', 'FOR'].includes(atr)) p += 2;
  // Caído: –OO em ataques corpo a corpo (Luta).
  if (c.has('Caído') && tipo === 'ataque' && pericia === 'Luta') p += 2;
  if (pericia === 'Reflexos' && (['Desprevenido', 'Atordoado', 'Surpreendido', 'Agarrado', 'Cego', 'Indefeso', 'Inconsciente', 'Paralisado'].some(x => c.has(x)))) p += 1;
  if (pericia === 'Iniciativa' && c.has('Surdo')) p += 2;
  return p;
}
/** Penalidade de Defesa por condições. */
export function penDefesa(a: Agente): number {
  const c = new Set(a.condicoes ?? []);
  const indef = ['Indefeso', 'Inconsciente', 'Paralisado', 'Petrificado'].some(x => c.has(x));
  const desp = indef || ['Desprevenido', 'Agarrado', 'Atordoado', 'Cego', 'Surpreendido'].some(x => c.has(x));
  const vuln = ['Vulnerável', 'Enredado', 'Exausto', 'Fatigado'].some(x => c.has(x));
  return (indef ? 10 : desp ? 5 : 0) + (vuln ? 2 : 0);
}

export const INSANIDADE = [
 'Você busca dor. Seja sentir dor ou causar dor.',
 'Quando olha o rosto de uma pessoa, vê sua imagem distorcida, com pedaços de animais ou monstros mesclados à face dela.',
 'Todas as vozes ficam deturpadas, como se fossem faladas por um monstro.',
 'Você escuta uma voz na sua cabeça que repete constantemente que você está mentindo.',
 'O seu sangue parece estar quente, como se quisesse sair de dentro do seu corpo.',
 'Você vê rostos humanos e monstruosos nas sombras, sempre encarando você.',
 'Uma fome constante domina seu corpo, como se você não pudesse ser saciado.',
 'Um gosto permanente de ferro domina seu paladar, como se sua boca estivesse tomada por sangue.',
 'A luz incomoda seus olhos a ponto de você precisar escondê-los o tempo todo.',
 'Falar é praticamente impossível. É como se algo externo controlasse o que você fala.',
 'Seus olhos coçam violentamente, e só parece que vão parar quando forem arrancados.',
 'Sua memória começa a falhar: eventos de mais de uma hora atrás ficam nebulosos.',
 'As emoções se confundem. Algo feliz desperta raiva e algo dolorido desperta felicidade.',
 'Você sente necessidade de descrever todas as ações da maneira mais grotesca possível.',
 'Existem vermes dentro de seu corpo, correndo por veias e órgãos. Você tem certeza disso.',
 'Você acha que está sob efeito constante de um ritual que o deixa mais poderoso.',
 'Suas mãos estão furadas e as coisas caem de seus bolsos.',
 'Você acredita que tudo é fruto da sorte, deixando suas decisões para o acaso.',
 'As coisas estão fervendo, mas você gosta da dor.',
 'Apenas o fim das coisas deve ser celebrado. E você precisa dar fim.',
];
