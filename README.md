# S.E.L.O. — Sistema de Ensaio e Logística Ocultista

Fichas de **Ordem Paranormal RPG** no navegador: criação guiada de agentes, subir de NEX passo a passo, rolagens de dados, catálogos do livro, mesa do mestre e versão para celular.

**Acesse:** https://thalesmiguelhajes.github.io/S.E.L.O/

---

## Por que existe

O S.E.L.O. nasceu para substituir, na minha mesa, o site de fichas que eu usava antes e que saiu do ar. Foi feito **para jogar com amigos e pessoas próximas**, não como um produto.

- **Se quiser usar, fique à vontade.** É grátis, não precisa de conta e não tem anúncio.
- **Não foi pensado para uso em grande escala.** Não há servidor, suporte nem garantia de que tudo vai continuar no ar ou funcionando para sempre.

## Feito com ajuda de IA

Este projeto foi construído com **inteligência artificial** (Claude, da Anthropic). Isso inclui o código, a extração das regras e dos textos do livro e os testes que comparam o site com as regras.

Tudo foi conferido com o livro, mas pode haver erros. Na dúvida, **o livro e o mestre têm a palavra final**.

## Direitos

*Ordem Paranormal* e o *Livro de Regras de Ordem Paranormal RPG* pertencem aos seus autores e editores. Este é um projeto de fã, sem fins lucrativos e sem ligação oficial com eles. Os textos e imagens do livro usados aqui são só para consulta durante o jogo. Se você joga, apoie a obra original comprando o livro.

## O que o site faz

- **Criação guiada:** escolha o NEX inicial e o site guia cada escolha até ele (atributos, origem, classe, perícias, trilha, poderes, graus, rituais).
- **Subir NEX:** mostra exatamente o que o novo NEX pede e aplica na ficha, com PV, PE e SAN recalculados.
- **Ficha completa:** perícias com rolagem, ataques com crítico automático, rituais, inventário, condições com penalidades automáticas, descanso e desfazer (Ctrl+Z).
- **Catálogos do livro:** armas, proteções, itens, itens paranormais, rituais, poderes e ameaças.
- **Mesa do mestre:** iniciativa, bestiário e rolagem das ameaças.
- **Modo iniciante:** explicações em cada parte da ficha e um resumo de "como jogar".
- **Celular:** funciona no telefone e pode ser instalado na tela inicial (funciona até sem internet).

## Onde ficam as fichas

As fichas ficam **salvas no seu navegador**, no seu aparelho. Nada é enviado para nenhum servidor.

- Para mandar a ficha ao mestre ou trocar de aparelho, use **"Copiar código da ficha"**. O código começa com `SELO1:`.
- Para fazer cópia de segurança, use **"Salvar arquivo de backup"**.
- Se você limpar os dados do navegador, as fichas somem. Guarde um backup.

## Sugestões e erros

Achou um erro de regra ou tem uma ideia para melhorar? Me mande um e-mail: **hajesthales@gmail.com**

## Para quem quer mexer no código

```bash
cd app
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão do site em app/dist
```

Feito com React, Vite e TypeScript. A cada envio para a branch `main`, o GitHub Actions publica o site no GitHub Pages. O plano e os resultados dos testes contra o livro estão em [TESTES.md](TESTES.md).
