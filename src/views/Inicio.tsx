import { Anel, Barra, Cartao, Selo } from "../components/ui";
import {
  conceitosAReforcar,
  conceitosDominados,
  modulos,
  proximosPassos,
  ultimaAtualizacao,
} from "../data/curso";
import { flashcards } from "../data/flashcards";
import { conjuntos } from "../data/exercicios";
import { cartoesSabidos, useProgresso, useSync } from "../lib/progresso";
import { useEstadoCurso } from "../lib/estadoCurso";
import Evolucao from "../components/Evolucao";
import { avaliacoesOficiais } from "../data/avaliacoes";
import { useAvaliacoes } from "../lib/avaliacoes";

export default function Inicio({ ir }: { ir: (r: string) => void }) {
  const progressoEstudo = useProgresso();
  const sync = useSync();
  const sabidos = cartoesSabidos(progressoEstudo);
  const melhores = progressoEstudo.exercicios;
  const { aulas: aulasModulo3, avaliacoes } = useEstadoCurso();
  const resultadosSite = useAvaliacoes().resultados;
  const porFazer = avaliacoesOficiais.filter((a) => !resultadosSite[a.id]).length;

  const concluidos = modulos.filter((m) => m.estado === "concluido").length;
  const aulasFeitas = aulasModulo3.filter((a) => a.estado === "concluido").length;
  const progresso = Math.round(((concluidos + aulasFeitas / aulasModulo3.length) / modulos.length) * 100);
  const moduloAtual = modulos.find((m) => m.estado === "em-curso");
  const aulaAtual = aulasModulo3.find((a) => a.estado === "em-curso");

  const totalExercicios = conjuntos.reduce((s, c) => s + c.exercicios.length, 0);
  const certosMelhor = conjuntos.reduce((s, c) => s + (melhores[c.id] ?? 0), 0);
  const nSabidos = sabidos.filter((id) => flashcards.some((f) => f.id === id)).length;

  return (
    <div className="vista">
      <section className="heroi">
        <Anel valor={progresso} rotulo="do curso" />
        <div>
          <p className="sobretitulo">O teu progresso · {ultimaAtualizacao}</p>
          <h1>Módulo {moduloAtual?.numero}: {moduloAtual?.titulo}</h1>
          <p>
            Aula em curso: <strong>{aulaAtual?.codigo} {aulaAtual?.titulo}</strong>
          </p>
          <div className="acoes">
            <button className="botao" onClick={() => ir(`modulos/${moduloAtual?.numero}`)}>Continuar o módulo</button>
            <button className="botao secundario" onClick={() => ir("praticar/prep-35")}>Treinar para a 3.5</button>
          </div>
        </div>
      </section>

      <button className="cartao-avaliacoes" onClick={() => ir("avaliacoes")}>
        <span>
          <span className="atalho-tipo">Novo · Oficial</span>
          <strong>Fazer as avaliações no site</strong>
          <small>{porFazer > 0 ? `${porFazer} por fazer: ` : ""}3.2 (recuperação), 3.4 (verificação), 3.5 e consolidação da 3.5.</small>
        </span>
        <span className="seta" aria-hidden="true">›</span>
      </button>

      <section>
        <h2>Mapa do curso</h2>
        <p className="subtexto">{concluidos} de {modulos.length} módulos concluídos. Toca num módulo para o abrir.</p>
        <ol className="mapa">
          {modulos.map((m) => (
            <li key={m.numero} className={`no no-${m.estado}`}>
              <button onClick={() => ir(`modulos/${m.numero}`)} aria-label={`Módulo ${m.numero}: ${m.titulo}`}>
                <span className="no-circulo">{m.estado === "concluido" ? "✓" : m.numero}</span>
                <span className="no-titulo">{m.titulo}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="legenda-mapa">
          <span><i className="ponto ponto-concluido" /> Concluído</span>
          <span><i className="ponto ponto-em-curso" /> Em curso</span>
          <span><i className="ponto ponto-por-iniciar" /> Por iniciar</span>
        </div>
      </section>

      <section>
        <h2>Aulas do Módulo 3</h2>
        <div className="segmentos" aria-label={`${aulasFeitas} de ${aulasModulo3.length} aulas concluídas`}>
          {aulasModulo3.map((a) => (
            <div key={a.codigo} className={`segmento seg-${a.estado}`} title={`${a.codigo} ${a.titulo}`}>
              <span>{a.codigo}</span>
            </div>
          ))}
        </div>
        <p className="subtexto">{aulasFeitas} de {aulasModulo3.length} aulas fechadas com avaliação.</p>
      </section>

      <section>
        <h2>Avaliações</h2>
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
          <button className="botao largo" onClick={() => ir("avaliacoes")}>Fazer avaliações no site</button>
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
            <h3>Flashcards</h3>
            <p className="numero-grande">{nSabidos}<small>/{flashcards.length}</small></p>
            <Barra valor={Math.round((nSabidos / flashcards.length) * 100)} />
            <button className="ligacao" onClick={() => ir("cartoes")}>Rever cartões →</button>
          </Cartao>
          <Cartao>
            <h3>Exercícios de treino</h3>
            <p className="numero-grande">{certosMelhor}<small>/{totalExercicios}</small></p>
            <Barra valor={Math.round((Math.min(certosMelhor, totalExercicios) / totalExercicios) * 100)} />
            <button className="ligacao" onClick={() => ir("praticar")}>Praticar →</button>
          </Cartao>
        </div>
      </section>

      <section className="grelha-2">
        <Cartao>
          <h3>Conceitos dominados</h3>
          <ul className="lista-icone ok">{conceitosDominados.map((c) => <li key={c}>{c}</li>)}</ul>
        </Cartao>
        <Cartao>
          <h3>A reforçar</h3>
          <ul className="lista-icone rever">{conceitosAReforcar.map((c) => <li key={c}>{c}</li>)}</ul>
        </Cartao>
      </section>

      <section>
        <h2>Próximos passos</h2>
        <ol className="passos">
          {proximosPassos.map((p) => <li key={p}>{p}</li>)}
        </ol>
      </section>
    </div>
  );
}
