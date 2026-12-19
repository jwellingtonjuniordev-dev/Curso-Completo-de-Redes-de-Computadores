import { Selo } from "../components/ui";
import { fases, modulos } from "../data/curso";
import { explicacoes } from "../data/explicacoes";
import { usePercurso } from "../lib/percurso";

// Índice do curso: os 16 módulos agrupados em 6 partes, com o módulo atual assinalado.
export default function Curso({ ir }: { ir: (r: string) => void }) {
  const { moduloAtual, aulasDe } = usePercurso();

  return (
    <div className="vista">
      <h1>O curso</h1>
      <p className="subtexto">
        16 módulos em 6 partes, dos fundamentos ao projeto final. Cada módulo tem as <strong>aulas</strong>, uma{" "}
        <strong>explicação</strong> para estudar ao teu ritmo e um separador para <strong>praticar</strong>.
      </p>

      {fases.map((f) => {
        const feitos = f.modulos.filter((n) => modulos.find((m) => m.numero === n)?.estado === "concluido").length;
        return (
          <section key={f.titulo} className="grupo-fase">
            <div className="titulo-linha">
              <h2>{f.titulo}</h2>
              <span className="subtexto">{feitos}/{f.modulos.length}</span>
            </div>
            <p className="subtexto">{f.descricao}</p>
            <div className="lista-modulos">
              {f.modulos.map((n) => {
                const m = modulos.find((x) => x.numero === n)!;
                const aulas = aulasDe(n);
                const atual = m.numero === moduloAtual.numero;
                return (
                  <button key={n} className={`modulo modulo-${m.estado} ${atual ? "modulo-atual" : ""}`} onClick={() => ir(`curso/${n}`)}>
                    <span className="modulo-numero">{String(n).padStart(2, "0")}</span>
                    <span className="modulo-corpo">
                      {atual && <span className="atalho-tipo">Estás aqui</span>}
                      <span className="modulo-titulo">{m.titulo}</span>
                      <span className="modulo-resumo">{explicacoes[n]?.resumo.split(". ")[0]}.</span>
                      <span className="modulo-meta">
                        <Selo estado={m.estado} />
                        {aulas.length > 0 && (
                          <small>
                            {aulas.filter((a) => a.estado === "concluido").length}/{aulas.length} aulas
                          </small>
                        )}
                      </span>
                    </span>
                    <span className="seta" aria-hidden="true">›</span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
