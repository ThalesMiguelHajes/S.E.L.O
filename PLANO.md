# Plano — "S.E.L.O." (Sistema de Ensaio e Logística Ocultista, uso privado da mesa)

Recriação, para uso da nossa mesa, das funções do crisordemparanormal.com, com regras tiradas do
Livro de Regras de Ordem Paranormal v1.3. Uso privado: conteúdo do livro **não** vai para site público.

## O que o C.R.I.S. original tem (visto na home)
- **Agentes** — fichas digitais, rolagem de perícias/atributos/ataques com um clique.
- **Campanhas** — mestre cria campanha, jogadores adicionam agentes, histórico de rolagens compartilhado.
- **Escudo do Mestre** — ver todas as fichas dos jogadores num lugar só.
- **Ameaças** — fichas de criaturas/NPCs.
- **Homebrew** — itens/rituais/poderes customizados.
- Login com contas.

## Stack proposta
- **Front:** React + Vite + TypeScript + Tailwind (tema escuro, visual "Ordem").
- **Dados:** salvos no navegador (localStorage). Compartilhamento por código de texto (`SELO1:…`; os antigos `CRIS1:…` continuam aceitos) ou arquivo JSON. Sem login nem servidor.
- **Hospedagem:** site estático (Vercel/Netlify/GitHub Pages) ou rodar na sua máquina.
- Regras do livro como **dados JSON tipados** (`src/data/*.ts`), separados da lógica.

## Modelo de dados (regras)
Extraído dos capítulos do livro:
| Cap. | Dados |
|---|---|
| 1 Criação | atributos (AGI/FOR/INT/PRE/VIG), origens, classes (Combatente/Especialista/Ocultista), trilhas, poderes por NEX, fórmulas de PV/PE/SAN |
| 2 Perícias | lista de perícias, atributo-base, graus (destreinado/treinado/veterano/expert) |
| 3 Equipamento | armas, proteções, itens gerais/paranormais, categorias, patente e limite de itens, carga |
| 4 Regras | ações, condições, defesa, bloqueio/esquiva, morte/morrendo |
| 5 O Outro Lado | elementos, rituais (círculo, custo, alcance, alvo, duração, resistência, discente/verdadeiro) |
| 7 Ameaças | fichas de criaturas (VD, atributos, perícias, ataques, habilidades, enigma de medo) |

## Fases
1. **Base de dados de regras** — transcrever capítulos 1, 2, 3 e 5 para JSON (script `pdftotext` + revisão manual).
2. **Ficha de agente** — criação passo a passo (conceito → atributos → origem → classe → perícias → equipamento),
   cálculos automáticos (PV, PE, SAN, Defesa, perícias, limite por patente, carga), NEX/level-up.
3. **Rolador de dados** — `XdY` com regra de atributo (rola N d20, pega o maior; 0 = 2d20 pega o menor),
   bônus de perícia, ataques com crítico/margem, dano. Histórico de rolagens.
4. **Contas + persistência** — login, salvar fichas, exportar/importar JSON (backup).
5. **Campanhas** — criar campanha, convite por link/código, agentes vinculados, feed de dados em tempo real.
6. **Escudo do Mestre** — painel com PV/PE/SAN de todos, condições, iniciativa/ordem de combate, notas.
7. **Ameaças** — bestiário do cap. 7 + criar ameaças próprias, rolar ataques delas.
8. **Homebrew** — CRUD de itens/rituais/poderes/origens customizados, usáveis nas fichas da campanha.
9. **Importar fichas do C.R.I.S. antigo** (se der para exportar de lá antes de sair do ar) — URGENTE, fazer cedo.

## MVP para a próxima sessão
Fases 1–4 (+ 9 se possível). Campanhas/escudo depois.

## Riscos
- Transcrever o livro dá trabalho e pode ter erro → revisar tabelas uma a uma.
- Direitos: o conteúdo é da Jambô; manter o app privado (login só para a mesa).
