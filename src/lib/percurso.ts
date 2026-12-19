// Onde o aluno está no percurso: módulo atual, próxima aula e progresso de cada módulo.
import { aulasPorModulo, fases, modulos, type AulaCurso, type Modulo } from "../data/curso";
import { useEstadoCurso } from "./estadoCurso";

export interface Percurso {
  moduloAtual: Modulo;
  faseAtual: number;
  proximaAula?: AulaCurso;
  progresso: number;
  concluidos: number;
  aulasDe: (n: number) => AulaCurso[];
}

export function usePercurso(): Percurso {
  // As aulas do Módulo 3 podem ter resultados feitos no site, que se juntam ao registo.
  const { aulas: aulasM3 } = useEstadoCurso();
  const aulasDe = (n: number): AulaCurso[] => {
    const base = aulasPorModulo[n] ?? [];
    if (n !== 3) return base;
    return base.map((a) => {
      const s = aulasM3.find((x) => x.codigo === a.codigo);
      return s && s.estado !== "concluido" ? { ...a, estado: s.estado, resumo: s.resumo } : a;
    });
  };

  const moduloAtual =
    modulos.find((m) => m.estado === "em-curso") ?? modulos.find((m) => m.estado !== "concluido") ?? modulos[modulos.length - 1];
  const concluidos = modulos.filter((m) => m.estado === "concluido").length;
  const aulasAtuais = aulasDe(moduloAtual.numero);
  const feitas = aulasAtuais.filter((a) => a.estado === "concluido").length;
  // Cada módulo vale 1/16; o módulo atual conta a fração de aulas já conhecidas e concluídas.
  const parcial = aulasAtuais.length ? feitas / Math.max(aulasAtuais.length, 4) : 0;
  const progresso = Math.round(((concluidos + parcial) / modulos.length) * 100);
  const proximaAula = aulasAtuais.find((a) => a.estado !== "concluido");
  const faseAtual = Math.max(0, fases.findIndex((f) => f.modulos.includes(moduloAtual.numero)));

  return { moduloAtual, faseAtual, proximaAula, progresso, concluidos, aulasDe };
}
