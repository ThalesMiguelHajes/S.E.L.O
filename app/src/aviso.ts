// Avisos curtos na página (substituem alert()).
export type TipoAviso = 'ok' | 'erro' | 'info' | 'rolagem';
export function aviso(texto: string, tipo: TipoAviso = 'info', extra?: { total?: number; detalhe?: string; critico?: boolean }) {
  window.dispatchEvent(new CustomEvent('cris-aviso', { detail: { texto, tipo, ...extra } }));
}
