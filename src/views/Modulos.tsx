import { useState } from "react";
import { Selo, rotuloEstado } from "../components/ui";
import { modulos, type Estado } from "../data/curso";
import { explicacoes } from "../data/explicacoes";

type Filtro = "todos" | Estado;

export default function Modulos({ ir }: { ir: (r: string) => void }) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const visiveis = filtro === "todos" ? modulos : modulos.filter((m) => m.estado === filtro);

  return (
    <div className="vista">
      <h1>Módulos</h1>
      <p className="subtexto">16 módulos, dos fundamentos ao projeto final. Toca num módulo para ver a explicação.</p>
      <div className="filtros" role="group" aria-label="Filtrar módulos">
        {(["todos", "concluido", "em-curso", "por-iniciar"] as Filtro[]).map((f) => (
          <button key={f} className={filtro === f ? "ativo" : ""} onClick={() => setFiltro(f)}>
            {f === "todos" ? "Todos" : rotuloEstado[f as Estado]}
          </button>
        ))}
      </div>
      <div className="lista-modulos">
        {visiveis.map((m) => (
          <button key={m.numero} className={`modulo modulo-${m.estado}`} onClick={() => ir(`modulos/${m.numero}`)}>
            <span className="modulo-numero">{String(m.numero).padStart(2, "0")}</span>
            <span className="modulo-corpo">
              <span className="modulo-titulo">{m.titulo}</span>
              <span className="modulo-resumo">{explicacoes[m.numero]?.resumo.split(". ")[0]}.</span>
              <Selo estado={m.estado} />
            </span>
            <span className="seta" aria-hidden="true">›</span>
          </button>
        ))}
      </div>
    </div>
  );
}
