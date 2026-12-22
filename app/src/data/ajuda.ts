// Textos de ajuda para iniciantes (resumos próprios das regras; consulte o livro para detalhes).
export const PERICIA_DESC: Record<string, string> = {
  Acrobacia: 'Equilíbrio, cambalhotas, escapar de agarrões, cair sem se machucar.',
  Adestramento: 'Lidar com animais: acalmar, comandar, montar.',
  Artes: 'Atuar, tocar, pintar, impressionar uma plateia.',
  Atletismo: 'Correr, escalar, nadar, saltar, força física bruta.',
  Atualidades: 'Conhecimento geral: notícias, cultura pop, política, quem é quem.',
  Ciências: 'Química, biologia, física, matemática; analisar evidências científicas.',
  Crime: 'Arrombar fechaduras, furtar, falsificar, sabotar.',
  Diplomacia: 'Convencer, negociar, acalmar pessoas, mudar atitudes.',
  Enganação: 'Mentir, blefar, disfarçar-se, fintar em combate.',
  Fortitude: 'Resistir com o corpo: venenos, doenças, cansaço, sangramento.',
  Furtividade: 'Esconder-se e mover-se sem ser notado.',
  Iniciativa: 'Rapidez de reação: define a ordem dos turnos no combate.',
  Intimidação: 'Assustar, coagir, deixar alguém abalado.',
  Intuição: 'Perceber mentiras e intenções; sentir que algo está errado.',
  Investigação: 'Procurar pistas, pesquisar documentos, interrogar.',
  Luta: 'Atacar corpo a corpo (facas, bastões, socos).',
  Medicina: 'Primeiros socorros, estabilizar quem está morrendo, tratar doenças.',
  Ocultismo: 'Conhecer o paranormal: identificar rituais, criaturas e símbolos.',
  Percepção: 'Notar coisas com os sentidos: ver, ouvir, perceber emboscadas.',
  Pilotagem: 'Dirigir carros, motos, barcos, aviões em situações difíceis.',
  Pontaria: 'Atacar à distância (armas de fogo, arcos, arremesso).',
  Profissão: 'Seu ofício (advogado, engenheiro…): ganhar recursos e saber técnico.',
  Reflexos: 'Esquivar de explosões, armadilhas e efeitos de área.',
  Religião: 'Conhecer religiões, ritos e acalmar pessoas com fé.',
  Sobrevivência: 'Rastrear, se orientar, acampar, sobreviver na natureza.',
  Tática: 'Analisar o campo de batalha e planejar combates.',
  Tecnologia: 'Computadores, hackear, consertar e operar aparelhos.',
  Vontade: 'Resistir com a mente: medo, controle mental, efeitos paranormais.',
};

export const DICAS: Record<string, string> = {
  atributos: 'Os 5 atributos (Agilidade, Força, Intelecto, Presença, Vigor) dizem quantos d20 você rola: com 2, rola 2d20 e fica com o maior. Com 0, rola 2d20 e fica com o MENOR. Toque (ou clique) no nome para rolar.',
  recursos: 'PV = vida (em 0 você está morrendo). PE = energia para habilidades e rituais. SAN = sanidade (em 0 você enlouquece). Toque nos números para editar durante o jogo.',
  defesa: 'Defesa é o número que o inimigo precisa alcançar no ataque para te acertar. Proteções e a Agilidade aumentam.',
  nex: 'NEX (Exposição Paranormal) é o seu “nível”. Começa em 5% e sobe pelas missões. Use “Subir NEX” para subir e ver o que ganhou.',
  pericias: 'Toque (ou clique) numa perícia para rolar. O resultado é o maior d20 + bônus de treino (+5 treinado, +10 veterano, +15 expert). Toque no “?” ao lado para ver para que ela serve. Compare com a DT que o mestre disser.',
  ataques: 'Use o Catálogo para adicionar armas prontas. “Atacar” rola o teste e o dano; se o d20 cair na margem de ameaça é crítico e os dados de dano multiplicam.',
  habilidades: 'Aqui ficam suas habilidades, poderes e rituais. Ocultistas aprendem rituais pelo Catálogo de rituais; “Conjurar” gasta PE e mostra a DT que o alvo precisa vencer.',
  inventario: 'Cada item ocupa espaços (limite = 5 × Força, mínimo 2). A patente (Recruta, Operador…) limita quantos itens de cada categoria você pode levar.',
  classe: 'Sua classe define o que você faz melhor. Abra cada habilidade para ler; em NEX 10% escolha uma trilha. A “Validação” avisa se algo passou do permitido.',
  condicoes: 'Condições são efeitos como Abalado ou Desprevenido. As penalidades já são aplicadas nas rolagens e na Defesa.',
};

export const GUIA: { titulo: string; texto: string[] }[] = [
  { titulo: 'O básico: testes', texto: [
    'Quando algo é difícil, o mestre pede um teste de perícia e diz (ou esconde) uma DT, a dificuldade. Ex.: DT 15.',
    'Você rola um número de d20 igual ao atributo da perícia e fica com o MAIOR. Soma o bônus de treino. Se igualar ou passar a DT, conseguiu.',
    'Atributo 0: rola 2d20 e fica com o menor. Penalidade “–1 dado” tira um d20 da rolagem.',
    'DTs comuns: 5 fácil · 10 normal · 15 difícil · 20 muito difícil · 25+ quase impossível.' ] },
  { titulo: 'Seu turno no combate', texto: [
    'A ordem é decidida por Iniciativa. No seu turno você tem 1 ação padrão + 1 ação de movimento (ou troca a padrão por outro movimento).',
    'Ação padrão: atacar, conjurar um ritual, usar item. Movimento: andar seu deslocamento, sacar arma, levantar. Ação completa: gasta as duas.',
    'Reação: algo fora do seu turno, como bloquear ou esquivar quando atacado. Ação livre: falar uma frase, soltar algo.' ] },
  { titulo: 'Atacar e causar dano', texto: [
    'Teste de Luta (corpo a corpo) ou Pontaria (distância) contra a Defesa do alvo. Acertou? Role o dano da arma.',
    'Armas corpo a corpo e de arremesso somam sua Força no dano.',
    'Crítico: se o d20 escolhido cair na margem de ameaça (ex.: 19-20), os DADOS de dano são multiplicados (x2, x3…).',
    'Resistência a dano (RD) reduz o dano recebido daquele tipo.' ] },
  { titulo: 'Vida, esforço e sanidade', texto: [
    'PV em 0: você fica Morrendo. Se começar 3 turnos morrendo na mesma cena, morre. Aliados podem estabilizar com Medicina.',
    'PE paga habilidades e rituais. Por turno você só pode gastar até o seu limite de PE (veja “PE / rodada”).',
    'SAN cai ao ver horrores. Em 0 você fica Enlouquecendo; com SAN baixa podem surgir efeitos de insanidade.',
    'Descanso e interlúdios recuperam recursos (o mestre diz quanto).' ] },
  { titulo: 'Rituais (paranormal)', texto: [
    'Rituais custam PE: 1º círculo 1 PE, 2º 3 PE, 3º 6 PE, 4º 10 PE. Versões Discente e Verdadeiro custam mais e são mais fortes.',
    'Precisa de componentes ritualísticos do elemento (exceto Medo). Usar proteção atrapalha a conjuração.',
    'Se o ritual permite resistência, o alvo testa contra a sua DT de rituais.',
    'Elementos: Sangue, Morte, Conhecimento, Energia e Medo. Sangue vence Conhecimento, que vence Energia, que vence Morte, que vence Sangue.' ] },
  { titulo: 'Investigação e interlúdio', texto: [
    'Em investigação, use Investigação, Percepção, Ocultismo etc. para achar pistas. Cada cena tem um tempo limitado.',
    'Interlúdio é a pausa entre cenas: dormir, comer, relaxar ou revisar documentos recuperam PV, PE ou SAN.' ] },
  { titulo: 'Subindo de nível', texto: [
    'Ao fim das missões o mestre aumenta seu NEX. Use “Subir NEX”: a ficha soma PV/PE/SAN e mostra o que você ganhou (poder, trilha, atributo…).',
    'Pontos de prestígio sobem sua patente, liberando itens melhores.' ] },
  { titulo: 'Glossário rápido', texto: [
    'DT: dificuldade do teste. NEX: nível de exposição paranormal. PE: pontos de esforço. SAN: sanidade. PV: pontos de vida.',
    'Margem de ameaça: números do d20 que dão crítico. RD: resistência a dano. Cena: um trecho contínuo da história.',
    'Treinado/Veterano/Expert: graus de perícia (+5/+10/+15). Patente: posto na Ordem (Recruta → Agente de Elite).' ] },
];
