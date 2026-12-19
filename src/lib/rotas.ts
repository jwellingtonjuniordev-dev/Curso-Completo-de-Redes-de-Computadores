// Mapa das rotas do site: a que secção pertence cada página e o caminho ("migalhas") até ela.
// Assim o aluno vê sempre onde está: Início › Curso › Módulo 3 › Aula 3.5.
import { modulos, todasAsAulas } from "../data/curso";
import { avaliacoesOficiais } from "../data/avaliacoes";
import { testesIA } from "../data/testes-ia";
import { conjuntos } from "../data/exercicios";
import { fluxosDados } from "../data/fluxos";

export type Seccao = "inicio" | "curso" | "praticar" | "avaliacoes" | "progresso";

export interface Migalha {
  rotulo: string;
  rota?: string;
}

export const seccoes: { id: Seccao; rota: string; rotulo: string; icone: string }[] = [
  { id: "inicio", rota: "", rotulo: "Início", icone: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { id: "curso", rota: "curso", rotulo: "Curso", icone: "M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4zM20 5h-4a3 3 0 0 0-2 1" },
  { id: "praticar", rota: "praticar", rotulo: "Praticar", icone: "M5 12l4 4L19 6" },
  { id: "avaliacoes", rota: "avaliacoes", rotulo: "Avaliações", icone: "M9 4h6v3H9zM6 6h12v15H6zM9 12h6M9 16h4" },
  { id: "progresso", rota: "progresso", rotulo: "Progresso", icone: "M4 19h16M7 16V10M12 16V6M17 16v-4" },
];

// Rotas antigas que continuam a funcionar (ligações guardadas ou partilhadas).
export function rotaAtualizada(partes: string[]): string | null {
  if (partes[0] === "modulos") return ["curso", ...partes.slice(1)].join("/");
  return null;
}

export function seccaoDe(partes: string[]): Seccao {
  switch (partes[0]) {
    case "curso":
      return "curso";
    case "praticar":
    case "cartoes":
    case "fluxos":
      return "praticar";
    case "avaliacoes":
    case "testes-ia":
      return "avaliacoes";
    case "progresso":
    case "sincronizar":
      return "progresso";
    default:
      return "inicio";
  }
}

const tituloFluxo = (id: string) => {
  const especificos: Record<string, string> = {
    osi: "As 7 camadas OSI",
    encapsulamento: "Encapsulamento",
    "local-remoto": "Local ou gateway?",
    dhcp: "DHCP passo a passo",
    diagnostico: "Diagnóstico por camadas",
  };
  return especificos[id] ?? fluxosDados.find((f) => f.id === id)?.titulo ?? "Fluxograma";
};

export function migalhas(partes: string[]): Migalha[] {
  const [a, b, c, d] = partes;
  const inicio: Migalha = { rotulo: "Início", rota: "" };
  switch (a) {
    case "curso": {
      const lista: Migalha[] = [inicio, { rotulo: "Curso", rota: "curso" }];
      const m = modulos.find((x) => x.numero === Number(b));
      if (!m) return lista;
      lista.push({ rotulo: `Módulo ${m.numero}`, rota: `curso/${m.numero}` });
      if (c === "explicacao") lista.push({ rotulo: "Explicação" });
      if (c === "praticar") lista.push({ rotulo: "Praticar" });
      if (c === "aula") {
        const aula = todasAsAulas.find((x) => x.codigo === d);
        lista.push({ rotulo: aula ? `Aula ${aula.codigo}` : "Aula" });
      }
      return lista;
    }
    case "praticar": {
      const lista: Migalha[] = [inicio, { rotulo: "Praticar", rota: "praticar" }];
      if (b === "aleatorio") lista.push({ rotulo: "Teste aleatório" });
      else if (b) lista.push({ rotulo: conjuntos.find((x) => x.id === b)?.titulo ?? "Exercícios" });
      return lista;
    }
    case "cartoes":
      return [inicio, { rotulo: "Praticar", rota: "praticar" }, { rotulo: "Flashcards" }];
    case "fluxos": {
      const lista: Migalha[] = [inicio, { rotulo: "Praticar", rota: "praticar" }, { rotulo: "Fluxogramas", rota: b ? "fluxos" : undefined }];
      if (b) lista.push({ rotulo: tituloFluxo(b) });
      return lista;
    }
    case "avaliacoes": {
      const lista: Migalha[] = [inicio, { rotulo: "Avaliações", rota: b ? "avaliacoes" : undefined }];
      const x = avaliacoesOficiais.find((v) => v.id === b);
      if (x) lista.push({ rotulo: `Aula ${x.aula}${x.tipo === "consolidacao" ? " · exercícios" : ""}` });
      return lista;
    }
    case "testes-ia": {
      const lista: Migalha[] = [inicio, { rotulo: "Avaliações", rota: "avaliacoes" }, { rotulo: "Testes com IA", rota: b ? "testes-ia" : undefined }];
      const t = testesIA.find((v) => v.id === b);
      if (t) lista.push({ rotulo: t.titulo });
      else if (b) lista.push({ rotulo: "Revisão" });
      return lista;
    }
    case "progresso":
      return [inicio, { rotulo: "Progresso" }];
    case "sincronizar":
      return [inicio, { rotulo: "Progresso", rota: "progresso" }, { rotulo: "Sincronizar" }];
    default:
      return [];
  }
}
