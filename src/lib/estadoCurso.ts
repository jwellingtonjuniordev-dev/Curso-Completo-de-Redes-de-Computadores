// Junta o estado registado do curso (src/data/curso.ts) com as avaliações feitas no site.
import { useEffect } from "react";
import { aulasModulo3, avaliacoes, type Aula, type Avaliacao } from "../data/curso";
import { MINIMO, avaliacoesOficiais } from "../data/avaliacoes";
import { carregarAvaliacoes, useAvaliacoes } from "./avaliacoes";
import { useSync } from "./progresso";

export function useEstadoCurso(): { aulas: Aula[]; avaliacoes: Avaliacao[] } {
  const sync = useSync();
  const { resultados } = useAvaliacoes();
  useEffect(() => {
    void carregarAvaliacoes(sync.codigo);
  }, [sync.codigo]);

  const doSite = (aula: string) => {
    const a = avaliacoesOficiais.find((x) => x.aula === aula && x.tipo === "avaliacao" && resultados[x.id]);
    return a ? resultados[a.id] : undefined;
  };

  const aulas = aulasModulo3.map((a): Aula => {
    const r = doSite(a.codigo);
    if (!r) return a;
    const p = Math.round((r.certas / r.total) * 100);
    return p >= MINIMO
      ? { ...a, estado: "concluido", resumo: `Concluída com avaliação de ${p}% (feita no site).` }
      : { ...a, estado: "pendente", resumo: `Avaliação feita no site: ${p}%. Abaixo dos 80%: segue-se reforço e nova recuperação.` };
  });

  const lista = avaliacoes.map((a): Avaliacao => {
    const r = doSite(a.aula);
    if (!r) return a;
    const p = Math.round((r.certas / r.total) * 100);
    return {
      ...a,
      resultado: `${r.certas}/${r.total}`,
      percentagem: p,
      estado: p >= MINIMO ? "concluido" : "pendente",
      nota: p >= MINIMO ? "Concluída no site" : "Abaixo de 80%: reforço",
    };
  });

  return { aulas, avaliacoes: lista };
}
