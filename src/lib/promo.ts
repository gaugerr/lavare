// Promoção do dia: lê a planilha publicada (CSV) e devolve a linha de hoje (fuso de Brasília, ativo = sim).
// Colunas: data (dd/mm/aaaa), ativo (sim/não), titulo, texto, foto (link do Drive, opcional), mensagem_personalizada_whats (mensagem do botão, opcional).

// Link "Publicar na web" da planilha (formato CSV). Vazio = nada aparece.
export const PROMO_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTo_RwG6RsDyy12Xfv_NR4sDt5qSTlDTCPX5trDlQxaVDFnlsQcs62ipUZBTN9LcFo1YwvfOJXE9pkA/pub?gid=0&single=true&output=csv'; // TODO: trocar pela planilha definitiva

export type PromoDia = { titulo: string; texto: string; foto: string; msg: string };

export const msgPromo = 'Olá! Quero aproveitar a promoção do dia';

function csv(t: string): string[][] {
  const rows: string[][] = []; let row: string[] = []; let f = ''; let q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}

export async function promoDeHoje(src: string): Promise<PromoDia | null> {
  const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date()); // AAAA-MM-DD
  const [cab, ...linhas] = csv(await (await fetch(src)).text());
  const k = cab.map((c) => c.trim());
  const r = linhas.map((l) => Object.fromEntries(k.map((c, i) => [c, (l[i] ?? '').trim()])))
    .find((x) => x.data.replace(/^(\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1') === hoje && x.ativo.toLowerCase() === 'sim'); // data: dd/mm/aaaa (planilha) ou AAAA-MM-DD
  if (!r) return null;
  // Foto: link de compartilhamento do Drive ("qualquer pessoa com o link"); vira a imagem pelo ID do arquivo.
  const id = r.foto.match(/(?:\/d\/|[?&]id=)([\w-]{20,})/)?.[1];
  // Mensagem do botão: a da planilha (coluna mensagem_personalizada_whats); vazia = mensagem padrão.
  return { titulo: r.titulo, texto: r.texto, msg: r.mensagem_personalizada_whats || msgPromo, foto: id ? `https://lh3.googleusercontent.com/d/${id}=w1200` : '' }; // =w1200: redimensiona (endereço não documentado, pode mudar)
}
