import { Barra, Cartao } from "../components/ui";
import { dificuldades, fases, laboratorios, proximosPassos, ultimaAtualizacao } from "../data/curso";
import { usePercurso } from "../lib/percurso";

// Página de entrada: responde a "onde estou?" e "o que faço a seguir?" antes de tudo o resto.
export default function Inicio({ ir }: { ir: (r: string) => void }) {
  const { moduloAtual, faseAtual, proximaAula, progresso, concluidos } = usePercurso();
  const fase = fases[faseAtual];
  const revisao = moduloAtual.numero > 1 ? String(moduloAtual.numero - 1) : "todos";
  const labPendente = laboratorios.find((l) => l.estado !== "concluido");

  return (
    <div className="vista">
      <section className="heroi heroi-continuar">
        <div>
          <p className="sobretitulo">Estás aqui · {fase.titulo}</p>
          <h1>Módulo {moduloAtual.numero}: {moduloAtual.titulo}</h1>
          {proximaAula ? (
            <p className="proxima-aula">
              <span>Próxima aula</span>
              <strong>{proximaAula.codigo} · {proximaAula.titulo}</strong>
            </p>
          ) : (
            <p>As aulas deste módulo aparecem aqui quando forem dadas.</p>
          )}
          <p className="heroi-nota">
            As aulas novas são dadas no chat do curso. Aqui preparas-te antes, revês depois e praticas.
          </p>
          <div className="acoes">
            <button className="botao" onClick={() => ir(`curso/${moduloAtual.numero}/explicacao`)}>
              Preparar o Módulo {moduloAtual.numero}
            </button>
            <button className="botao secundario" onClick={() => ir(`curso/${moduloAtual.numero}`)}>Ver o módulo</button>
          </div>
        </div>
      </section>

      <section>
        <div className="titulo-linha">
          <h2>O teu percurso</h2>
          <button className="ligacao" onClick={() => ir("curso")}>Ver todos os módulos →</button>
        </div>
        <Cartao>
          <div className="linha-avaliacao">
            <strong>{progresso}% do curso</strong>
            <span className="subtexto">{concluidos} de 16 módulos concluídos</span>
          </div>
          <Barra valor={progresso} />
          <ol className="fases" aria-label="Partes do curso">
            {fases.map((f, i) => {
              const estado = i < faseAtual ? "feita" : i === faseAtual ? "atual" : "futura";
              return (
                <li key={f.titulo} className={`fase fase-${estado}`}>
                  <button onClick={() => ir(`curso/${f.modulos[0]}`)} aria-current={estado === "atual" ? "step" : undefined}>
                    <span className="fase-num">{estado === "feita" ? "✓" : i + 1}</span>
                    <span className="fase-texto">
                      <strong>{f.titulo.replace(/^Parte \d · /, "")}</strong>
                      <small>Módulos {f.modulos[0]}–{f.modulos[f.modulos.length - 1]}</small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="nota">Registo atualizado a {ultimaAtualizacao}.</p>
        </Cartao>
      </section>

      <section>
        <h2>Antes de avançar, revê isto</h2>
        <p className="subtexto">Os pontos onde erraste nas avaliações. Cada um tem a ideia certa e onde estudar.</p>
        <div className="lista-rever-inicio">
          {dificuldades.map((d) => (
            <Cartao key={d.conceito} className="cartao-rever">
              <span className="atalho-tipo">{d.origem}</span>
              <h3>{d.conceito}</h3>
              <p>{d.certo}</p>
              <button className="ligacao" onClick={() => ir(d.rota)}>{d.acao} →</button>
            </Cartao>
          ))}
        </div>
      </section>

      <section>
        <h2>Estudar agora</h2>
        <div className="grelha-atalhos">
          <button className="atalho-grande" onClick={() => ir(`praticar/aleatorio/${revisao}`)}>
            <span className="atalho-icone" aria-hidden="true">🎲</span>
            <strong>Teste rápido</strong>
            <small>5 perguntas {revisao === "todos" ? "de todos os módulos" : `do Módulo ${revisao}`}</small>
          </button>
          <button className="atalho-grande" onClick={() => ir("cartoes")}>
            <span className="atalho-icone" aria-hidden="true">🃏</span>
            <strong>Flashcards</strong>
            <small>Memorizar os conceitos</small>
          </button>
          <button className="atalho-grande" onClick={() => ir("fluxos")}>
            <span className="atalho-icone" aria-hidden="true">🔀</span>
            <strong>Fluxogramas</strong>
            <small>Ver os processos a acontecer</small>
          </button>
          {labPendente && (
            <button className="atalho-grande" onClick={() => ir(`curso/3/aula/${labPendente.aula}`)}>
              <span className="atalho-icone" aria-hidden="true">🖥️</span>
              <strong>Laboratório {labPendente.aula}</strong>
              <small>Opcional · Windows, só leitura</small>
            </button>
          )}
        </div>
      </section>

      <section>
        <h2>Próximos passos</h2>
        <Cartao>
          <ol className="passos">
            {proximosPassos.map((p) => <li key={p}>{p}</li>)}
          </ol>
          <button className="ligacao" onClick={() => ir("progresso")}>Ver o progresso completo →</button>
        </Cartao>
      </section>
    </div>
  );
}
