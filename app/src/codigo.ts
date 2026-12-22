// Transforma fichas num código de texto (compactado) e de volta.
import type { Agente } from './rules';

const PREFIXO = 'SELO1:';
/** Códigos gerados antes da troca de nome continuam valendo. */
const PREFIXOS_ACEITOS = [PREFIXO, 'CRIS1:'];

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream) {
  const out = new Blob([bytes as BlobPart]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

export async function gerarCodigo(agentes: Agente[]): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(agentes));
  const comp = await pipe(json, new CompressionStream('deflate'));
  let bin = '';
  comp.forEach(b => (bin += String.fromCharCode(b)));
  return PREFIXO + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function lerCodigo(codigo: string): Promise<Agente[]> {
  const limpo = codigo.trim().replace(/\s/g, '');
  const pre = PREFIXOS_ACEITOS.find(p => limpo.startsWith(p));
  if (!pre) throw new Error('Código inválido');
  const b64 = limpo.slice(pre.length).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  const json = new TextDecoder().decode(await pipe(bytes, new DecompressionStream('deflate')));
  const dados = JSON.parse(json);
  return Array.isArray(dados) ? dados : [dados];
}
