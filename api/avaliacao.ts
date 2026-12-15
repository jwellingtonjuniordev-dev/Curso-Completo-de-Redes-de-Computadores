// Avaliações oficiais feitas no site.
// As soluções (gabarito) estão só no servidor (Upstash Redis), nunca no código público:
// a correção é feita aqui e só é devolvida depois de o aluno submeter.
//
// GET  ?codigo=...&ids=a,b       → que avaliações estão ativas e os resultados já feitos por este código
// POST { acao: "submeter", codigo, id, respostas: { pergunta: índice da opção } }
// POST { acao: "configurar", id, gabarito }   → grava o gabarito de uma avaliação nova (só se ainda não existir)

const CODIGO = /^[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}$/;
const ID = /^[a-z0-9-]{1,40}$/;
const UM_ANO = 60 * 60 * 24 * 365;
const CINCO_ANOS = UM_ANO * 5;

interface Gabarito {
  perguntas: Record<string, { correta: number; explicacao: string }>;
}

interface Resultado {
  respostas: Record<string, number>;
  certas: number;
  total: number;
  t: number;
}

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

async function lerJson<T>(chave: string): Promise<T | null> {
  const r = await redis(["GET", chave]);
  return typeof r.result === "string" ? (JSON.parse(r.result) as T) : null;
}

const json = (dados: unknown, status = 200) =>
  Response.json(dados, { status, headers: { "Cache-Control": "no-store" } });

const chaveGabarito = (id: string) => `redes:gabarito:${id}`;
const chaveResultado = (codigo: string, id: string) => `redes:avaliacao:${codigo}:${id}`;

function comCorrecao(r: Resultado, g: Gabarito) {
  return {
    ...r,
    correcao: Object.fromEntries(Object.entries(g.perguntas).map(([q, v]) => [q, v])),
  };
}

function gabaritoValido(g: unknown): g is Gabarito {
  if (!g || typeof g !== "object") return false;
  const p = (g as Gabarito).perguntas;
  if (!p || typeof p !== "object") return false;
  const entradas = Object.entries(p);
  return (
    entradas.length >= 1 &&
    entradas.length <= 30 &&
    entradas.every(
      ([q, v]) =>
        ID.test(q) &&
        v &&
        Number.isInteger(v.correta) &&
        v.correta >= 0 &&
        v.correta <= 5 &&
        typeof v.explicacao === "string" &&
        v.explicacao.length <= 1000,
    )
  );
}

export async function GET(request: Request) {
  if (!credenciais()) return json({ erro: "sem-armazenamento" }, 503);
  const url = new URL(request.url);
  const codigo = url.searchParams.get("codigo") ?? "";
  const ids = (url.searchParams.get("ids") ?? "").split(",").filter((i) => ID.test(i)).slice(0, 20);
  try {
    const ativas: Record<string, boolean> = {};
    const resultados: Record<string, unknown> = {};
    for (const id of ids) {
      const g = await lerJson<Gabarito>(chaveGabarito(id));
      ativas[id] = g !== null;
      if (g && CODIGO.test(codigo)) {
        const r = await lerJson<Resultado>(chaveResultado(codigo, id));
        if (r) resultados[id] = comCorrecao(r, g);
      }
    }
    return json({ ativas, resultados });
  } catch {
    return json({ erro: "armazenamento-falhou" }, 502);
  }
}

export async function POST(request: Request) {
  if (!credenciais()) return json({ erro: "sem-armazenamento" }, 503);
  const texto = await request.text();
  if (texto.length > 50_000) return json({ erro: "demasiado-grande" }, 413);
  let corpo: Record<string, unknown>;
  try {
    corpo = JSON.parse(texto);
  } catch {
    return json({ erro: "json-invalido" }, 400);
  }
  const id = corpo.id;
  if (typeof id !== "string" || !ID.test(id)) return json({ erro: "id-invalido" }, 400);

  try {
    if (corpo.acao === "configurar") {
      if (!gabaritoValido(corpo.gabarito)) return json({ erro: "gabarito-invalido" }, 400);
      const r = await redis(["SET", chaveGabarito(id), JSON.stringify(corpo.gabarito), "NX", "EX", CINCO_ANOS]);
      return r.result === "OK" ? json({ ok: true }) : json({ erro: "ja-configurada" }, 409);
    }

    if (corpo.acao === "submeter") {
      const codigo = corpo.codigo;
      if (typeof codigo !== "string" || !CODIGO.test(codigo)) return json({ erro: "codigo-invalido" }, 400);
      const g = await lerJson<Gabarito>(chaveGabarito(id));
      if (!g) return json({ erro: "avaliacao-inativa" }, 404);

      const existente = await lerJson<Resultado>(chaveResultado(codigo, id));
      if (existente) return json({ erro: "ja-submetida", resultado: comCorrecao(existente, g) }, 409);

      const respostas = corpo.respostas as Record<string, unknown> | undefined;
      const perguntas = Object.keys(g.perguntas);
      if (!respostas || typeof respostas !== "object") return json({ erro: "respostas-invalidas" }, 400);
      const limpas: Record<string, number> = {};
      for (const q of perguntas) {
        const v = respostas[q];
        if (!Number.isInteger(v) || (v as number) < 0 || (v as number) > 5) return json({ erro: "falta-responder", pergunta: q }, 400);
        limpas[q] = v as number;
      }
      const certas = perguntas.filter((q) => limpas[q] === g.perguntas[q].correta).length;
      const resultado: Resultado = { respostas: limpas, certas, total: perguntas.length, t: Date.now() };
      const gravado = await redis(["SET", chaveResultado(codigo, id), JSON.stringify(resultado), "NX", "EX", CINCO_ANOS]);
      if (gravado.result !== "OK") {
        const outro = await lerJson<Resultado>(chaveResultado(codigo, id));
        return json({ erro: "ja-submetida", resultado: outro ? comCorrecao(outro, g) : null }, 409);
      }
      return json({ resultado: comCorrecao(resultado, g) });
    }

    return json({ erro: "acao-invalida" }, 400);
  } catch {
    return json({ erro: "armazenamento-falhou" }, 502);
  }
}
