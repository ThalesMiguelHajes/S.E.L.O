// Capítulo 1 (classes, trilhas, origens) e Capítulo 5 (poderes paranormais) — Livro de Regras v1.3.
import type { ClasseId } from '../rules';
export interface Texto { nome: string; texto: string; prereq?: string }
export interface NivelTrilha { nex: number; nome: string; texto: string }
export interface Trilha { nome: string; intro: string; niveis: NivelTrilha[] }
export interface DadosClasse { habilidades: Texto[]; poderes: Texto[]; trilhas: Trilha[]; progressao: { nex: number; texto: string }[] }
export interface PoderParanormal { nome: string; elemento: string; texto: string; prereq: string; afinidade: string }

export const DADOS_CLASSES: Record<ClasseId, DadosClasse> = {
 "combatente": {
  "habilidades": [
   {
    "nome": "Ataque Especial",
    "texto": "Quando faz um ataque, você pode gastar 2 PE para receber +5 no teste de ataque ou na rolagem de dano. Conforme avança de NEX, você pode gastar +1 PE para receber mais bônus de +5 (veja a Tabela 1.3). Você pode aplicar cada bônus de +5 em ataque ou dano. Por exemplo, em NEX 55%, você pode gastar 4 PE para receber +5 no teste de ataque e +10 na rolagem de dano."
   },
   {
    "nome": "Habilidade de Trilha",
    "texto": "Em NEX 10% você escolhe uma das trilhas de combatente e recebe o primeiro poder da trilha escolhida. Você recebe um novo poder da trilha escolhida em NEX 40%, 65% e 99%. Veja a descrição das trilhas nas páginas 26 e 27."
   },
   {
    "nome": "Poder de Combatente",
    "texto": "Em NEX 15%, você recebe um poder de combatente à sua escolha. Você recebe um novo poder de combatente em NEX 30% e a cada 15% de NEX subsequentes, conforme indicado na tabela. Veja a lista de poderes a seguir."
   },
   {
    "nome": "Aumento de Atributo",
    "texto": "Em NEX 20%, e novamente em NEX 50%, 80% e 95%, aumente um atributo a sua escolha em +1. Você não pode aumentar um atributo além de 5 desta forma."
   },
   {
    "nome": "Grau de Treinamento",
    "texto": "Em NEX 35%, e novamente em NEX 70%, escolha um número de perícias treinadas igual a 2 + Int. Seu grau de treinamento nessas perícias aumenta em um (de treinado para veterano ou de veterano para expert)."
   },
   {
    "nome": "Versatilidade",
    "texto": "Em NEX 50%, escolha entre receber um poder de combatente ou o primeiro poder de uma trilha de combatente que não a sua."
   }
  ],
  "poderes": [
   {
    "nome": "Armamento Pesado",
    "texto": "Você recebe proficiência com armas pesadas. Pré-requisito: For 2.",
    "prereq": "For 2"
   },
   {
    "nome": "Artista Marcial",
    "texto": "Seus ataques desarmados causam 1d6 pontos de dano, podem causar dano letal e se tornam ágeis (veja p. 59). Em NEX 35%, o dano aumenta para 1d8 e, em NEX 70%, para 1d10.",
    "prereq": ""
   },
   {
    "nome": "Ataque de Oportunidade",
    "texto": "Sempre que um ser sair voluntariamente de um espaço adjacente ao seu, você pode gastar uma reação e 1 PE para fazer um ataque corpo a corpo contra ele.",
    "prereq": ""
   },
   {
    "nome": "Combater com Duas Armas",
    "texto": "Se estiver empunhando duas armas (e pelo menos uma for leve) e fizer a ação agredir, você pode fazer dois ataques, um com cada arma. Se fizer isso, sofre – O em todos os testes de ataque até o seu próximo turno. Pré-requisitos: Agi 3, treinado em Luta ou Pontaria.",
    "prereq": ""
   },
   {
    "nome": "Combate Defensivo",
    "texto": "Quando usa a ação agredir, você pode combater defensivamente. Se fizer isso, até seu próximo turno, sofre – O em todos os testes de ataque, mas recebe +5 na Defesa. Pré-requisito: Int 2.",
    "prereq": "Int 2"
   },
   {
    "nome": "Golpe Demolidor",
    "texto": "Quando usa a manobra quebrar ou ataca um objeto, você pode gastar 1 PE para causar dois dados de dano extra do mesmo tipo de sua arma. Pré-requisitos: For 2, treinado em Luta.",
    "prereq": ""
   },
   {
    "nome": "Golpe Pesado",
    "texto": "Enquanto estiver empunhando uma arma corpo a corpo, o dano dela aumenta em mais um dado do mesmo tipo.",
    "prereq": ""
   },
   {
    "nome": "Incansável",
    "texto": "Uma vez por cena, você pode gastar 2 PE para fazer uma ação de investigação adicional, mas deve usar Força ou Agilidade como atributo-base do teste.",
    "prereq": ""
   },
   {
    "nome": "Presteza Atlética",
    "texto": "Quando faz um teste de facilitar a investigação, você pode gastar 1 PE para usar Força ou Agilidade no lugar do atributo-base da perícia. Se passar no teste, o próximo aliado que usar seu bônus também recebe + O no teste. Proteção Pesada. Você recebe proficiência com Proteções Pesadas. Pré-requisito: NEX 30%.",
    "prereq": "NEX 30%"
   },
   {
    "nome": "Reflexos Defensivos",
    "texto": "Você recebe +2 em Defesa e em testes de resistência. Pré-requisitos: Agi 2.",
    "prereq": ""
   },
   {
    "nome": "Saque Rápido",
    "texto": "Você pode sacar ou guardar itens como uma ação livre (em vez de ação de movimento). Além disso, caso esteja usando a regra opcional de contagem de munição, uma vez por rodada pode recarregar uma arma de disparo como uma ação livre. Pré-requisito: treinado em Iniciativa.",
    "prereq": "treinado em Iniciativa"
   },
   {
    "nome": "Segurar o Gatilho",
    "texto": "Sempre que acerta um ataque com uma arma de fogo, pode fazer outro ataque b Sentido Tático. Você pode gastar uma ação de movimento e 2 PE para analisar o ambiente. Se fizer isso, recebe um bônus em Defesa e em testes de resistência igual ao seu Intelecto até o final da cena. Pré-requisitos: Int 2, treinado em Percepção e Tática.",
    "prereq": ""
   },
   {
    "nome": "Tanque de Guerra",
    "texto": "Se estiver usando uma proteção pesada, a Defesa e a resistência a dano que ela fornece aumentam em +2. Pré-requisito: Proteção Pesada.",
    "prereq": "Proteção Pesada"
   },
   {
    "nome": "Tiro Certeiro",
    "texto": "Se estiver usando uma arma de disparo, você soma sua Agilidade nas rolagens de dano e ignora a penalidade contra alvos envolvidos em combate corpo a corpo (mesmo se não usar a ação mirar). Pré-requisito: treinado em Pontaria.",
    "prereq": "treinado em Pontaria"
   },
   {
    "nome": "Tiro de Cobertura",
    "texto": "Você pode gastar uma ação padrão e 1 PE para disparar uma arma de fogo na direção de um ser no alcance da arma para forçá-lo a se proteger. Faça um teste de Pontaria contra a Vontade do alvo. Se vencer, até o início do seu próximo turno o alvo não pode sair do lugar onde está e sofre –5 em testes de ataque. A critério do mestre, o alvo recebe +5 no teste de Vontade se estiver em um lugar extremamente perigoso, como uma casa em chamas ou um barco afundando. Este é um efeito de medo.",
    "prereq": ""
   },
   {
    "nome": "Transcender",
    "texto": "Escolha um poder paranormal (veja a página 114). Você recebe o poder escolhido, mas não ganha Sanidade neste aumento de NEX. Você pode escolher este poder várias vezes.",
    "prereq": ""
   },
   {
    "nome": "Treinamento em Perícia",
    "texto": "Escolha duas perícias. Você se torna treinado nessas perícias. A partir de NEX 35%, você pode escolher perícias nas quais já é treinado para se tornar veterano. A partir de NEX 70%, pode escolher perícias nas quais já é veterano para se tornar expert. Você pode escolher este poder várias vezes. b",
    "prereq": ""
   }
  ],
  "trilhas": [
   {
    "nome": "Aniquilador",
    "intro": "Você é treinado para abater alvos com eficiência e velocidade. Suas armas são suas melhores amigas e você cuida tão bem delas quanto de seus companheiros de equipe. Talvez até melhor.",
    "niveis": [
     {
      "nex": 10,
      "nome": "A Favorita",
      "texto": "Escolha uma arma para ser sua favorita, como katana ou fuzil de assalto. A categoria da arma escolhida é reduzida em I."
     },
     {
      "nex": 40,
      "nome": "Técnica Secreta",
      "texto": "A categoria da arma favorita passa a ser reduzida em II. Quando faz um ataque com ela, você pode gastar 2 PE para executar um dos efeitos abaixo como parte do ataque. Você pode adicionar mais efeitos gastando +2 PE por efeito adicional. Amplo. O ataque pode atingir um alvo adicional em seu alcance e adjacente ao original (use o mesmo teste de ataque para ambos). Destruidor. Aumenta o multiplicador de crítico da arma em +1."
     },
     {
      "nex": 65,
      "nome": "Técnica Sublime",
      "texto": "Você adiciona os seguintes efeitos à lista de sua Técnica Secreta: Letal. Aumenta a margem de ameaça em +2. Você pode escolher este efeito duas vezes para aumentar a margem de ameaça em +5. Perfurante. Ignora até 5 pontos de resistência a dano de qualquer tipo do alvo."
     },
     {
      "nex": 99,
      "nome": "Máquina de Matar",
      "texto": "A categoria da arma favorita passa a ser reduzida em III, ela recebe +2 na margem de ameaça e seu dano aumenta em um dado do mesmo tipo."
     }
    ]
   },
   {
    "nome": "Comandante de Campo",
    "intro": "Sem um oficial uma batalha não passa de uma briga de bar. Você é treinado para coordenar e auxiliar seus companheiros em combate, tomando decisões rápidas e tirando melhor proveito da situação e do talento de seus aliados.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Inspirar Confiança",
      "texto": "Sua liderança inspira seus aliados. Você pode gastar uma reação e 2 PE para fazer um aliado em alcance curto rolar novamente um teste recém realizado."
     },
     {
      "nex": 40,
      "nome": "Estrategista",
      "texto": "Você pode direcionar aliados em alcance curto. Gaste uma ação padrão e 1 PE por aliado que quiser direcionar (limitado pelo seu Intelecto). No próximo turno dos aliados afetados, eles ganham uma ação de movimento adicional."
     },
     {
      "nex": 65,
      "nome": "Brecha na Guarda",
      "texto": "Uma vez por rodada, quando um aliado causar dano em um inimigo que esteja em seu alcance curto, você pode gastar uma reação e 2 PE para que você ou outro aliado em alcance curto faça um ataque adicional contra o mesmo inimigo. Além disso, o alcance de inspirar confiança e estrategista aumenta para médio."
     },
     {
      "nex": 99,
      "nome": "Oficial Comandante",
      "texto": "Você pode gastar uma ação padrão e 5 PE para que cada aliado que você possa ver em alcance médio receba uma ação padrão adicional no próximo turno dele."
     }
    ]
   },
   {
    "nome": "Guerreiro",
    "intro": "Você treinou sua musculatura e movimentos a ponto de transformar seu corpo em uma verdadeira arma. Com golpes corpo a corpo tão poderosos quanto uma bala, você enfrenta inimigos sem medo.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Técnica Letal",
      "texto": "Você recebe um aumento de +2 na margem de ameaça com todos os seus ataques corpo a corpo."
     },
     {
      "nex": 40,
      "nome": "Revidar",
      "texto": "Sempre que bloquear um ataque, você pode gastar uma reação e 2 PE para fazer um ataque corpo a corpo no inimigo que o atacou."
     },
     {
      "nex": 65,
      "nome": "Força Opressora",
      "texto": "Quando acerta um ataque corpo a corpo, você pode gastar 1 PE para realizar uma manobra derrubar ou empurrar contra o alvo do ataque como ação livre. Se escolher empurrar, recebe um bônus de +5 para cada 10 pontos de dano que causou no alvo. Se escolher derrubar e vencer no teste oposto, você pode gastar 1 PE para fazer um ataque adicional contra o alvo caído."
     },
     {
      "nex": 99,
      "nome": "Potência Máxima",
      "texto": "Quando usa seu Ataque Especial com armas corpo a corpo, todos os bônus numéricos são dobrados. Por exemplo, se usar 5 PE para receber +5 no ataque e +15 no dano, você recebe +10 no ataque e +30 no dano."
     }
    ]
   },
   {
    "nome": "Operações Especiais",
    "intro": "Você é um combatente eficaz. Suas ações são calculadas e otimizadas, sempre antevendo os movimentos inimigos e se posicionando da maneira mais inteligente no campo de batalha.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Iniciativa Aprimorada",
      "texto": "Você recebe +5 em Iniciativa e uma ação de movimento adicional na primeira rodada."
     },
     {
      "nex": 40,
      "nome": "Ataque Extra",
      "texto": "Uma vez por rodada, quando faz um ataque, você pode gastar 2 PE para fazer um ataque adicional."
     },
     {
      "nex": 65,
      "nome": "Surto de Adrenalina",
      "texto": "Uma vez por rodada, você pode gastar 5 PE para realizar uma ação padrão ou de movimento adicional."
     },
     {
      "nex": 99,
      "nome": "Sempre Alerta",
      "texto": "Você recebe uma ação padrão adicional no início de cada cena de combate."
     }
    ]
   },
   {
    "nome": "Tropa de Choque",
    "intro": "Você é duro na queda. Treinou seu corpo para resistir a traumas f ísicos, tornando-o praticamente inquebrável, e por isso não teme se colocar entre seus aliados e o perigo.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Casca Grossa",
      "texto": "Você recebe +1 PV para cada 5% de NEX e, quando faz um bloqueio, soma seu Vigor na resistência a dano recebida."
     },
     {
      "nex": 40,
      "nome": "Cai Dentro",
      "texto": "Sempre que um oponente em alcance curto ataca um de seus aliados, você pode gastar uma reação e 1 PE para fazer com que esse oponente faça um teste de Vontade (DT Vig). Se falhar, o oponente deve atacar você em vez de seu aliado. Este poder só funciona se você puder ser efetivamente atacado e estiver no alcance do ataque (por exemplo, adjacente a um oponente atacando em corpo a corpo ou dentro do alcance de uma arma de ataque à distância). Um oponente que passe no teste de Vontade não pode ser afetado por seu poder Cai Dentro até o final da cena."
     },
     {
      "nex": 65,
      "nome": "Duro de Matar",
      "texto": "Ao sofrer dano não paranormal, você pode gastar uma reação e 2 PE para reduzir esse dano à metade. Em NEX 85%, você pode usar esta habilidade para reduzir dano paranormal."
     },
     {
      "nex": 99,
      "nome": "Inquebrável",
      "texto": "Enquanto estiver machucado, você recebe +5 na Defesa e resistência a dano 5. Enquanto estiver morrendo, em vez do normal, você não fica indefeso e ainda pode realizar ações. Você ainda segue as regras de morte normalmente."
     }
    ]
   }
  ],
  "progressao": [
   {
    "nex": 5,
    "texto": "Ataque especial (2 PE, +5)"
   },
   {
    "nex": 10,
    "texto": "Habilidade de trilha"
   },
   {
    "nex": 15,
    "texto": "Poder de combatente"
   },
   {
    "nex": 20,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 25,
    "texto": "Ataque especial (3 PE, +10)"
   },
   {
    "nex": 30,
    "texto": "Poder de combatente"
   },
   {
    "nex": 35,
    "texto": "Grau de treinamento"
   },
   {
    "nex": 40,
    "texto": "Habilidade de trilha"
   },
   {
    "nex": 45,
    "texto": "Poder de combatente"
   },
   {
    "nex": 50,
    "texto": "Aumento de atributo, versatilidade"
   },
   {
    "nex": 55,
    "texto": "Ataque especial (4 PE, +15)"
   },
   {
    "nex": 60,
    "texto": "Poder de combatente"
   },
   {
    "nex": 65,
    "texto": "Habilidade de trilha"
   },
   {
    "nex": 70,
    "texto": "Grau de treinamento"
   },
   {
    "nex": 75,
    "texto": "Poder de combatente"
   },
   {
    "nex": 80,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 85,
    "texto": "Ataque especial (5 PE, +20)"
   },
   {
    "nex": 90,
    "texto": "Poder de combatente"
   },
   {
    "nex": 95,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 99,
    "texto": "Habilidade de trilha"
   }
  ]
 },
 "especialista": {
  "habilidades": [
   {
    "nome": "Eclético",
    "texto": "Quando faz um teste de uma perícia, você pode gastar 2 PE para receber os benef ícios de ser treinado nesta perícia."
   },
   {
    "nome": "Perito",
    "texto": "Escolha duas perícias nas quais você é treinado (exceto Luta e Pontaria). Quando faz um teste de uma dessas perícias, você pode gastar 2 PE para somar +1d6 no resultado do teste. Conforme avança de NEX, você pode gastar +1 PE para aumentar o dado de bônus (veja a Tabela 1.4). Por exemplo, em NEX 55%, pode gastar 4 PE para receber +1d10 no teste."
   },
   {
    "nome": "Habilidade de Trilha",
    "texto": "Em NEX 10% você escolhe uma das trilhas de especialista disponíveis e recebe o primeiro poder da trilha escolhida. Você recebe um novo poder da trilha escolhida respectivamente em NEX 40%, 65% e 99%. Veja a descrição das trilhas nas páginas 30 e 31."
   },
   {
    "nome": "Poder de Especialista",
    "texto": "Em NEX 15%, você recebe um poder de especialista à sua escolha. Você recebe um novo poder de especialista em NEX 30% e a cada 15% de NEX subsequentes, conforme indicado na tabela. Veja a lista de poderes a seguir."
   },
   {
    "nome": "Aumento de Atributo",
    "texto": "Em NEX 20%, e novamente em NEX 50%, 80% e 95%, aumente um atributo a sua escolha em +1. Você não pode aumentar um atributo além de 5 desta forma."
   },
   {
    "nome": "Grau de Treinamento",
    "texto": "Em NEX 35%, e novamente em NEX 70%, escolha um número de perícias treinadas igual a 5 + Int. Seu grau de treinamento nessas perícias aumenta em um (de treinado para veterano ou de veterano para expert)."
   },
   {
    "nome": "Engenhosidade",
    "texto": "Em NEX 40%, quando usa sua habilidade Eclético, você pode gastar 2 PE adicionais para receber os benef ícios de ser veterano na perícia. Em NEX 75%, pode gastar 4 PE adicionais para receber os benef ícios de ser expert na perícia."
   },
   {
    "nome": "Versatilidade",
    "texto": "Em NEX 50%, escolha entre receber um poder de especialista ou o primeiro poder de uma trilha de especialista que não a sua."
   }
  ],
  "poderes": [
   {
    "nome": "Artista Marcial",
    "texto": "Seus ataques desarmados causam 1d6 pontos de dano, podem causar dano letal e contam como armas ágeis. Em NEX 35%, o dano aumenta para 1d8 e, em NEX 70%, para 1d10.",
    "prereq": ""
   },
   {
    "nome": "Balística Avançada",
    "texto": "Você recebe proficiência com armas táticas de fogo e +2 em rolagens de dano com armas de fogo.",
    "prereq": ""
   },
   {
    "nome": "Conhecimento Aplicado",
    "texto": "Quando faz um teste de perícia (exceto Luta e Pontaria), você pode gastar 2 PE para mudar o atributo-base da perícia para Int. Pré-requisito: Int 2.",
    "prereq": "Int 2"
   },
   {
    "nome": "Hacker",
    "texto": "Você recebe +5 em testes de Tecnologia para invadir sistemas e diminui o tempo necessário para hackear qualquer sistema para uma ação completa. Pré-requisito: treinado em Tecnologia.",
    "prereq": "treinado em Tecnologia"
   },
   {
    "nome": "Mãos Rápidas",
    "texto": "Ao fazer um teste de Crime, você pode pagar 1 PE para fazê-lo como uma ação livre. Pré-requisitos: Agi 3, treinado em Crime.",
    "prereq": ""
   },
   {
    "nome": "Mochila de Utilidades",
    "texto": "Um item a sua escolha (exceto armas) conta como uma categoria abaixo e ocupa 1 espaço a menos.",
    "prereq": ""
   },
   {
    "nome": "Movimento Tático",
    "texto": "Você pode gastar 1 PE para ignorar a penalidade em deslocamento por terreno dif ícil e por escalar até o final do turno. Pré-requisito: treinado em Atletismo.",
    "prereq": "treinado em Atletismo"
   },
   {
    "nome": "Na Trilha Certa",
    "texto": "Sempre que tiver sucesso em um teste para procurar pistas, você pode gastar 1 PE para receber + O no próximo teste. Os custos e os bônus são cumulativos (se passar num segundo teste, pode pagar 2 PE para receber um total de + OO no próximo teste, e assim por diante).",
    "prereq": ""
   },
   {
    "nome": "Nerd",
    "texto": "Você é um repositório de conhecimento útil (e inútil). Uma vez por cena, pode gastar 2 PE para fazer um teste de Atualidades (DT 20). Se passar, recebe uma informação útil para essa cena (se for uma investigação, uma dica para uma pista; se for um combate, uma fraqueza de um inimigo, e assim por diante). A fonte da informação pode ser desde um livro antigo que você leu na biblioteca até um episódio de sua série de ficção favorita.",
    "prereq": ""
   },
   {
    "nome": "Ninja Urbano",
    "texto": "Você recebe proficiência com armas táticas de ataque corpo a corpo e de disparo Pensamento Ágil. Uma vez por rodada, durante uma cena de investigação, você pode gastar 2 PE para fazer uma ação de procurar pistas adicional.",
    "prereq": ""
   },
   {
    "nome": "Perito em Explosivos",
    "texto": "Você soma seu Intelecto na DT para resistir aos seus explosivos e pode excluir dos efeitos da explosão um número de alvos igual ao seu valor de Intelecto.",
    "prereq": ""
   },
   {
    "nome": "Primeira Impressão",
    "texto": "Você recebe + OO no primeiro teste de Diplomacia, Enganação, Intimidação ou Intuição que fizer em uma cena.",
    "prereq": ""
   },
   {
    "nome": "Transcender",
    "texto": "Escolha um poder paranormal (veja a página 114). Você recebe o poder escolhido, mas não ganha Sanidade neste aumento de NEX. Você pode escolher este poder várias vezes.",
    "prereq": ""
   },
   {
    "nome": "Treinamento em Perícia",
    "texto": "Escolha duas perícias. Você se torna treinado nessas perícias. A partir de NEX 35%, você pode escolher perícias nas quais já é treinado para se tornar veterano. A partir de NEX 70%, pode escolher perícias nas quais já é veterano para se tornar expert. Você pode escolher este poder várias vezes. b",
    "prereq": ""
   }
  ],
  "trilhas": [
   {
    "nome": "Atirador de Elite",
    "intro": "Um tiro, uma morte. Ao contrário dos combatentes, você é perito em neutralizar ameaças de longe, terminando uma briga antes mesmo que ela comece. Você trata sua arma como uma ferramenta de precisão, sendo capaz de executar façanhas incríveis.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Mira de Elite",
      "texto": "Você recebe proficiência com armas de fogo que usam balas longas e soma seu Intelecto em rolagens de dano com essas armas."
     },
     {
      "nex": 40,
      "nome": "Disparo Letal",
      "texto": "Quando faz a ação mirar você pode gastar 1 PE para aumentar em +2 a margem de ameaça do próximo ataque que fizer até o final de seu próximo turno."
     },
     {
      "nex": 65,
      "nome": "Disparo Impactante",
      "texto": "Quando ataca com uma arma de fogo, você pode gastar 2 PE e, em vez de causar dano, fazer uma manobra entre derrubar, desarmar, empurrar ou quebrar."
     },
     {
      "nex": 99,
      "nome": "Atirar para Matar",
      "texto": "Quando faz um acerto crítico com uma arma de fogo, você causa dano máximo, sem precisar rolar dados."
     }
    ]
   },
   {
    "nome": "Infiltrador",
    "intro": "Você é um perito em infiltração e sabe neutralizar alvos desprevenidos sem causar alarde. Combinando talento acrobático, destreza manual e conhecimento técnico você é capaz de superar qualquer barreira de defesa, mesmo quando a missão parece impossível.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Ataque Furtivo",
      "texto": "Você sabe atingir os pontos vitais de um inimigo distraído. Uma vez por rodada, quando atinge um alvo desprevenido com um ataque corpo a corpo ou em alcance curto, ou um alvo que você esteja flanqueando, você pode gastar 1 PE para causar +1d6 pontos de dano do mesmo tipo da arma. Em NEX 40% o dano adicional aumenta para +2d6, em NEX 65% aumenta para +3d6 e em NEX 99% aumenta para +4d6."
     },
     {
      "nex": 40,
      "nome": "Gatuno",
      "texto": "Você recebe +5 em Atletismo e Crime e pode percorrer seu deslocamento normal quando se esconder sem penalidade (veja a perícia Furtividade)."
     },
     {
      "nex": 65,
      "nome": "Assassinar",
      "texto": "Você pode gastar uma ação de movimento e 3 PE para analisar um alvo em alcance curto. Até o fim de seu próximo turno, seu primeiro Ataque Furtivo que causar dano a ele tem seus dados de dano extras dessa habilidade dobrados. Além disso, se sofrer dano de seu ataque, o alvo fica inconsciente ou morrendo, à sua escolha (Fortitude DT Agi evita)."
     },
     {
      "nex": 99,
      "nome": "Sombra Fugaz",
      "texto": "Quando faz um teste de Furtividade após atacar ou fazer outra ação chamativa, você pode gastar 3 PE para não sofrer a penalidade de – OOO no teste."
     }
    ]
   },
   {
    "nome": "Médico de Campo",
    "intro": "Você é treinado em técnicas de primeiros socorros e tratamento de emergência, o que torna você um membro valioso para qualquer grupo de agentes. Ao contrário dos profissionais de saúde convencionais, você está acostumado com o campo de batalha e sabe tomar decisões rápidas no meio do caos. Especial: para escolher esta trilha, você precisa ser treinado em Medicina. Para usar as habilidades desta trilha, você precisa possuir um kit de medicina.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Paramédico",
      "texto": "Você pode usar uma ação padrão e 2 PE para curar 2d10 pontos de vida de si mesmo ou de um aliado adjacente. Você pode curar +1d10 PV respectivamente em NEX 40%, 65% e 99%, gastando +1 PE por dado adicional de cura."
     },
     {
      "nex": 40,
      "nome": "Equipe de Trauma",
      "texto": "Você pode usar uma ação padrão e 2 PE para remover uma condição negativa (exceto morrendo) de um aliado adjacente."
     },
     {
      "nex": 65,
      "nome": "Resgate",
      "texto": "Uma vez por rodada, se estiver em alcance curto de um aliado machucado ou morrendo, você pode se aproximar do aliado com uma ação livre (desde que seja capaz de fazê-lo usando seu deslocamento normal). Além disso, sempre que curar PV ou remover condições do aliado, você e o aliado recebem +5 na Defesa até o início de seu próximo turno. Por fim, para você, o total de espaços ocupados por carregar um personagem é reduzido pela metade."
     },
     {
      "nex": 99,
      "nome": "Reanimação",
      "texto": "Uma vez por cena, você pode gastar uma ação completa e 10 PE para trazer de volta à vida um personagem que tenha morrido na mesma cena (exceto morte por dano massivo)."
     }
    ]
   },
   {
    "nome": "Negociador",
    "intro": "Você é um diplomata habilidoso e consegue influenciar outras pessoas, seja por lábia ou intimidação. Sua capacidade de avaliar situações com rapidez e eficiência pode tirar o grupo de apuros que nem a mais poderosa das armas poderia resolver.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Eloquência",
      "texto": "Você pode usar uma ação completa e 1 PE por alvo em alcance curto para afetar outras pessoas com sua fala. Faça um teste de Diplomacia, Enganação ou Intimidação contra a Vontade dos alvos. Se você vencer, os alvos ficam fascinados enquanto você se concentrar (uma ação padrão por rodada). Um alvo hostil ou que esteja envolvido em combate recebe +5 em seu teste de resistência e tem direito a um novo teste por rodada, sempre que você se concentrar. Uma pessoa que passar no teste fica imune a este efeito por um dia."
     },
     {
      "nex": 40,
      "nome": "Discurso Motivador",
      "texto": "Você pode gastar uma ação padrão e 4 PE para inspirar seus aliados com suas palavras. Você e todos os seus aliados em alcance curto ganham + O em testes de perícia até o fim da cena. A partir de NEX 65%, você pode gastar 8 PE para fornecer um bônus total de + OO ."
     },
     {
      "nex": 65,
      "nome": "Eu Conheço um Cara",
      "texto": "Uma vez por missão, você pode ativar sua rede de contatos para pedir um favor, como por exemplo trocar todo o equipamento do seu grupo (como se tivesse uma segunda fase de preparação de missão), conseguir um local de descanso ou mesmo ser resgatado de uma cena. O mestre tem a palavra final de quando é possível usar essa habilidade e quais favores podem ser obtidos."
     },
     {
      "nex": 99,
      "nome": "Truque de Mestre",
      "texto": "Acostumado a uma vida de fingimento e manipulação, você pode gastar 5 PE para simular o efeito de qualquer habilidade que você tenha visto um de seus aliados usar durante a cena. Você ignora os pré-requisitos da habilidade, mas ainda precisa pagar todos os seus custos, incluindo ações, PE e materiais, e ela usa os seus parâmetros de jogo, como se você estivesse usando a habilidade em questão."
     }
    ]
   },
   {
    "nome": "Técnico",
    "intro": "Sua principal habilidade é a manutenção e reparo do valioso equipamento que seu time carrega em missão. Seu conhecimento técnico também permite que improvise ferramentas com o que tiver à disposição e sabote os itens usados por seus inimigos.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Inventário Otimizado",
      "texto": "Você soma seu Intelecto à sua Força para calcular sua capacidade de carga. Por exemplo, se você tem Força 1 e Intelecto 3, seu inventário tem 20 espaços."
     },
     {
      "nex": 40,
      "nome": "Remendão",
      "texto": "Você pode gastar uma ação completa e 1 PE para remover a condição quebrado de um equipamento adjacente até o final da cena. Além disso, qualquer equipamento geral tem sua categoria reduzida em I para você."
     },
     {
      "nex": 65,
      "nome": "Improvisar",
      "texto": "Você pode improvisar equipamentos com materiais ao seu redor. Escolha um equipamento geral e gaste uma ação completa e 2 PE, mais 2 PE por categoria do item escolhido. Você cria uma versão funcional do equipamento, que segue suas regras de espaço e categoria como normal. Ao final da cena, seu equipamento improvisado se torna inútil."
     },
     {
      "nex": 99,
      "nome": "Preparado para Tudo",
      "texto": "Você sempre tem o que precisa para qualquer situação. Sempre que precisar de um item qualquer (exceto armas), pode gastar uma ação de movimento e 3 PE por categoria do item para lembrar que colocou ele no fundo da bolsa! Depois de encontrado, o item segue normalmente as regras de inventário."
     }
    ]
   }
  ],
  "progressao": [
   {
    "nex": 5,
    "texto": "Eclético, perito (2 PE, +1d6)"
   },
   {
    "nex": 10,
    "texto": "Habilidade de trilha"
   },
   {
    "nex": 15,
    "texto": "Poder de especialista"
   },
   {
    "nex": 20,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 25,
    "texto": "Perito (3 PE, +1d8)"
   },
   {
    "nex": 30,
    "texto": "Poder de especialista"
   },
   {
    "nex": 35,
    "texto": "Grau de treinamento"
   },
   {
    "nex": 40,
    "texto": "Engenhosidade (veterano), habilidade de trilha"
   },
   {
    "nex": 45,
    "texto": "Poder de especialista"
   },
   {
    "nex": 50,
    "texto": "Aumento de atributo, versatilidade"
   },
   {
    "nex": 55,
    "texto": "Perito (4 PE, +1d10)"
   },
   {
    "nex": 60,
    "texto": "Poder de especialista"
   },
   {
    "nex": 65,
    "texto": "Habilidade de trilha"
   },
   {
    "nex": 70,
    "texto": "Grau de treinamento"
   },
   {
    "nex": 75,
    "texto": "Engenhosidade (expert), poder de especialista"
   },
   {
    "nex": 80,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 85,
    "texto": "Perito (5 PE, +1d12)"
   },
   {
    "nex": 90,
    "texto": "Poder de especialista"
   },
   {
    "nex": 95,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 99,
    "texto": "Habilidade de trilha"
   }
  ]
 },
 "ocultista": {
  "habilidades": [
   {
    "nome": "Escolhido pelo Outro Lado",
    "texto": "Você teve uma experiência paranormal e foi marcado pelo Outro Lado, absorvendo o conhecimento e poder necessários para realizar rituais. Você pode lançar rituais de 1º círculo. À medida que aumenta seu NEX, pode lançar rituais de círculos maiores (2º círculo em NEX 25%, 3º círculo em NEX 55% e 4º círculo em NEX 85%). Você começa com três rituais de 1º círculo. Sempre que avança de NEX, aprende um ritual de qualquer círculo que possa lançar. Esses rituais não contam no seu limite de rituais conhecidos. Veja o Capítulo 5 para as regras de rituais."
   },
   {
    "nome": "Habilidade de Trilha",
    "texto": "Em NEX 10% você escolhe uma das trilhas de ocultista disponíveis e recebe o primeiro poder da trilha escolhida. Você recebe um novo poder da trilha escolhida respectivamente em NEX 40%, 65% e 99%. Veja a descrição das trilhas nas páginas 34 e 35."
   },
   {
    "nome": "Poder de Ocultista",
    "texto": "Em NEX 15%, você recebe um poder de ocultista à sua escolha. Você recebe um novo poder de ocultista em NEX 30% e a cada 15% de NEX subsequentes, conforme indicado na tabela. Veja a lista de poderes a seguir."
   },
   {
    "nome": "Aumento de Atributo",
    "texto": "Em NEX 20%, e novamente em NEX 50%, 80% e 95%, aumente um atributo a sua escolha em +1. Você não pode aumentar um atributo além de 5 desta forma."
   },
   {
    "nome": "Grau de Treinamento",
    "texto": "Em NEX 35%, e novamente em NEX 70%, escolha um número de perícias treinadas igual a 3 + Int. Seu grau de treinamento nessas perícias aumenta em um (de treinado para veterano ou de veterano para expert)."
   },
   {
    "nome": "Versatilidade",
    "texto": "Em NEX 50%, escolha entre receber um poder de ocultista ou o primeiro poder de uma trilha de ocultista que não a sua."
   }
  ],
  "poderes": [
   {
    "nome": "Camuflar Ocultismo",
    "texto": "Você pode gastar uma ação livre para esconder símbolos e sigilos que estejam desenhados ou gravados em objetos ou em sua pele, tornando-os invisíveis para outras pessoas além de você mesmo. Além disso, quando lança um ritual, pode gastar +2 PE para lançá-lo sem usar componentes ritualísticos e sem gesticular (o que permite conjurar um ritual com as mãos presas), usando apenas concentração. Outros seres só perceberão que você lançou um ritual se passarem num teste de Ocultismo (DT 25).",
    "prereq": ""
   },
   {
    "nome": "Criar Selo",
    "texto": "Você sabe fabricar selos paranormais de rituais que conheça (veja a página 151). Fabricar um selo gasta uma ação de interlúdio e um número de PE iguais ao custo de conjurar o ritual. Você pode ter um número máximo de selos criados ao mesmo tempo igual à sua Presença.",
    "prereq": ""
   },
   {
    "nome": "Envolto em Mistério",
    "texto": "Sua aparência e postura assombrosas o permitem manipular e assustar pessoas ignorantes ou supersticiosas. O mestre define o que exatamente você pode fazer e quem se encaixa nessa descrição. Como regra geral, você recebe +5 em Enganação e Intimidação contra pessoas não treinadas em Ocultismo.",
    "prereq": ""
   },
   {
    "nome": "Especialista em Elemento",
    "texto": "Escolha um elemento. A DT para resistir aos seus rituais desse elemento aumenta em +2.",
    "prereq": ""
   },
   {
    "nome": "Ferramentas Paranormais",
    "texto": "Você reduz a categoria de um item paranormal em I e pode ativar itens paranormais sem pagar seu custo em PE.",
    "prereq": ""
   },
   {
    "nome": "Fluxo de Poder",
    "texto": "Você pode manter dois efeitos sustentados de rituais ativos ao mesmo tempo com apenas uma ação livre, pagando o custo de cada efeito separadamente. Pré-requisito: NEX 60%.",
    "prereq": "NEX 60%"
   },
   {
    "nome": "Identificação Paranormal",
    "texto": "Você recebe +10 em testes de Ocultismo para identificar criaturas, objetos ou rituais.",
    "prereq": ""
   },
   {
    "nome": "Improvisar Componentes",
    "texto": "Uma vez por cena, você pode gastar uma ação completa para fazer um teste de Investigação (DT 15). Se passar, encontra objetos que podem servir como componentes ritualísticos de um elemento à sua escolha. O mestre define se é possível usar esse poder na cena atual.",
    "prereq": ""
   },
   {
    "nome": "Intuição Paranormal",
    "texto": "Sempre que usa a ação facilitar investigação, você soma seu Intelecto ou Presença no teste (à sua escolha).",
    "prereq": ""
   },
   {
    "nome": "Mestre em Elemento",
    "texto": "Escolha um elemento. O custo para lançar rituais desse elemento diminui em –1 PE. Pré-requisitos: Especialista em Elemento no elemento escolhido, NEX 45%.",
    "prereq": ""
   },
   {
    "nome": "Ritual Potente",
    "texto": "Você soma seu Intelecto nas rolagens de dano ou nos efeitos de cura de seus rituais. Pré-requisito: Int 2.",
    "prereq": "Int 2"
   },
   {
    "nome": "Ritual Predileto",
    "texto": "Escolha um ritual que você conhece. Você reduz em –1 PE o custo do ritual. Essa redução se acumula com reduções fornecidas por outras fontes.",
    "prereq": ""
   },
   {
    "nome": "Tatuagem Ritualística",
    "texto": "Símbolos marcados em sua pele reduzem em –1 PE o custo de rituais de alcance pessoal que têm você como alvo.",
    "prereq": ""
   },
   {
    "nome": "Transcender",
    "texto": "Escolha um poder paranormal (veja a página 114). Você recebe o poder escolhido, mas não ganha Sanidade neste aumento de NEX. Você pode escolher este poder várias vezes.",
    "prereq": ""
   },
   {
    "nome": "Treinamento em Perícia",
    "texto": "Escolha duas perícias. Você se torna treinado nessas perícias. A partir de NEX 35%, você pode escolher perícias nas quais já é treinado para se tornar veterano. A partir de NEX 70%, pode escolher perícias nas quais já é veterano para se tornar expert. Você pode escolher este poder várias vezes. b",
    "prereq": ""
   }
  ],
  "trilhas": [
   {
    "nome": "Conduíte",
    "intro": "Você domina os aspectos fundamentais da conjuração de rituais e é capaz de aumentar o alcance e velocidade de suas conjurações. Conforme sua conexão com as entidades paranormais aumenta você se torna capaz de interferir com os rituais de outros ocultistas.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Ampliar Ritual",
      "texto": "Quando lança um ritual, você pode gastar +2 PE para aumentar seu alcance em um passo (de curto para médio, de médio para longo ou de longo para extremo) ou dobrar sua área de efeito."
     },
     {
      "nex": 40,
      "nome": "Acelerar Ritual",
      "texto": "Uma vez por rodada, você pode aumentar o custo de um ritual em 4 PE para conjurá-lo como uma ação livre."
     },
     {
      "nex": 65,
      "nome": "Anular Ritual",
      "texto": "Quando for alvo de um ritual, você pode gastar uma quantidade de PE igual ao custo pago por esse ritual e fazer um teste oposto de Ocultismo contra o conjurador. Se vencer, você anula o ritual, cancelando todos os seus efeitos."
     },
     {
      "nex": 99,
      "nome": "Canalizar o Medo",
      "texto": "Você aprende o ritual Canalizar o Medo."
     }
    ]
   },
   {
    "nome": "Flagelador",
    "intro": "Dor é um poderoso catalisador paranormal e você aprendeu a transformá-la em poder para seus rituais. Quando se torna especialmente poderoso, consegue usar a dor e o sofrimento de seus inimigos como instrumento de seus rituais ocultistas.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Poder do Flagelo",
      "texto": "Ao conjurar um ritual, você pode gastar seus próprios pontos de vida para pagar o custo em pontos de esforço, à taxa de 2 PV por PE pago. Pontos de vida gastos dessa forma só podem ser recuperados com descanso."
     },
     {
      "nex": 40,
      "nome": "Abraçar a Dor",
      "texto": "Sempre que sofrer dano não paranormal, você pode gastar uma reação e 2 PE para reduzir esse dano à metade."
     },
     {
      "nex": 65,
      "nome": "Absorver Agonia",
      "texto": "Sempre que reduz um ou mais inimigos a 0 PV com um ritual, você recebe uma quantidade de PE temporários igual ao círculo do ritual utilizado. Por exemplo, se ativar esse poder com um ritual de 2º círculo, receberá 2 PE."
     },
     {
      "nex": 99,
      "nome": "Medo Tangível",
      "texto": "Você aprende o ritual Medo Tangível."
     }
    ]
   },
   {
    "nome": "Graduado",
    "intro": "Você foca seus estudos em se tornar um conjurador versátil e poderoso, conhecendo mais rituais que os outros ocultistas e sendo capaz de torná-los mais dif íceis de serem resistidos. Seu objetivo é desvendar e dominar os segredos do Outro Lado, custe o que custar.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Saber Ampliado",
      "texto": "Você aprende um ritual de 1º círculo. Toda vez que ganha acesso a um novo círculo, aprende um ritual adicional daquele círculo. Esses rituais não contam no seu limite de rituais."
     },
     {
      "nex": 40,
      "nome": "Grimório Ritualístico",
      "texto": "Você cria um grimório especial, que armazena rituais que sua mente não seria capaz de guardar. Você aprende uma quantidade de rituais de 1º ou 2º círculos igual ao seu Intelecto. Quando ganha acesso a um novo círculo, pode incluir um novo ritual desse círculo em seu grimório. Esses rituais não contam em seu limite de rituais conhecidos. Para conjurar um ritual armazenado em seu grimório, você precisa antes empunhar o grimório e gastar uma ação completa o folheando para relembrar o ritual. O grimório ocupa 1 espaço em seu inventário. Se perdê-lo, você pode replicá-lo com duas ações de interlúdio."
     },
     {
      "nex": 65,
      "nome": "Rituais Eficientes",
      "texto": "A DT para resistir a todos os seus rituais aumenta em +5."
     },
     {
      "nex": 99,
      "nome": "Conhecendo o Medo",
      "texto": "Você aprende o ritual Conhecendo o Medo."
     }
    ]
   },
   {
    "nome": "Intuitivo",
    "intro": "Assim como combatentes treinam seus corpos para resistir a traumas f ísicos, você preparou sua mente para resistir aos efeitos do Outro Lado. Seu foco e força de vontade fazem com que você expanda os limites de suas capacidades paranormais. udo comeca pelo Sangu",
    "niveis": [
     {
      "nex": 10,
      "nome": "Mente Sã",
      "texto": "Você compreende melhor as entidades do Outro Lado, e passa a ser menos abalado por seus efeitos. Você recebe resistência paranormal +5 (+5 em testes de resistência contra efeitos paranormais)."
     },
     {
      "nex": 40,
      "nome": "Presença Poderosa",
      "texto": "Sua resiliência mental faz com que você possa extrair mais do Outro Lado. Você adiciona sua Presença ao seu limite de PE por turno, mas apenas para conjurar rituais (não para DT)."
     },
     {
      "nex": 65,
      "nome": "Inabalável",
      "texto": "Você recebe resistência a dano mental e paranormal 10. Além disso, quando é alvo de um efeito paranormal que permite um teste de Vontade para reduzir o dano à metade, você não sofre dano algum se passar."
     },
     {
      "nex": 99,
      "nome": "Presença do Medo",
      "texto": "Você aprende o ritual Presença do Medo."
     }
    ]
   },
   {
    "nome": "Lâmina Paranormal",
    "intro": "Alguns ocultistas preferem ficar fechados em suas bibliotecas estudando livros e rituais. Outros preferem investigar fenômenos paranormais em sua fonte. Já você, prefere usar o paranormal como uma arma. Você aprendeu e dominou técnicas de luta mesclando suas habilidades de conjuração com suas capacidades de combate.",
    "niveis": [
     {
      "nex": 10,
      "nome": "Lâmina Maldita",
      "texto": "Você aprende o ritual Amaldiçoar Arma. Se já o conhece, pode gastar +1 PE quando o lança para reduzir seu tempo de conjuração para movimento. Além disso, quando conjura esse ritual, você pode usar Ocultismo, em vez de Luta ou Pontaria, para testes de ataque com a arma amaldiçoada."
     },
     {
      "nex": 40,
      "nome": "Gladiador Paranormal",
      "texto": "Sempre que acerta um ataque corpo a corpo em um inimigo, você recebe 2 PE temporários. Você pode ganhar um máximo de PE temporários por cena igual ao seu limite de PE. PE temporários desaparecem no final da cena."
     },
     {
      "nex": 65,
      "nome": "Conjuração Marcial",
      "texto": "Uma vez por rodada, quando você lança um ritual com execução de uma ação padrão, pode gastar 2 PE para fazer um ataque corpo a corpo como uma ação livre."
     },
     {
      "nex": 99,
      "nome": "Lâmina do Medo",
      "texto": "Você aprende o ritual Lâmina do Medo."
     }
    ]
   }
  ],
  "progressao": [
   {
    "nex": 5,
    "texto": "Escolhido pelo Outro Lado (1º círculo)"
   },
   {
    "nex": 10,
    "texto": "Habilidade de trilha"
   },
   {
    "nex": 15,
    "texto": "Poder de ocultista"
   },
   {
    "nex": 20,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 25,
    "texto": "Escolhido pelo Outro Lado (2º círculo)"
   },
   {
    "nex": 30,
    "texto": "Poder de ocultista"
   },
   {
    "nex": 35,
    "texto": "Grau de treinamento"
   },
   {
    "nex": 40,
    "texto": "Habilidade de trilha"
   },
   {
    "nex": 45,
    "texto": "Poder de ocultista"
   },
   {
    "nex": 50,
    "texto": "Aumento de atributo, versatilidade"
   },
   {
    "nex": 55,
    "texto": "Escolhido pelo Outro Lado (3º círculo)"
   },
   {
    "nex": 60,
    "texto": "Poder de ocultista"
   },
   {
    "nex": 65,
    "texto": "Habilidade de trilha"
   },
   {
    "nex": 70,
    "texto": "Grau de treinamento"
   },
   {
    "nex": 75,
    "texto": "Poder de ocultista"
   },
   {
    "nex": 80,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 85,
    "texto": "Escolhido pelo Outro Lado (4º círculo)"
   },
   {
    "nex": 90,
    "texto": "Poder de ocultista"
   },
   {
    "nex": 95,
    "texto": "Aumento de atributo"
   },
   {
    "nex": 99,
    "texto": "Habilidade de trilha"
   }
  ]
 }
};

export const PODERES_ORIGEM: Record<string, { poder: string; texto: string }> = {
 "Acadêmico": {
  "poder": "Saber é Poder",
  "texto": "Quando faz um teste usando Intelecto, você pode gastar 2 PE para receber +5 nesse teste."
 },
 "Agente de Saúde": {
  "poder": "Técnica Medicinal",
  "texto": "Sempre que cura um personagem, você adiciona seu Intelecto no total de PV curados."
 },
 "Amnésico": {
  "poder": "Vislumbres do Passado",
  "texto": "Uma vez por sessão, você pode fazer um teste de Intelecto (DT 10) para reconhecer pessoas ou lugares familiares, que tenha encontrado antes de perder a memória. Se passar, recebe 1d4 PE temporários e, a critério do mestre, uma informação útil."
 },
 "Artista": {
  "poder": "Magnum Opus",
  "texto": "Você é famoso por uma de suas obras. Uma vez por missão, pode determinar que uma pessoa envolvida em uma cena de interação o reconheça. Você recebe +5 em testes de Presença e de perícias baseadas em Presença contra aquela pessoa. A critério do mestre, pode receber esse bônus em outras situações nas quais seria reconhecido. Você competia em um esporte individual ou coletivo, como natação ou futebol. Seu desempenho pode ser fruto de uma influência paranormal que nem mesmo você conhecia ou você pode ter se envolvido em algum evento relacionado ao Outro Lado em uma de suas competições. Perícias Treinadas. Acrobacia e Atletismo. 110%. Quando faz um teste de perícia usando Força ou Agilidade (exceto Luta e Pontaria) você pode gastar 2 PE para receber +5 nesse teste. Você é um cozinheiro amador ou profissional. Talvez trabalhasse em um restaurante, talvez simplesmente gostasse de cozinhar para a família e amigos. Como sua comida fez com que você se envolvesse com o paranormal? Ninguém sabe. Mas os outros agentes adoram quando você vai para a missão! Perícias Treinadas. Fortitude e Profissão (cozinheiro). Ingrediente Secreto. Em cenas de interlúdio, você pode fazer a ação alimentar-se para cozinhar um prato especial. Você, e todos os membros do grupo que fizeram a ação alimentar-se, recebem o benef ício de dois pratos (caso o mesmo benef ício seja escolhido duas vezes, seus efeitos se acumulam)."
 },
 "Atleta": {
  "poder": "110%",
  "texto": "Quando faz um teste de perícia usando Força ou Agilidade (exceto Luta e Pontaria) você pode gastar 2 PE para receber +5 nesse teste. Você é um cozinheiro amador ou profissional. Talvez trabalhasse em um restaurante, talvez simplesmente gostasse de cozinhar para a família e amigos. Como sua comida fez com que você se envolvesse com o paranormal? Ninguém sabe. Mas os outros agentes adoram quando você vai para a missão! Perícias Treinadas. Fortitude e Profissão (cozinheiro). Ingrediente Secreto. Em cenas de interlúdio, você pode fazer a ação alimentar-se para cozinhar um prato especial. Você, e todos os membros do grupo que fizeram a ação alimentar-se, recebem o benef ício de dois pratos (caso o mesmo benef ício seja escolhido duas vezes, seus efeitos se acumulam)."
 },
 "Chef": {
  "poder": "Ingrediente Secreto",
  "texto": "Em cenas de interlúdio, você pode fazer a ação alimentar-se para cozinhar um prato especial. Você, e todos os membros do grupo que fizeram a ação alimentar-se, recebem o benef ício de dois pratos (caso o mesmo benef ício seja escolhido duas vezes, seus efeitos se acumulam)."
 },
 "Criminoso": {
  "poder": "O Crime Compensa",
  "texto": "No final de uma missão, escolha um item encontrado na missão. Em sua próxima missão, você pode incluir esse item em seu inventário sem que ele conte em seu limite de itens por patente."
 },
 "Cultista Arrependido": {
  "poder": "Traços do Outro Lado",
  "texto": "Você possui um poder paranormal à sua escolha. Porém, começa o jogo com metade da Sanidade normal para sua classe."
 },
 "Desgarrado": {
  "poder": "Calejado",
  "texto": "Você recebe +1 PV para cada 5% de NEX."
 },
 "Engenheiro": {
  "poder": "Ferramenta Favorita",
  "texto": "Um item a sua escolha (exceto armas) conta como uma categoria abaixo (por exemplo, um item de categoria II conta como categoria I para você)."
 },
 "Executivo": {
  "poder": "Processo Otimizado",
  "texto": "Sempre que faz um teste de perícia durante um teste estendido, ou uma ação para revisar documentos (f ísicos ou digitais), pode pagar 2 PE para receber +5 nesse teste. TABELA 1.1: ORIGENS 2 d 20 O rigem P erícias treinadas 2-8 Acadêmico 9-10"
 },
 "Investigador": {
  "poder": "Faro para Pistas",
  "texto": "Uma vez por cena, quando fizer um teste para procurar pistas, você pode gastar 1 PE para receber +5 nesse teste. P oder Ciências e Investigação Saber é Poder Técnica Medicinal Duas à escolha do mestre Vislumbres do Passado Magnum Opus 110% Fortitude e Profissão (cozinheiro) Ingrediente Secreto O Crime Compensa Traços do Outro Lado Fortitude e Sobrevivência Calejado Ferramenta Favorita Diplomacia e Profissão Processo Otimizado Investigação e Percepção Faro para Pistas Mão Pesada Diplomacia e Pilotagem Patrocinador da Ordem Iniciativa e Intimidação Posição de Combate Para Bellum Ferramenta de Trabalho Patrulha Acalentar Espírito Cívico Investigação e Ocultismo Eu Já Sabia Investigação e Tecnologia Motor de Busca Adestramento e Sobrevivência Desbravador Impostor Atualidades e Investigação Dedicação Cicatrizes Psicológicas"
 },
 "Lutador": {
  "poder": "Mão Pesada",
  "texto": "Você recebe +2 em rolagens de dano com ataques corpo a corpo."
 },
 "Magnata": {
  "poder": "Patrocinador da Ordem",
  "texto": "Seu limite de crédito é sempre considerado um acima do atual."
 },
 "Mercenário": {
  "poder": "Posição de Combate",
  "texto": "No primeiro turno de cada cena de ação, você pode gastar 2 PE para receber uma ação de movimento adicional."
 },
 "Militar": {
  "poder": "Para Bellum",
  "texto": "Você recebe +2 em rolagens de dano com armas de fogo."
 },
 "Operário": {
  "poder": "Ferramenta de Trabalho",
  "texto": "Escolha uma arma simples ou tática que, a critério do mestre, poderia ser usada como ferramenta em sua profissão (como uma marreta para um pedreiro). Você sabe usar a arma escolhida e recebe +1 em testes de ataque, rolagens de dano e margem de ameaça com ela."
 },
 "Policial": {
  "poder": "Patrulha",
  "texto": "Você recebe +2 em Defesa."
 },
 "Religioso": {
  "poder": "Acalentar",
  "texto": "Você recebe +5 em testes de Religião para acalmar. Além disso, quando acalma uma pessoa, ela recebe um número de pontos de Sanidade igual a 1d6 + a sua Presença."
 },
 "Servidor Público": {
  "poder": "Espírito Cívico",
  "texto": "Sempre que faz um teste para ajudar, você pode gastar 1 PE para aumentar o bônus concedido em +2. Teórico da Conspiração A humanidade nunca pisou na lua. Reptilianos ocupam importantes cargos públicos. A Terra é plana… E secretamente governada pelos Illuminati. Você sabe isso tudo, pois investigou a fundo esses importantes assuntos. Quando sua pesquisa esbarrou no paranormal, você foi recrutado. Na Ordem, sua loucura determinação será usada para um bom propósito. Perícias Treinadas. Investigação e Ocultismo. Eu Já Sabia. Você não se abala tanto com entidades ou anomalias. Afinal, sempre soube que isso tudo existia. Você recebe resistência a dano mental igual ao seu Intelecto."
 },
 "Teórico da Conspiração": {
  "poder": "Eu Já Sabia",
  "texto": "Você não se abala tanto com entidades ou anomalias. Afinal, sempre soube que isso tudo existia. Você recebe resistência a dano mental igual ao seu Intelecto."
 },
 "T.I.": {
  "poder": "Motor de Busca",
  "texto": "A critério do mestre, sempre que tiver acesso a internet, você pode gastar 2 PE para substituir um teste de perícia qualquer por um teste de Tecnologia."
 },
 "Trabalhador Rural": {
  "poder": "Desbravador",
  "texto": "Quando faz um teste de Adestramento ou Sobrevivência, você pode gastar 2 PE para receber +5 nesse teste. Além disso, você não sofre penalidade em deslocamento por terreno dif ícil."
 },
 "Trambiqueiro": {
  "poder": "Impostor",
  "texto": "Uma vez por cena, você pode gastar 2 PE para substituir um teste de perícia qualquer por um teste de Enganação."
 },
 "Universitário": {
  "poder": "Dedicação",
  "texto": "Você recebe +1 PE, e mais 1 PE adicional a cada NEX ímpar (15%, 25%…). Além disso, seu limite de PE por turno aumenta em 1 (em NEX 5% seu limite é 2, em NEX 10% é 3 e assim por diante; isso não afeta a DT de seus efeitos)."
 },
 "Vítima": {
  "poder": "Cicatrizes Psicológicas",
  "texto": "Você recebe +1 de Sanidade para cada 5% de NEX."
 }
};

export const PODERES_PARANORMAIS: PoderParanormal[] = [
 {
  "nome": "Aprender Ritual",
  "elemento": "Geral",
  "prereq": "",
  "afinidade": "",
  "texto": "Você aprende e pode conjurar um ritual de 1º círculo à sua escolha e pode substituir um ritual que já conhece por outro. A partir de NEX 45%, aprende um ritual de até 2º círculo; a partir de NEX 75%, até 3º círculo. Pode ser escolhido várias vezes (sujeito ao limite de rituais conhecidos = Intelecto). Conta como poder do elemento do ritual."
 },
 {
  "nome": "Resistir a <Elemento>",
  "elemento": "Geral",
  "texto": "Escolha entre Conhecimento, Energia, Morte ou Sangue. Você recebe resistência 10 contra esse elemento. Este poder conta como um poder do elemento escolhido.",
  "afinidade": "aumenta a resistência para 20.",
  "prereq": ""
 },
 {
  "nome": "Expansão de Conhecimento",
  "elemento": "Conhecimento",
  "texto": "Você se conecta com o Conhecimento do Outro Lado, rompendo os limites de sua compreensão. Você aprende um poder de classe que não pertença à sua classe (caso o poder possua pré-requisitos, você precisa preenchê-los).",
  "afinidade": "você aprende um segundo poder de classe que não pertença à sua classe.",
  "prereq": "Conhecimento 1"
 },
 {
  "nome": "Percepção Paranormal",
  "elemento": "Conhecimento",
  "texto": "O Conhecimento sussurra em sua mente. Em cenas de investigação, sempre que fizer um teste para procurar pistas, você pode rolar novamente um dado com resultado menor que 10. Você deve aceitar a segunda rolagem, mesmo que seja menor que a primeira.",
  "afinidade": "você pode rolar novamente até dois dados com resultado menor que 10.",
  "prereq": ""
 },
 {
  "nome": "Precognição",
  "elemento": "Conhecimento",
  "texto": "Você possui um “sexto sentido” que o avisa do perigo antes que ele aconteça. Você recebe +2 em Defesa e em testes de resistência.",
  "afinidade": "você fica imune à condição desprevenido.",
  "prereq": "Conhecimento 1"
 },
 {
  "nome": "Sensitivo",
  "elemento": "Conhecimento",
  "texto": "Você consegue sentir as emoções e intenções de outros seres, como medo, raiva ou malícia, recebendo +5 em testes de Diplomacia, Intimidação e Intuição.",
  "afinidade": "quando você faz um teste oposto usando uma dessas perícias, o oponente sofre – O .",
  "prereq": ""
 },
 {
  "nome": "Visão do Oculto",
  "elemento": "Conhecimento",
  "texto": "Você não enxerga mais pelos olhos, mas sim pela percepção do Conhecimento em sua mente. Você recebe +5 em testes de Percepção e enxerga no escuro.",
  "afinidade": "você ignora camuflagem.",
  "prereq": ""
 },
 {
  "nome": "Afortunado",
  "elemento": "Energia",
  "texto": "A Energia considera resultados medíocres entediantes. Uma vez por rolagem, você pode rolar novamente um resultado 1 em qualquer dado que não seja d20.",
  "afinidade": "além disso, uma vez por teste, você pode rolar novamente um resultado 1 em d20.",
  "prereq": ""
 },
 {
  "nome": "Campo Protetor",
  "elemento": "Energia",
  "texto": "Você consegue gerar um campo de Energia que o protege de perigos. Quando usa a ação esquiva, você pode gastar 1 PE para receber +5 em Defesa.",
  "afinidade": "quando usa este poder, você também recebe +5 em Reflexo e, até o início de seu próximo turno, se passar em um teste de Reflexo que reduziria o dano à metade, em vez disso não sofre nenhum dano.",
  "prereq": "Energia 1"
 },
 {
  "nome": "Causalidade Fortuita",
  "elemento": "Energia",
  "texto": "A Energia o conduz rumo a descobertas. Em cenas de investigação, a DT para procurar pistas diminui em –5 para você até você encontrar uma pista.",
  "afinidade": "a DT para procurar pistas sempre diminui em –5 para você.",
  "prereq": ""
 },
 {
  "nome": "Golpe de Sorte",
  "elemento": "Energia",
  "texto": "Seus ataques recebem +1 na margem de ameaça.",
  "afinidade": "seus ataques recebem +1 no multiplicador de crítico.",
  "prereq": "Energia 1"
 },
 {
  "nome": "Manipular Entropia",
  "elemento": "Energia",
  "texto": "Nada diverte mais a Energia do que a possibilidade de um desastre ainda maior. Quando outro ser em alcance curto faz um teste de perícia, você pode gastar 2 PE para fazê-lo rolar novamente um dos dados desse teste.",
  "afinidade": "o alvo rola novamente todos os dados que você escolher.",
  "prereq": "Energia 1"
 },
 {
  "nome": "Encarar a Morte",
  "elemento": "Morte",
  "texto": "Sua conexão com a Morte faz com que você não hesite em situações de perigo. Durante cenas de ação, seu limite de gasto de PE aumenta em +1 (isso não afeta a DT de seus efeitos).",
  "afinidade": "durante cenas de ação, seu limite de gasto de PE aumenta em +2 (para um total de +3).",
  "prereq": ""
 },
 {
  "nome": "Escapar da Morte",
  "elemento": "Morte",
  "texto": "A Morte tem um interesse especial em sua caminhada. Uma vez por cena, quando receber dano que o deixaria com 0 PV, você fica com 1 PV. Não funciona em caso de dano massivo.",
  "afinidade": "em vez do normal, você evita completamente o dano. Em caso de dano massivo, você fica com 1 PV.",
  "prereq": "Morte 1"
 },
 {
  "nome": "Potencial Aprimorado",
  "elemento": "Morte",
  "texto": "A Morte lhe concede potencial latente de momentos roubados de outro lugar. Você recebe +1 ponto de esforço por NEX. Quando sobe de NEX, os PE que recebe por este poder aumentam de acordo. Por exemplo, se escolher este poder em NEX 30%, recebe 6 PE. Quando subir para NEX 35%, recebe +1 PE adicional, e assim por diante.",
  "afinidade": "você recebe +1 PE adicional por NEX (para um total de +2 PE por NEX).",
  "prereq": ""
 },
 {
  "nome": "Potencial Reaproveitado",
  "elemento": "Morte",
  "texto": "Você absorve os momentos desperdiçados de outros seres. Uma vez por rodada, quando passa num teste de resistência, você ganha 2 PE temporários cumulativos. Os pontos desaparecem no final da cena.",
  "afinidade": "você ganha 3 PE temporários, em vez de 2.",
  "prereq": ""
 },
 {
  "nome": "Surto Temporal",
  "elemento": "Morte",
  "texto": "A sua percepção temporal se torna distorcida e espiralizada, fazendo com que a noção de passagem do tempo nunca mais seja a mesma para você. Uma vez por cena, durante seu turno, você pode gastar 3 PE para realizar uma ação padrão adicional.",
  "afinidade": "em vez de uma vez por cena, você pode usar este poder uma vez por turno.",
  "prereq": "Morte 2"
 },
 {
  "nome": "Anatomia Insana",
  "elemento": "Sangue",
  "texto": "O seu corpo é transfigurado e parece desenvolver um instinto próprio separado da sua consciência. Você tem 50% de chance (resultado par em 1d4) de ignorar o dano adicional de um acerto crítico ou ataque furtivo.",
  "afinidade": "você é imune aos efeitos de acertos críticos e ataques furtivos.",
  "prereq": "Sangue 2"
 },
 {
  "nome": "Arma de Sangue",
  "elemento": "Sangue",
  "texto": "O Sangue devora parte de seu corpo e se manifesta como parte de você. Você pode gastar uma ação de movimento e 2 PE para produzir garras, chifres ou uma lâmina de sangue cristalizado que brota de seu antebraço. Qualquer que seja sua escolha, é considerada uma arma simples, corpo a corpo e leve, que você não precisa empunhar e causa 1d6 pontos de dano de Sangue. Uma vez por turno, quando você usa a ação agredir, pode gastar 1 PE para fazer um ataque adicional com essa arma. A arma dura até o final da cena, e então se desfaz numa poça de sangue coagulado.",
  "afinidade": "a arma se torna parte permanente de você e causa 1d10 pontos de dano de Sangue.",
  "prereq": ""
 },
 {
  "nome": "Sangue de Ferro",
  "elemento": "Sangue",
  "texto": "O seu sangue flui de forma paranormal e agressiva, concedendo vigor não natural. Você recebe +2 pontos de vida por NEX. Quando sobe de NEX, os PV que recebe por este poder aumentam de acordo. Por exemplo, se escolher este poder em NEX 50%, recebe 20 PV. Quando subir para NEX 55%, recebe +2 PV, e assim por diante.",
  "afinidade": "você recebe +5 em Fortitude e se torna imune a venenos e doenças.",
  "prereq": ""
 },
 {
  "nome": "Sangue Fervente",
  "elemento": "Sangue",
  "texto": "A intensidade da dor desperta em você sentimentos bestiais e prazerosos que você nem imaginava que existiam. Enquanto estiver machucado, você recebe +1 em Agilidade ou Força, à sua escolha (escolha sempre que este efeito for ativado).",
  "afinidade": "o bônus que você recebe em Agilidade ou Força aumenta para +2.",
  "prereq": "Sangue 2"
 },
 {
  "nome": "Sangue Vivo",
  "elemento": "Sangue",
  "texto": "A carnificina não pode parar, o Sangue precisa continuar fluindo. Na primeira vez que ficar machucado durante uma cena, você recebe cura acelerada 2 (veja a página 179). Esse efeito nunca cura você acima da metade dos PV máximos (ou seja, você nunca deixa de estar machucado) e termina no fim da cena ou caso você perca a condição machucado.",
  "afinidade": "a cura acelerada aumenta para 5.",
  "prereq": "Sangue 1"
 }
];

/** Marcos de NEX que dão algo a escolher. */
export const NEX_TRILHA = [10, 40, 65, 99];
export const NEX_PODER = [15, 30, 45, 60, 75, 90];
export const NEX_ATRIBUTO = [20, 50, 80, 95];
export const NEX_GRAU = [35, 70];

/** Grau de Treinamento (NEX 35% e 70%): número de perícias = base + Intelecto. */
export const GRAU_BASE: Record<ClasseId, number> = { combatente: 2, especialista: 5, ocultista: 3 };
