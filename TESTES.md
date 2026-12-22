# Plano de teste do S.E.L.O.

Referência: Livro de Regras de Ordem Paranormal v1.3. Cada caso diz o esperado e a página.
Legenda do resultado: ✅ passou · ❌ falhou (corrigido em seguida) · ⚠️ limitação conhecida.

## A. Regras base (rules.ts) — Cap. 1
| # | Caso | Esperado (livro) |
|---|------|------------------|
| A1 | Combatente NEX 5%, VIG 1 PRE 1 | PV 21, PE 3, SAN 12 (p. 25) |
| A2 | Especialista NEX 5%, VIG 1 PRE 1 | PV 17, PE 4, SAN 16 (p. 28) |
| A3 | Ocultista NEX 5%, VIG 1 PRE 1 | PV 13, PE 5, SAN 20 (p. 33) |
| A4 | Cada classe em NEX 99% (19 aumentos) | PV +19×(base+VIG), PE +19×(base+PRE), SAN +19×base |
| A5 | VIG 0 / VIG 3 | PV muda com VIG em cada NEX |
| A6 | Defesa | 10 + AGI (+ proteção) (p. 46) |
| A7 | Limite de PE por rodada | igual ao NEX/5 (5%→1 … 99%→20) (p. 23) |
| A8 | Origens com bônus | Desgarrado +1 PV/NEX, Vítima +1 SAN/NEX, Universitário +1 PE (+1 a cada NEX ímpar), Policial Defesa +2, Cultista Arrependido SAN metade (Cap. 1, origens) |
| A9 | Transcender | não ganha SAN naquele NEX (p. 26) |
| A10 | Dados do teste | atributo N → Nd20 maior; 0 → 2d20 menor; –1 dado (p. 82) |

## B. Criação guiada — Cap. 1
| # | Caso | Esperado |
|---|------|----------|
| B1 | Atributos | começam em 1, 4 pontos, máx 3, só um pode ir a 0 (+1 ponto) (p. 18) |
| B2 | Perícias combatente | Luta/Pontaria + Fortitude/Reflexos + 1+INT + origem (p. 25) |
| B3 | Perícias especialista | 7+INT + origem; Perito em 2 treinadas exceto Luta/Pontaria (p. 28) |
| B4 | Perícias ocultista | Ocultismo + Vontade + 3+INT + origem; 3 rituais de 1º círculo (p. 33) |
| B5 | Origem Amnésico | 2 perícias à escolha |
| B6 | NEX 5% | sem passo Evolução |
| B7 | NEX 10% | pede trilha |
| B8 | NEX 50% | 3 poderes, 2 atributos, 1 grau, versatilidade, afinidade |
| B9 | NEX 99% | 6 poderes, 4 atributos, 2 graus; graus veterano→expert só em 70% |
| B10 | Grau por classe | 2+INT / 5+INT / 3+INT perícias (p. 26, 29, 34) |
| B11 | Pré-requisitos | poder com "For 2" avisa quando falta |
| B12 | Ocultista rituais | 3 + 1 por NEX; círculo máx por NEX (2º 25%, 3º 55%, 4º 85%) |
| B13 | Resumo = ficha criada | PV/PE/SAN/perícias iguais na ficha |

## C. Subir NEX — Cap. 1
| # | Caso | Esperado |
|---|------|----------|
| C1 | 5→99% combatente subindo um a um | cada janela pede só o que o livro manda nesse NEX |
| C2 | PV/PE/SAN atuais | sobem pela diferença do máximo |
| C3 | Transcender na subida | SAN não sobe naquele NEX |
| C4 | Grau em 35/70% | número certo, veterano→expert só em 70% |
| C5 | Ocultista | 1 ritual por NEX, círculo libera em 25/55/85 |
| C6 | Desfazer | Ctrl+Z volta o NEX anterior |

## D. Resto do site
D1 código SELO1/CRIS1 ida e volta · D2 backup JSON · D3 rolagens e críticos · D4 condições (Defesa, –dados) · D5 rituais (custo PE, DT) · D6 descanso · D7 mesa/iniciativa/bestiário · D8 celular 375px sem estouro · D9 impressão · D10 console sem erros

## Resultados (21/12/2026)
Robô de teste: `testes/robo-guiado.js` (cole no console com o site aberto; expõe `T.criar()` e `T.subir()`).

**A. Regras base — ✅ 1450 verificações**
- A1–A7 ✅ PV/PE/SAN/limite de PE nas 3 classes × 20 NEX × VIG 0/1/3 × PRE 0/2, conferidos com as tabelas das p. 25, 28 e 33.
- A8 ❌→✅ **Cultista Arrependido** dividia toda a SAN pela metade em qualquer NEX; o livro diz que só a SAN *inicial* é metade (ganhos por NEX normais).
- A8 ❌→✅ **Universitário (Dedicação)** não somava +1 no limite de PE por turno (sem afetar a DT, como o livro manda).
- A8 ✅ Desgarrado (+1 PV a cada 5%), Vítima (+1 SAN a cada 5%), Policial (+2 Defesa), Universitário (+1 PE e +1 por NEX ímpar).
- A9 ✅ Transcender não dá SAN naquele NEX. A10 ✅ dados (N d20 maior; 0 → 2d20 menor; –1 → 3d20 menor).

**B. Criação guiada — ✅ 10 personagens criados pelo robô**
- B1 ✅ atributos só avançam com os pontos exatos (inclusive o ponto extra do atributo 0).
- B2–B5 ✅ perícias: Combatente 1+INT, Especialista 7+INT, Ocultista 3+INT (+2 do Amnésico); Perito sem Luta/Pontaria; 3 rituais de 1º círculo.
- B6–B9 ✅ marcos: 5% nenhum, 10% trilha, 50% 9 cartões, 70% 13, 99% 19; atributos param em 5.
- B10 ✅ grau 2/5/3 + INT, contando o INT do momento (ex.: INT 3 em 35% → 6).
- B12 ✅ Ocultista 99%: 22 rituais, até 4º círculo.
- B13 ✅ resumo igual à ficha criada (ex.: Combatente 99% Vítima: PV 136, PE 60, SAN 89).
- ❌→✅ **Cultista Arrependido** não pedia o poder paranormal de "Traços do Outro Lado".
- ❌→✅ **Treinamento em Perícia** deixava escolher a mesma perícia duas vezes.
- ⚠️ Perícia repetida entre origem e classe: o livro não dá perícia extra; o assistente agora avisa para escolher a outra opção.

**C. Subir NEX — ✅ 57 subidas (3 classes, 5%→99%), 0 erros**
- C1 ✅ cada janela pediu exatamente o que a tabela da classe manda no NEX.
- C2 ✅ PV/PE/SAN atuais subiram pela mesma diferença do máximo. C3 ✅ Transcender em 30% não subiu SAN.
- C4 ✅ grau veterano→expert só em 70%. C5 ✅ Ocultista: 1 ritual por NEX (22 no fim), círculo novo em 25/55/85%. C6 ✅ Ctrl+Z voltou 25%→20%.

**D. Resto do site**
- D1 ✅ código SELO1 de todas as fichas volta idêntico; CRIS1 aceito.
- D4 ❌→✅ **Cego** dava –OO em Percepção; o livro diz –OO em perícias de Agilidade e Força. **Caído** não dava –OO em ataques corpo a corpo. Agora 21 casos conferem (Abalado, Apavorado, Fraco, Debilitado, Exausto, Frustrado, Esmorecido, Desprevenido, Cego, Caído, Ofuscado, Surdo, Fascinado, Defesa –5/–10/–2).
- D5 ✅ custo de rituais 1/3/6/10 PE (Tabela 5.2); DT = 10 + limite de PE + PRE.
- D6 ✅ descanso usa o limite de PE (p. 66).
- D8 ❌→✅ celular: listas de poderes da Evolução passavam da tela; agora cabem. Subir NEX ok em 375px.
- D10 ✅ sem erros no console no carregamento atual.
- ⚠️ Não testado: impressão (D9), offline real e celular físico.
