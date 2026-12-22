# Plano de implementação — Catálogo e regras de criação

Baseado no Livro de Regras v1.3. "pág." = página do PDF.
Cada etapa é pequena, entrega algo usável e não quebra fichas/códigos existentes (`normalizar()`).

## O que o livro tem (mapeado)

| Assunto | Onde (pág. PDF) | Forma |
|---|---|---|
| Origens (26) + poderes | 26–31 | Tabela 1.1 + texto de cada poder |
| Classes: Combatente, Especialista, Ocultista | 34–45 | Tabelas 1.3–1.5 (habilidades por NEX), poderes de classe, **trilhas** (5 por classe) |
| Toques finais (atributos, perícias, Grau de Treinamento) | 46–48 | Regras |
| Perícias (descrições, "somente treinada", carga, kits) | 49–60 | Tabela 2.1 |
| Patentes e Pontos de Prestígio | 61–63 | Tabelas 3.1, 3.2 |
| Carga | 63 | Regra (FOR×5) |
| **Armas** (~40: simples, táticas, pesadas) | 64–67 | Tabela 3.3: categoria, dano, crítico, alcance, tipo, espaços, proficiência |
| Munições | 69 | Tabela 3.4 |
| Modificações de armas (corpo a corpo, fogo, munição) | 70–71 | Tabela 3.5 |
| Proteções + modificações | 72 | Tabelas 3.6, 3.7 |
| Equipamento geral (acessórios, explosivos, operacionais) | 73–76 | Tabelas 3.8, 3.9 |
| Itens paranormais | 77–78 | Tabela 3.10 |
| Regras de combate e dano (crítico, tipos de dano, RD, morrendo, condições) | 92–101 | Texto |
| Exposição, Sanidade, insanidade | 120–123 | Tabela 5.1 |
| **Poderes paranormais** (por elemento) | 124–126 | Texto |
| Regras de rituais (círculos, custo, DT, aprender, discente/verdadeiro) | 127–131 | Tabela 5.2 |
| **Lista de rituais** (~70, 4 círculos × 5 elementos) | 132–133 | Resumo |
| Descrição completa dos rituais | 134–153 | Execução, alcance, alvo, duração, resistência, efeito, discente/verdadeiro |
| **Itens amaldiçoados**: regras, preço da maldição | 154–155 | Texto |
| **Maldições** p/ armas, proteções, acessórios + itens especiais | 155–162 | Por elemento |
| Condições | ~310 | Lista |

## Como o dano funciona (o que o app precisa calcular)
- **Ataque:** teste de Luta (FOR) ou Pontaria (AGI). Rola d20s do atributo e fica com o maior, + bônus da perícia + modificações/maldições. Compara com a Defesa do alvo.
- **Dano:** dado da arma (ex.: `2d6`). Corpo a corpo e armas de arremesso somam **+FOR**. Armas de fogo/disparo não somam.
- **Crítico:** `19` = margem de ameaça (19–20); `x3` = multiplicador. Quando o d20 escolhido ≥ margem → crítico. No crítico, **multiplica os dados** (rola os dados N vezes), mas não os bônus fixos.
- **Tipos de dano:** C (corte), I (impacto), P (perfuração), B (balístico), Fogo, além dos paranormais (Conhecimento, Energia, Morte, Sangue, Medo) e mental. Servem para resistências (RD).
- **Modificações:** Certeira/Alongada +2 no ataque; Cruel +2 no dano; Perigosa/Mira Laser +2 na margem; Calibre Grosso +1 dado; Dum dum +1 no multiplicador; Explosiva +2d6. Cada modificação aumenta a categoria em +I.
- **Maldições:** a primeira dá +II na categoria, as seguintes +I. Só para patente Agente especial ou acima. Cada elemento cobra um preço: por exemplo, cada maldição de Conhecimento faz perder 2 SAN ao falhar em teste de INT. Não pode misturar elementos opostos.
- **Rituais:** custo em PE pelo círculo (1º=1, 2º=3, 3º=6, 4º=10), DT = 10 + limite de PE + PRE, versões discente/verdadeiro com custo extra.

## Etapas

### Etapa 1 — Catálogo de armas  ⟵ começar aqui
- `src/data/armas.ts`: Tabela 3.3 inteira (nome, grupo, proficiência, empunhadura, categoria, dano, margem, multiplicador, alcance, tipo, espaços) + munições (3.4).
- Botão **"+ Do catálogo"** no inventário: busca/filtra por grupo, mostra tabela e adiciona.
- Ao adicionar uma arma: entra no inventário **e** cria o ataque já com perícia certa (Luta/Pontaria), dano, crítico e alcance.
- **Rolagem de ataque completa:** detecta crítico pela margem e, no crítico, rola o dano multiplicado sozinho. Soma FOR no dano corpo a corpo.

### Etapa 2 — Modificações de armas
- `src/data/modificacoes.ts` (Tabela 3.5).
- Na ficha, cada arma tem chips de modificações. Elas recalculam o ataque, o dano, a margem e o multiplicador e sobem a categoria (que conta no limite da patente).

### Etapa 3 — Proteções e equipamento geral
- Tabelas 3.6–3.9: proteções somam na Defesa automaticamente (campo "Equip."), com penalidade de carga da pesada. Escudo acumula.
- Acessórios (utensílio/vestimenta +2 numa perícia, sem acumular), kits de perícia, explosivos (dano + DT), itens operacionais.

### Etapa 4 — Itens paranormais e amaldiçoados
- Tabela 3.10 (amarras, componentes ritualísticos por elemento, scanners...).
- **Maldições** (pág. 155–162): catálogo por elemento para armas, proteções e acessórios, com efeito, custo em PE, regras de categoria (+II/+I) e bloqueio de elementos opostos.
- Painel **"Preço da maldição"**: conta as maldições por elemento e lembra a penalidade (ex.: "falhou em INT: −2 SAN × 1").
- Itens amaldiçoados especiais.

### Etapa 5 — Rituais
- `src/data/rituais.ts`: todos os rituais (pág. 132–153) com elemento, círculo, execução, alcance, alvo, duração, resistência, efeito e versões discente/verdadeiro.
- **"+ Ritual do catálogo"** com filtro por elemento/círculo e limite de círculo pelo NEX.
- Botão **conjurar**: desconta PE (com opção discente/verdadeiro), respeita o limite de PE por rodada e rola o dano se tiver.

### Etapa 6 — Classes, trilhas e poderes
- Habilidades de classe por NEX (Tabelas 1.3–1.5), poderes de classe e as 15 trilhas. Aparecem sozinhos conforme o NEX sobe.
- Poderes das origens com o texto.
- Poderes paranormais (pág. 124–126) com afinidade de elemento.
- Validação: quantas perícias treinadas a classe dá, pontos de atributo, aumentos de atributo no NEX certo.

### Etapa 7 — Criação guiada
- Assistente passo a passo: conceito → atributos (4 pontos, máx. 3) → origem → classe → perícias → equipamento inicial pela patente → descrição.
- Subir de NEX com um botão: mostra o que ganhou.

### Etapa 8 — Regras de combate na mesa
- Condições (lista do livro) aplicáveis na ficha, com efeitos.
- Morrendo/enlouquecendo, efeitos de insanidade (Tabela 5.1).
- Resistências por tipo de dano.

### Etapa 9 — Fotos do personagem e exportar PDF
- **Fotos:** espaço na ficha para o retrato do agente, com upload, corte quadrado e redução de tamanho para caber no navegador. Opcionalmente uma galeria com mais fotos (aparência, itens, cenas).
  - As fotos ficam salvas junto da ficha e também entram no **código da ficha (SELO1:)** e no JSON. Para o código não ficar enorme, as fotos são comprimidas (ex.: 256px JPEG), e dá para gerar o código sem fotos.
- **Exportar PDF:** botão "Baixar PDF" que gera a ficha no layout das duas páginas da ficha oficial, com foto, atributos, perícias, ataques, rituais, inventário e descrição.
  - Versão de impressão (fundo claro, economiza tinta) e versão escura (igual à tela).
  - Feito com uma folha de estilo de impressão (`@media print`) + "Salvar como PDF" do navegador, ou com uma biblioteca de PDF se precisar de arquivo direto.

## Como os dados são extraídos
1. Uso `pdftotext -layout` nas páginas acima. As tabelas (armas, proteções, itens, lista de rituais) saem limpas.
2. Converto em TypeScript tipado e confiro linha por linha com a página renderizada.
3. Textos longos (rituais, maldições, poderes) ficam resumidos com as regras e números, sempre com a **página do livro** para consultar o original.

## Próximas ideias (análise site × livro)
- **Etapa 10 — Usos das perícias (Cap. 2):** cada perícia com seus usos e DTs comuns, aberto ao clicar (hoje só há um resumo de uma linha).
- **Etapa 11 — Tela do mestre:** iniciativa da mesa, PV dos inimigos, ver os agentes dos jogadores colando os códigos.
- **Etapa 12 — Ameaças (Cap. 7):** bestiário com criaturas prontas para o mestre usar no combate.
- **Etapa 13 — Ações de combate (Cap. 4):** lista de ações e manobras (agarrar, derrubar, esquiva, bloqueio) com botões de rolagem.

### Etapa 14 — Sem emojis e UX mais amigável
1. Trocar todos os emojis por ícones SVG simples (linha fina, mesma cor do texto) num único componente `Icone`.
2. Botões com texto claro e hierarquia: um botão principal vermelho por área, os outros discretos.
3. Barra lateral organizada em grupos (Agentes · Compartilhar · Ajuda), com rótulos curtos.
4. Confirmações e avisos com mensagens dentro da página (toast), não `alert()`.
5. Estados vazios explicando o próximo passo (sem ataques, sem itens, sem rituais).

### Etapa 15 — Versão para celular
1. Layout: barra lateral vira menu no topo (abre/fecha); histórico de dados vira gaveta inferior.
2. Ficha em uma coluna; pentágono de atributos e tabelas de perícias/ataques adaptados (cards em vez de tabela larga).
3. Modais em tela cheia, botões com área de toque ≥ 44px, fontes ≥ 16px nos campos (evita zoom do iOS).
4. Testar em 375px (iPhone) e 768px (tablet).

### Etapa 16 — Criação guiada por NEX (livro, Cap. 1, p. 23–34 e Cap. 5, p. 114)
A criação pergunta o **NEX inicial** logo no começo e depois guia cada marco até ele.

**Passos (pequenos):**
1. **NEX inicial** (5% a 99%) com a lista do que o agente vai ganhar até lá.
2. Atributos, origem, classe e perícias como hoje (4 pontos, máx. 3 na criação).
3. **Marcos de NEX**, um cartão por marco, em ordem:
   - **10% Trilha** — escolhe a trilha; as habilidades de 10/40/65/99% entram sozinhas conforme o NEX.
   - **15/30/45/60/75/90% Poder de classe** — lista da classe com pré-requisito; opções especiais:
     *Transcender* (escolhe poder paranormal e **não ganha SAN** nesse NEX) e
     *Treinamento em Perícia* (2 perícias; de NEX 35% pode virar veterano, de 70% expert).
   - **20/50/80/95% Aumento de atributo** — +1 num atributo (máx. 5).
   - **35/70% Grau de treinamento** — sobe o grau de **N perícias treinadas**: Combatente 2+INT, Especialista 5+INT, Ocultista 3+INT.
   - **50% Versatilidade** — poder da classe ou 1º poder de outra trilha da classe.
   - **50% Afinidade** — anota o elemento escolhido (vale na próxima vez que transcender).
4. **Por classe:**
   - Combatente: Ataque especial (2/3/4/5 PE, +5/+10/+15/+20) — só informativo.
   - Especialista: **Perito** em NEX 5% (2 perícias treinadas, exceto Luta e Pontaria; dado +1d6…+1d12).
   - Ocultista: **3 rituais de 1º círculo** + **1 ritual por NEX** acima de 5% (círculo 2º em 25%, 3º em 55%, 4º em 85%).
5. **Resumo** com PV/PE/SAN corretos (descontando SAN de cada Transcender) e validação.

**Variações a testar:** as 3 classes × NEX 5%, 10%, 35%, 50%, 99%; Transcender; Treinamento em Perícia; atributo já em 5.
