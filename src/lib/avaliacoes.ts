// Estado das avaliações oficiais: o servidor é a fonte de verdade; guarda-se uma cópia local para ver offline.
import { useSyncExternalStore } from "react";
import { avaliacoesOficiais } from "../data/avaliacoes";
import { useSync } from "./progresso";

export interface ResultadoAvaliacao {
  respostas: Record<string, number>;
  certas: number;
  total: number;
  t: number;
  correcao: Record<string, { correta: number; explicacao: string }>;
}

interface Estado {
  carregado: boolean;
  erro: boolean;
  ativas: Record<string, boolean>;
  resultados: Record<string, ResultadoAvaliacao>;
}

const CHAVE_CACHE = "redes:avaliacoes-cache";

function lerCache(): Pick<Estado, "ativas" | "resultados"> {
  try {
    const b = localStorage.getItem(CHAVE_CACHE);
    if (b) return JSON.parse(b);
  } catch {
    // ignorar
  }
  return { ativas: {}, resultados: {} };
}

let estado: Estado = { carregado: false, erro: false, ...lerCache() };
const ouvintes = new Set<() => void>();
const definir = (p: Partial<Estado>) => {
  estado = { ...estado, ...p };
  try {
    localStorage.setItem(CHAVE_CACHE, JSON.stringify({ ativas: estado.ativas, resultados: estado.resultados }));
  } catch {
    // ignorar
  }
  ouvintes.forEach((f) => f());
};

export function useAvaliacoes() {
  useSync(); // volta a desenhar quando o código muda
  return useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => estado,
  );
}

let ultimoCodigo: string | null | undefined;

export async function carregarAvaliacoes(codigo: string | null, forcar = false) {
  if (!forcar && estado.carregado && ultimoCodigo === codigo) return;
  ultimoCodigo = codigo;
  if (codigo === null) definir({ resultados: {} });
  const ids = avaliacoesOficiais.map((a) => a.id).join(",");
  try {
    const r = await fetch(`/api/avaliacao?ids=${ids}${codigo ? `&codigo=${codigo}` : ""}`);
    if (!r.ok) throw new Error(String(r.status));
    const dados = (await r.json()) as { ativas: Record<string, boolean>; resultados: Record<string, ResultadoAvaliacao> };
    definir({ carregado: true, erro: false, ativas: dados.ativas, resultados: codigo ? dados.resultados : {} });
  } catch {
    definir({ carregado: true, erro: true });
  }
}

export type Submissao =
  | { ok: true; resultado: ResultadoAvaliacao }
  | { ok: false; erro: string; resultado?: ResultadoAvaliacao };

export async function submeterAvaliacao(codigo: string, id: string, respostas: Record<string, number>): Promise<Submissao> {
  try {
    const r = await fetch("/api/avaliacao", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ acao: "submeter", codigo, id, respostas }),
    });
    const dados = (await r.json()) as { resultado?: ResultadoAvaliacao; erro?: string };
    if (dados.resultado) definir({ resultados: { ...estado.resultados, [id]: dados.resultado } });
    if (r.ok && dados.resultado) return { ok: true, resultado: dados.resultado };
    return { ok: false, erro: dados.erro ?? String(r.status), resultado: dados.resultado };
  } catch {
    return { ok: false, erro: navigator.onLine ? "falha" : "offline" };
  }
}

/* ---------- Rascunho: respostas guardadas enquanto se responde ---------- */

export interface Rascunho {
  ordem: string[]; // ordem das perguntas
  opcoes: Record<string, number[]>; // ordem das opções (índices originais)
  respostas: Record<string, number>; // índice original escolhido
}

const chaveRascunho = (id: string) => `redes:aval-rascunho:${id}`;

export function lerRascunho(id: string): Rascunho | null {
  try {
    const b = localStorage.getItem(chaveRascunho(id));
    return b ? (JSON.parse(b) as Rascunho) : null;
  } catch {
    return null;
  }
}

export function guardarRascunho(id: string, r: Rascunho) {
  try {
    localStorage.setItem(chaveRascunho(id), JSON.stringify(r));
  } catch {
    // ignorar
  }
}

export function apagarRascunho(id: string) {
  try {
    localStorage.removeItem(chaveRascunho(id));
  } catch {
    // ignorar
  }
}
