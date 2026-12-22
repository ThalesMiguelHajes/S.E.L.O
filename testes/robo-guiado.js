// Robô de teste da criação guiada e do Subir NEX (só para desenvolvimento; não é carregado pelo site).
(() => {
  const w = ms => new Promise(r => setTimeout(r, ms));
  const B = (t, root = document) => [...root.querySelectorAll('button')].find(x => x.textContent.trim().startsWith(t));
  const setS = (s, v) => { Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); };
  const setI = (i, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); };
  const G = () => document.querySelector('.guiado');
  const fecharTudo = async () => { while (document.querySelector('.modal')) { document.querySelector('.modal').click(); await w(120); } };
  const first = (s, pred = () => true) => [...s.options].find(o => o.value && !o.disabled && !o.textContent.includes('falta') && pred(o));
  const NOMES = { AGI: 'Agilidade', FOR: 'Força', INT: 'Intelecto', PRE: 'Presença', VIG: 'Vigor' };

  /** Preenche cartões de marco (criação ou subir NEX). trans: usa Transcender no 1º poder. treino: usa Treinamento em Perícia. */
  async function preencherMarcos({ trans = false, treino = false } = {}) {
    let usouT = false, usouTr = false;
    const po = G().querySelector('.marco select option[value=""]')?.parentElement; if (po && po.textContent.includes('poder paranormal') && !po.value) { setS(po, first(po).value); await w(40); }
    for (let pass = 0; pass < 3; pass++) for (const m of G().querySelectorAll('.marco')) {
      for (const s of m.querySelectorAll('select')) if (!s.value) {
        let o;
        const temT = [...s.options].some(x => x.value === 'Transcender');
        if (temT && trans && !usouT) { o = { value: 'Transcender' }; usouT = true; }
        else if (temT && treino && !usouTr) { o = { value: 'Treinamento em Perícia' }; usouTr = true; }
        else o = first(s, x => x.value !== 'Treinamento em Perícia' && x.value !== 'Transcender');
        if (o) { setS(s, o.value); await w(40); }
      }
      const at = [...m.querySelectorAll('.linha button:not([disabled])')].filter(b => /^(AGI|FOR|INT|PRE|VIG) /.test(b.textContent));
      if (at.length && !m.querySelector('.linha button.ativa')) { at[0].click(); await w(30); }
      const vb = B('1º poder de outra trilha', m); if (vb && !vb.classList.contains('ativa') && !B('Poder de', m)?.classList.contains('ativa')) { vb.click(); await w(50); }
      for (const c of m.querySelectorAll('input[type=checkbox]')) if (!c.checked && !c.disabled) { c.click(); await w(15); }
    }
  }

  window.T = {
    w, fecharTudo,
    async criar({ classe, nex, origem = 'Acadêmico', atr = { AGI: 1, FOR: 1, INT: 1, PRE: 1, VIG: 1 }, trans = false, treino = false }) {
      await fecharTudo();
      const log = {}; const nome = 'T' + Math.random().toString(36).slice(2, 7);
      B('Criar agente (guiado)').click(); await w(200);
      setI(G().querySelector('input'), nome); await w(50);
      B('Próximo').click(); await w(100);
      setS(G().querySelector('select'), String(nex)); await w(100);
      log.ganhosNex = G().querySelectorAll('.progressao li').length;
      B('Próximo').click(); await w(100);
      const row = k => [...G().querySelectorAll('.atr-linha')].find(r => r.textContent.includes(NOMES[k]));
      for (const [k, v] of Object.entries(atr)) if (v === 0) { row(k).querySelectorAll('button')[0].click(); await w(30); }
      for (const [k, v] of Object.entries(atr)) for (let i = 1; i < v; i++) { row(k).querySelectorAll('button')[1].click(); await w(30); }
      if (B('Próximo').disabled) return { erro: 'atributos não fecham' };
      B('Próximo').click(); await w(100);
      [...G().querySelectorAll('.escolha')].find(e => e.querySelector('b').textContent === origem).click(); await w(80);
      { const ps = G().querySelector('.marco select'); if (ps) { setS(ps, first(ps).value); await w(50); log.poderOrigem = ps.value; } }
      B('Próximo').click(); await w(100);
      [...G().querySelectorAll('.escolha')].find(e => e.querySelector('b').textContent.toLowerCase() === classe).click(); await w(50);
      B('Próximo').click(); await w(100);
      let marc = 0; for (const c of G().querySelectorAll('.escolhas')[0].querySelectorAll('input')) if (!c.disabled) { c.click(); marc++; await w(15); }
      log.extras = marc;
      if (classe === 'especialista') { const p = [...G().querySelectorAll('.escolhas')[1].querySelectorAll('input')]; for (const c of p.slice(0, 2)) { c.click(); await w(20); } log.peritoTemLuta = G().querySelectorAll('.escolhas')[1].textContent.includes('Luta'); }
      B('Próximo').click(); await w(150);
      if (G().querySelector('.marco')) {
        log.marcos = [...G().querySelectorAll('.marco h4')].map(h => h.childNodes[0].textContent.trim());
        await preencherMarcos({ trans, treino });
        log.grau = [...G().querySelectorAll('.marco b')].map(b => b.textContent).filter(t => t.startsWith('Grau'));
        log.pend = G().querySelector('.estouro')?.textContent ?? '';
        B('Próximo').click(); await w(150);
      }
      if (classe === 'ocultista') {
        log.rit = G().querySelector('.legenda').textContent.match(/Escolha (\d+)/)?.[1];
        let k = 0; for (const c of G().querySelectorAll('input[type=checkbox]')) if (!c.disabled) { c.click(); k++; await w(10); }
        log.ritMarcados = k;
        log.circMax = Math.max(...[...G().querySelectorAll('.escolhas small')].map(s => +(s.textContent.match(/(\d)º/)?.[1] ?? 0)));
        B('Próximo').click(); await w(150);
      }
      log.resumo = G().querySelector('.cat-lista').innerText.split('\n').filter(Boolean).slice(0, 3);
      G().querySelector('.principal').click(); await w(300);
      log.ficha = JSON.parse(localStorage.getItem('novo-cris-agentes')).find(a => a.nome === nome);
      return log;
    },
    /** Abre a ficha pelo nome e sobe NEX uma vez, preenchendo tudo. */
    async subir(nome, opts = {}) {
      await fecharTudo();
      const li = [...document.querySelectorAll('.side li')].find(l => l.textContent.includes(nome)); li?.click(); await w(200);
      const btn = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Subir NEX'); if (!btn) return { erro: 'sem botão' };
      btn.click(); await w(200);
      const r = { titulo: G().querySelector('h3').textContent, cartoes: [...G().querySelectorAll('.marco > b')].map(b => b.textContent), pendAntes: G().querySelector('.estouro')?.textContent ?? '' };
      await preencherMarcos(opts);
      r.pendDepois = G().querySelector('.estouro')?.textContent ?? '';
      G().querySelector('.principal').click(); await w(250);
      r.ficha = JSON.parse(localStorage.getItem('novo-cris-agentes')).find(a => a.nome === nome);
      return r;
    },
  };
})();
