// Progresso de estudo: guardado no dispositivo e, se houver código de sincronização, na nuvem.
import { useSyncExternalStore } from "react";
import { fundir, progressoVazio, sanear, type Progresso, type Tentativa } from "./fundir";

const CHAVE = "redes:progresso-v2";
const CHAVE_CODIGO = "redes:codigo-sync";
// Chaves da versão anterior, migradas na primeira utilização
const ANTIGA_CARTOES = "redes:cartoes-sabidos";
const ANTIGA_EXERCICIOS = "redes:exercicios-melhor";

function ler<T>(chave: string): T | null {
  try {
    const b = localStorage.getItem(chave);
    return b ? (JSON.parse(b) as T) : null;
  } catch {
    return null;
  }
}
function escrever(chave: string, valor: unknown) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // armazenamento indisponível: continua só em memória
  }
}

function carregar(): Progresso {
  let p = sanear(ler<unknown>(CHAVE));
  // Migra (e junta) os dados da versão anterior do site, se ainda existirem.
  const antigosCartoes = ler<string[]>(ANTIGA_CARTOES);
  const antigosExercicios = ler<Record<string, number>>(ANTIGA_EXERCICIOS);
  if (antigosCartoes || antigosExercicios) {
    const antigo = progressoVazio();
    for (const id of Array.isArray(antigosCartoes) ? antigosCartoes : []) antigo.cartoes[id] = { s: true, t: 1 };
    p = fundir(p, sanear({ ...antigo, exercicios: antigosExercicios ?? {}, t: 1 }));
    escrever(CHAVE, p);
    try {
      localStorage.removeItem(ANTIGA_CARTOES);
      localStorage.removeItem(ANTIGA_EXERCICIOS);
    } catch {
      // ignorar
    }
  }
  return p;
}

/* ---------- Loja de progresso ---------- */

let progresso: Progresso = carregar();
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach((f) => f());
const subscrever = (f: () => void) => {
  ouvintes.add(f);
  return () => ouvintes.delete(f);
};

function definir(novo: Progresso, origem: "local" | "remoto") {
  progresso = novo;
  escrever(CHAVE, progresso);
  avisar();
  if (origem === "local") agendarSync();
}

export function useProgresso() {
  return useSyncExternalStore(subscrever, () => progresso);
}

export const cartoesSabidos = (p: Progresso) =>
  Object.entries(p.cartoes).filter(([, c]) => c.s).map(([id]) => id);

export function marcarCartao(id: string, sabe: boolean) {
  const agora = Date.now();
  definir({ ...progresso, cartoes: { ...progresso.cartoes, [id]: { s: sabe, t: agora } }, t: agora }, "local");
}

export function registarExercicios(conjunto: string, certos: number) {
  if ((progresso.exercicios[conjunto] ?? 0) >= certos) return;
  const agora = Date.now();
  definir({ ...progresso, exercicios: { ...progresso.exercicios, [conjunto]: certos }, t: agora }, "local");
}

/* ---------- Tentativas (cada resposta fica gravada logo) ---------- */

function novoId(): string {
  const v = crypto.getRandomValues(new Uint32Array(2));
  return `t-${Date.now().toString(36)}-${v[0].toString(36)}${v[1].toString(36)}`.slice(0, 40);
}

export function iniciarTentativa(tipo: Tentativa["tipo"], ref: string, titulo: string, total: number): string {
  // A tentativa só é guardada quando houver a primeira resposta.
  const id = novoId();
  pendentes.set(id, { tipo, ref, titulo: titulo.slice(0, 80), total, t0: Date.now(), t: Date.now(), r: {} });
  return id;
}
const pendentes = new Map<string, Tentativa>();

export function registarResposta(tentativa: string, pergunta: string, certa: boolean, modulo: number) {
  const base = progresso.tentativas[tentativa] ?? pendentes.get(tentativa);
  if (!base) return;
  pendentes.delete(tentativa);
  const agora = Date.now();
  const atualizada: Tentativa = { ...base, t: agora, r: { ...base.r, [pergunta]: { c: certa, m: modulo } } };
  definir({ ...progresso, tentativas: { ...progresso.tentativas, [tentativa]: atualizada }, t: agora }, "local");
}

/* ---------- Transferência manual por código ---------- */

const PREFIXO = "REDES1:";

export function exportarCodigo(): string {
  const bytes = new TextEncoder().encode(JSON.stringify(progresso));
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return PREFIXO + btoa(bin);
}

export function importarCodigo(texto: string): boolean {
  const limpo = texto.trim();
  if (!limpo.startsWith(PREFIXO)) return false;
  try {
    const bin = atob(limpo.slice(PREFIXO.length));
    const json = new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    definir(fundir(progresso, sanear(JSON.parse(json))), "local");
    return true;
  } catch {
    return false;
  }
}

/* ---------- Sincronização na nuvem ---------- */

export type EstadoSync = "desligado" | "a-sincronizar" | "sincronizado" | "offline" | "indisponivel" | "erro";

interface InfoSync {
  codigo: string | null;
  estado: EstadoSync;
  ultima: number | null;
}

let sync: InfoSync = { codigo: ler<string>(CHAVE_CODIGO), estado: "desligado", ultima: null };
const ouvintesSync = new Set<() => void>();
const subscreverSync = (f: () => void) => {
  ouvintesSync.add(f);
  return () => ouvintesSync.delete(f);
};
const definirSync = (parcial: Partial<InfoSync>) => {
  sync = { ...sync, ...parcial };
  ouvintesSync.forEach((f) => f());
};

export function useSync() {
  return useSyncExternalStore(subscreverSync, () => sync);
}

const ALFABETO = "abcdefghjkmnpqrstuvwxyz23456789";
const FORMATO = /^[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}$/;

export function normalizarCodigo(texto: string): string | null {
  const s = texto.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (s.length !== 12) return null;
  const c = `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
  return FORMATO.test(c) ? c : null;
}

function gerarCodigo(): string {
  const v = crypto.getRandomValues(new Uint32Array(12));
  const s = Array.from(v, (n) => ALFABETO[n % ALFABETO.length]).join("");
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
}

let emCurso: Promise<void> | null = null;
let pendente = false;

export async function sincronizar(): Promise<void> {
  if (!sync.codigo) return;
  if (emCurso) {
    pendente = true;
    return emCurso;
  }
  emCurso = (async () => {
    definirSync({ estado: "a-sincronizar" });
    try {
      const r = await fetch("/api/progresso", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigo: sync.codigo, progresso }),
      });
      if (r.status === 503 || r.status === 404) {
        definirSync({ estado: "indisponivel" });
        return;
      }
      if (!r.ok) throw new Error(String(r.status));
      const { progresso: remoto } = (await r.json()) as { progresso: unknown };
      definir(fundir(progresso, sanear(remoto)), "remoto");
      definirSync({ estado: "sincronizado", ultima: Date.now() });
    } catch {
      definirSync({ estado: navigator.onLine ? "erro" : "offline" });
    }
  })();
  try {
    await emCurso;
  } finally {
    emCurso = null;
    if (pendente) {
      pendente = false;
      void sincronizar();
    }
  }
}

let temporizador: ReturnType<typeof setTimeout> | undefined;
function agendarSync() {
  if (!sync.codigo) return;
  clearTimeout(temporizador);
  temporizador = setTimeout(() => void sincronizar(), 1200);
}

export async function criarCodigo() {
  const codigo = gerarCodigo();
  escrever(CHAVE_CODIGO, codigo);
  definirSync({ codigo });
  await sincronizar();
}

export async function usarCodigo(texto: string): Promise<boolean> {
  const codigo = normalizarCodigo(texto);
  if (!codigo) return false;
  escrever(CHAVE_CODIGO, codigo);
  definirSync({ codigo });
  await sincronizar();
  return true;
}

export function desligarSync() {
  try {
    localStorage.removeItem(CHAVE_CODIGO);
  } catch {
    // ignorar
  }
  definirSync({ codigo: null, estado: "desligado", ultima: null });
}

// Sincroniza ao abrir, ao voltar ao separador e quando a ligação regressa.
export function iniciarSync() {
  void sincronizar();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void sincronizar();
  });
  window.addEventListener("online", () => void sincronizar());
  window.addEventListener("storage", (e) => {
    if (e.key === CHAVE) {
      progresso = carregar();
      avisar();
    }
  });
}
