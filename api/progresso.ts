// Sincronização do progresso entre dispositivos.
// POST { codigo, progresso } → funde com o que está guardado e devolve o resultado.
// Armazenamento: Upstash Redis ligado ao projeto no Vercel (Storage → Upstash Redis).
// A lógica de fusão é uma cópia de src/lib/fundir.ts: as funções do Vercel são empacotadas à parte.
// Se mudares uma, muda a outra.
export interface EstadoCartao {
  s: boolean; // sabe
  t: number; // momento da última marcação (ms)
}

export interface RespostaTentativa {
  c: boolean; // certa
  m: number; // módulo da pergunta
}

export interface Tentativa {
  tipo: "treino" | "aleatorio";
  ref: string; // conjunto ou módulo do teste aleatório
  titulo: string;
  total: number;
  t0: number; // início
  t: number; // última resposta
  r: Record<string, RespostaTentativa>; // por id de pergunta
}

export interface Progresso {
  v: 3;
  cartoes: Record<string, EstadoCartao>;
  exercicios: Record<string, number>; // melhor resultado por conjunto
  tentativas: Record<string, Tentativa>; // por id de tentativa
  t: number;
}

export const progressoVazio = (): Progresso => ({ v: 3, cartoes: {}, exercicios: {}, tentativas: {}, t: 0 });

const MAX_TENTATIVAS = 400;

// Cartões: ganha a marcação mais recente. Exercícios: ganha o melhor resultado.
// Tentativas: junta-se tudo; se a mesma tentativa existir nos dois lados, fica a que tem mais respostas.
export function fundir(a: Progresso, b: Progresso): Progresso {
  const cartoes: Record<string, EstadoCartao> = { ...a.cartoes };
  for (const [id, c] of Object.entries(b.cartoes)) {
    if (!cartoes[id] || c.t > cartoes[id].t) cartoes[id] = c;
  }
  const exercicios: Record<string, number> = { ...a.exercicios };
  for (const [id, n] of Object.entries(b.exercicios)) {
    exercicios[id] = Math.max(exercicios[id] ?? 0, n);
  }
  let tentativas: Record<string, Tentativa> = { ...a.tentativas };
  for (const [id, x] of Object.entries(b.tentativas)) {
    const y = tentativas[id];
    if (!y || Object.keys(x.r).length > Object.keys(y.r).length || (Object.keys(x.r).length === Object.keys(y.r).length && x.t > y.t)) {
      tentativas[id] = x;
    }
  }
  const ids = Object.keys(tentativas);
  if (ids.length > MAX_TENTATIVAS) {
    const manter = ids.sort((p, q) => tentativas[q].t - tentativas[p].t).slice(0, MAX_TENTATIVAS);
    tentativas = Object.fromEntries(manter.map((id) => [id, tentativas[id]]));
  }
  return { v: 3, cartoes, exercicios, tentativas, t: Math.max(a.t, b.t) };
}

const ID = /^[a-z0-9-]{1,40}$/;
const num = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);

// Aceita só dados com a forma esperada (vindos de outro dispositivo, de um código ou do servidor).
export function sanear(bruto: unknown): Progresso {
  const p = progressoVazio();
  if (!bruto || typeof bruto !== "object") return p;
  const o = bruto as Record<string, unknown>;
  if (o.cartoes && typeof o.cartoes === "object") {
    for (const [id, c] of Object.entries(o.cartoes as Record<string, unknown>).slice(0, 2000)) {
      const cc = c as Record<string, unknown> | null;
      if (ID.test(id) && cc && typeof cc.s === "boolean" && num(cc.t)) p.cartoes[id] = { s: cc.s, t: cc.t };
    }
  }
  if (o.exercicios && typeof o.exercicios === "object") {
    for (const [id, n] of Object.entries(o.exercicios as Record<string, unknown>).slice(0, 500)) {
      if (ID.test(id) && num(n) && Number.isInteger(n) && n >= 0 && n <= 100) p.exercicios[id] = n;
    }
  }
  if (o.tentativas && typeof o.tentativas === "object") {
    for (const [id, x] of Object.entries(o.tentativas as Record<string, unknown>).slice(0, MAX_TENTATIVAS * 2)) {
      const tt = x as Record<string, unknown> | null;
      if (!ID.test(id) || !tt || (tt.tipo !== "treino" && tt.tipo !== "aleatorio")) continue;
      if (typeof tt.ref !== "string" || !ID.test(tt.ref) || typeof tt.titulo !== "string" || tt.titulo.length > 80) continue;
      if (!num(tt.total) || tt.total < 1 || tt.total > 100 || !num(tt.t0) || !num(tt.t)) continue;
      const r: Record<string, RespostaTentativa> = {};
      if (tt.r && typeof tt.r === "object") {
        for (const [qid, v] of Object.entries(tt.r as Record<string, unknown>).slice(0, 100)) {
          const vv = v as Record<string, unknown> | null;
          if (ID.test(qid) && vv && typeof vv.c === "boolean" && num(vv.m) && vv.m >= 0 && vv.m <= 16) r[qid] = { c: vv.c, m: vv.m };
        }
      }
      p.tentativas[id] = { tipo: tt.tipo, ref: tt.ref, titulo: tt.titulo, total: tt.total, t0: tt.t0, t: tt.t, r };
    }
  }
  if (num(o.t)) p.t = o.t;
  return p;
}

const CODIGO = /^[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}$/;
const UM_ANO = 60 * 60 * 24 * 365;

function credenciais() {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

async function redis(cmd: (string | number)[]) {
  const c = credenciais()!;
  const r = await fetch(c.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  if (!r.ok) throw new Error(`Redis ${r.status}`);
  return (await r.json()) as { result: unknown };
}

const json = (dados: unknown, status = 200) =>
  Response.json(dados, { status, headers: { "Cache-Control": "no-store" } });

export function GET() {
  return json({ disponivel: credenciais() !== null });
}

export async function POST(request: Request) {
  if (!credenciais()) return json({ erro: "sem-armazenamento" }, 503);

  const texto = await request.text();
  if (texto.length > 600_000) return json({ erro: "demasiado-grande" }, 413);

  let corpo: { codigo?: unknown; progresso?: unknown };
  try {
    corpo = JSON.parse(texto);
  } catch {
    return json({ erro: "json-invalido" }, 400);
  }
  if (typeof corpo.codigo !== "string" || !CODIGO.test(corpo.codigo)) return json({ erro: "codigo-invalido" }, 400);

  const chave = `redes:progresso:${corpo.codigo}`;
  try {
    const atual = await redis(["GET", chave]);
    const guardado: Progresso = typeof atual.result === "string" ? sanear(JSON.parse(atual.result)) : progressoVazio();
    const fundido = fundir(guardado, sanear(corpo.progresso));
    await redis(["SET", chave, JSON.stringify(fundido), "EX", UM_ANO]);
    return json({ progresso: fundido });
  } catch {
    return json({ erro: "armazenamento-falhou" }, 502);
  }
}
