import { Fragment, useEffect, useRef, useState } from 'react';
import './App.css';
import {
  ATRIBUTOS, CLASSES, GRAUS, NEX_VALORES, ORIGENS, PERICIAS,
  derivados, novoAgente, normalizar, itemEfetivo, dtDe, type Item, ELEMENTOS, SOMENTE_TREINADA, PENALIDADE_CARGA, PATENTES,
  type Agente, type Atributo, type ClasseId, type Ataque, type Habilidade,
} from './rules';
import { rolarExpr, teste, multiplicarDados, type Rolagem } from './dice';
import { PROTECOES, GERAIS, MODS_PROTECAO, MODS_ACESSORIO, type EquipCat } from './data/equipamentos';
import { Icone } from './Icone';
import { aviso, type TipoAviso } from './aviso';
import { AMEACAS, type Ameaca } from './data/ameacas';
import { PERICIA_TEXTO } from './data/pericias';
import { ACOES } from './data/acoes';
import { PERICIA_DESC, DICAS, GUIA } from './data/ajuda';
import { CONDICOES, INSANIDADE, penDados } from './data/condicoes';
import { DADOS_CLASSES, PODERES_ORIGEM, PODERES_PARANORMAIS, NEX_PODER, NEX_ATRIBUTO, NEX_GRAU } from './data/classes';
import { RITUAIS, CUSTO_CIRCULO, circuloMaxPorNex, circuloRequerido, requerAfinidade, type Ritual, type Versao } from './data/rituais';
import { MALDICOES, PARANORMAIS, AMALDICOADOS_ESPECIAIS, PRECO_MALDICAO, ATR_PRECO, maldicaoPorId, opostos, type Maldicao, type Elemento } from './data/maldicoes';
import { MODS_ARMA, somarMods, adicionarDados } from './data/modificacoes';
import { ARMAS, ARMAS_ESPECIAIS, MUNICOES, TIPOS_DANO, parseCritico, somaForca, periciaDaArma, type ArmaCat } from './data/armas';
import { gerarCodigo, lerCodigo } from './codigo';

const KEY = 'novo-cris-agentes';
const KEY_LOG = 'novo-cris-log';

function load<T>(k: string, def: T): T {
  try { return JSON.parse(localStorage.getItem(k) ?? '') as T; } catch { return def; }
}

export default function App() {
  const [agentes, setAgentes] = useState<Agente[]>(() => load<Agente[]>(KEY, []).map(normalizar));
  const [selId, setSelId] = useState<string | null>(() => load<Agente[]>(KEY, [])[0]?.id ?? null);
  const [log, setLog] = useState<Rolagem[]>(() => load(KEY_LOG, []));
  const [expr, setExpr] = useState('1d20');
  const [painel, setPainel] = useState<null | { modo: 'gerar' | 'colar'; texto: string }>(null);

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(agentes)), [agentes]);

  // Desfazer: guarda versões anteriores (mudanças em sequência rápida, como digitar, viram um passo só).
  const hist = useRef<{ pilha: Agente[][]; anterior: Agente[]; ultimo: number; desfazendo: boolean }>({ pilha: [], anterior: agentes, ultimo: 0, desfazendo: false });
  const [podeDesfazer, setPodeDesfazer] = useState(false);
  useEffect(() => {
    const h = hist.current;
    if (h.desfazendo) { h.desfazendo = false; h.anterior = agentes; return; }
    if (h.anterior === agentes) return;
    const agora = Date.now();
    if (agora - h.ultimo > 800) { h.pilha.push(h.anterior); if (h.pilha.length > 50) h.pilha.shift(); }
    h.ultimo = agora; h.anterior = agentes; setPodeDesfazer(h.pilha.length > 0);
  }, [agentes]);
  const desfazer = () => {
    const h = hist.current; const v = h.pilha.pop(); if (!v) return aviso('Nada para desfazer.');
    h.desfazendo = true; h.ultimo = 0; setAgentes(v); setPodeDesfazer(h.pilha.length > 0);
    if (selId && !v.some(a => a.id === selId)) setSelId(v[0]?.id ?? null);
    if (!selId && v.length) setSelId(v[v.length - 1].id);
    aviso('Última mudança desfeita.', 'ok');
  };
  const desfazerRef = useRef(desfazer); desfazerRef.current = desfazer;
  useEffect(() => localStorage.setItem(KEY_LOG, JSON.stringify(log.slice(0, 100))), [log]);

  const ag = agentes.find(a => a.id === selId) ?? null;
  const upd = (patch: Partial<Agente> | ((a: Agente) => Partial<Agente>)) =>
    setAgentes(list => list.map(a => (a.id === selId ? { ...a, ...(typeof patch === 'function' ? patch(a) : patch) } : a)));

  const registrar = (r: Omit<Rolagem, 'id' | 'hora' | 'quem'> & { quem?: string }) => {
    setLog(l => [{ quem: ag?.nome ?? 'Mesa', ...r, id: crypto.randomUUID(), hora: Date.now() }, ...l]);
    // No celular o histórico fica escondido: mostra o resultado como notificação.
    if (window.matchMedia('(max-width: 800px)').matches && !logAberto)
      aviso(r.titulo, 'rolagem', { total: r.total, detalhe: r.detalhe, critico: r.critico });
  };

  const rolarTeste = (titulo: string, atr: number, bonus: number) => {
    const t = teste(atr, bonus);
    registrar({
      titulo, total: t.total, critico: t.critico,
      detalhe: `${atr <= 0 ? `${2 - atr}d20 (menor)` : `${atr}d20`} [${t.dados.join(', ')}] → ${t.escolhido}${bonus ? ` + ${bonus}` : ''}`,
    });
  };

  const rolarAtaque = (a: Ataque, atr: number, bonusTeste: number, forca: number, mald: Maldicao[] = []) => {
    const md = somarMods(a.mods ?? []);
    bonusTeste += md.ataque;
    const t = teste(atr, bonusTeste);
    const pc = parseCritico(a.critico);
    const margemBase = mald.some(m => m.margemDobra) ? 21 - 2 * (21 - pc.margem) : pc.margem;
    const margem = margemBase - md.margem, mult = pc.mult + md.mult;
    const crit = t.escolhido >= margem;
    registrar({
      titulo: `Ataque: ${a.nome}${crit ? ' — AMEAÇA DE CRÍTICO!' : ''}`, total: t.total, critico: crit,
      detalhe: `${atr <= 0 ? `${2 - atr}d20 (menor)` : `${atr}d20`} [${t.dados.join(', ')}] → ${t.escolhido}${bonusTeste ? ` + ${bonusTeste}` : ''} · margem ${margem}`,
    });
    const base = adicionarDados((a.dano || '0').split('/')[0], md.dadoExtra);
    const bOrigem = ag?.origem === 'Lutador' && a.pericia === 'Luta' ? 2 : ag?.origem === 'Militar' && a.alvoMod === 'fogo' ? 2 : 0;
    const extra = (a.somaFor ? forca : 0) + (a.bonusDano ?? 0) + md.dano + bOrigem;
    const extrasMald = mald.filter(m => m.danoExtra).map(m => `+${crit && m.danoExtraMultiplica ? multiplicarDados(m.danoExtra!, mult) : m.danoExtra}`).join('');
    const expr = (crit ? multiplicarDados(base, mult) : base) + md.danoExtra.map(d => `+${d}`).join('') + extrasMald + (extra ? `${extra > 0 ? '+' : ''}${extra}` : '');
    try {
      const r = rolarExpr(expr);
      registrar({ titulo: `Dano: ${a.nome}${crit ? ` (crítico x${mult})` : ''}${a.tipo ? ` · ${TIPOS_DANO[a.tipo] ?? a.tipo}` : ''}`,
        total: Math.max(0, r.total), critico: crit, detalhe: `${expr} → ${r.detalhe}${a.somaFor ? ' (inclui FOR)' : ''}${mald.filter(m => m.danoExtra).map(m => ` · ${m.nome}: ${m.tipoExtra}`).join('')}` });
    } catch (err) { aviso((err as Error).message, 'erro'); }
  };

  const rolarLivreRef = useRef(() => {});
  useEffect(() => { rolarLivreRef.current = () => rolarLivre(expr); });
  const rolarLivre = (e: string, titulo = e) => {
    try { const r = rolarExpr(e); registrar({ titulo, total: r.total, detalhe: r.detalhe }); }
    catch (err) { aviso((err as Error).message, 'erro'); }
  };

  const adicionar = (novos: Agente[]) =>
    setAgentes(l => [...l.filter(a => !novos.some(n => n.id === a.id)), ...novos.map(normalizar)]);
  const [guiado, setGuiado] = useState(false);
  const [guia, setGuia] = useState(false);
  const [mesa, setMesa] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  // Atalhos de teclado (computador)
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement;
      const digitando = /INPUT|TEXTAREA|SELECT/.test(alvo.tagName) || alvo.isContentEditable;
      if (e.key === 'Escape') {
        const modais = document.querySelectorAll<HTMLElement>('.modal');
        if (modais.length) { modais[modais.length - 1].click(); e.preventDefault(); return; }
        setMenuAberto(false); setLogAberto(false);
        if (digitando) alvo.blur();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey && !digitando) { desfazerRef.current(); e.preventDefault(); return; }
      if (digitando || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'r') { rolarLivreRef.current(); e.preventDefault(); }
      else if (k === 'j') { document.querySelector<HTMLElement>('.fab-rapido')?.click(); e.preventDefault(); }
      else if (k === 'd') { document.querySelector<HTMLInputElement>('.log form input')?.focus(); e.preventDefault(); }
      else if (k === '?') { setGuia(true); e.preventDefault(); }
    };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, []);
  const [compacto, setCompacto] = useState(() => localStorage.getItem('novo-cris-compacto') === '1');
  useEffect(() => { localStorage.setItem('novo-cris-compacto', compacto ? '1' : '0'); document.body.classList.toggle('compacto', compacto); }, [compacto]);
  const [logAberto, setLogAberto] = useState(false);
  const [iniciante, setIniciante] = useState(() => localStorage.getItem('novo-cris-iniciante') !== '0');
  useEffect(() => { localStorage.setItem('novo-cris-iniciante', iniciante ? '1' : '0'); document.body.classList.toggle('modo-iniciante', iniciante); }, [iniciante]);
  const criar = () => { const a = novoAgente(); adicionar([a]); setSelId(a.id); };
  const apagar = () => {
    if (!ag || !confirm(`Apagar ${ag.nome}?`)) return;
    setAgentes(l => l.filter(a => a.id !== ag.id)); setSelId(null);
    aviso(`${ag.nome} apagado. Use “Desfazer” se foi sem querer.`, 'info');
  };
  const exportar = () => {
    const blob = new Blob([JSON.stringify(agentes, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'agentes-selo.json'; a.click();
  };
  const importar = (f: File) => f.text().then(t => {
    const j = JSON.parse(t);
    adicionar(Array.isArray(j) ? j : [j]);
  }).catch(() => aviso('Arquivo inválido. Escolha um .json exportado por este site.', 'erro'));

  const gerar = async (lista: Agente[]) => setPainel({ modo: 'gerar', texto: await gerarCodigo(lista) });
  const colar = async () => {
    try {
      const arr = await lerCodigo(painel!.texto);
      const subst = arr.filter(n => agentes.some(a => a.id === n.id));
      if (subst.length && !confirm(`Substituir ${subst.map(a => a.nome).join(', ')} pela versão do código?`)) return;
      adicionar(arr);
      setSelId(arr[0]?.id ?? null); setPainel(null);
    } catch { aviso('Código inválido ou incompleto. Confira se copiou tudo, começando em SELO1: (códigos antigos CRIS1: também funcionam)', 'erro'); }
  };

  return (
    <div className={`layout ${menuAberto ? 'menu-aberto' : ''} ${logAberto ? 'log-aberto' : ''}`}>
      <header className="topo-movel">
        <button aria-label="Abrir menu" onClick={() => setMenuAberto(!menuAberto)}><Icone n="menu" t={22} /></button>
        <b>{mesa ? 'Mesa do mestre' : ag?.nome ?? 'S.E.L.O.'}</b>
        <button aria-label="Dados e histórico" onClick={() => setLogAberto(!logAberto)}><Icone n="dado" t={22} /></button>
      </header>
      {(menuAberto || logAberto) && <div className="veu" onClick={() => { setMenuAberto(false); setLogAberto(false); }} />}
      <aside className="side" onClick={e => { if ((e.target as HTMLElement).closest('li, .grupo > button')) setMenuAberto(false); }}>
        <h1>S.E.L.O.</h1>
        <small className="sigla">Sistema de Ensaio e Logística Ocultista</small>
        <div className="grupo">
          <h5>Agentes</h5>
          <button onClick={desfazer} disabled={!podeDesfazer} title="Volta a última mudança (Ctrl+Z)">Desfazer última mudança</button>
          <button className="principal" onClick={() => setGuiado(true)}><Icone n="estrela" /> Criar agente (guiado)</button>
          <button onClick={criar}>+ Ficha em branco</button>
          <ul>
            {agentes.map(a => (
              <li key={a.id} className={a.id === selId && !mesa ? 'sel' : ''} onClick={() => { setSelId(a.id); setMesa(false); }}>
                {a.nome} <small>{a.jogador && `${a.jogador} · `}{CLASSES[a.classe].nome} · {a.nex}%</small>
              </li>
            ))}
            {!agentes.length && <li className="vazio-li">Nenhum agente ainda.</li>}
          </ul>
        </div>
        <div className="grupo">
          <h5>Compartilhar</h5>
          <button onClick={() => ag && gerar([ag])} disabled={!ag} title="Gera um texto com a ficha inteira para mandar a alguém">Copiar código da ficha</button>
          <button onClick={() => setPainel({ modo: 'colar', texto: '' })}>Colar código recebido</button>
          <details>
            <summary>Mais opções</summary>
            <button onClick={() => gerar(agentes)}>Código de todas as fichas</button>
            <button onClick={() => ag && gerar([{ ...ag, foto: undefined }])} disabled={!ag?.foto} title="Código menor, sem a foto">Código sem a foto</button>
            <button onClick={exportar}>Salvar arquivo de backup</button>
            <label className="btn">Abrir arquivo de backup
              <input type="file" accept=".json" hidden onChange={e => e.target.files?.[0] && importar(e.target.files[0])} />
            </label>
          </details>
        </div>
        <div className="grupo">
          <h5>Mesa e ajuda</h5>
          <button className={mesa ? 'ativa' : ''} onClick={() => setMesa(!mesa)}><Icone n="mesa" /> {mesa ? 'Voltar às fichas' : 'Mesa do mestre'}</button>
          <button onClick={() => setGuia(true)}><Icone n="ajuda" /> Como jogar</button>
          <label className="toggle" title="Esconde descrição, validação e outras partes que não se usa durante o jogo"><input type="checkbox" checked={compacto} onChange={e => setCompacto(e.target.checked)} /> Ficha compacta (jogo)</label>
          <label className="toggle" title="Mostra explicações em cada parte da ficha"><input type="checkbox" checked={iniciante} onChange={e => setIniciante(e.target.checked)} /> Mostrar explicações</label>
        </div>
      </aside>

      {painel && (
        <div className="modal" onClick={() => setPainel(null)}>
          <div onClick={e => e.stopPropagation()}>
            <h3>{painel.modo === 'gerar' ? 'Código gerado' : 'Colar código'}</h3>
            <p className="dica">{painel.modo === 'gerar'
              ? 'Copie e guarde ou mande para quem vai usar. O código tem tudo da ficha.'
              : 'Cole aqui o código que começa com SELO1: (ou CRIS1:, dos antigos)'}</p>
            <textarea readOnly={painel.modo === 'gerar'} value={painel.texto} autoFocus
              onFocus={e => painel.modo === 'gerar' && e.target.select()}
              onChange={e => setPainel({ ...painel, texto: e.target.value })} />
            <div className="io">
              {painel.modo === 'gerar'
                ? <button className="principal" onClick={() => navigator.clipboard.writeText(painel.texto).then(() => aviso('Código copiado. Agora é só colar onde quiser.', 'ok'))}>Copiar</button>
                : <button onClick={colar}>Importar</button>}
              <button onClick={() => setPainel(null)}>Fechar</button>
            </div>
          </div>
        </div>
      )}

      <main>{mesa ? <Mesa agentes={agentes} registrar={r => registrar({ ...r, quem: 'Mestre' })} /> : ag ? <Ficha ag={ag} upd={upd} apagar={apagar} rolarTeste={rolarTeste} rolarLivre={rolarLivre} rolarAtaque={rolarAtaque} registrar={registrar} />
        : <BoasVindas guiado={() => setGuiado(true)} vazio={criar} colar={() => setPainel({ modo: 'colar', texto: '' })} guia={() => setGuia(true)} temAgentes={agentes.length > 0} />}</main>
      <Avisos />
      {guia && <Guia fechar={() => setGuia(false)} />}

      {guiado && <CriacaoGuiada fechar={() => setGuiado(false)} criar={a => { adicionar([a]); setSelId(a.id); setGuiado(false); }} />}
      <aside className="log">
        <small className="atalhos-tec">Teclas: <kbd>R</kbd> rolar · <kbd>D</kbd> digitar dado · <kbd>J</kbd> jogar rápido · <kbd>?</kbd> regras · <kbd>Esc</kbd> fechar · <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfazer</small>
        <h2>Dados <button className="fechar-movel" onClick={() => setLogAberto(false)}>Fechar</button></h2>
        <form onSubmit={e => { e.preventDefault(); rolarLivre(expr); }}>
          <input value={expr} onChange={e => setExpr(e.target.value)} placeholder="2d6+3" />
          <button>Rolar</button>
        </form>
        <div className="dados-rapidos">
          {['1d4', '1d6', '1d8', '1d10', '1d12', '1d20'].map(x => <button key={x} onClick={() => rolarLivre(x)}>{x}</button>)}
        </div>
        <button className="limpar" onClick={() => setLog([])}>Limpar</button>
        {log.map(r => { const n = naturais(r.detalhe); return (
          <div key={r.id} className={`rol ${r.critico ? 'crit' : ''} ${n.vinte ? 'nat20' : ''} ${n.um ? 'nat1' : ''}`}>
            <div><b>{r.quem}</b> — {r.titulo}</div>
            <div className="total">{r.total}{n.vinte && <span className="selo s20">20 natural</span>}{n.um && <span className="selo s1">1 natural</span>}</div>
            <small><DetalheDados t={r.detalhe} /></small>
          </div>); })}
      </aside>
    </div>
  );
}

const elImg = (el: string) => `${import.meta.env.BASE_URL}el/${el.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()}.jpg`;
const CATS = ['0', 'I', 'II', 'III', 'IV'];
const ATR_POS: Record<Atributo, [number, number]> = { AGI: [50, 12], FOR: [14, 40], INT: [86, 40], PRE: [27, 84], VIG: [73, 84] };

function Ficha({ ag, upd, apagar, rolarTeste, rolarLivre, rolarAtaque, registrar }: {
  registrar: (r: Omit<Rolagem, 'id' | 'hora' | 'quem'>) => void;
  ag: Agente; upd: (p: Partial<Agente> | ((a: Agente) => Partial<Agente>)) => void; apagar: () => void;
  rolarTeste: (t: string, atr: number, b: number) => void; rolarLivre: (e: string, t?: string) => void;
  rolarAtaque: (a: Ataque, atr: number, b: number, forca: number, mald?: Maldicao[]) => void;
}) {
  const [catalogo, setCatalogo] = useState(false);
  const [catRituais, setCatRituais] = useState(false);
  const [abertoHab, setAbertoHab] = useState<number | null>(null);
  const conjurar = (h: Habilidade, r: Ritual, v?: Versao) => {
    const dd = derivados(ag);
    const custo = CUSTO_CIRCULO[h.circulo] + (v?.pe ?? 0);
    const avisos: string[] = [];
    if (custo > ag.atual.pe) return aviso(`PE insuficiente: precisa de ${custo}, você tem ${ag.atual.pe}.`, 'erro');
    if (custo > dd.pePorRodada) avisos.push(`custo ${custo} acima do limite de PE por rodada (${dd.pePorRodada})`);
    if (h.elemento !== 'Medo' && !ag.inventario.some(i => i.nome === `Componentes ritualísticos de ${h.elemento}`)) avisos.push(`sem componentes ritualísticos de ${h.elemento}`);
    const prot = ag.inventario.filter(i => i.equipado && i.tipo === 'protecao').map(i => i.protTipo);
    if (prot.includes('pesada')) avisos.push(`proteção pesada: condição terrível, Vontade DT ${20 + custo} para concentrar`);
    else if (prot.includes('leve')) avisos.push(`proteção leve: condição ruim, Vontade DT ${15 + custo} para concentrar`);
    upd(a => ({ atual: { ...a.atual, pe: a.atual.pe - custo } }));
    const versao = v ? ` (${v.tipo})` : '';
    registrar({ titulo: `Conjurou ${h.nome}${versao} · −${custo} PE`, total: dd.dtRituais,
      detalhe: [`DT ${dd.dtRituais}`, r.resistencia && `Resistência: ${r.resistencia}`, `${r.execucao} · ${r.alcance} · ${r.alvo}`, ...avisos.map(x => `Aviso: ${x}`)].filter(Boolean).join(' · ') });
    const danoV = v?.texto.match(/(\d+d\d+(?:\s*\+\s*\d+)?)/)?.[1]?.replace(/\s/g, '');
    const dano = (v && danoV) || r.dano;
    if (dano) { try { const x = rolarExpr(dano); registrar({ titulo: `${r.danoTipo === 'Cura' ? 'Cura' : 'Dano'}: ${h.nome}${versao}${r.danoTipo && r.danoTipo !== 'Cura' ? ` · ${r.danoTipo}` : ''}`, total: x.total, detalhe: `${dano} → ${x.detalhe}` }); } catch { /* texto sem dado */ } }
  };
  const addArma = (w: ArmaCat, comAtaque: boolean) => upd(ag => { const id = crypto.randomUUID(); return {
    inventario: w.espacos || w.categoria ? [...ag.inventario, { nome: w.nome, espacos: w.espacos, categoria: w.categoria, id, tipo: 'arma' as const }] : ag.inventario,
    ataques: comAtaque ? [...ag.ataques, { itemId: w.espacos || w.categoria ? id : undefined, mods: [], alvoMod: w.grupo.startsWith('Fogo') ? 'fogo' as const : 'cac' as const,
      nome: w.nome, pericia: periciaDaArma(w), bonus: 0, dano: w.dano.split('/')[0], critico: w.critico,
      alcance: w.alcance, especial: [w.especial, w.municao && `Munição: ${w.municao}`].filter(Boolean).join(' '), tipo: w.tipo, somaFor: somaForca(w),
    }] : ag.ataques,
  }; });
  const [modsAberto, setModsAberto] = useState<number | null>(null);
  const d = derivados(ag);
  const origem = ORIGENS.find(o => o.nome === ag.origem);
  const pontos = 4 - Object.values(ag.atributos).reduce((s, v) => s + (v - 1), 0);
  const bonusPericia = (nome: string) => GRAUS[ag.graus[nome] ?? 0].bonus + (ag.bonusPericia[nome] ?? 0)
    + (d.bonusItens[nome] ?? 0) - (PENALIDADE_CARGA.includes(nome) && !d.ignoraCarga.includes(nome) ? d.penCarga : 0);
  const setItem = (i: number, p: Partial<Item>) => upd(ag => ({ inventario: ag.inventario.map((x, j) => (j === i ? { ...x, ...p } : x)) }));
  const [modsItemAberto, setModsItemAberto] = useState<number | null>(null);
  const [periciaInfo, setPericiaInfo] = useState<string | null>(null);
  const [rapido, setRapido] = useState(false);
  const [descanso, setDescanso] = useState(false);
  const atacarRapido = (a: Ataque) => {
    const per = PERICIAS.find(p => p.nome === a.pericia)!;
    const maldAtk = ((ag.inventario.find(x => x.id && x.id === a.itemId)?.maldicoes ?? []).map(maldicaoPorId).filter(Boolean)) as Maldicao[];
    if (a.semTeste) return a.dano && rolarLivre(a.dano, `${a.tipo === 'Cura' ? 'Cura' : 'Dano'}: ${a.nome}`);
    rolarAtaque(a, d.atr[per.atr] - penDados(ag, per.atr, 'ataque', a.pericia), bonusPericia(a.pericia) + a.bonus, d.atr.FOR, maldAtk);
  };
  const [acoesAbertas, setAcoesAbertas] = useState(false);
  const rolarPericia = (nome: string) => { const p = PERICIAS.find(x => x.nome === nome)!; rolarTeste(nome, d.atr[p.atr] - penDados(ag, p.atr, 'pericia', nome), bonusPericia(nome)); };
  const [maldAberto, setMaldAberto] = useState<number | null>(null);
  const alvoMaldicao = (it: Item): 'arma' | 'protecao' | 'acessorio' | null =>
    it.tipo === 'protecao' || it.tipo === 'escudo' ? 'protecao'
      : it.tipo === 'acessorio' && it.nome !== 'Kit de perícia' ? 'acessorio'
      : it.tipo === 'arma' || (it.id && ag.ataques.some(a => a.itemId === it.id && !a.semTeste)) ? 'arma' : null;
  const addEquip = (e: EquipCat) => upd(ag => {
    const id = crypto.randomUUID();
    const item: Item = { id, nome: e.nome, espacos: e.espacos, categoria: e.categoria, tipo: e.tipo, efeito: e.efeito,
      defesa: e.defesa, rd: e.rd, penCarga: e.penCarga, cargaExtra: e.cargaExtra,
      protTipo: e.tipo === 'protecao' ? (e.nome.includes('pesada') ? 'pesada' : 'leve') : e.tipo === 'escudo' ? 'pesada' : undefined,
      equipado: ['protecao', 'escudo', 'acessorio', 'operacional'].includes(e.tipo),
      pericias: e.bonusPericia === 'escolher' ? ['Percepção'] : undefined,
      elemento: (e as EquipCat & { elemento?: string }).elemento };
    const atk: Ataque[] = e.ataque ? [{ nome: e.nome, itemId: id, pericia: e.ataque.pericia ?? 'Pontaria', bonus: 0, dano: e.ataque.dano,
      critico: e.ataque.critico ?? '—', alcance: e.ataque.alcance ?? '', especial: e.efeito, tipo: e.ataque.tipo,
      semTeste: !e.ataque.pericia, dt: e.ataque.dt }] : [];
    return { inventario: [...ag.inventario, item], ataques: [...ag.ataques, ...atk] };
  });
  const usadosCat = [1, 2, 3, 4].map(c => ag.inventario.filter(i => itemEfetivo(ag, i).categoria === c).length);

  const setAtaque = (i: number, p: Partial<Ataque>) => upd({ ataques: ag.ataques.map((a, j) => (j === i ? { ...a, ...p } : a)) });
  const setHab = (i: number, p: Partial<Habilidade>) => upd({ habilidades: ag.habilidades.map((a, j) => (j === i ? { ...a, ...p } : a)) });

  const recurso = (k: 'pv' | 'pe' | 'san', max: number, sigla: string, label: string) => (
    <div className={`caixa-rec ${k}`}>
      <div className="rec-num">
        <input type="number" value={ag.atual[k]} onChange={e => upd({ atual: { ...ag.atual, [k]: +e.target.value } })} />
        <span>/{max}</span>
      </div>
      <div className="rec-tit"><b>{sigla}</b><small>{label}</small></div>
      <div className="barra"><div style={{ width: `${Math.max(0, Math.min(100, (ag.atual[k] / max) * 100))}%` }} /></div>
      <div className="rec-btn">
        {[-5, -1, 1, 5].map(n => <button key={n} onClick={() => upd({ atual: { ...ag.atual, [k]: ag.atual[k] + n } })}>{n > 0 ? `+${n}` : n}</button>)}
      </div>
    </div>
  );

  return (
    <div className="ficha">
      {/* ===== PÁGINA 1 ===== */}
      <div className="folha">
        <button className="fab-rapido sem-print" onClick={() => setRapido(true)}><Icone n="dado" t={20} /> Jogar</button>
        {rapido && <div className="modal" onClick={() => setRapido(false)}>
          <div className="catalogo rapido" onClick={e => e.stopPropagation()}>
            <div className="cat-topo"><h3>Jogar rápido <small>{ag.nome} · Def {d.defesa} · PV {ag.atual.pv}/{d.pvMax} · PE {ag.atual.pe}/{d.peMax} · SAN {ag.atual.san}/{d.sanMax}</small></h3>
              <button onClick={() => setRapido(false)}>Fechar</button></div>
            <div className="cat-lista">
              <h4 className="sub">Ataques</h4>
              {!ag.ataques.length && <p className="legenda">Nenhum ataque. Adicione pelo Catálogo de equipamento.</p>}
              <div className="rapido-grade">{ag.ataques.map((a, i) => <button key={i} className="atacar" onClick={() => atacarRapido(a)}>
                <b>{a.nome}</b><small>{a.semTeste ? '' : `${a.pericia} +${bonusPericia(a.pericia) + a.bonus} · `}{a.dano} · {a.critico}</small></button>)}</div>
              <h4 className="sub">Atributos</h4>
              <div className="rapido-grade">{ATRIBUTOS.map(({ id, nome }) => <button key={id} onClick={() => rolarTeste(nome, d.atr[id] - penDados(ag, id, 'atributo'), 0)}><b>{nome}</b><small>{d.atr[id]}d20</small></button>)}</div>
              <h4 className="sub">Perícias treinadas</h4>
              {!PERICIAS.some(p => (ag.graus[p.nome] ?? 0) > 0) && <p className="legenda">Nenhuma perícia treinada ainda.</p>}
              <div className="rapido-grade">{PERICIAS.filter(p => (ag.graus[p.nome] ?? 0) > 0).map(p =>
                <button key={p.nome} onClick={() => rolarPericia(p.nome)}><b>{p.nome}</b><small>{d.atr[p.atr]}d20 {bonusPericia(p.nome) >= 0 ? '+' : ''}{bonusPericia(p.nome)}</small></button>)}</div>
              <details className="outras"><summary>Outras perícias</summary>
                <div className="rapido-grade">{PERICIAS.filter(p => !(ag.graus[p.nome] > 0)).map(p =>
                  <button key={p.nome} onClick={() => rolarPericia(p.nome)}><b>{p.nome}</b><small>{d.atr[p.atr]}d20 {bonusPericia(p.nome) >= 0 ? '+' : ''}{bonusPericia(p.nome)}</small></button>)}</div>
              </details>
            </div>
          </div>
        </div>}
        <div className="status-movel sem-print">
          {(['pv', 'pe', 'san'] as const).map(k => { const max = k === 'pv' ? d.pvMax : k === 'pe' ? d.peMax : d.sanMax; return (
            <div key={k} className={`st ${k}`}>
              <button aria-label={`Menos 1 ${k}`} onClick={() => upd(a => ({ atual: { ...a.atual, [k]: a.atual[k] - 1 } }))}>−</button>
              <span><b>{ag.atual[k]}</b>/{max}<small>{k.toUpperCase()}</small></span>
              <button aria-label={`Mais 1 ${k}`} onClick={() => upd(a => ({ atual: { ...a.atual, [k]: a.atual[k] + 1 } }))}>+</button>
            </div>); })}
          <nav className="atalhos">
            {[['sec-pericias', 'Perícias'], ['sec-ataques', 'Ataques'], ['sec-classe', 'Classe'], ['sec-habs', 'Rituais'], ['sec-inv', 'Inventário']].map(([id, t]) =>
              <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{t}</button>)}
          </nav>
        </div>
        <div className="barra-pdf sem-print so-completa">
          <button onClick={() => { document.body.classList.remove('print-claro'); window.print(); }}><Icone n="impressora" /> Baixar PDF (escuro)</button>
          <button onClick={() => { document.body.classList.add('print-claro'); window.print(); }}><Icone n="impressora" /> Baixar PDF (claro, economiza tinta)</button>
          <small className="legenda">Na janela de impressão, escolha "Salvar como PDF" e ative "Gráficos de fundo".</small>
        </div>
        <div className="cabeca">
          <label className="foto" title="Clique para escolher a foto do agente">
            {ag.foto ? <img src={ag.foto} alt="Foto do agente" /> : <span><Icone n="foto" t={28} /><br />Adicionar foto</span>}
            <input type="file" accept="image/*" hidden onChange={async e => { const f = e.target.files?.[0]; if (f) upd({ foto: await reduzirFoto(f) }); e.target.value = ''; }} />
          </label>
          {ag.foto && <button className="chip add tira-foto sem-print" onClick={() => upd({ foto: undefined })}>× foto</button>}
          <label className="campo grande">PERSONAGEM<input value={ag.nome} onChange={e => upd({ nome: e.target.value })} /></label>
          <label className="campo">JOGADOR<input value={ag.jogador} onChange={e => upd({ jogador: e.target.value })} /></label>
          <div className="logo">ORDEM<b>PARANORMAL</b><small>FICHA DE AGENTE</small></div>
        </div>

        <div className="pag1">
          <div className="col-esq">
            <Dica k="atributos" />
            <div className="pentagono">
              <div className="centro">ATRIBUTOS{pontos !== 0 && <small>{pontos > 0 ? `${pontos} livres` : `${-pontos} acima`}</small>}</div>
              {ATRIBUTOS.map(({ id, nome }) => (
                <div key={id} className="atr-c" style={{ left: `${ATR_POS[id][0]}%`, top: `${ATR_POS[id][1]}%` }}>
                  <button className="atr-nome" onClick={() => rolarTeste(nome, d.atr[id] - penDados(ag, id, 'atributo'), 0)} title={`Rolar ${nome}`}>{nome.toUpperCase()}</button>
                  <input type="number" min={0} max={5} value={ag.atributos[id]}
                    onChange={e => upd({ atributos: { ...ag.atributos, [id]: +e.target.value } as Record<Atributo, number> })} />
                  <b>{id}{d.atrBonus[id] ? <span className="auto" title="Bônus de item amaldiçoado"> +{d.atrBonus[id]}</span> : null}</b>
                </div>
              ))}
            </div>

            <label className="faixa">ORIGEM
              <select value={ag.origem} onChange={e => upd({ origem: e.target.value })}>
                {ORIGENS.map(o => <option key={o.nome}>{o.nome}</option>)}
              </select>
            </label>
            <label className="faixa">CLASSE
              <select value={ag.classe} onChange={e => upd({ classe: e.target.value as ClasseId, trilha: '' })}>
                {Object.entries(CLASSES).map(([id, c]) => <option key={id} value={id}>{c.nome}</option>)}
              </select>
            </label>
            <label className="faixa">TRILHA
              <select value={ag.trilha} onChange={e => upd({ trilha: e.target.value })} disabled={ag.nex < 10}>
                <option value="">{ag.nex < 10 ? '— a partir de NEX 10% —' : '— escolha a trilha —'}</option>
                {DADOS_CLASSES[ag.classe].trilhas.map(t => <option key={t.nome}>{t.nome}</option>)}
              </select>
            </label>
            <p className="dica">
              <b title={PODERES_ORIGEM[ag.origem]?.texto}>{origem?.poder}</b> · treina {origem?.pericias.join(' e ') || 'duas à escolha do mestre'}.
              Classe: {CLASSES[ag.classe].pericias} + {CLASSES[ag.classe].extras} + INT perícias.
            </p>

            <div className="linha">
              <label className="faixa curta">NEX
                <select value={ag.nex} onChange={e => upd({ nex: +e.target.value })}>
                  {NEX_VALORES.map(n => <option key={n} value={n}>{n}%</option>)}
                </select>
              </label>
              {ag.nex < 99 && <button className="sem-print subir" title="Sobe para o próximo NEX e mostra o que ganhou" onClick={() => {
                const i = NEX_VALORES.indexOf(ag.nex), nx = NEX_VALORES[i + 1];
                const depois = derivados({ ...ag, nex: nx });
                const ganhos = [DADOS_CLASSES[ag.classe].progressao.find(p => p.nex === nx)?.texto,
                  DADOS_CLASSES[ag.classe].trilhas.find(t => t.nome === ag.trilha)?.niveis.find(n => n.nex === nx)?.nome].filter(Boolean);
                upd(a => ({ nex: nx, atual: { pv: a.atual.pv + depois.pvMax - d.pvMax, pe: a.atual.pe + depois.peMax - d.peMax, san: a.atual.san + depois.sanMax - d.sanMax } }));
                registrar({ titulo: `Subiu para NEX ${nx}%`, total: nx, detalhe: `+${depois.pvMax - d.pvMax} PV, +${depois.peMax - d.peMax} PE, +${depois.sanMax - d.sanMax} SAN · ${ganhos.join(' · ')}${ag.classe === 'ocultista' ? ' · aprende 1 ritual' : ''}` });
              }}><Icone n="cima" /> Subir NEX</button>}
              <div className="mini">{d.pePorRodada}<small>PE / RODADA</small></div>
              <label className="faixa curta">DESL<input value={ag.deslocamento} onChange={e => upd({ deslocamento: e.target.value })} /></label>
            </div>

            <Dica k="nex" />
            <Dica k="recursos" />
            <div className="recursos">
              {recurso('pv', d.pvMax, 'PV', 'PONTOS DE VIDA')}
              {recurso('pe', d.peMax, 'PE', 'PONTOS DE ESFORÇO')}
              {recurso('san', d.sanMax, 'SAN', 'SANIDADE')}
            </div>
            <Dica k="condicoes" />
            <Condicoes ag={ag} upd={upd} pvMax={d.pvMax} sanMax={d.sanMax} registrar={registrar} />
            <div className="linha">
              <button className="principal" onClick={() => setDescanso(true)}>Descansar (interlúdio)</button>
              <button className="restaurar" onClick={() => upd({ atual: { pv: d.pvMax, pe: d.peMax, san: d.sanMax } })} title="Volta tudo ao máximo (fim de missão)">Restaurar tudo</button>
            </div>
            {descanso && <Descanso ag={ag} d={d} upd={upd} registrar={registrar} fechar={() => setDescanso(false)} />}

            <div className="defesa">
              <div className="escudo">{d.defesa}<small>DEFESA</small></div>
              <div>= 10 + AGI ({ag.atributos.AGI}) + <b className="auto" title="Proteção + escudo equipados">{d.defesaItens}</b><small>Equip.</small> +
                <input type="number" value={ag.defesaEquip + ag.defesaOutros} onChange={e => upd({ defesaEquip: 0, defesaOutros: +e.target.value })} /><small>Outros</small>
                {d.sobrecarregado && <div className="estouro">Sobrecarregado: –5 Defesa, –5 em perícias de carga, –3m deslocamento</div>}
              </div>
            </div>
            <label className="sublinha">PROTEÇÃO{d.protecoes.length > 0 && <span className="auto">{d.protecoes.join(' + ')}</span>}<input value={ag.protecao} onChange={e => upd({ protecao: e.target.value })} /></label>
            <label className="sublinha">RESISTÊNCIAS{d.rds.length > 0 && <span className="auto">{d.rds.join('; ')}</span>}<input value={ag.resistencias} onChange={e => upd({ resistencias: e.target.value })} /></label>
          </div>

          <div className="col-dir">
            <h3 className="barra-tit" id="sec-pericias">PERÍCIAS</h3>
            <Dica k="pericias" />
            <table className="pericias">
              <thead><tr><th>PERÍCIA</th><th>DADOS</th><th>BÔNUS</th><th>Treino</th><th>Outros</th></tr></thead>
              <tbody>
                {PERICIAS.map(p => {
                  const g = ag.graus[p.nome] ?? 0;
                  return (
                    <tr key={p.nome} className={g ? 'treinada' : ''}>
                      <td><button className="rolar" title={PERICIA_DESC[p.nome]} onClick={() => rolarTeste(p.nome, d.atr[p.atr] - penDados(ag, p.atr, 'pericia', p.nome), bonusPericia(p.nome))}>
                        {p.nome.toUpperCase()}{PENALIDADE_CARGA.includes(p.nome) && '+'}{SOMENTE_TREINADA.includes(p.nome) && '*'}
                      </button><button className="info-p sem-print" title="O que dá para fazer com esta perícia" onClick={() => setPericiaInfo(p.nome)}>?</button></td>
                      <td className="dado">{p.atr}</td>
                      <td title={[(d.bonusItens[p.nome] ? `+${d.bonusItens[p.nome]} itens` : ''), (PENALIDADE_CARGA.includes(p.nome) && d.penCarga ? `–${d.penCarga} carga` : '')].filter(Boolean).join(', ')}
                        className={(d.bonusItens[p.nome] ? 'com-item ' : '') + (PENALIDADE_CARGA.includes(p.nome) && d.penCarga ? 'com-pen' : '')}>{bonusPericia(p.nome) >= 0 ? '+' : ''}{bonusPericia(p.nome)}</td>
                      <td><select value={g} onChange={e => upd({ graus: { ...ag.graus, [p.nome]: +e.target.value } })}>
                        {GRAUS.map((gr, i) => <option key={i} value={i}>{gr.bonus ? `+${gr.bonus}` : '—'}</option>)}
                      </select></td>
                      <td><input type="number" value={ag.bonusPericia[p.nome] ?? 0}
                        onChange={e => upd({ bonusPericia: { ...ag.bonusPericia, [p.nome]: +e.target.value } })} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <small className="legenda">+ Penalidade de carga · * Somente treinada · Treino: +5 treinado, +10 veterano, +15 expert</small>
          </div>
        </div>

        <h3 className="barra-tit" id="sec-ataques">ATAQUES</h3>
        <Dica k="ataques" />
        <table className="ataques">
          <thead><tr><th>Ataque</th><th>Teste</th><th>Dano</th><th>Crítico</th><th>Alcance</th><th>Especial</th><th /></tr></thead>
          <tbody>
            {ag.ataques.map((a, i) => {
              const per = PERICIAS.find(p => p.nome === a.pericia)!;
              const b = bonusPericia(a.pericia) + a.bonus;
              const md = somarMods(a.mods ?? []);
              const maldAtk = ((ag.inventario.find(x => x.id && x.id === a.itemId)?.maldicoes ?? []).map(maldicaoPorId).filter(Boolean)) as Maldicao[];
              const alvo = a.alvoMod ?? (a.pericia === 'Pontaria' ? 'fogo' : 'cac');
              const opcoes = MODS_ARMA.filter(m => m.alvo.includes(alvo) || (alvo === 'fogo' && m.alvo.includes('municao')));
              const toggle = (id: string) => setAtaque(i, { mods: (a.mods ?? []).includes(id) ? a.mods!.filter(x => x !== id) : [...(a.mods ?? []), id] });
              return (<Fragment key={i}>
                <tr>
                  <td><input value={a.nome} onChange={e => setAtaque(i, { nome: e.target.value })} />
                    <div className="chips">
                      {md.nomes.map(n => <span key={n} className="chip">{n}</span>)}
                      {maldAtk.map(m => <span key={m.id} className={`chip mald el-${m.elemento.toLowerCase()}`} title={m.efeito}><Icone n="caveira" t={12} /> {m.nome}</span>)}
                      {!a.semTeste && <button className="chip add" onClick={() => setModsAberto(modsAberto === i ? null : i)}>{modsAberto === i ? 'Fechar' : '+ Modificação'}</button>}
                    </div></td>
                  <td className="teste">
                    <select value={a.pericia} onChange={e => setAtaque(i, { pericia: e.target.value })}>
                      {['Luta', 'Pontaria', 'Ocultismo'].map(x => <option key={x}>{x}</option>)}
                    </select>
                    <input type="number" title="Bônus extra" value={a.bonus} onChange={e => setAtaque(i, { bonus: +e.target.value })} />
                    {a.semTeste
                      ? (a.dano && a.dano !== '0' ? <button className="atacar" onClick={() => rolarLivre(a.dano, `${a.tipo === 'Cura' ? 'Cura' : 'Dano'}: ${a.nome}`)}><Icone n="dado" /> {a.tipo === 'Cura' ? 'Curar' : 'Dano'}</button> : <small className="legenda">sem rolagem</small>)
                      : <button className="atacar" onClick={() => rolarAtaque(a, d.atr[per.atr] - penDados(ag, per.atr, 'ataque', a.pericia), b, d.atr.FOR, maldAtk)} title="Rola ataque e dano (crítico automático)"><Icone n="espada" /> Atacar +{b + md.ataque}</button>}
                  </td>
                  <td><input value={a.dano} onChange={e => setAtaque(i, { dano: e.target.value })} />
                    {!a.semTeste && <label className="mini-chk" title="Somar Força no dano (corpo a corpo/arremesso)"><input type="checkbox" checked={!!a.somaFor} onChange={e => setAtaque(i, { somaFor: e.target.checked })} />+FOR</label>}
                    <button className="rolar" onClick={() => a.dano && rolarLivre(a.dano.split('/')[0] + (a.somaFor ? `+${ag.atributos.FOR}` : ''), `Dano: ${a.nome}`)} title="Rolar só o dano"><Icone n="dado" /></button></td>
                  <td><input value={a.critico} onChange={e => setAtaque(i, { critico: e.target.value })} />
                    {(md.margem > 0 || md.mult > 0) && <small className="efet">→ {(() => { const c = parseCritico(a.critico); return `${c.margem - md.margem}/x${c.mult + md.mult}`; })()}</small>}</td>
                  <td><input value={a.alcance} onChange={e => setAtaque(i, { alcance: e.target.value })} /></td>
                  <td><input value={a.especial} onChange={e => setAtaque(i, { especial: e.target.value })} />
                    {a.dt && <small className="efet">{a.dt.res} DT {dtDe(ag, a.dt.atr)} {a.dt.efeito}</small>}</td>
                  <td><button onClick={() => upd({ ataques: ag.ataques.filter((_, j) => j !== i) })}>×</button></td>
                </tr>
                {modsAberto === i && (
                  <tr className="mods-linha"><td colSpan={7}>
                    <div className="mods-tit">Modificações ({alvo === 'fogo' ? 'arma de fogo + munição' : 'corpo a corpo / disparo'}) · cada uma aumenta a categoria em I · Tabela 3.5
                      <select value={alvo} onChange={e => setAtaque(i, { alvoMod: e.target.value as 'cac' | 'fogo' })}>
                        <option value="cac">corpo a corpo / disparo</option><option value="fogo">arma de fogo</option>
                      </select>
                    </div>
                    <div className="mods-grid">
                      {opcoes.map(m => (
                        <label key={m.id} className={(a.mods ?? []).includes(m.id) ? 'on' : ''}>
                          <input type="checkbox" checked={(a.mods ?? []).includes(m.id)} onChange={() => toggle(m.id)} />
                          <b>{m.nome}</b> <small>{m.efeito}</small>
                        </label>
                      ))}
                    </div>
                    {!a.itemId && <small className="legenda">Este ataque não está ligado a um item do inventário, então a categoria não muda lá.</small>}
                  </td></tr>
                )}
              </Fragment>);
            })}
          </tbody>
        </table>
        {!ag.ataques.length && <p className="vazio-sec">Nenhum ataque ainda. Abra o <b>Catálogo de equipamento</b> e escolha uma arma: o ataque é criado já com dano e crítico.</p>}
        <button className="principal" onClick={() => setCatalogo(true)}><Icone n="livro" /> Catálogo de equipamento</button>{' '}
        <button onClick={() => upd({ ataques: [...ag.ataques, { nome: 'Novo ataque', pericia: 'Luta', bonus: 0, dano: '1d6', critico: '20/x2', alcance: '', especial: '' }] })}>+ Ataque</button>
          <button onClick={() => setAcoesAbertas(!acoesAbertas)}><Icone n={acoesAbertas ? 'cima' : 'baixo'} /> Ações de combate</button>

        {acoesAbertas && <div className="acoes sem-print">
          {(['Padrão', 'Movimento', 'Completa', 'Livre', 'Reação'] as const).map(t => <div key={t}>
            <h4 className="sub">Ações {t === 'Reação' ? 'de defesa (reação)' : t.toLowerCase() === 'padrão' ? 'padrão' : `de ${t.toLowerCase()}`.replace('de completa', 'completas').replace('de livre', 'livres')}</h4>
            {ACOES.filter(x => x.tipo === t).map(x => {
              const falta = x.exige && !(ag.graus[x.exige] >= 1);
              const extra = x.nome === 'Bloqueio' ? ` → RD ${bonusPericia('Fortitude')}` : x.nome === 'Esquiva' ? ` → Defesa ${d.defesa + bonusPericia('Reflexos')}` : '';
              return <div key={x.nome} className={`txt-item ${falta ? 'trancado' : ''}`}>
                <b>{x.nome}{extra}</b>{falta && <small> (exige treino em {x.exige})</small>}
                {x.rolar && !falta && <button className="chip add" onClick={() => rolarPericia(x.rolar!)}><Icone n="dado" t={12} /> {x.rolar}</button>}
                <span> {x.texto}</span>
              </div>;
            })}
          </div>)}
        </div>}
        {periciaInfo && <div className="modal" onClick={() => setPericiaInfo(null)}>
          <div className="catalogo" onClick={e => e.stopPropagation()}>
            <div className="cat-topo"><h3>{periciaInfo} <small>({PERICIAS.find(x => x.nome === periciaInfo)?.atr}) · bônus {bonusPericia(periciaInfo) >= 0 ? '+' : ''}{bonusPericia(periciaInfo)}</small></h3>
              <button onClick={() => { rolarPericia(periciaInfo); }}><Icone n="dado" /> Rolar</button><button onClick={() => setPericiaInfo(null)}>Fechar</button></div>
            <div className="cat-lista guia-txt">{(PERICIA_TEXTO[periciaInfo] ?? PERICIA_DESC[periciaInfo] ?? '').split('\n').map((t, i) => <p key={i}>{t}</p>)}</div>
          </div>
        </div>}
        <ClasseTrilha ag={ag} upd={upd} />
      </div>

      {/* ===== PÁGINA 2 ===== */}
      <div className="folha">
        <div className="barra-tit com-extra">
          <h3 id="sec-habs">HABILIDADES & RITUAIS</h3>
          <div className="dt">DT DE RITUAIS <b>{d.dtRituais}</b></div>
        </div>
        <Dica k="habilidades" />
        {!ag.habilidades.length && <p className="vazio-sec">Nenhuma habilidade ou ritual. Poderes de classe ficam no painel da classe (primeira página); rituais, no <b>Catálogo de rituais</b> abaixo.</p>}
        <div className="habs">
          {ag.habilidades.map((h, i) => (
            <div key={i} className={`hab ${h.tipo === 'Ritual' ? `el-${h.elemento.toLowerCase()}` : ''}`}>
              {h.tipo === 'Ritual' && <img src={elImg(h.elemento)} alt={h.elemento} />}
              <div className="hab-corpo">
                <div className="hab-linha">
                  <input className="hab-nome" value={h.nome} onChange={e => setHab(i, { nome: e.target.value })} />
                  <select value={h.tipo} onChange={e => setHab(i, { tipo: e.target.value as Habilidade['tipo'] })}>
                    {['Habilidade', 'Poder', 'Ritual'].map(x => <option key={x}>{x}</option>)}
                  </select>
                  {h.tipo === 'Ritual' && <>
                    <select value={h.elemento} onChange={e => setHab(i, { elemento: e.target.value })}>
                      {ELEMENTOS.map(x => <option key={x}>{x}</option>)}
                    </select>
                    <select value={h.circulo} onChange={e => setHab(i, { circulo: +e.target.value })}>
                      {[1, 2, 3, 4].map(x => <option key={x} value={x}>{x}º círculo</option>)}
                    </select>
                  </>}
                  <label>Custo<input value={h.custo} onChange={e => setHab(i, { custo: e.target.value })} /></label>
                  <label>Pág.<input value={h.pagina} onChange={e => setHab(i, { pagina: e.target.value })} /></label>
                  <button onClick={() => upd({ habilidades: ag.habilidades.filter((_, j) => j !== i) })}>×</button>
                </div>
                {(() => { const r = h.ritual ? RITUAIS.find(x => x.nome === h.ritual) : undefined; if (!r) return null; const custo = CUSTO_CIRCULO[h.circulo]; return (
                  <div className="rit-info">
                    <div className="rit-stats">
                      <span><b>Execução</b> {r.execucao}</span><span><b>Alcance</b> {r.alcance}</span>
                      <span><b>{r.alvoTipo}</b> {r.alvo}</span><span><b>Duração</b> {r.duracao}</span>
                      {r.resistencia && <span><b>Resistência</b> {r.resistencia} · DT {d.dtRituais}</span>}
                    </div>
                    <div className="rit-botoes">
                      <button className="atacar" onClick={() => conjurar(h, r)}><Icone n="raio" /> Conjurar ({custo} PE){r.dano ? ` · ${r.dano}` : ''}</button>
                      {r.versoes.map(v => {
                        const req = circuloRequerido(v); const bloq = req > circuloMaxPorNex(ag.nex);
                        return <button key={v.tipo} className={`versao ${bloq ? 'bloq' : ''}`} title={v.texto + (bloq ? ' — seu NEX ainda não alcança esse círculo' : '')}
                          onClick={() => conjurar(h, r, v)}>{v.tipo} ({custo + v.pe} PE){requerAfinidade(v) ? ' (afinidade)' : ''}</button>;
                      })}
                      <button className="chip add" onClick={() => setAbertoHab(abertoHab === i ? null : i)}>{abertoHab === i ? 'Ocultar texto' : 'Ler texto completo'}</button>
                    </div>
                    {abertoHab === i && <div className="rit-texto">
                      <p>{r.descricao}</p>
                      {r.versoes.map(v => <p key={v.tipo}><b>{v.tipo} (+{v.pe} PE):</b> {v.texto}</p>)}
                    </div>}
                  </div>); })()}
                {!h.ritual && <textarea placeholder="Descritivo" value={h.descricao} onChange={e => setHab(i, { descricao: e.target.value })} />}
              </div>
            </div>
          ))}
        </div>
        <div className="linha">
          <button onClick={() => upd({ habilidades: [...ag.habilidades, { nome: 'Nova habilidade', tipo: 'Habilidade', elemento: 'Sangue', circulo: 1, custo: '', pagina: '', descricao: '' }] })}>+ Habilidade</button>
          <button onClick={() => upd({ habilidades: [...ag.habilidades, { nome: 'Novo ritual', tipo: 'Ritual', elemento: 'Sangue', circulo: 1, custo: '1 PE', pagina: '', descricao: '' }] })}>+ Ritual manual</button>
          <button onClick={() => setCatRituais(true)}><Icone n="livro" /> Catálogo de rituais</button>
          <small className="legenda">Rituais conhecidos: {ag.habilidades.filter(h => h.tipo === 'Ritual').length} · círculo máximo pelo NEX (ocultista): {circuloMaxPorNex(ag.nex)}º</small>
        </div>
        <div className="elementos">
          {ELEMENTOS.map(e => <figure key={e} className={`el-${e.toLowerCase()}`}><img src={elImg(e)} alt={e} /><figcaption>{e}</figcaption></figure>)}
        </div>

        <div className="barra-tit com-extra">
          <h3 id="sec-inv">INVENTÁRIO</h3>
          <label className="dt">PONTOS DE PRESTÍGIO <input type="number" value={ag.prestigio} onChange={e => upd({ prestigio: +e.target.value })} /></label>
          <div className="dt">PATENTE <b>{d.patente.nome}</b></div>
        <Dica k="inventario" />
        </div>
        <div className="inv-info">
          <div>LIMITE DE ITENS {['I', 'II', 'III', 'IV'].map((c, i) => (
            <span key={c} className={`lim ${usadosCat[i] > d.patente.limite[i] ? 'estouro' : ''}`}>{c}<b>{usadosCat[i]}/{d.patente.limite[i]}</b></span>
          ))}</div>
          <div>LIMITE DE CRÉDITO <b>{d.patente.credito}</b></div>
          <div className={d.sobrecarregado ? 'estouro' : ''}>CARGA <b>{d.espacosUsados}/{d.carga}</b>{d.espacosUsados > d.carga * 2 && ' (acima do dobro!)'}</div>
        </div>
        {(Object.keys(d.porElemento).length > 0 || d.avisos.length > 0) && (
          <div className="preco">
            <b><Icone n="caveira" /> PREÇO DA MALDIÇÃO</b>
            {Object.entries(d.porElemento).map(([el, n]) => (
              <div key={el} className={`preco-linha el-${el.toLowerCase()}`}>
                {el !== 'Varia' && <img src={elImg(el)} alt="" />}
                <span><b>{el} ×{n}</b> — {el === 'Varia' ? 'Depende do elemento escolhido para o item.' : PRECO_MALDICAO[el]}
                  {ATR_PRECO[el] && <em> Falhou em {ATR_PRECO[el].join(' ou ')}? <button onClick={() => upd(ag => ({ atual: { ...ag.atual, san: ag.atual.san - 2 * n } }))}>–{2 * n} SAN</button></em>}</span>
              </div>
            ))}
            {d.avisos.map(t => <div key={t} className="estouro"><Icone n="alerta" t={14} /> {t}</div>)}
          </div>
        )}
        {!ag.inventario.length && <p className="vazio-sec">Inventário vazio. Use o <b>Catálogo de equipamento</b> para adicionar armas, proteções e itens; o peso e os limites da patente são calculados sozinhos.</p>}
        <table className="inventario">
          <thead><tr><th>ITEM</th><th>Usando</th><th>Categoria</th><th>Espaços</th><th /></tr></thead>
          <tbody>
            {ag.inventario.map((it, i) => { const ef = itemEfetivo(ag, it); return (
              <Fragment key={i}><tr>
                <td><input value={it.nome} onChange={e => setItem(i, { nome: e.target.value })} />
                  <div className="chips">
                    {it.tipo && it.tipo !== 'outro' && <span className="chip tipo">{it.tipo}</span>}
                    {it.defesa !== undefined && <span className="chip">Defesa +{ef.defesa}</span>}
                    {Object.entries(ef.bonus).map(([p, v]) => <span key={p} className="chip">+{v} {p}</span>)}
                    {ef.mods.map(n => <span key={n} className="chip">{n}</span>)}
                    {(it.maldicoes ?? []).map(id => { const m = maldicaoPorId(id)!; return <span key={id} className={`chip mald el-${m.elemento.toLowerCase()}`} title={m.efeito}><Icone n="caveira" t={12} /> {m.nome}</span>; })}
                    {it.tipo === 'amaldicoado' && it.elemento && <span className={`chip mald el-${it.elemento.toLowerCase()}`}><Icone n="caveira" t={12} /> {it.elemento}</span>}
                    {alvoMaldicao(it) && <button className="chip add mald-add" onClick={() => setMaldAberto(maldAberto === i ? null : i)}>{maldAberto === i ? 'Fechar' : '+ Maldição'}</button>}
                    {(it.tipo === 'protecao' || it.tipo === 'escudo' || it.tipo === 'acessorio') &&
                      <button className="chip add" onClick={() => setModsItemAberto(modsItemAberto === i ? null : i)}>{modsItemAberto === i ? 'Fechar' : '+ Modificação'}</button>}
                  </div>
                  {it.efeito && <small className="esp">{it.efeito}</small>}</td>
                <td>{(it.tipo === 'protecao' || it.tipo === 'escudo' || it.tipo === 'acessorio' || it.cargaExtra || it.penCarga) ?
                  <input type="checkbox" className="chk" checked={!!it.equipado} onChange={e => setItem(i, { equipado: e.target.checked })} title="Vestido / empunhado" /> : null}</td>
                <td><select value={it.categoria} onChange={e => upd({ inventario: ag.inventario.map((x, j) => (j === i ? { ...x, categoria: +e.target.value } : x)) })}>
                  {CATS.map((c, k) => <option key={k} value={k}>{c}</option>)}</select>
                  {ef.categoria !== it.categoria && <small className="efet">→ {CATS[ef.categoria]}</small>}</td>
                <td><input type="number" value={it.espacos} onChange={e => upd({ inventario: ag.inventario.map((x, j) => (j === i ? { ...x, espacos: +e.target.value } : x)) })} />
                  {ef.espacos !== it.espacos && <small className="efet">→ {ef.espacos}</small>}</td>
                <td><button onClick={() => upd({ inventario: ag.inventario.filter((_, j) => j !== i), ataques: ag.ataques.filter(a => !it.id || a.itemId !== it.id) })}>×</button></td>
              </tr>
              {maldAberto === i && (() => { const alvo = alvoMaldicao(it)!; const atuais = (it.maldicoes ?? []).map(maldicaoPorId).filter(Boolean) as Maldicao[]; return (
                <tr className="mods-linha"><td colSpan={5}>
                  <div className="mods-tit">Maldições para {alvo === 'arma' ? 'armas' : alvo === 'protecao' ? 'proteções' : 'acessórios (utensílios e vestimentas)'} · 1ª maldição +II na categoria, as seguintes +I · iguais não acumulam · págs. 145–147</div>
                  {(['Conhecimento', 'Energia', 'Morte', 'Sangue', 'Varia'] as const).map(el => {
                    const lista = MALDICOES.filter(m => m.alvo === alvo && m.elemento === el && !(m.soCorpoACorpo && it.tipo === 'arma' && ag.ataques.find(a => a.itemId === it.id)?.pericia !== 'Luta'));
                    if (!lista.length) return null;
                    return (<div key={el} className="mald-grupo">
                      <div className={`mald-el el-${el.toLowerCase()}`}>{el !== 'Varia' && <img src={elImg(el)} alt="" />}{el}</div>
                      <div className="mods-grid">
                        {lista.map(m => {
                          const on = (it.maldicoes ?? []).includes(m.id);
                          const conflito = !on && atuais.some(x => opostos(x.elemento as Elemento, m.elemento as Elemento));
                          return (
                            <label key={m.id} className={on ? 'on' : conflito ? 'off' : ''} title={conflito ? 'Elemento oposto a uma maldição já no item' : ''}>
                              <input type="checkbox" checked={on} disabled={conflito}
                                onChange={() => setItem(i, { maldicoes: on ? it.maldicoes!.filter(x => x !== m.id) : [...(it.maldicoes ?? []), m.id] })} />
                              <b>{m.nome}</b> <small>{m.efeito}</small>
                            </label>
                          );
                        })}
                      </div>
                    </div>);
                  })}
                </td></tr>
              ); })()}
              {modsItemAberto === i && (
                <tr className="mods-linha"><td colSpan={5}>
                  {it.tipo === 'acessorio' && (
                    <div className="mods-tit">Perícia:
                      <select value={it.pericias?.[0] ?? ''} onChange={e => setItem(i, { pericias: [e.target.value, it.pericias?.[1] ?? ''] })}>
                        {PERICIAS.filter(p => p.nome !== 'Luta' && p.nome !== 'Pontaria').map(p => <option key={p.nome}>{p.nome}</option>)}
                      </select>
                      {(it.modsItem ?? []).includes('funcao') && <>Função adicional:
                        <select value={it.pericias?.[1] ?? ''} onChange={e => setItem(i, { pericias: [it.pericias?.[0] ?? '', e.target.value] })}>
                          <option value="">—</option>
                          {PERICIAS.filter(p => p.nome !== 'Luta' && p.nome !== 'Pontaria').map(p => <option key={p.nome}>{p.nome}</option>)}
                        </select></>}
                    </div>
                  )}
                  <div className="mods-tit">Modificações · cada uma aumenta a categoria em I · Tabela {it.tipo === 'acessorio' ? '3.9' : '3.7'}</div>
                  <div className="mods-grid">
                    {(it.tipo === 'acessorio' ? MODS_ACESSORIO : MODS_PROTECAO.filter(m => !m.so || m.so === it.protTipo)).map(m => {
                      const on = (it.modsItem ?? []).includes(m.id);
                      const bloqueado = !on && ((m.id === 'discreta' && (it.modsItem ?? []).includes('reforcada')) || (m.id === 'reforcada' && (it.modsItem ?? []).includes('discreta')));
                      return (
                        <label key={m.id} className={on ? 'on' : bloqueado ? 'off' : ''}>
                          <input type="checkbox" checked={on} disabled={bloqueado}
                            onChange={() => setItem(i, { modsItem: on ? it.modsItem!.filter(x => x !== m.id) : [...(it.modsItem ?? []), m.id] })} />
                          <b>{m.nome}</b> <small>{m.efeito}</small>
                        </label>
                      );
                    })}
                  </div>
                </td></tr>
              )}
              </Fragment>
            ); })}
          </tbody>
        </table>
        <button onClick={() => upd({ inventario: [...ag.inventario, { nome: '', espacos: 1, categoria: 0 }] })}>+ Item</button>{' '}
        <button onClick={() => setCatalogo(true)}><Icone n="livro" /> Catálogo de equipamento</button>
        <small className="legenda">Patentes: {PATENTES.map(p => `${p.nome} (${p.pp} PP)`).join(' · ')}</small>

        <h3 className="barra-tit so-completa">DESCRIÇÃO</h3>
        <div className="descricao so-completa">
          {(['aparencia', 'personalidade', 'historico', 'objetivo'] as const).map(k => (
            <label key={k}>{{ aparencia: 'APARÊNCIA', personalidade: 'PERSONALIDADE', historico: 'HISTÓRICO', objetivo: 'OBJETIVO' }[k]}
              <textarea value={ag.descricao[k]} onChange={e => upd({ descricao: { ...ag.descricao, [k]: e.target.value } })} />
            </label>
          ))}
        </div>
        <h3 className="barra-tit so-completa">ANOTAÇÕES</h3>
        <textarea className="notas so-completa" value={ag.notas} onChange={e => upd({ notas: e.target.value })} />
        <button className="perigo" onClick={apagar}>Apagar agente</button>
      </div>
      {catRituais && <CatalogoRituais nex={ag.nex} conhecidos={ag.habilidades.map(h => h.ritual).filter(Boolean) as string[]} fechar={() => setCatRituais(false)}
        add={(r, el) => upd(a => ({ habilidades: [...a.habilidades, { nome: r.nome, tipo: 'Ritual', elemento: el, circulo: r.circulo,
          custo: `${CUSTO_CIRCULO[r.circulo]} PE`, pagina: '', descricao: '', ritual: r.nome }] }))} />}
      {catalogo && <CatalogoArmas fechar={() => setCatalogo(false)} add={addArma} addEquip={addEquip}
        addMunicao={m => upd(ag => ({ inventario: [...ag.inventario, { nome: m.nome, espacos: m.espacos, categoria: m.categoria }] }))} />}
    </div>
  );
}

function CatalogoArmas({ fechar, add, addMunicao, addEquip }: {
  fechar: () => void; add: (w: ArmaCat, comAtaque: boolean) => void; addEquip: (e: EquipCat) => void;
  addMunicao: (m: { nome: string; categoria: number; espacos: number }) => void;
}) {
  const [aba, setAba] = useState<'armas' | 'protecoes' | 'gerais' | 'paranormal'>('armas');
  const [busca, setBusca] = useState('');
  const [prof, setProf] = useState('');
  const [tipo, setTipo] = useState('');
  const [msg, setMsg] = useState('');
  const lista = [...ARMAS, ...ARMAS_ESPECIAIS].filter(w =>
    (!prof || w.prof === prof) &&
    (!tipo || (tipo === 'cac' ? w.grupo.startsWith('Corpo') : !w.grupo.startsWith('Corpo'))) &&
    w.nome.toLowerCase().includes(busca.toLowerCase()));
  const ok = (t: string) => { setMsg(t); setTimeout(() => setMsg(''), 1500); };
  return (
    <div className="modal" onClick={fechar}>
      <div className="catalogo" onClick={e => e.stopPropagation()}>
        <div className="cat-topo">
          <h3>Catálogo de equipamento</h3>
          <div className="abas">
            {([['armas', 'Armas'], ['protecoes', 'Proteções'], ['gerais', 'Equipamento geral'], ['paranormal', 'Paranormal']] as const).map(([k, n]) =>
              <button key={k} className={aba === k ? 'ativa' : ''} onClick={() => setAba(k)}>{n}</button>)}
          </div>
          <button onClick={fechar}>Fechar</button>
        </div>
        {aba !== 'armas' ? <ListaEquip itens={aba === 'protecoes' ? PROTECOES : aba === 'gerais' ? GERAIS : [...PARANORMAIS, ...AMALDICOADOS_ESPECIAIS]} add={e => { addEquip(e); ok(`${e.nome} adicionado`); }}
          titulo={aba === 'protecoes' ? 'Tabela 3.6 · pág. 62 — modificações (3.7) e maldições no inventário'
            : aba === 'gerais' ? 'Tabela 3.8 · págs. 63–66 — modificações de acessórios (3.9) e maldições no inventário'
            : 'Tabela 3.10 (pág. 67) e itens amaldiçoados especiais (págs. 147–151). Para amaldiçoar armas, proteções e acessórios use “+ Maldição” no inventário.'} msg={msg} /> : <>
        <div className="cat-filtros">
          <input autoFocus placeholder="Buscar arma…" value={busca} onChange={e => setBusca(e.target.value)} />
          <select value={prof} onChange={e => setProf(e.target.value)}>
            <option value="">Todas proficiências</option>
            {['Simples', 'Tática', 'Pesada'].map(x => <option key={x}>{x}</option>)}
          </select>
          <select value={tipo} onChange={e => setTipo(e.target.value)}>
            <option value="">Corpo a corpo e distância</option>
            <option value="cac">Corpo a corpo</option>
            <option value="dist">Disparo / fogo</option>
          </select>
          {msg && <span className="ok">{msg}</span>}
        </div>
        <div className="cat-lista">
          <table className="cat-armas">
            <thead><tr><th>Arma</th><th>Prof.</th><th>Grupo</th><th>Cat.</th><th>Dano</th><th>Crítico</th><th>Alcance</th><th>Tipo</th><th>Esp.</th><th /></tr></thead>
            <tbody>
              {lista.map(w => (
                <tr key={w.nome} title={w.especial}>
                  <td><b>{w.nome}</b>{w.especial && <small className="esp">{w.especial}</small>}</td>
                  <td data-r="Prof.">{w.prof}</td><td data-r="Grupo">{w.grupo}</td><td data-r="Cat.">{CATS[w.categoria]}</td><td data-r="Dano">{w.dano}{somaForca(w) && '+FOR'}</td>
                  <td data-r="Crítico">{w.critico}</td><td data-r="Alcance">{w.alcance || '—'}</td><td data-r="Tipo">{TIPOS_DANO[w.tipo] ?? w.tipo}</td><td data-r="Espaços">{w.espacos || '—'}</td>
                  <td className="nowrap">
                    <button onClick={() => { add(w, true); ok(`${w.nome} adicionada`); }}>+ Adicionar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h4>Munições <small>Tabela 3.4</small></h4>
          <div className="linha">
            {MUNICOES.map(m => <button key={m.nome} onClick={() => { addMunicao(m); ok(`${m.nome} adicionada`); }}>+ {m.nome} ({CATS[m.categoria]})</button>)}
          </div>
        </div></>}
      </div>
    </div>
  );
}

function ListaEquip({ itens, add, titulo, msg }: { itens: EquipCat[]; add: (e: EquipCat) => void; titulo: string; msg: string }) {
  const [busca, setBusca] = useState('');
  const lista = itens.filter(e => (e.nome + e.efeito).toLowerCase().includes(busca.toLowerCase()));
  const grupos = [...new Set(lista.map(e => e.tipo))];
  const NOMES: Record<string, string> = { paranormal: 'Itens paranormais', amaldicoado: 'Itens amaldiçoados especiais', protecao: 'Proteções', escudo: 'Escudo', acessorio: 'Acessórios', explosivo: 'Explosivos', operacional: 'Itens operacionais' };
  return (<>
    <div className="cat-filtros">
      <input autoFocus placeholder="Buscar…" value={busca} onChange={e => setBusca(e.target.value)} />
      <small className="legenda">{titulo}</small>
      {msg && <span className="ok">{msg}</span>}
    </div>
    <div className="cat-lista">
      {grupos.map(g => (
        <Fragment key={g}>
          <h4>{NOMES[g] ?? g}</h4>
          <table className="cat-equip"><tbody>
            {lista.filter(e => e.tipo === g).map(e => (
              <tr key={e.nome}>
                <td><b>{e.nome}</b>{(e as EquipCat & { elemento?: string }).elemento && <span className={`chip mald el-${(e as EquipCat & { elemento: string }).elemento.toLowerCase()}`}> {(e as EquipCat & { elemento: string }).elemento}</span>}<small className="esp">{e.efeito}</small></td>
                <td>{e.defesa !== undefined && `Defesa +${e.defesa}`}{e.ataque && e.ataque.dano !== '0' && `${e.ataque.dano} ${TIPOS_DANO[e.ataque.tipo] ?? e.ataque.tipo}`}
                  {e.ataque?.dt && <small className="esp">{e.ataque.dt.res} DT {e.ataque.dt.atr} {e.ataque.dt.efeito}</small>}</td>
                <td>Cat. {CATS[e.categoria]}</td><td>{e.espacos} esp.</td>
                <td className="nowrap"><button onClick={() => add(e)}>+ Adicionar</button></td>
              </tr>
            ))}
          </tbody></table>
        </Fragment>
      ))}
    </div>
  </>);
}

function CatalogoRituais({ nex, conhecidos, fechar, add }: {
  nex: number; conhecidos: string[]; fechar: () => void; add: (r: Ritual, elemento: string) => void;
}) {
  const [busca, setBusca] = useState('');
  const [el, setEl] = useState('');
  const [circ, setCirc] = useState(0);
  const [aberto, setAberto] = useState<string | null>(null);
  const [escolhaEl, setEscolhaEl] = useState<Record<string, string>>({});
  const max = circuloMaxPorNex(nex);
  const lista = RITUAIS.filter(r => (!el || r.elementos.includes(el as Ritual['elementos'][number])) && (!circ || r.circulo === circ)
    && (r.nome + ' ' + r.descricao).toLowerCase().includes(busca.toLowerCase()))
    .sort((a, b) => a.circulo - b.circulo || a.nome.localeCompare(b.nome));
  return (
    <div className="modal" onClick={fechar}>
      <div className="catalogo" onClick={e => e.stopPropagation()}>
        <div className="cat-topo">
          <h3>Catálogo de rituais <small>{RITUAIS.length} rituais · Cap. 5 · custo: 1º=1, 2º=3, 3º=6, 4º=10 PE</small></h3>
          <button onClick={fechar}>Fechar</button>
        </div>
        <div className="cat-filtros">
          <input autoFocus placeholder="Buscar nome ou efeito…" value={busca} onChange={e => setBusca(e.target.value)} />
          <div className="abas">
            <button className={!el ? 'ativa' : ''} onClick={() => setEl('')}>Todos</button>
            {ELEMENTOS.map(x => <button key={x} className={el === x ? 'ativa' : ''} onClick={() => setEl(x)}><img className="mini-el" src={elImg(x)} alt="" />{x}</button>)}
          </div>
          <select value={circ} onChange={e => setCirc(+e.target.value)}>
            <option value={0}>Todos círculos</option>{[1, 2, 3, 4].map(c => <option key={c} value={c}>{c}º círculo</option>)}
          </select>
        </div>
        <div className="cat-lista">
          {lista.map(r => {
            const ja = conhecidos.includes(r.nome);
            const elSel = escolhaEl[r.nome] ?? r.elementos[0];
            return (
              <div key={r.nome} className={`rit-card el-${elSel.toLowerCase()} ${r.circulo > max ? 'acima' : ''}`}>
                <img src={elImg(elSel)} alt="" />
                <div className="hab-corpo">
                  <div className="rit-cab">
                    <b>{r.nome}</b> <small>{r.elementos.join(' / ')} · {r.circulo}º círculo · {CUSTO_CIRCULO[r.circulo]} PE{r.dano ? ` · ${r.dano} ${r.danoTipo ?? ''}` : ''}</small>
                    {r.circulo > max && <small className="estouro"> acima do seu círculo (NEX {nex}%)</small>}
                    <span className="flex1" />
                    {r.elementos.length > 1 && <select value={elSel} onChange={e => setEscolhaEl({ ...escolhaEl, [r.nome]: e.target.value })}>
                      {r.elementos.map(x => <option key={x}>{x}</option>)}</select>}
                    <button disabled={ja} onClick={() => add(r, elSel)}>{ja ? 'Já conhecido' : '+ Aprender'}</button>
                  </div>
                  <div className="rit-stats">
                    <span><b>Execução</b> {r.execucao}</span><span><b>Alcance</b> {r.alcance}</span><span><b>{r.alvoTipo}</b> {r.alvo}</span>
                    <span><b>Duração</b> {r.duracao}</span>{r.resistencia && <span><b>Resistência</b> {r.resistencia}</span>}
                  </div>
                  <p className={`rit-desc ${aberto === r.nome ? 'aberto' : ''}`} onClick={() => setAberto(aberto === r.nome ? null : r.nome)}>{r.descricao}</p>
                  {aberto === r.nome && r.versoes.map(v => <p key={v.tipo} className="rit-desc aberto"><b>{v.tipo} (+{v.pe} PE):</b> {v.texto}</p>)}
                  {aberto !== r.nome && r.versoes.length > 0 && <small className="legenda">{r.versoes.map(v => `${v.tipo} +${v.pe} PE`).join(' · ')} — clique no texto para ver</small>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ClasseTrilha({ ag, upd }: { ag: Agente; upd: (p: Partial<Agente> | ((a: Agente) => Partial<Agente>)) => void }) {
  const dc = DADOS_CLASSES[ag.classe];
  const trilha = dc.trilhas.find(t => t.nome === ag.trilha);
  const [cat, setCat] = useState<null | 'classe' | 'paranormal'>(null);
  const [aberto, setAberto] = useState<string | null>(null);
  const poderesTenho = ag.habilidades.filter(h => h.tipo === 'Poder');
  const slotsPoder = NEX_PODER.filter(n => n <= ag.nex).length;
  const nomesClasse = dc.poderes.map(p => p.nome);
  const usadosClasse = poderesTenho.filter(h => nomesClasse.includes(h.nome) || PODERES_PARANORMAIS.some(p => p.nome === h.nome)).length;
  const op = PODERES_ORIGEM[ag.origem];
  // validação
  const nivel = ag.nex <= 5 ? 1 : 2;
  const somaAtr = Object.values(ag.atributos).reduce((s, v) => s + v, 0);
  const atrEsperado = 9 + NEX_ATRIBUTO.filter(n => n <= ag.nex).length;
  const c = CLASSES[ag.classe];
  const treinadas = Object.values(ag.graus).filter(g => g >= 1).length;
  const fixasClasse = ag.classe === 'especialista' ? 0 : 2;
  const pericEsperadas = (ORIGENS.find(o => o.nome === ag.origem)?.pericias.length || 2) + fixasClasse + c.extras + ag.atributos.INT;
  const veteranas = Object.values(ag.graus).filter(g => g >= 2).length;
  const vetMax = NEX_GRAU.filter(n => n <= ag.nex).length * (2 + ag.atributos.INT);
  const checks: [boolean, string][] = [
    [somaAtr <= atrEsperado, `Atributos: soma ${somaAtr} de ${atrEsperado} permitidos (4 pontos na criação + ${atrEsperado - 9} aumento(s) por NEX)`],
    [Math.max(...Object.values(ag.atributos)) <= (nivel === 1 ? 3 : 5), `Atributo máximo ${nivel === 1 ? 3 : 5}${nivel === 1 ? ' na criação' : ''}`],
    [treinadas <= pericEsperadas, `Perícias treinadas: ${treinadas} de ~${pericEsperadas} (origem + classe + INT)`],
    [veteranas <= vetMax, `Veterano/expert: ${veteranas} de ${vetMax} (Grau de Treinamento em NEX 35% e 70%)`],
    [usadosClasse <= slotsPoder, `Poderes de classe/paranormais: ${usadosClasse} de ${slotsPoder} pelo NEX`],
    [ag.nex < 10 || !!ag.trilha, 'Trilha escolhida (a partir de NEX 10%)'],
  ];
  const addPoder = (nome: string, texto: string, elemento = 'Sangue') =>
    upd(a => ({ habilidades: [...a.habilidades, { nome, tipo: 'Poder', elemento, circulo: 1, custo: '', pagina: '', descricao: texto }] }));
  return (<>
    <Dica k="classe" />
    <h3 className="barra-tit" id="sec-classe">CLASSE · {CLASSES[ag.classe].nome.toUpperCase()}{trilha ? ` · ${trilha.nome.toUpperCase()}` : ''}</h3>
    <div className="classe-grid">
      <div>
        <h4 className="sub so-completa">Progressão (NEX {ag.nex}%)</h4>
        <ul className="progressao so-completa">
          {dc.progressao.map(p => <li key={p.nex} className={p.nex <= ag.nex ? 'ok' : ''}><b>{p.nex}%</b> {p.texto}</li>)}
        </ul>
      </div>
      <div>
        <h4 className="sub">Habilidades de classe</h4>
        {dc.habilidades.map(h => (
          <div key={h.nome} className="txt-item" onClick={() => setAberto(aberto === h.nome ? null : h.nome)}>
            <b>{h.nome}</b> <span className={aberto === h.nome ? '' : 'curto'}>{h.texto}</span>
          </div>
        ))}
        <h4 className="sub">Origem · {ag.origem}</h4>
        {op && <div className="txt-item" onClick={() => setAberto(aberto === 'orig' ? null : 'orig')}><b>{op.poder}</b> <span className={aberto === 'orig' ? '' : 'curto'}>{op.texto}</span></div>}
        {['Policial', 'Desgarrado', 'Vítima', 'Lutador', 'Militar', 'Universitário', 'Cultista Arrependido'].includes(ag.origem) && <small className="legenda">Aplicado automaticamente na ficha</small>}
      </div>
    </div>

    <h4 className="sub">Trilha {trilha ? `· ${trilha.nome}` : ''}</h4>
    {!trilha ? <p className="legenda">{ag.nex < 10 ? 'A trilha é escolhida em NEX 10%.' : 'Escolha a trilha no campo TRILHA acima. Opções da classe:'}</p> : <p className="legenda">{trilha.intro}</p>}
    <div className="trilhas">
      {(trilha ? [trilha] : dc.trilhas).map(t => (
        <div key={t.nome} className="trilha">
          {!trilha && <div className="trilha-nome"><b>{t.nome}</b> {ag.nex >= 10 && <button onClick={() => upd({ trilha: t.nome })}>Escolher</button>}</div>}
          {t.niveis.map(n => {
            const ok = !!trilha && n.nex <= ag.nex;
            return (
              <div key={n.nex} className={`txt-item nivel ${ok ? 'ok' : 'trancado'}`} onClick={() => setAberto(aberto === t.nome + n.nex ? null : t.nome + n.nex)}>
                <b>NEX {n.nex}% · {n.nome}</b> {!ok && trilha && <small className="legenda"><Icone n="cadeado" t={12} /> NEX {n.nex}%</small>} <span className={aberto === t.nome + n.nex ? '' : 'curto'}>{n.texto}</span>
              </div>
            );
          })}
        </div>
      ))}
    </div>

    <h4 className="sub">Poderes <small className="legenda">({usadosClasse}/{slotsPoder} pelo NEX · Transcender dá um poder paranormal)</small></h4>
    <div className="linha">
      <button onClick={() => setCat('classe')}><Icone n="livro" /> Poderes de {CLASSES[ag.classe].nome.toLowerCase()}</button>
      <button onClick={() => setCat('paranormal')}><Icone n="livro" /> Poderes paranormais</button>
    </div>

    <h4 className="sub so-completa">Validação da ficha</h4>
    <ul className="checks so-completa">{checks.map(([ok, t]) => <li key={t} className={ok ? 'ok' : 'erro'}><Icone n={ok ? 'ok' : 'alerta'} t={13} /> {t}</li>)}</ul>

    {cat && (
      <div className="modal" onClick={() => setCat(null)}>
        <div className="catalogo" onClick={e => e.stopPropagation()}>
          <div className="cat-topo">
            <h3>{cat === 'classe' ? `Poderes de ${CLASSES[ag.classe].nome}` : 'Poderes paranormais'} <small>{cat === 'paranormal' && 'Escolhidos com Transcender (você não ganha SAN nesse NEX)'}</small></h3>
            <button onClick={() => setCat(null)}>Fechar</button>
          </div>
          <div className="cat-lista">
            {(cat === 'classe' ? dc.poderes.map(p => ({ ...p, elemento: '', afinidade: '' })) : PODERES_PARANORMAIS).map(p => {
              const ja = ag.habilidades.filter(h => h.nome === p.nome).length;
              return (
                <div key={p.nome} className={`rit-card ${p.elemento ? 'el-' + p.elemento.toLowerCase() : ''}`}>
                  {p.elemento && p.elemento !== 'Geral' && <img src={elImg(p.elemento)} alt="" />}
                  <div className="hab-corpo">
                    <div className="rit-cab"><b>{p.nome}</b>{p.elemento && <small>{p.elemento}</small>}{p.prereq && <small className="efet">Pré-requisito: {p.prereq}</small>}
                      <span className="flex1" />
                      <button onClick={() => addPoder(p.nome, p.texto + (p.afinidade ? `\nAfinidade: ${p.afinidade}` : ''), p.elemento || 'Sangue')}>{ja ? `+ Pegar de novo (${ja})` : '+ Pegar'}</button>
                    </div>
                    <p className="rit-desc aberto">{p.texto}</p>
                    {p.afinidade && <p className="rit-desc aberto"><b>Afinidade:</b> {p.afinidade}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    )}
  </>);
}

function Condicoes({ ag, upd, pvMax, sanMax, registrar }: { ag: Agente; pvMax: number; sanMax: number;
  upd: (p: Partial<Agente> | ((a: Agente) => Partial<Agente>)) => void; registrar: (r: Omit<Rolagem, 'id' | 'hora' | 'quem'>) => void }) {
  const [add, setAdd] = useState(false);
  const cs = ag.condicoes ?? [];
  const auto = [
    ag.atual.pv <= 0 ? 'Morrendo' : ag.atual.pv <= pvMax / 2 ? 'Machucado' : '',
    ag.atual.san <= 0 ? 'Enlouquecendo' : '',
  ].filter(Boolean);
  const tirar = (c: string) => upd(a => ({ condicoes: (a.condicoes ?? []).filter(x => x !== c) }));
  const insan = () => { const r = 1 + Math.floor(Math.random() * 20); registrar({ titulo: 'Efeito de insanidade (Tabela 5.1)', total: r, detalhe: INSANIDADE[r - 1] }); };
  return (
    <div className="condicoes">
      <div className="cond-lista">
        {auto.map(c => <span key={c} className="chip cond auto" title={CONDICOES[c]}>{c}</span>)}
        {cs.map(c => <span key={c} className="chip cond" title={CONDICOES[c]}>{c} <button onClick={() => tirar(c)}>×</button></span>)}
        <button className="chip add" onClick={() => setAdd(!add)}>+ condição</button>
        {(ag.atual.san <= sanMax / 2 || cs.includes('Perturbado')) && <button className="chip add" onClick={insan}><Icone n="dado" t={12} /> Insanidade</button>}
      </div>
      {add && <select autoFocus value="" onChange={e => { const v = e.target.value; if (v) upd(a => ({ condicoes: [...new Set([...(a.condicoes ?? []), v])] })); setAdd(false); }}>
        <option value="">— escolha —</option>
        {Object.keys(CONDICOES).filter(c => !cs.includes(c) && !['Machucado', 'Morrendo', 'Enlouquecendo'].includes(c)).map(c => <option key={c}>{c}</option>)}
      </select>}
      {[...auto, ...cs].length > 0 && <ul className="cond-txt">{[...auto, ...cs].map(c => <li key={c}><b>{c}.</b> {CONDICOES[c]}</li>)}</ul>}
    </div>
  );
}

/** Corta a imagem em quadrado e reduz para 256px JPEG (cabe no navegador e no código da ficha). */
function reduzirFoto(f: File): Promise<string> {
  return new Promise((ok, erro) => {
    const img = new Image();
    img.onload = () => {
      const lado = Math.min(img.width, img.height), T = 256;
      const c = document.createElement('canvas'); c.width = c.height = T;
      c.getContext('2d')!.drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, T, T);
      URL.revokeObjectURL(img.src); ok(c.toDataURL('image/jpeg', 0.75));
    };
    img.onerror = erro; img.src = URL.createObjectURL(f);
  });
}

function CriacaoGuiada({ fechar, criar }: { fechar: () => void; criar: (a: Agente) => void }) {
  const [p, setP] = useState(0);
  const [a, setA] = useState<Agente>(() => novoAgente());
  const [escolha, setEscolha] = useState({ ataque: 'Luta', resist: 'Fortitude' });
  const [extras, setExtras] = useState<string[]>([]);
  const set = (x: Partial<Agente>) => setA(v => ({ ...v, ...x }));
  const pontos = Object.values(a.atributos).reduce((s, v) => s + v, 0) - 5;
  const zeros = Object.values(a.atributos).filter(v => v === 0).length;
  const livres = 4 + zeros - (pontos + zeros);
  const o = ORIGENS.find(x => x.nome === a.origem)!;
  const c = CLASSES[a.classe];
  const fixas = a.classe === 'combatente' ? [escolha.ataque, escolha.resist] : a.classe === 'ocultista' ? ['Ocultismo', 'Vontade'] : [];
  const auto = [...new Set([...o.pericias, ...fixas])];
  const maxExtras = c.extras + a.atributos.INT;
  const passos = ['Conceito', 'Atributos', 'Origem', 'Classe', 'Perícias', 'Resumo'];
  const final = (): Agente => {
    const graus: Record<string, number> = {}; [...auto, ...extras].forEach(n => graus[n] = 1);
    const b = { ...a, graus };
    const dd = derivados(b);
    return { ...b, atual: { pv: dd.pvMax, pe: dd.peMax, san: dd.sanMax } };
  };
  return (
    <div className="modal" onClick={fechar}>
      <div className="catalogo guiado" onClick={e => e.stopPropagation()}>
        <div className="cat-topo"><h3>Criação guiada <small>{passos.map((x, i) => <span key={x} className={i === p ? 'ativo' : ''}>{i + 1}. {x} </span>)}</small></h3><button onClick={fechar}>Fechar</button></div>
        <div className="cat-lista">
          {p === 0 && <>
            <label className="campo">Nome do agente<input autoFocus value={a.nome} onChange={e => set({ nome: e.target.value })} /></label>
            <label className="campo">Jogador<input value={a.jogador} onChange={e => set({ jogador: e.target.value })} /></label>
            <label className="campo">Conceito / quem é o agente<textarea value={a.descricao.personalidade} onChange={e => set({ descricao: { ...a.descricao, personalidade: e.target.value } })} /></label>
          </>}
          {p === 1 && <>
            <p className="legenda">Todos começam em 1. Você tem <b>4 pontos</b> para distribuir (máximo 3 na criação) e pode reduzir <b>um</b> atributo para 0 para ganhar 1 ponto extra.</p>
            <p>Pontos restantes: <b className={livres < 0 ? 'estouro' : ''}>{livres}</b></p>
            {ATRIBUTOS.map(({ id, nome }) => (
              <div key={id} className="linha atr-linha">
                <b style={{ width: 110 }}>{nome}</b>
                <button disabled={a.atributos[id] <= 0 || (a.atributos[id] === 1 && zeros >= 1)} onClick={() => set({ atributos: { ...a.atributos, [id]: a.atributos[id] - 1 } })}>−</button>
                <b style={{ width: 24, textAlign: 'center' }}>{a.atributos[id]}</b>
                <button disabled={a.atributos[id] >= 3 || livres <= 0} onClick={() => set({ atributos: { ...a.atributos, [id]: a.atributos[id] + 1 } })}>+</button>
              </div>
            ))}
          </>}
          {p === 2 && <div className="escolhas">{ORIGENS.map(x => (
            <div key={x.nome} className={`escolha ${a.origem === x.nome ? 'sel' : ''}`} onClick={() => set({ origem: x.nome })}>
              <b>{x.nome}</b><small>{x.pericias.join(', ') || 'duas perícias à escolha'}</small><small><i>{x.poder}</i>: {PODERES_ORIGEM[x.nome]?.texto.slice(0, 140)}…</small>
            </div>))}</div>}
          {p === 3 && <div className="escolhas">{(Object.keys(CLASSES) as ClasseId[]).map(k => { const x = CLASSES[k]; return (
            <div key={k} className={`escolha ${a.classe === k ? 'sel' : ''}`} onClick={() => set({ classe: k })}>
              <b>{x.nome}</b><small>PV {x.pv}+VIG · PE {x.pe}+PRE · SAN {x.san}</small><small>Perícias: {x.pericias} + {x.extras} + INT</small>
              <small>Trilhas: {DADOS_CLASSES[k].trilhas.map(t => t.nome).join(', ')}</small>
            </div>); })}</div>}
          {p === 4 && <>
            {a.classe === 'combatente' && <div className="linha">
              <select value={escolha.ataque} onChange={e => setEscolha({ ...escolha, ataque: e.target.value })}><option>Luta</option><option>Pontaria</option></select>
              <select value={escolha.resist} onChange={e => setEscolha({ ...escolha, resist: e.target.value })}><option>Fortitude</option><option>Reflexos</option></select>
            </div>}
            <p className="legenda">Já treinadas (origem e classe): <b>{auto.join(', ') || '—'}</b>{!o.pericias.length && ' · sua origem dá duas à escolha do mestre: marque-as abaixo também'}</p>
            <p>Escolha mais <b>{maxExtras - extras.length}</b> de {maxExtras}{!o.pericias.length && ' (+2 da origem)'}:</p>
            <div className="escolhas pericias-g">{PERICIAS.filter(x => !auto.includes(x.nome)).map(x => {
              const on = extras.includes(x.nome), lim = maxExtras + (o.pericias.length ? 0 : 2);
              return <label key={x.nome} className={`escolha mini-e ${on ? 'sel' : ''}`}><input type="checkbox" checked={on} disabled={!on && extras.length >= lim}
                onChange={() => setExtras(on ? extras.filter(n => n !== x.nome) : [...extras, x.nome])} /> {x.nome} <small>({x.atr})</small></label>;
            })}</div>
          </>}
          {p === 5 && (() => { const f = final(), dd = derivados(f); return <div>
            <h3>{f.nome} — {c.nome} {f.origem}</h3>
            <p>{ATRIBUTOS.map(x => `${x.id} ${f.atributos[x.id]}`).join(' · ')}</p>
            <p>PV {dd.pvMax} · PE {dd.peMax} · SAN {dd.sanMax} · Defesa {dd.defesa}</p>
            <p>Treinado em: {Object.keys(f.graus).join(', ')}</p>
            <p className="legenda">Equipamento inicial (Recruta): até 2 itens de categoria I e limite de crédito baixo — use o catálogo na ficha. {a.classe === 'ocultista' && 'Ocultista: escolha 3 rituais de 1º círculo no catálogo de rituais.'}</p>
          </div>; })()}
        </div>
        <div className="linha guiado-nav">
          <button disabled={p === 0} onClick={() => setP(p - 1)}>← Voltar</button>
          {p < 5 ? <button disabled={p === 1 && livres !== 0} onClick={() => setP(p + 1)}>Próximo →</button>
            : <button className="atacar" onClick={() => criar(final())}>Criar agente</button>}
        </div>
      </div>
    </div>
  );
}

function Dica({ k }: { k: string }) {
  const [aberta, setAberta] = useState(false);
  return <p className={`dica-ini sem-print ${aberta ? 'aberta' : ''}`} onClick={() => setAberta(!aberta)}><Icone n="luz" t={14} /> {DICAS[k]}</p>;
}

function BoasVindas({ guiado, vazio, colar, guia, temAgentes }: { guiado: () => void; vazio: () => void; colar: () => void; guia: () => void; temAgentes: boolean }) {
  return (
    <div className="boas-vindas">
      <h2>Bem-vindo ao S.E.L.O.</h2>
      <p className="legenda">Sistema de Ensaio e Logística Ocultista</p>
      <p>Fichas de Ordem Paranormal que ficam salvas <b>no seu navegador</b>. Para levar a ficha a outro lugar ou mandar ao mestre, use <b>Código da ficha</b>.</p>
      {temAgentes && <p className="legenda">Escolha um agente na lista à esquerda ou crie outro:</p>}
      <div className="bv-cards">
        <button className="bv" onClick={guiado}><b><Icone n="estrela" t={20} /> Primeira vez?</b><span>Criação guiada: responde algumas perguntas e a ficha sai pronta, seguindo as regras.</span></button>
        <button className="bv" onClick={vazio}><b><Icone n="lapis" t={20} /> Já conheço o jogo</b><span>Ficha em branco para preencher livremente.</span></button>
        <button className="bv" onClick={colar}><b><Icone n="colar" t={20} /> Recebi um código</b><span>Cole o código SELO1:… que o mestre ou outro jogador mandou.</span></button>
        <button className="bv" onClick={guia}><b><Icone n="ajuda" t={20} /> Como se joga?</b><span>Resumo das regras: testes, combate, rituais, sanidade.</span></button>
      </div>
      <p className="legenda">Dica: a opção <b>Mostrar explicações</b> (no menu) mostra dicas em cada parte da ficha. Desligue quando não precisar mais.</p>
    </div>
  );
}

function Guia({ fechar }: { fechar: () => void }) {
  const [aba, setAba] = useState(0);
  return (
    <div className="modal" onClick={fechar}>
      <div className="catalogo" onClick={e => e.stopPropagation()}>
        <div className="cat-topo"><h3>Como jogar <small>resumo das regras — o livro tem os detalhes</small></h3><button onClick={fechar}>Fechar</button></div>
        <div className="abas">{GUIA.map((g, i) => <button key={g.titulo} className={aba === i ? 'ativa' : ''} onClick={() => setAba(i)}>{g.titulo}</button>)}</div>
        <div className="cat-lista guia-txt">{GUIA[aba].texto.map(t => <p key={t}>{t}</p>)}</div>
      </div>
    </div>
  );
}

/** "3O+10" → { dados: 3, bonus: 10 } (O = d20 no livro). */
function parseTeste(t: string) { const m = t.replace(/\s/g, '').match(/^(\d*)O([+-]\d+)?/); return m ? { dados: m[1] ? +m[1] : 1, bonus: m[2] ? +m[2] : 0 } : { dados: 1, bonus: 0 }; }

interface Combatente { id: string; nome: string; ini: number; pv: number; pvMax: number; defesa: string; tipo: 'agente' | 'ameaca'; ref?: string; notas: string }

function Mesa({ agentes, registrar }: { agentes: Agente[]; registrar: (r: Omit<Rolagem, 'id' | 'hora' | 'quem'>) => void }) {
  const [lista, setLista] = useState<Combatente[]>(() => JSON.parse(localStorage.getItem('novo-cris-mesa') ?? '[]'));
  const [vez, setVez] = useState(0);
  const [rodada, setRodada] = useState(1);
  const [busca, setBusca] = useState('');
  const [el, setEl] = useState('');
  const [ver, setVer] = useState<Ameaca | null>(null);
  useEffect(() => localStorage.setItem('novo-cris-mesa', JSON.stringify(lista)), [lista]);
  const ord = [...lista].sort((a, b) => b.ini - a.ini);
  const set = (id: string, p: Partial<Combatente>) => setLista(l => l.map(c => c.id === id ? { ...c, ...p } : c));
  const rolarIni = (dados: number, bonus: number) => teste(dados, bonus).total;
  const addAgente = (a: Agente) => { const d = derivados(a); const b = GRAUS[a.graus['Iniciativa'] ?? 0].bonus;
    setLista(l => [...l, { id: crypto.randomUUID(), nome: a.nome, ini: rolarIni(d.atr.AGI, b), pv: a.atual.pv, pvMax: d.pvMax, defesa: String(d.defesa), tipo: 'agente', notas: '' }]); };
  const addAmeaca = (m: Ameaca) => { const t = parseTeste(m.iniciativa || 'O'); const n = lista.filter(c => c.ref === m.nome).length;
    setLista(l => [...l, { id: crypto.randomUUID(), nome: m.nome + (n ? ` ${n + 1}` : ''), ini: rolarIni(t.dados, t.bonus), pv: +m.pv || 0, pvMax: +m.pv || 0, defesa: m.defesa, tipo: 'ameaca', ref: m.nome, notas: '' }]); };
  const atacar = (m: Ameaca, at: Ameaca['ataques'][number]) => { const t = parseTeste(at.teste); const r = teste(t.dados, t.bonus);
    registrar({ titulo: `${m.nome}: ${at.nome}`, total: r.total, critico: r.critico, detalhe: `${t.dados}d20 [${r.dados.join(', ')}] → ${r.escolhido} + ${t.bonus}` });
    const dano = at.dano.match(/^[\dd+\s-]+/)?.[0]?.replace(/\s/g, ''); if (dano) { const x = rolarExpr(dano); registrar({ titulo: `Dano: ${at.nome}`, total: x.total, detalhe: `${at.dano} → ${x.detalhe}` }); } };
  const proximo = () => { if (!ord.length) return; if (vez + 1 >= ord.length) { setVez(0); setRodada(r => r + 1); } else setVez(vez + 1); };
  const filtradas = AMEACAS.filter(m => (!el || m.elemento === el) && m.nome.toLowerCase().includes(busca.toLowerCase()));
  return (
    <div className="mesa">
      <div className="folha">
        <div className="barra-tit com-extra"><h3>INICIATIVA · RODADA {rodada}</h3>
          <div className="linha"><button className="atacar" onClick={proximo}>Próximo turno</button>
            <button onClick={() => { setVez(0); setRodada(1); setLista(l => l.map(c => ({ ...c, ini: c.ini }))); }}>Reiniciar rodadas</button>
            <button onClick={() => confirm('Limpar a mesa?') && (setLista([]), setVez(0), setRodada(1))}>Limpar</button></div></div>
        <p className="dica-ini">Adicione os agentes e as ameaças. A iniciativa é rolada sozinha; edite o número se o jogador rolar na mão. Use “Próximo turno” para avançar e ajuste o PV de cada um durante a luta.</p>
        {!ord.length && <p className="legenda">Nenhum combatente. Adicione agentes abaixo ou ameaças do bestiário.</p>}
        <table className="tab-ini"><tbody>
          {ord.map((c, i) => (
            <tr key={c.id} className={`${i === vez ? 'vez' : ''} ${c.pv <= 0 ? 'caido' : ''} ${c.tipo}`}>
              <td><input type="number" value={c.ini} onChange={e => set(c.id, { ini: +e.target.value })} title="Iniciativa" /></td>
              <td><b>{c.nome}</b><small> Def {c.defesa}</small></td>
              <td className="pv-ctrl"><button onClick={() => set(c.id, { pv: c.pv - 1 })}>−</button>
                <input type="number" value={c.pv} onChange={e => set(c.id, { pv: +e.target.value })} /> / {c.pvMax}
                <button onClick={() => set(c.id, { pv: c.pv + 1 })}>+</button>
                <div className="barra-pv"><i style={{ width: `${Math.max(0, Math.min(100, c.pv / (c.pvMax || 1) * 100))}%` }} /></div></td>
              <td><input placeholder="condições, notas…" value={c.notas} onChange={e => set(c.id, { notas: e.target.value })} /></td>
              <td>{c.ref && <button onClick={() => setVer(AMEACAS.find(m => m.nome === c.ref) ?? null)}>Ficha</button>}
                <button onClick={() => setLista(l => l.filter(x => x.id !== c.id))}>×</button></td>
            </tr>))}
        </tbody></table>
        <h4 className="sub">Adicionar agentes</h4>
        <div className="linha">{agentes.map(a => <button key={a.id} onClick={() => addAgente(a)}>+ {a.nome}</button>)}
          {!agentes.length && <small className="legenda">Cole os códigos das fichas dos jogadores (Colar código) para eles aparecerem aqui.</small>}</div>
      </div>

      <div className="folha">
        <h3 className="barra-tit">BESTIÁRIO <small>{AMEACAS.length} ameaças · Cap. 7</small></h3>
        <div className="cat-filtros"><input placeholder="Buscar ameaça…" value={busca} onChange={e => setBusca(e.target.value)} />
          <div className="abas"><button className={!el ? 'ativa' : ''} onClick={() => setEl('')}>Todas</button>
            {[...ELEMENTOS, 'Realidade'].map(x => <button key={x} className={el === x ? 'ativa' : ''} onClick={() => setEl(x)}>{x}</button>)}</div></div>
        <div className="best-lista">{filtradas.map(m => (
          <div key={m.nome} className={`best el-${m.elemento.toLowerCase()}`}>
            {m.elemento === 'Realidade' ? <span className="real-ic"><Icone n="alerta" t={18} /></span> : <img src={elImg(m.elemento)} alt="" />}
            <div className="flex1"><b>{m.nome}</b><small>{m.elemento}{m.vd && ` · VD ${m.vd}`} · Def {m.defesa} · PV {m.pv}</small></div>
            <button onClick={() => setVer(m)}>Ver</button><button onClick={() => addAmeaca(m)}>+ Mesa</button>
          </div>))}</div>
      </div>

      {ver && <div className="modal" onClick={() => setVer(null)}>
        <div className="catalogo" onClick={e => e.stopPropagation()}>
          <div className="cat-topo"><h3>{ver.nome} <small>{ver.elemento}{ver.vd && ` · VD ${ver.vd}`} · livro p. {ver.pagina}</small></h3>
            <button onClick={() => addAmeaca(ver)}>+ Mesa</button><button onClick={() => setVer(null)}>Fechar</button></div>
          <div className="cat-lista bloco-ameaca">
            {ver.presenca && <p><b>Presença perturbadora</b> {ver.presenca}</p>}
            <p><b>Percepção</b> {ver.percepcao} · <b>Iniciativa</b> {ver.iniciativa}</p>
            <p><b>Defesa</b> {ver.defesa} · <b>Fortitude</b> {ver.fortitude} · <b>Reflexos</b> {ver.reflexos} · <b>Vontade</b> {ver.vontade}</p>
            <p><b>Pontos de vida</b> {ver.pv} (machucado {Math.floor(+ver.pv / 2)})</p>
            {ver.resistencias && <p><b>Resistências</b> {ver.resistencias}</p>}
            {ver.vulnerabilidades && <p><b>Vulnerabilidades</b> {ver.vulnerabilidades}</p>}
            <p>{Object.entries(ver.atributos).map(([k, v]) => `${k} ${v}`).join(' · ')}{ver.deslocamento && ` · Deslocamento ${ver.deslocamento}`}</p>
            {ver.ataques.map(at => <p key={at.nome + at.teste}><button className="atacar" onClick={() => atacar(ver, at)}>Atacar</button> <b>{at.nome}</b> {at.tipo} · teste {at.teste.replace(/O/g, 'd20')} · dano {at.dano}</p>)}
            {ver.habilidades && <div className="hab-ameaca"><b>Habilidades e ações</b><p>{ver.habilidades}</p></div>}
            <p className="legenda">“2O+10” no livro = rolar 2d20, ficar com o maior e somar 10. Habilidades especiais e enigma de medo: veja a página {ver.pagina} do livro.</p>
          </div>
        </div>
      </div>}
    </div>
  );
}

function Avisos() {
  const [lista, setLista] = useState<{ id: number; texto: string; tipo: TipoAviso; total?: number; detalhe?: string; critico?: boolean }[]>([]);
  const nat = (x?: string) => naturais(x);
  useEffect(() => {
    const h = (e: Event) => { const d = (e as CustomEvent).detail; const id = Date.now() + Math.random();
      setLista(l => [...l.slice(-2), { id, ...d }]); setTimeout(() => setLista(l => l.filter(x => x.id !== id)), d.tipo === 'rolagem' ? 6000 : 4000); };
    window.addEventListener('cris-aviso', h); return () => window.removeEventListener('cris-aviso', h);
  }, []);
  return <div className="avisos" role="status">{lista.map(a => a.tipo === 'rolagem'
    ? <div key={a.id} className={`aviso rolagem ${a.critico || nat(a.detalhe).vinte ? 'critico' : ''} ${nat(a.detalhe).um ? 'falha' : ''}`} onClick={() => setLista(l => l.filter(x => x.id !== a.id))}>
        <span className="rol-total">{a.total}</span>
        <span className="rol-txt"><b>{a.texto}</b>{nat(a.detalhe).vinte ? <em> 20 natural!</em> : a.critico && <em> crítico!</em>}{nat(a.detalhe).um && <em className="e1"> 1 natural</em>}<small><DetalheDados t={a.detalhe} /></small></span>
      </div>
    : <div key={a.id} className={`aviso ${a.tipo}`} onClick={() => setLista(l => l.filter(x => x.id !== a.id))}>
    <Icone n={a.tipo === 'ok' ? 'ok' : a.tipo === 'erro' ? 'alerta' : 'luz'} /> {a.texto}</div>)}</div>;
}

const CONDICOES_DESCANSO = [
  { id: 0.5, nome: 'Precária', ex: 'carro, barraca' },
  { id: 1, nome: 'Normal', ex: 'quarto simples' },
  { id: 2, nome: 'Confortável', ex: 'hotel três estrelas' },
  { id: 3, nome: 'Luxuosa', ex: 'hotel de luxo' },
];
const PRATOS = [
  { id: '', nome: 'Nenhum' },
  { id: 'favorito', nome: 'Prato favorito', ef: '+2 SAN ao relaxar' },
  { id: 'nutritivo', nome: 'Prato nutritivo', ef: 'dormir recupera mais PV' },
  { id: 'energetico', nome: 'Prato energético', ef: 'dormir recupera mais PE' },
  { id: 'rapido', nome: 'Prato rápido', ef: '+5 no teste de revisar caso' },
];
const OUTRAS_ACOES = [
  ['exercitar', 'Exercitar-se', '+1d6 num teste de AGI, FOR ou VIG até o fim da missão (acumula até seu Vigor).'],
  ['ler', 'Ler', '+1d6 num teste de INT ou PRE até o fim da missão (acumula até seu Intelecto).'],
  ['manutencao', 'Manutenção', 'Conserta um item quebrado.'],
  ['revisar', 'Revisar caso', 'Teste de perícia para achar uma pista que passou despercebida.'],
] as const;

function Descanso({ ag, d, upd, registrar, fechar }: { ag: Agente; d: ReturnType<typeof derivados>;
  upd: (p: Partial<Agente> | ((a: Agente) => Partial<Agente>)) => void; registrar: (r: Omit<Rolagem, 'id' | 'hora' | 'quem'>) => void; fechar: () => void }) {
  const [acoes, setAcoes] = useState<string[]>(['dormir']);
  const [cond, setCond] = useState(1);
  const [prato, setPrato] = useState('');
  const [outros, setOutros] = useState(0);
  const lim = d.pePorRodada;
  const tem = (x: string) => acoes.includes(x);
  const alternar = (x: string) => setAcoes(a => a.includes(x) ? a.filter(y => y !== x) : a.length >= 2 ? a : [...a, x]);
  const subir = (m: number) => cond >= 1 ? cond + m : cond * (m ? 2 : 1);
  const pv = tem('dormir') ? Math.floor(lim * subir(prato === 'nutritivo' ? 1 : 0)) : 0;
  const pe = tem('dormir') ? Math.floor(lim * subir(prato === 'energetico' ? 1 : 0)) : 0;
  const san = tem('relaxar') ? Math.floor(lim * cond) + outros + (prato === 'favorito' ? 2 : 0) : 0;
  const ganhoPv = Math.max(0, Math.min(pv, d.pvMax - ag.atual.pv)), ganhoPe = Math.max(0, Math.min(pe, d.peMax - ag.atual.pe)), ganhoSan = Math.max(0, Math.min(san, d.sanMax - ag.atual.san));
  const aplicar = () => {
    upd(a => ({ atual: { pv: a.atual.pv + ganhoPv, pe: a.atual.pe + ganhoPe, san: a.atual.san + ganhoSan } }));
    const nomes = acoes.map(x => x === 'dormir' ? 'dormiu' : x === 'relaxar' ? 'relaxou' : x === 'comer' ? 'comeu' : OUTRAS_ACOES.find(o => o[0] === x)?.[1].toLowerCase());
    registrar({ titulo: `Interlúdio: ${nomes.join(' e ')}`, total: ganhoPv + ganhoPe + ganhoSan,
      detalhe: `+${ganhoPv} PV, +${ganhoPe} PE, +${ganhoSan} SAN · descanso ${CONDICOES_DESCANSO.find(c => c.id === cond)?.nome.toLowerCase()}${prato ? ` · ${PRATOS.find(p => p.id === prato)?.nome.toLowerCase()}` : ''}` });
    fechar();
  };
  const acao = (id: string, nome: string, texto: string) => (
    <label key={id} className={`escolha mini-e ${tem(id) ? 'sel' : ''}`}><input type="checkbox" checked={tem(id)} disabled={!tem(id) && acoes.length >= 2} onChange={() => alternar(id)} />
      <span><b>{nome}</b><small>{texto}</small></span></label>);
  return (
    <div className="modal" onClick={fechar}>
      <div className="catalogo" onClick={e => e.stopPropagation()}>
        <div className="cat-topo"><h3>Descansar <small>interlúdio · escolha até 2 ações</small></h3><button onClick={fechar}>Fechar</button></div>
        <div className="cat-lista">
          <div className="escolhas">
            {acao('dormir', 'Dormir', `Recupera PV e PE iguais ao seu limite de PE (${lim}), conforme o lugar.`)}
            {acao('relaxar', 'Relaxar', `Recupera SAN igual ao limite de PE (${lim}), conforme o lugar; +1 por amigo que relaxar junto.`)}
            {acao('comer', 'Alimentar-se', 'Uma refeição especial que melhora outra ação.')}
            {OUTRAS_ACOES.map(([id, n, t]) => acao(id, n, t))}
          </div>
          {(tem('dormir') || tem('relaxar')) && <>
            <h4 className="sub">Onde vocês estão descansando?</h4>
            <div className="abas">{CONDICOES_DESCANSO.map(c => <button key={c.id} className={cond === c.id ? 'ativa' : ''} onClick={() => setCond(c.id)}>{c.nome} <small>({c.ex})</small></button>)}</div>
          </>}
          {tem('comer') && <><h4 className="sub">Refeição</h4>
            <div className="abas">{PRATOS.filter(p => p.id).map(p => <button key={p.id} className={prato === p.id ? 'ativa' : ''} onClick={() => setPrato(p.id)} title={p.ef}>{p.nome}</button>)}</div>
            {prato && <small className="legenda">{PRATOS.find(p => p.id === prato)?.ef}</small>}</>}
          {tem('relaxar') && <label className="linha">Outros agentes relaxando junto <input type="number" min={0} value={outros} onChange={e => setOutros(Math.max(0, +e.target.value))} style={{ width: 60 }} /></label>}
          <div className="resumo-descanso">
            <span className="pv">+{ganhoPv} PV</span><span className="pe">+{ganhoPe} PE</span><span className="san">+{ganhoSan} SAN</span>
            {(pv > ganhoPv || pe > ganhoPe || san > ganhoSan) && <small className="legenda">(limitado ao máximo)</small>}
          </div>
          {acoes.some(x => OUTRAS_ACOES.some(o => o[0] === x)) && <p className="legenda">Bônus de exercitar/ler e o teste de revisar caso ficam por sua conta: anote nas Anotações ou role a perícia.</p>}
        </div>
        <div className="linha guiado-nav"><span /><button className="principal" disabled={!acoes.length} onClick={aplicar}>Aplicar descanso</button></div>
      </div>
    </div>
  );
}

/** Procura 20 e 1 nos d20 rolados (texto do tipo "2d20 [1, 20] → 20"). */
function naturais(det?: string) {
  let vinte = false, um = false;
  for (const m of (det ?? '').matchAll(/d20[^[]*\[([^\]]*)\]/g)) {
    const v = m[1].split(/[,\s]+/).filter(Boolean).map(Number);
    if (v.includes(20)) vinte = true;
    if (v.includes(1)) um = true;
  }
  return { vinte, um };
}
/** Mostra o detalhe da rolagem com os 20 e 1 dos d20 coloridos. */
function DetalheDados({ t }: { t?: string }) {
  if (!t) return null;
  const partes = t.split(/(d20[^[]*\[[^\]]*\])/g);
  return <>{partes.map((p, i) => {
    const m = p.match(/^(d20[^[]*\[)([^\]]*)(\])$/);
    if (!m) return <Fragment key={i}>{p}</Fragment>;
    const nums = m[2].split(/(,\s*)/);
    return <Fragment key={i}>{m[1]}{nums.map((n, j) => n.trim() === '20' ? <b key={j} className="n20">20</b> : n.trim() === '1' ? <b key={j} className="n1">1</b> : n)}{m[3]}</Fragment>;
  })}</>;
}
