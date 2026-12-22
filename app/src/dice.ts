export interface Rolagem {
  id: string; quem: string; titulo: string; detalhe: string; total: number; hora: number;
  critico?: boolean;
}

const d = (f: number) => Math.floor(Math.random() * f) + 1;

/** Teste de atributo/perícia: rola N d20 (N = atributo) e fica com o maior; com 0, rola 2 e fica com o menor. */
export function teste(atributo: number, bonus: number) {
  const n = atributo <= 0 ? 2 - atributo : atributo;
  const dados = Array.from({ length: n }, () => d(20));
  const escolhido = atributo <= 0 ? Math.min(...dados) : Math.max(...dados);
  return { dados, escolhido, total: escolhido + bonus, critico: escolhido === 20 };
}

/** Expressão livre: "2d6+3", "1d20+1d8-2". */
export function rolarExpr(expr: string) {
  const partes = expr.replace(/\s/g, '').match(/[+-]?[^+-]+/g) ?? [];
  let total = 0;
  const desc: string[] = [];
  for (const p of partes) {
    const sinal = p.startsWith('-') ? -1 : 1;
    const t = p.replace(/^[+-]/, '');
    const m = t.match(/^(\d*)d(\d+)$/i);
    if (m) {
      const qtd = Number(m[1] || 1), faces = Number(m[2]);
      const rs = Array.from({ length: Math.min(qtd, 100) }, () => d(faces));
      total += sinal * rs.reduce((a, b) => a + b, 0);
      desc.push(`${sinal < 0 ? '-' : ''}${qtd}d${faces}[${rs.join(',')}]`);
    } else if (/^\d+$/.test(t)) {
      total += sinal * Number(t);
      desc.push(`${sinal < 0 ? '-' : '+'}${t}`);
    } else throw new Error(`Expressão inválida: ${p}`);
  }
  return { total, detalhe: desc.join(' ') };
}

/** Multiplica os dados de uma expressão (crítico): "1d8+3" x2 → "2d8+3". */
export function multiplicarDados(expr: string, mult: number) {
  return expr.replace(/(\d*)d(\d+)/gi, (_, q, f) => `${Number(q || 1) * mult}d${f}`);
}
