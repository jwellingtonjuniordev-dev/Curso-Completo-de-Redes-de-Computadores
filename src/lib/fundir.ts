// Modelo do progresso de estudo e fusão entre dispositivos (sem dependências do browser).

export interface EstadoCartao {
  s: boolean; // sabe
  t: number; // momento da última marcação (ms)
}

export interface Progresso {
  v: 2;
  cartoes: Record<string, EstadoCartao>;
  exercicios: Record<string, number>; // melhor resultado por conjunto
  t: number;
}

export const progressoVazio = (): Progresso => ({ v: 2, cartoes: {}, exercicios: {}, t: 0 });

// Cartões: ganha a marcação mais recente. Exercícios: ganha o melhor resultado.
export function fundir(a: Progresso, b: Progresso): Progresso {
  const cartoes: Record<string, EstadoCartao> = { ...a.cartoes };
  for (const [id, c] of Object.entries(b.cartoes)) {
    if (!cartoes[id] || c.t > cartoes[id].t) cartoes[id] = c;
  }
  const exercicios: Record<string, number> = { ...a.exercicios };
  for (const [id, n] of Object.entries(b.exercicios)) {
    exercicios[id] = Math.max(exercicios[id] ?? 0, n);
  }
  return { v: 2, cartoes, exercicios, t: Math.max(a.t, b.t) };
}

const ID = /^[a-z0-9-]{1,40}$/;

// Aceita só dados com a forma esperada (vindos de outro dispositivo, de um código ou do servidor).
export function sanear(bruto: unknown): Progresso {
  const p = progressoVazio();
  if (!bruto || typeof bruto !== "object") return p;
  const o = bruto as Record<string, unknown>;
  if (o.cartoes && typeof o.cartoes === "object") {
    for (const [id, c] of Object.entries(o.cartoes as Record<string, unknown>).slice(0, 2000)) {
      const cc = c as Record<string, unknown> | null;
      if (ID.test(id) && cc && typeof cc.s === "boolean" && typeof cc.t === "number" && Number.isFinite(cc.t)) {
        p.cartoes[id] = { s: cc.s, t: cc.t };
      }
    }
  }
  if (o.exercicios && typeof o.exercicios === "object") {
    for (const [id, n] of Object.entries(o.exercicios as Record<string, unknown>).slice(0, 500)) {
      if (ID.test(id) && typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= 100) p.exercicios[id] = n;
    }
  }
  if (typeof o.t === "number" && Number.isFinite(o.t)) p.t = o.t;
  return p;
}
