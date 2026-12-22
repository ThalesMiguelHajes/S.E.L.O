// Criação guiada por NEX (Livro de Regras, Cap. 1 p. 23–34; poderes paranormais Cap. 5 p. 114).
import { useMemo, useState, type ReactNode } from 'react';
import {
  ATRIBUTOS, CLASSES, ORIGENS, PERICIAS, NEX_VALORES, ELEMENTOS, derivados, novoAgente,
  type Agente, type Atributo, type ClasseId, type Habilidade,
} from './rules';
import { DADOS_CLASSES, PODERES_ORIGEM, PODERES_PARANORMAIS, NEX_PODER, NEX_ATRIBUTO, NEX_GRAU, GRAU_BASE } from './data/classes';
import { RITUAIS, CUSTO_CIRCULO, circuloMaxPorNex } from './data/rituais';

type EscolhaPoder = { nome: string; paranormal?: string; pericias?: string[] };
type Versatil = { tipo: 'poder'; poder: EscolhaPoder } | { tipo: 'trilha'; trilha: string };

const ESPECIAIS = ['Transcender', 'Treinamento em Perícia'];

/** Lê pré-requisitos simples do texto do livro: "For 2", "NEX 30%", "treinado em Luta". */
function prereqOk(prereq: string | undefined, atr: Record<Atributo, number>, nex: number, graus: Record<string, number>) {
  if (!prereq) return true;
  for (const m of prereq.matchAll(/\b(Agi|For|Int|Pre|Vig)\s+(\d)/gi)) if (atr[m[1].toUpperCase() as Atributo] < +m[2]) return false;
  const n = prereq.match(/NEX\s+(\d+)%/); if (n && nex < +n[1]) return false;
  for (const m of prereq.matchAll(/treinado em ([A-ZÁÉÍÓÚÇ][a-záéíóúçãõê]+)/g)) if (!(graus[m[1]] >= 1)) return false;
  return true;
}

export function CriacaoGuiada({ fechar, criar }: { fechar: () => void; criar: (a: Agente) => void }) {
  const [p, setP] = useState(0);
  const [a, setA] = useState<Agente>(() => novoAgente());
  const [escolha, setEscolha] = useState({ ataque: 'Luta', resist: 'Fortitude' });
  const [extras, setExtras] = useState<string[]>([]);
  const [trilha, setTrilha] = useState('');
  const [poderes, setPoderes] = useState<Record<number, EscolhaPoder>>({});
  const [aumentos, setAumentos] = useState<Record<number, Atributo>>({});
  const [grausM, setGrausM] = useState<Record<number, string[]>>({});
  const [versatil, setVersatil] = useState<Versatil | null>(null);
  const [afinidade, setAfinidade] = useState('');
  const [perito, setPerito] = useState<string[]>([]);
  const [rituais, setRituais] = useState<string[]>([]);
  const [buscaRit, setBuscaRit] = useState('');
  const [poderOrigem, setPoderOrigem] = useState('');

  const set = (x: Partial<Agente>) => setA(v => ({ ...v, ...x }));
  const nex = a.nex;
  const c = CLASSES[a.classe];
  const dc = DADOS_CLASSES[a.classe];
  const o = ORIGENS.find(x => x.nome === a.origem)!;
  const pontos = Object.values(a.atributos).reduce((s, v) => s + v, 0) - 5;
  const zeros = Object.values(a.atributos).filter(v => v === 0).length;
  const livres = 4 - pontos;
  const fixas = a.classe === 'combatente' ? [escolha.ataque, escolha.resist] : a.classe === 'ocultista' ? ['Ocultismo', 'Vontade'] : [];
  const auto = [...new Set([...o.pericias, ...fixas])];
  const maxExtras = c.extras + a.atributos.INT + (o.pericias.length ? 0 : 2);

  const marcos = NEX_VALORES.filter(n => n > 5 && n <= nex);
  const mPoder = NEX_PODER.filter(n => n <= nex);
  const mAtr = NEX_ATRIBUTO.filter(n => n <= nex);
  const mGrau = NEX_GRAU.filter(n => n <= nex);
  const qtdRituais = a.classe === 'ocultista' ? 3 + marcos.length : 0;

  /** Aplica as escolhas feitas antes do NEX `ate` (exclusivo) e devolve atributos e graus naquele ponto. */
  const estadoAte = (ate: number) => {
    const atr = { ...a.atributos };
    const graus: Record<string, number> = {};
    [...auto, ...extras].forEach(n => graus[n] = 1);
    for (const n of NEX_VALORES.filter(v => v > 5 && v < ate && v <= nex)) {
      if (aumentos[n]) atr[aumentos[n]] = Math.min(5, atr[aumentos[n]] + 1);
      const pd = poderes[n];
      const treino = pd?.nome === 'Treinamento em Perícia' ? pd.pericias : versatil?.tipo === 'poder' && n === 50 && versatil.poder.nome === 'Treinamento em Perícia' ? versatil.poder.pericias : undefined;
      for (const per of treino ?? []) {
        const g = graus[per] ?? 0;
        if (g === 0) graus[per] = 1; else if (g === 1 && n >= 35) graus[per] = 2; else if (g === 2 && n >= 70) graus[per] = 3;
      }
      for (const per of grausM[n] ?? []) graus[per] = Math.min(3, (graus[per] ?? 1) + 1);
    }
    return { atr, graus };
  };
  const final = useMemo(() => {
    const { atr, graus } = estadoAte(100);
    const hab: Habilidade[] = [];
    const poder = (e: EscolhaPoder, origem: string) => {
      if (e.nome === 'Transcender' && e.paranormal) {
        const pp = PODERES_PARANORMAIS.find(x => x.nome === e.paranormal);
        hab.push({ nome: e.paranormal, tipo: 'Poder', elemento: pp?.elemento === 'Geral' ? 'Medo' : pp?.elemento ?? 'Medo', circulo: 1, custo: '', pagina: '114',
          descricao: `Poder paranormal (Transcender, ${origem}). ${pp?.texto ?? ''}${pp?.afinidade ? `\nAfinidade: ${pp.afinidade}` : ''}` });
      } else if (e.nome) {
        const pc = dc.poderes.find(x => x.nome === e.nome);
        hab.push({ nome: e.nome + (e.pericias?.length ? ` (${e.pericias.join(', ')})` : ''), tipo: 'Poder', elemento: 'Sangue', circulo: 1, custo: '', pagina: '',
          descricao: `Poder de classe (${origem}). ${pc?.texto ?? ''}` });
      }
    };
    if (a.origem === 'Cultista Arrependido' && poderOrigem) poder({ nome: 'Transcender', paranormal: poderOrigem }, 'Traços do Outro Lado');
    mPoder.forEach(n => poderes[n] && poder(poderes[n], `NEX ${n}%`));
    if (nex >= 50 && versatil) {
      if (versatil.tipo === 'poder') poder(versatil.poder, 'Versatilidade');
      else { const t = dc.trilhas.find(x => x.nome === versatil.trilha); const n0 = t?.niveis[0];
        if (n0) hab.push({ nome: n0.nome, tipo: 'Habilidade', elemento: 'Sangue', circulo: 1, custo: '', pagina: '', descricao: `Versatilidade: 1º poder da trilha ${t!.nome}. ${n0.texto}` }); }
    }
    if (a.classe === 'especialista' && perito.length) hab.push({ nome: `Perito (${perito.join(', ')})`, tipo: 'Habilidade', elemento: 'Sangue', circulo: 1, custo: '2 PE', pagina: '28',
      descricao: 'Ao testar uma dessas perícias, gaste PE para somar um dado: 2 PE +1d6 (NEX 5%), 3 PE +1d8 (25%), 4 PE +1d10 (55%), 5 PE +1d12 (85%).' });
    for (const nome of rituais) { const r = RITUAIS.find(x => x.nome === nome); if (r) hab.push({ nome, tipo: 'Ritual', elemento: r.elementos[0], circulo: r.circulo, custo: `${CUSTO_CIRCULO[r.circulo]} PE`, pagina: '', descricao: '', ritual: nome }); }
    const transc = [...mPoder.map(n => poderes[n]), versatil?.tipo === 'poder' && nex >= 50 ? versatil.poder : undefined].filter(e => e?.nome === 'Transcender').length;
    const b: Agente = { ...a, atributos: atr, graus, trilha: nex >= 10 ? trilha : '', habilidades: hab, transcender: transc, afinidade: nex >= 50 ? afinidade : undefined };
    const dd = derivados(b);
    return { ...b, atual: { pv: dd.pvMax, pe: dd.peMax, san: dd.sanMax } };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [a, escolha, extras, trilha, poderes, aumentos, grausM, versatil, afinidade, perito, rituais, poderOrigem]);

  const passos = ['Conceito', 'NEX', 'Atributos', 'Origem', 'Classe', 'Perícias', ...(nex >= 10 ? ['Evolução'] : []), ...(a.classe === 'ocultista' ? ['Rituais'] : []), 'Resumo'];
  const passo = passos[p];

  // pendências da Evolução
  const pend: string[] = [];
  if (nex >= 10 && !trilha) pend.push('trilha (NEX 10%)');
  mPoder.forEach(n => { const e = poderes[n]; if (!e?.nome) pend.push(`poder (NEX ${n}%)`); else if (e.nome === 'Transcender' && !e.paranormal) pend.push(`poder paranormal (NEX ${n}%)`); else if (e.nome === 'Treinamento em Perícia' && (e.pericias?.length ?? 0) < 2) pend.push(`2 perícias (NEX ${n}%)`); });
  mAtr.forEach(n => !aumentos[n] && pend.push(`atributo (NEX ${n}%)`));
  mGrau.forEach(n => { const q = GRAU_BASE[a.classe] + estadoAte(n).atr.INT; if ((grausM[n]?.length ?? 0) < q) pend.push(`grau de treinamento (NEX ${n}%)`); });
  if (nex >= 50 && !versatil) pend.push('versatilidade (NEX 50%)');
  if (a.classe === 'especialista' && perito.length < 2) pend.push('Perito: 2 perícias');
  if (a.origem === 'Cultista Arrependido' && !poderOrigem) pend.push('poder paranormal da origem');

  const podeSeguir = passo === 'Atributos' ? livres === 0 : passo === 'Rituais' ? rituais.length <= qtdRituais : true;

  const seletorPoder = (n: number, e: EscolhaPoder | undefined, mudar: (e: EscolhaPoder) => void) => {
    const { atr, graus } = estadoAte(n);
    const usados = new Set([...Object.entries(poderes).filter(([k]) => +k !== n).map(([, v]) => v.nome), versatil?.tipo === 'poder' && n !== 50 ? versatil.poder.nome : '']);
    const usadosPar = new Set([...Object.entries(poderes).filter(([k]) => +k !== n).map(([, v]) => v.paranormal)]);
    const pc = dc.poderes.find(x => x.nome === e?.nome);
    return <>
      <select value={e?.nome ?? ''} onChange={ev => mudar({ nome: ev.target.value })}>
        <option value="">— escolha um poder —</option>
        {dc.poderes.map(x => { const ok = prereqOk(x.prereq, atr, n, graus); const rep = usados.has(x.nome) && !ESPECIAIS.includes(x.nome);
          return <option key={x.nome} value={x.nome} disabled={rep}>{x.nome}{x.prereq ? ` (pré: ${x.prereq})` : ''}{!ok ? ' — falta pré-requisito' : ''}{rep ? ' — já escolhido' : ''}</option>; })}
      </select>
      {pc && <small className="legenda">{pc.texto}</small>}
      {e?.nome === 'Transcender' && <>
        <small className="legenda">Você não ganha SAN neste aumento de NEX.</small>
        <select value={e.paranormal ?? ''} onChange={ev => mudar({ ...e, paranormal: ev.target.value })}>
          <option value="">— poder paranormal —</option>
          {PODERES_PARANORMAIS.map(x => <option key={x.nome} value={x.nome} disabled={usadosPar.has(x.nome) && x.nome !== 'Aprender Ritual'}>{x.elemento} · {x.nome}{x.prereq ? ` (pré: ${x.prereq})` : ''}</option>)}
        </select>
        {e.paranormal && <small className="legenda">{PODERES_PARANORMAIS.find(x => x.nome === e.paranormal)?.texto}</small>}
      </>}
      {e?.nome === 'Treinamento em Perícia' && <div className="linha">
        {[0, 1].map(i => <select key={i} value={e.pericias?.[i] ?? ''} onChange={ev => { const ps = [...(e.pericias ?? [])]; ps[i] = ev.target.value; mudar({ ...e, pericias: ps }); }}>
          <option value="">— perícia —</option>
          {PERICIAS.filter(x => { const g = graus[x.nome] ?? 0; return (g === 0 || (g === 1 && n >= 35) || (g === 2 && n >= 70)) && x.nome !== e.pericias?.[1 - i]; })
            .map(x => <option key={x.nome}>{x.nome}{(graus[x.nome] ?? 0) === 1 ? ' → veterano' : (graus[x.nome] ?? 0) === 2 ? ' → expert' : ''}</option>)}
        </select>)}
      </div>}
    </>;
  };

  const cartaoMarco = (n: number) => {
    const itens: ReactNode[] = [];
    const prog = dc.progressao.find(x => x.nex === n)?.texto;
    if (n === 10) itens.push(<div key="t"><b>Trilha</b>
      <select value={trilha} onChange={e => setTrilha(e.target.value)}><option value="">— escolha a trilha —</option>{dc.trilhas.map(t => <option key={t.nome}>{t.nome}</option>)}</select>
      {trilha && <small className="legenda">{dc.trilhas.find(t => t.nome === trilha)?.intro}</small>}</div>);
    const nivelTrilha = dc.trilhas.find(t => t.nome === trilha)?.niveis.find(x => x.nex === n && n !== 10);
    if (nivelTrilha) itens.push(<div key="nt"><b>Trilha: {nivelTrilha.nome}</b> <small className="legenda">(automático)</small></div>);
    if (NEX_PODER.includes(n)) itens.push(<div key="p"><b>Poder de {c.nome.toLowerCase()}</b>{seletorPoder(n, poderes[n], e => setPoderes(v => ({ ...v, [n]: e })))}</div>);
    if (NEX_ATRIBUTO.includes(n)) { const { atr } = estadoAte(n); itens.push(<div key="a"><b>Aumento de atributo (+1, máx. 5)</b>
      <div className="linha">{ATRIBUTOS.map(({ id }) => <button key={id} className={aumentos[n] === id ? 'ativa' : ''} disabled={atr[id] >= 5} onClick={() => setAumentos(v => ({ ...v, [n]: id }))}>{id} {atr[id]}→{atr[id] + 1}</button>)}</div></div>); }
    if (NEX_GRAU.includes(n)) { const { atr, graus } = estadoAte(n); const q = GRAU_BASE[a.classe] + atr.INT; const sel = grausM[n] ?? [];
      const elegiveis = PERICIAS.filter(x => (graus[x.nome] ?? 0) === 1 || ((graus[x.nome] ?? 0) === 2 && n >= 70));
      itens.push(<div key="g"><b>Grau de treinamento — escolha {q} perícias ({GRAU_BASE[a.classe]} + INT)</b>
        <div className="escolhas pericias-g">{elegiveis.map(x => { const on = sel.includes(x.nome); const g = graus[x.nome] ?? 0;
          return <label key={x.nome} className={`escolha mini-e ${on ? 'sel' : ''}`}><input type="checkbox" checked={on} disabled={!on && sel.length >= q}
            onChange={() => setGrausM(v => ({ ...v, [n]: on ? sel.filter(y => y !== x.nome) : [...sel, x.nome] }))} /> {x.nome} <small>{g === 1 ? '→ veterano' : '→ expert'}</small></label>; })}
          {!elegiveis.length && <small className="legenda">Nenhuma perícia treinada para subir.</small>}</div></div>); }
    if (n === 50) {
      itens.push(<div key="v"><b>Versatilidade</b>
        <div className="linha"><button className={versatil?.tipo === 'poder' ? 'ativa' : ''} onClick={() => setVersatil({ tipo: 'poder', poder: { nome: '' } })}>Poder de {c.nome.toLowerCase()}</button>
          <button className={versatil?.tipo === 'trilha' ? 'ativa' : ''} onClick={() => setVersatil({ tipo: 'trilha', trilha: '' })}>1º poder de outra trilha</button></div>
        {versatil?.tipo === 'poder' && seletorPoder(50.5, versatil.poder, e => setVersatil({ tipo: 'poder', poder: e }))}
        {versatil?.tipo === 'trilha' && <select value={versatil.trilha} onChange={e => setVersatil({ tipo: 'trilha', trilha: e.target.value })}>
          <option value="">— trilha —</option>{dc.trilhas.filter(t => t.nome !== trilha).map(t => <option key={t.nome} value={t.nome}>{t.nome}: {t.niveis[0].nome}</option>)}</select>}
      </div>);
      itens.push(<div key="af"><b>Afinidade elemental</b> <small className="legenda">Você se conecta a um elemento; a afinidade surge na próxima vez que transcender (p. 114).</small>
        <select value={afinidade} onChange={e => setAfinidade(e.target.value)}><option value="">— elemento —</option>{ELEMENTOS.filter(x => x !== 'Medo').map(x => <option key={x}>{x}</option>)}</select></div>);
    }
    if (a.classe === 'ocultista') itens.push(<small key="r" className="legenda">+1 ritual (escolha no passo Rituais){n === 25 || n === 55 || n === 85 ? ` · agora conjura ${circuloMaxPorNex(n)}º círculo` : ''}</small>);
    if (a.classe === 'combatente' && [25, 55, 85].includes(n)) itens.push(<small key="ae" className="legenda">Ataque especial melhora: {prog}</small>);
    return <div key={n} className="marco"><h4 className="sub">NEX {n}% <small className="legenda">{prog}</small></h4>{itens}</div>;
  };

  const ritDisp = RITUAIS.filter(r => r.circulo <= circuloMaxPorNex(nex) && (r.nome + r.descricao).toLowerCase().includes(buscaRit.toLowerCase()))
    .sort((x, y) => x.circulo - y.circulo || x.nome.localeCompare(y.nome));

  return (
    <div className="modal" onClick={fechar}>
      <div className="catalogo guiado" onClick={e => e.stopPropagation()}>
        <div className="cat-topo"><h3>Criação guiada <small>{passos.map((x, i) => <span key={x} className={i === p ? 'ativo' : ''}>{i + 1}. {x} </span>)}</small></h3><button onClick={fechar}>Fechar</button></div>
        <div className="cat-lista">
          {passo === 'Conceito' && <>
            <label className="campo">Nome do agente<input autoFocus value={a.nome} onChange={e => set({ nome: e.target.value })} /></label>
            <label className="campo">Jogador<input value={a.jogador} onChange={e => set({ jogador: e.target.value })} /></label>
            <label className="campo">Conceito / quem é o agente<textarea value={a.descricao.personalidade} onChange={e => set({ descricao: { ...a.descricao, personalidade: e.target.value } })} /></label>
          </>}
          {passo === 'NEX' && <>
            <p className="legenda">Com qual NEX o agente começa? Pergunte ao mestre — campanhas novas costumam começar em <b>5%</b>. Quanto maior o NEX, mais escolhas vêm a seguir.</p>
            <select value={nex} onChange={e => set({ nex: +e.target.value })}>{NEX_VALORES.map(n => <option key={n} value={n}>{n}%</option>)}</select>
            <h4 className="sub">O que o agente ganha até NEX {nex}%</h4>
            <ul className="progressao">{dc.progressao.filter(x => x.nex <= nex).map(x => <li key={x.nex} className="ok"><b>{x.nex}%</b> {x.texto}</li>)}</ul>
            <small className="legenda">(Mostrando a classe {c.nome}; você escolhe a classe mais adiante e a lista muda.)</small>
          </>}
          {passo === 'Atributos' && <>
            <p className="legenda">Todos começam em 1. Você tem <b>4 pontos</b> para distribuir (máximo 3 na criação) e pode reduzir <b>um</b> atributo para 0 para ganhar 1 ponto extra.{nex >= 20 && ' Os aumentos de NEX 20%+ vêm depois, no passo Evolução.'}</p>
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
          {passo === 'Origem' && <div className="escolhas">{ORIGENS.map(x => (
            <div key={x.nome} className={`escolha ${a.origem === x.nome ? 'sel' : ''}`} onClick={() => set({ origem: x.nome })}>
              <b>{x.nome}</b><small>{x.pericias.join(', ') || 'duas perícias à escolha'}</small><small><i>{x.poder}</i>: {PODERES_ORIGEM[x.nome]?.texto.slice(0, 140)}…</small>
            </div>))}</div>}
          {passo === 'Origem' && a.origem === 'Cultista Arrependido' && <div className="marco"><b>Traços do Outro Lado: escolha um poder paranormal</b>
            <small className="legenda">Em troca, você começa com metade da Sanidade inicial da classe.</small>
            <select value={poderOrigem} onChange={e => setPoderOrigem(e.target.value)}><option value="">— poder paranormal —</option>
              {PODERES_PARANORMAIS.map(x => <option key={x.nome} value={x.nome}>{x.elemento} · {x.nome}{x.prereq ? ` (pré: ${x.prereq})` : ''}</option>)}</select>
            {poderOrigem && <small className="legenda">{PODERES_PARANORMAIS.find(x => x.nome === poderOrigem)?.texto}</small>}</div>}
          {passo === 'Classe' && <div className="escolhas">{(Object.keys(CLASSES) as ClasseId[]).map(k => { const x = CLASSES[k]; return (
            <div key={k} className={`escolha ${a.classe === k ? 'sel' : ''}`} onClick={() => { set({ classe: k }); setTrilha(''); setPoderes({}); setVersatil(null); setGrausM({}); setRituais([]); setPerito([]); }}>
              <b>{x.nome}</b><small>PV {x.pv}+VIG (+{x.pvNex}+VIG por NEX) · PE {x.pe}+PRE · SAN {x.san}</small><small>Perícias: {x.pericias} + {x.extras} + INT</small>
              <small>Trilhas: {DADOS_CLASSES[k].trilhas.map(t => t.nome).join(', ')}</small>
            </div>); })}</div>}
          {passo === 'Perícias' && <>
            {a.classe === 'combatente' && <div className="linha">
              <select value={escolha.ataque} onChange={e => setEscolha({ ...escolha, ataque: e.target.value })}><option>Luta</option><option>Pontaria</option></select>
              <select value={escolha.resist} onChange={e => setEscolha({ ...escolha, resist: e.target.value })}><option>Fortitude</option><option>Reflexos</option></select>
            </div>}
            {fixas.some(x => o.pericias.includes(x)) && <p className="estouro">Sua origem já treina {fixas.filter(x => o.pericias.includes(x)).join(' e ')}. Se puder, escolha a outra opção acima para não desperdiçar (o livro não dá perícia extra por repetição).</p>}
            <p className="legenda">Já treinadas (origem e classe): <b>{auto.join(', ') || '—'}</b>{!o.pericias.length && ' · sua origem dá duas à escolha do mestre: marque-as abaixo também'}</p>
            <p>Escolha mais <b>{maxExtras - extras.length}</b> de {maxExtras}:</p>
            <div className="escolhas pericias-g">{PERICIAS.filter(x => !auto.includes(x.nome)).map(x => {
              const on = extras.includes(x.nome);
              return <label key={x.nome} className={`escolha mini-e ${on ? 'sel' : ''}`}><input type="checkbox" checked={on} disabled={!on && extras.length >= maxExtras}
                onChange={() => setExtras(on ? extras.filter(n => n !== x.nome) : [...extras, x.nome])} /> {x.nome} <small>({x.atr})</small></label>;
            })}</div>
            {a.classe === 'especialista' && <>
              <h4 className="sub">Perito (NEX 5%) — 2 perícias treinadas, exceto Luta e Pontaria</h4>
              <div className="escolhas pericias-g">{[...auto, ...extras].filter(x => x !== 'Luta' && x !== 'Pontaria').map(x => { const on = perito.includes(x);
                return <label key={x} className={`escolha mini-e ${on ? 'sel' : ''}`}><input type="checkbox" checked={on} disabled={!on && perito.length >= 2}
                  onChange={() => setPerito(on ? perito.filter(y => y !== x) : [...perito, x])} /> {x}</label>; })}</div>
            </>}
          </>}
          {passo === 'Evolução' && <>
            <p className="legenda">Cada aumento de NEX até {nex}% traz algo. Escolha em ordem: o que você escolhe num NEX vale para os seguintes (por exemplo, um atributo maior libera pré-requisitos).</p>
            {pend.length > 0 && <p className="estouro">Falta escolher: {pend.join(' · ')}</p>}
            {marcos.map(cartaoMarco)}
          </>}
          {passo === 'Rituais' && <>
            <p className="legenda">Ocultista: 3 rituais de 1º círculo na criação e mais 1 a cada NEX acima de 5%. Com NEX {nex}% você conjura até o <b>{circuloMaxPorNex(nex)}º círculo</b>. Escolha <b>{qtdRituais}</b> rituais ({rituais.length} escolhidos).</p>
            <input placeholder="Buscar ritual…" value={buscaRit} onChange={e => setBuscaRit(e.target.value)} />
            <div className="escolhas pericias-g">{ritDisp.map(r => { const on = rituais.includes(r.nome);
              const lim1 = !on && r.circulo > 1 && rituais.filter(x => (RITUAIS.find(y => y.nome === x)?.circulo ?? 1) > 1).length >= qtdRituais - 3;
              return <label key={r.nome} className={`escolha mini-e ${on ? 'sel' : ''}`} title={r.descricao}><input type="checkbox" checked={on} disabled={!on && (rituais.length >= qtdRituais || lim1)}
                onChange={() => setRituais(on ? rituais.filter(y => y !== r.nome) : [...rituais, r.nome])} /> <span><b>{r.nome}</b><small>{r.elementos.join('/')} · {r.circulo}º</small></span></label>; })}</div>
            <small className="legenda">Os 3 rituais iniciais são de 1º círculo; os demais podem ser de qualquer círculo que você já conjura.</small>
          </>}
          {passo === 'Resumo' && (() => { const dd = derivados(final); return <div>
            <h3>{final.nome} — {c.nome} {final.origem} · NEX {nex}%{final.trilha && ` · ${final.trilha}`}</h3>
            <p>{ATRIBUTOS.map(x => `${x.id} ${final.atributos[x.id]}`).join(' · ')}</p>
            <p>PV {dd.pvMax} · PE {dd.peMax} (limite {dd.pePorRodada}/rodada) · SAN {dd.sanMax}{final.transcender ? ` (−${final.transcender * c.sanNex} por Transcender)` : ''} · Defesa {dd.defesa}</p>
            <p>Perícias: {Object.entries(final.graus).map(([k, g]) => `${k}${g === 2 ? ' (veterano)' : g === 3 ? ' (expert)' : ''}`).join(', ')}</p>
            {final.habilidades.length > 0 && <p>Poderes e rituais: {final.habilidades.map(h => h.nome).join(', ')}</p>}
            {final.afinidade && <p>Afinidade: {final.afinidade}</p>}
            {pend.length > 0 && <p className="estouro">Ainda falta: {pend.join(' · ')}. Dá para criar assim e completar depois na ficha.</p>}
            <p className="legenda">Equipamento inicial: use o Catálogo de equipamento na ficha (limites pela patente).</p>
          </div>; })()}
        </div>
        <div className="linha guiado-nav">
          <button disabled={p === 0} onClick={() => setP(p - 1)}>← Voltar</button>
          {p < passos.length - 1 ? <button disabled={!podeSeguir} onClick={() => setP(p + 1)}>Próximo →</button>
            : <button className="principal" onClick={() => criar(final)}>Criar agente</button>}
        </div>
      </div>
    </div>
  );
}

/** Subir NEX guiado: mostra o que o novo NEX dá e aplica as escolhas na ficha. */
export function SubirNex({ ag, fechar, aplicar }: { ag: Agente; fechar: () => void; aplicar: (a: Agente, resumo: string) => void }) {
  const nx = NEX_VALORES[NEX_VALORES.indexOf(ag.nex) + 1];
  const dc = DADOS_CLASSES[ag.classe];
  const c = CLASSES[ag.classe];
  const [trilha, setTrilha] = useState(ag.trilha);
  const [poder, setPoder] = useState<EscolhaPoder>({ nome: '' });
  const [versatil, setVersatil] = useState<Versatil | null>(null);
  const [atr, setAtr] = useState<Atributo | ''>('');
  const [graus, setGraus] = useState<string[]>([]);
  const [afinidade, setAfinidade] = useState(ag.afinidade ?? '');
  const [ritual, setRitual] = useState('');
  const temNomes = new Set(ag.habilidades.map(h => h.nome.replace(/ \(.*\)$/, '')));
  const qGrau = GRAU_BASE[ag.classe] + ag.atributos.INT;
  const prog = dc.progressao.find(x => x.nex === nx)?.texto;
  const nivelTrilha = dc.trilhas.find(t => t.nome === trilha)?.niveis.find(x => x.nex === nx);

  const pend: string[] = [];
  if (nx === 10 && !trilha) pend.push('trilha');
  const poderOk = (e: EscolhaPoder) => e.nome && (e.nome !== 'Transcender' || e.paranormal) && (e.nome !== 'Treinamento em Perícia' || (e.pericias?.filter(Boolean).length ?? 0) >= 2);
  if (NEX_PODER.includes(nx) && !poderOk(poder)) pend.push('poder');
  if (NEX_ATRIBUTO.includes(nx) && !atr) pend.push('atributo');
  if (NEX_GRAU.includes(nx) && graus.length < qGrau) pend.push(`grau (${graus.length}/${qGrau})`);
  if (nx === 50 && !(versatil && (versatil.tipo === 'trilha' ? versatil.trilha : poderOk(versatil.poder)))) pend.push('versatilidade');
  if (ag.classe === 'ocultista' && !ritual) pend.push('ritual');

  const seletor = (e: EscolhaPoder, mudar: (e: EscolhaPoder) => void) => {
    const pc = dc.poderes.find(x => x.nome === e.nome);
    return <>
      <select value={e.nome} onChange={ev => mudar({ nome: ev.target.value })}>
        <option value="">— escolha um poder —</option>
        {dc.poderes.map(x => { const ok = prereqOk(x.prereq, ag.atributos, nx, ag.graus); const rep = temNomes.has(x.nome) && !ESPECIAIS.includes(x.nome);
          return <option key={x.nome} value={x.nome} disabled={rep}>{x.nome}{x.prereq ? ` (pré: ${x.prereq})` : ''}{!ok ? ' — falta pré-requisito' : ''}{rep ? ' — já tem' : ''}</option>; })}
      </select>
      {pc && <small className="legenda">{pc.texto}</small>}
      {e.nome === 'Transcender' && <>
        <small className="legenda">Você não ganha SAN neste aumento de NEX.</small>
        <select value={e.paranormal ?? ''} onChange={ev => mudar({ ...e, paranormal: ev.target.value })}>
          <option value="">— poder paranormal —</option>
          {PODERES_PARANORMAIS.map(x => <option key={x.nome} value={x.nome}>{x.elemento} · {x.nome}{x.prereq ? ` (pré: ${x.prereq})` : ''}</option>)}
        </select>
        {e.paranormal && <small className="legenda">{PODERES_PARANORMAIS.find(x => x.nome === e.paranormal)?.texto}</small>}
      </>}
      {e.nome === 'Treinamento em Perícia' && <div className="linha">{[0, 1].map(i => <select key={i} value={e.pericias?.[i] ?? ''} onChange={ev => { const ps = [...(e.pericias ?? [])]; ps[i] = ev.target.value; mudar({ ...e, pericias: ps }); }}>
        <option value="">— perícia —</option>
        {PERICIAS.filter(x => { const g = ag.graus[x.nome] ?? 0; return (g === 0 || (g === 1 && nx >= 35) || (g === 2 && nx >= 70)) && x.nome !== e.pericias?.[1 - i]; })
          .map(x => <option key={x.nome}>{x.nome}{(ag.graus[x.nome] ?? 0) === 1 ? ' → veterano' : (ag.graus[x.nome] ?? 0) === 2 ? ' → expert' : ''}</option>)}
      </select>)}</div>}
    </>;
  };

  const confirmar = () => {
    const a: Agente = structuredClone(ag);
    const ganhos: string[] = [];
    let transc = 0;
    const addPoder = (e: EscolhaPoder, origem: string) => {
      if (e.nome === 'Transcender' && e.paranormal) { transc++; const pp = PODERES_PARANORMAIS.find(x => x.nome === e.paranormal);
        a.habilidades.push({ nome: e.paranormal, tipo: 'Poder', elemento: pp?.elemento === 'Geral' || !pp ? 'Medo' : pp.elemento, circulo: 1, custo: '', pagina: '114', descricao: `Poder paranormal (Transcender, ${origem}). ${pp?.texto ?? ''}${pp?.afinidade ? `\nAfinidade: ${pp.afinidade}` : ''}` });
        ganhos.push(`${e.paranormal} (Transcender)`); }
      else if (e.nome === 'Treinamento em Perícia') { for (const p of e.pericias ?? []) if (p) a.graus[p] = Math.min(3, (a.graus[p] ?? 0) + 1); ganhos.push(`Treinamento em Perícia (${e.pericias?.join(', ')})`); }
      else if (e.nome) { const pc = dc.poderes.find(x => x.nome === e.nome);
        a.habilidades.push({ nome: e.nome, tipo: 'Poder', elemento: 'Sangue', circulo: 1, custo: '', pagina: '', descricao: `Poder de classe (${origem}). ${pc?.texto ?? ''}` }); ganhos.push(e.nome); }
    };
    if (nx === 10 && trilha) { a.trilha = trilha; ganhos.push(`trilha ${trilha}`); }
    if (NEX_PODER.includes(nx)) addPoder(poder, `NEX ${nx}%`);
    if (NEX_ATRIBUTO.includes(nx) && atr) { a.atributos[atr] = Math.min(5, a.atributos[atr] + 1); ganhos.push(`+1 ${atr}`); }
    if (NEX_GRAU.includes(nx)) { for (const p of graus) a.graus[p] = Math.min(3, (a.graus[p] ?? 1) + 1); if (graus.length) ganhos.push(`grau em ${graus.join(', ')}`); }
    if (nx === 50 && versatil) {
      if (versatil.tipo === 'poder') addPoder(versatil.poder, 'Versatilidade');
      else { const t = dc.trilhas.find(x => x.nome === versatil.trilha); const n0 = t?.niveis[0];
        if (n0) { a.habilidades.push({ nome: n0.nome, tipo: 'Habilidade', elemento: 'Sangue', circulo: 1, custo: '', pagina: '', descricao: `Versatilidade: 1º poder da trilha ${t!.nome}. ${n0.texto}` }); ganhos.push(n0.nome); } }
      if (afinidade) { a.afinidade = afinidade; ganhos.push(`afinidade ${afinidade}`); }
    }
    if (ritual) { const r = RITUAIS.find(x => x.nome === ritual)!; a.habilidades.push({ nome: r.nome, tipo: 'Ritual', elemento: r.elementos[0], circulo: r.circulo, custo: `${CUSTO_CIRCULO[r.circulo]} PE`, pagina: '', descricao: '', ritual: r.nome }); ganhos.push(`ritual ${r.nome}`); }
    if (nivelTrilha && nx !== 10) ganhos.push(nivelTrilha.nome);
    a.transcender = (a.transcender ?? 0) + transc;
    a.nex = nx;
    const d0 = derivados(ag), d1 = derivados(a);
    a.atual = { pv: ag.atual.pv + d1.pvMax - d0.pvMax, pe: ag.atual.pe + d1.peMax - d0.peMax, san: ag.atual.san + d1.sanMax - d0.sanMax };
    aplicar(a, `+${d1.pvMax - d0.pvMax} PV, +${d1.peMax - d0.peMax} PE, +${d1.sanMax - d0.sanMax} SAN${ganhos.length ? ' · ' + ganhos.join(' · ') : ''}`);
  };

  const ritDisp = RITUAIS.filter(r => r.circulo <= circuloMaxPorNex(nx) && !temNomes.has(r.nome)).sort((x, y) => x.circulo - y.circulo || x.nome.localeCompare(y.nome));

  return (
    <div className="modal" onClick={fechar}>
      <div className="catalogo guiado" onClick={e => e.stopPropagation()}>
        <div className="cat-topo"><h3>Subir para NEX {nx}% <small>{prog}</small></h3><button onClick={fechar}>Cancelar</button></div>
        <div className="cat-lista">
          {nx === 10 && <div className="marco"><b>Escolha sua trilha</b>
            <select value={trilha} onChange={e => setTrilha(e.target.value)}><option value="">— trilha —</option>{dc.trilhas.map(t => <option key={t.nome}>{t.nome}</option>)}</select>
            {trilha && <small className="legenda">{dc.trilhas.find(t => t.nome === trilha)?.niveis[0]?.nome}: {dc.trilhas.find(t => t.nome === trilha)?.niveis[0]?.texto}</small>}</div>}
          {nivelTrilha && nx !== 10 && <div className="marco"><b>Trilha {trilha}: {nivelTrilha.nome}</b> <small className="legenda">(automático)</small><small className="legenda">{nivelTrilha.texto}</small></div>}
          {NEX_PODER.includes(nx) && <div className="marco"><b>Poder de {c.nome.toLowerCase()}</b>{seletor(poder, setPoder)}</div>}
          {NEX_ATRIBUTO.includes(nx) && <div className="marco"><b>Aumento de atributo (+1, máx. 5)</b>
            <div className="linha">{ATRIBUTOS.map(({ id }) => <button key={id} className={atr === id ? 'ativa' : ''} disabled={ag.atributos[id] >= 5} onClick={() => setAtr(id)}>{id} {ag.atributos[id]}→{ag.atributos[id] + 1}</button>)}</div></div>}
          {NEX_GRAU.includes(nx) && <div className="marco"><b>Grau de treinamento: escolha {qGrau} perícias ({GRAU_BASE[ag.classe]} + INT)</b>
            <div className="escolhas pericias-g">{PERICIAS.filter(x => (ag.graus[x.nome] ?? 0) === 1 || ((ag.graus[x.nome] ?? 0) === 2 && nx >= 70)).map(x => { const on = graus.includes(x.nome);
              return <label key={x.nome} className={`escolha mini-e ${on ? 'sel' : ''}`}><input type="checkbox" checked={on} disabled={!on && graus.length >= qGrau}
                onChange={() => setGraus(on ? graus.filter(y => y !== x.nome) : [...graus, x.nome])} /> {x.nome} <small>{ag.graus[x.nome] === 1 ? '→ veterano' : '→ expert'}</small></label>; })}</div></div>}
          {nx === 50 && <div className="marco"><b>Versatilidade</b>
            <div className="linha"><button className={versatil?.tipo === 'poder' ? 'ativa' : ''} onClick={() => setVersatil({ tipo: 'poder', poder: { nome: '' } })}>Poder de {c.nome.toLowerCase()}</button>
              <button className={versatil?.tipo === 'trilha' ? 'ativa' : ''} onClick={() => setVersatil({ tipo: 'trilha', trilha: '' })}>1º poder de outra trilha</button></div>
            {versatil?.tipo === 'poder' && seletor(versatil.poder, e => setVersatil({ tipo: 'poder', poder: e }))}
            {versatil?.tipo === 'trilha' && <select value={versatil.trilha} onChange={e => setVersatil({ tipo: 'trilha', trilha: e.target.value })}>
              <option value="">— trilha —</option>{dc.trilhas.filter(t => t.nome !== trilha).map(t => <option key={t.nome} value={t.nome}>{t.nome}: {t.niveis[0].nome}</option>)}</select>}
            <b>Afinidade elemental</b>
            <select value={afinidade} onChange={e => setAfinidade(e.target.value)}><option value="">— elemento —</option>{ELEMENTOS.filter(x => x !== 'Medo').map(x => <option key={x}>{x}</option>)}</select></div>}
          {ag.classe === 'ocultista' && <div className="marco"><b>Novo ritual</b> <small className="legenda">até o {circuloMaxPorNex(nx)}º círculo{[25, 55, 85].includes(nx) ? ' (círculo novo liberado!)' : ''}</small>
            <select value={ritual} onChange={e => setRitual(e.target.value)}><option value="">— ritual —</option>{ritDisp.map(r => <option key={r.nome} value={r.nome}>{r.circulo}º · {r.nome} ({r.elementos.join('/')})</option>)}</select>
            {ritual && <small className="legenda">{RITUAIS.find(r => r.nome === ritual)?.descricao}</small>}</div>}
          {!pend.length && !NEX_PODER.includes(nx) && !NEX_ATRIBUTO.includes(nx) && !NEX_GRAU.includes(nx) && nx !== 10 && ag.classe !== 'ocultista' && <p className="legenda">Este NEX não pede escolhas: só aumenta PV, PE e SAN{prog ? ` e traz: ${prog}` : ''}.</p>}
          {pend.length > 0 && <p className="estouro">Falta escolher: {pend.join(' · ')}</p>}
        </div>
        <div className="linha guiado-nav">
          <button onClick={fechar}>Cancelar</button>
          <button className="principal" onClick={confirmar}>{pend.length ? 'Subir mesmo assim' : `Subir para NEX ${nx}%`}</button>
        </div>
      </div>
    </div>
  );
}
