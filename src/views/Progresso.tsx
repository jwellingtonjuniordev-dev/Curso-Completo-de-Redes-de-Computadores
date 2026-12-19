import { Anel, Barra, Cartao, Selo } from "../components/ui";
import { conceitosDominados, dificuldades, modulos, ultimaAtualizacao } from "../data/curso";
import { flashcards } from "../data/flashcards";
import { conjuntos } from "../data/exercicios";
import { cartoesSabidos, useProgresso, useSync } from "../lib/progresso";
import { useEstadoCurso } from "../lib/estadoCurso";
import { usePercurso } from "../lib/percurso";
import Evolucao from "../components/Evolucao";

// Tudo o que mede o progresso do aluno, num só sítio.
export default function Progresso({ ir }: { ir: (r: string) => void }) {
  const progressoEstudo = useProgresso();
  const sync = useSync();
  const { avaliacoes } = useEstadoCurso();
  const { progresso, concluidos, moduloAtual } = usePercurso();

  const sabidos = cartoesSabidos(progressoEstudo);
  const melhores = progressoEstudo.exercicios;
  const totalExercicios = conjuntos.reduce((s, c) => s + c.exercicios.length, 0);
  const certosMelhor = conjuntos.reduce((s, c) => s + (melhores[c.id] ?? 0), 0);
  const nSabidos = sabidos.filter((id) => flashcards.some((f) => f.id === id)).length;

  return (
    <div className="vista">
      <h1>O teu progresso</h1>

      <section className="heroi heroi-progresso">
        <Anel valor={progresso} rotulo="do curso" />
        <div>
          <p className="sobretitulo">Registo de {ultimaAtualizacao}</p>
          <p><strong>{concluidos} de {modulos.length} módulos concluídos.</strong></p>
          <p>A seguir: Módulo {moduloAtual.numero}, {moduloAtual.titulo}.</p>
        </div>
      </section>

      <section>
        <h2>Módulos</h2>
        <ol className="mapa">
          {modulos.map((m) => (
            <li key={m.numero} className={`no no-${m.estado}`}>
              <button onClick={() => ir(`curso/${m.numero}`)} aria-label={`Módulo ${m.numero}: ${m.titulo}`}>
                <span className="no-circulo">{m.estado === "concluido" ? "✓" : m.numero}</span>
                <span className="no-titulo">{m.titulo}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="legenda-mapa">
          <span><i className="ponto ponto-concluido" /> Concluído</span>
          <span><i className="ponto ponto-em-curso" /> Atual</span>
          <span><i className="ponto ponto-por-iniciar" /> Por iniciar</span>
        </div>
      </section>

      <section>
        <h2>Avaliações das aulas</h2>
        <p className="subtexto">Objetivo: 80% ou mais em cada avaliação (linha vertical).</p>
        <Cartao>
          <ul className="lista-avaliacoes">
            {avaliacoes.map((a) => (
              <li key={a.aula}>
                <div className="linha-avaliacao">
                  <strong>Aula {a.aula}</strong>
                  {a.percentagem !== undefined ? (
                    <span className={`resultado ${a.percentagem < 80 ? "abaixo" : ""}`}>{a.resultado} · {a.percentagem}%</span>
                  ) : (
                    <Selo estado={a.estado} texto={a.nota} />
                  )}
                </div>
                <Barra valor={a.percentagem ?? 0} meta={80} />
              </li>
            ))}
          </ul>
        </Cartao>
      </section>

      <section className="grelha-2">
        <Cartao>
          <h3>Conceitos dominados</h3>
          <ul className="lista-icone ok">{conceitosDominados.map((c) => <li key={c}>{c}</li>)}</ul>
        </Cartao>
        <Cartao>
          <h3>A reforçar</h3>
          <ul className="lista-icone rever">
            {dificuldades.map((d) => (
              <li key={d.conceito}>
                <strong>{d.conceito}.</strong> {d.certo}{" "}
                <button className="ligacao" onClick={() => ir(d.rota)}>{d.acao} →</button>
              </li>
            ))}
          </ul>
        </Cartao>
      </section>

      <Evolucao progresso={progressoEstudo} ir={ir} />

      <section>
        <h2>O teu estudo neste site</h2>
        <button className={`aviso-sync ${sync.codigo ? "ligado" : ""}`} onClick={() => ir("sincronizar")}>
          {sync.codigo
            ? `Sincronizado entre dispositivos (código ${sync.codigo}). Gerir →`
            : "Guardado só neste dispositivo. Toca para sincronizar com o telemóvel ou outro computador →"}
        </button>
        <div className="grelha-2">
          <Cartao>
            <h3>Flashcards que já sabes</h3>
            <p className="numero-grande">{nSabidos}<small>/{flashcards.length}</small></p>
            <Barra valor={Math.round((nSabidos / flashcards.length) * 100)} />
            <button className="ligacao" onClick={() => ir("cartoes")}>Rever cartões →</button>
          </Cartao>
          <Cartao>
            <h3>Exercícios de treino certos</h3>
            <p className="numero-grande">{certosMelhor}<small>/{totalExercicios}</small></p>
            <Barra valor={Math.round((Math.min(certosMelhor, totalExercicios) / totalExercicios) * 100)} />
            <button className="ligacao" onClick={() => ir("praticar")}>Praticar →</button>
          </Cartao>
        </div>
      </section>
    </div>
  );
}
