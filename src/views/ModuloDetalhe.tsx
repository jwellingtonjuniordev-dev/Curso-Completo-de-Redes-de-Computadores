import { useState } from "react";
import { Cartao, Selo } from "../components/ui";
import { laboratorios, modulos, pdus } from "../data/curso";
import { useEstadoCurso } from "../lib/estadoCurso";
import { explicacoes } from "../data/explicacoes";
import { aprofundar } from "../data/aprofundar";
import { conjuntos } from "../data/exercicios";
import { flashcards } from "../data/flashcards";
import { fluxosInfo } from "./Fluxos";

export default function ModuloDetalhe({ numero, ir }: { numero: number; ir: (r: string) => void }) {
  const modulo = modulos.find((m) => m.numero === numero);
  const exp = explicacoes[numero];
  const extra = aprofundar[numero];
  const [aberto, setAberto] = useState<number | null>(0);
  const { aulas: aulasModulo3 } = useEstadoCurso();

  if (!modulo || !exp) {
    return (
      <div className="vista">
        <p>Módulo não encontrado.</p>
        <button className="botao" onClick={() => ir("modulos")}>Ver módulos</button>
      </div>
    );
  }

  const anterior = modulos.find((m) => m.numero === numero - 1);
  const seguinte = modulos.find((m) => m.numero === numero + 1);
  const conjuntosModulo = conjuntos.filter((c) => c.modulo === numero);
  const cartoesModulo = flashcards.filter((f) => f.modulo === numero).length;

  return (
    <div className="vista">
      <button className="voltar" onClick={() => ir("modulos")}>‹ Módulos</button>
      <header className="cabecalho-modulo">
        <span className="modulo-numero grande">{String(numero).padStart(2, "0")}</span>
        <div>
          <h1>{modulo.titulo}</h1>
          <Selo estado={modulo.estado} />
        </div>
      </header>

      <Cartao className="destaque">
        <h2>Em poucas palavras</h2>
        <p>{exp.resumo}</p>
      </Cartao>

      <div className="grelha-2">
        <Cartao>
          <h3>Porque é importante</h3>
          <p>{exp.porqueImporta}</p>
        </Cartao>
        <Cartao className="analogia">
          <h3>Analogia</h3>
          <p>{exp.analogia}</p>
        </Cartao>
      </div>

      <section>
        <h2>Conceitos-chave</h2>
        <div className="acordeao">
          {exp.pontosChave.map((p, i) => (
            <div key={p.termo} className={`acordeao-item ${aberto === i ? "aberto" : ""}`}>
              <button aria-expanded={aberto === i} onClick={() => setAberto(aberto === i ? null : i)}>
                <span>{p.termo}</span>
                <span className="mais" aria-hidden="true">{aberto === i ? "−" : "+"}</span>
              </button>
              {aberto === i && <p>{p.explicacao}</p>}
            </div>
          ))}
        </div>
      </section>

      {extra && (
        <>
          <section>
            <h2>Exemplo prático</h2>
            <Cartao>
              <h3>{extra.exemplo.titulo}</h3>
              <p className="subtexto">{extra.exemplo.cenario}</p>
              <ol className="passos-exemplo">
                {extra.exemplo.passos.map((p) => <li key={p}>{p}</li>)}
              </ol>
              <p className="conclusao-exemplo"><strong>Conclusão:</strong> {extra.exemplo.conclusao}</p>
            </Cartao>
          </section>

          <section>
            <h2>Diagrama</h2>
            <Cartao>
              <h3>{extra.diagrama.titulo}</h3>
              <pre className="diagrama-texto" tabIndex={0} aria-label={extra.diagrama.titulo}>{extra.diagrama.texto}</pre>
            </Cartao>
          </section>

          <section>
            <h2>Pontos de atenção</h2>
            <Cartao className="atencao">
              <ul className="lista-atencao">
                {extra.pontosAtencao.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Cartao>
          </section>

          <Cartao className="destaque">
            <h2>Resumo final</h2>
            <ul className="lista-resumo">
              {extra.resumoFinal.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </Cartao>
        </>
      )}

      {(exp.fluxos?.length || conjuntosModulo.length || cartoesModulo) ? (
        <section>
          <h2>Estudar este módulo</h2>
          <div className="atalhos">
            {exp.fluxos?.map((f) => (
              <button key={f} className="atalho" onClick={() => ir(`fluxos/${f}`)}>
                <span className="atalho-tipo">Fluxograma</span>
                {fluxosInfo.find((x) => x.id === f)?.titulo}
              </button>
            ))}
            {conjuntosModulo.map((c) => (
              <button key={c.id} className="atalho" onClick={() => ir(`praticar/${c.id}`)}>
                <span className="atalho-tipo">Exercícios</span>
                {c.titulo}
              </button>
            ))}
            {cartoesModulo > 0 && (
              <button className="atalho" onClick={() => ir(`cartoes/${numero}`)}>
                <span className="atalho-tipo">Flashcards</span>
                {cartoesModulo} cartões
              </button>
            )}
          </div>
        </section>
      ) : null}

      {numero === 3 && (
        <>
          <section>
            <h2>Aulas</h2>
            <ol className="linha-tempo">
              {aulasModulo3.map((a) => (
                <li key={a.codigo} className={`aula aula-${a.estado}`}>
                  <div className="aula-cabecalho">
                    <strong>Aula {a.codigo}</strong>
                    <Selo estado={a.estado} />
                  </div>
                  <p className="aula-titulo">{a.titulo}</p>
                  <p>{a.resumo}</p>
                </li>
              ))}
            </ol>
          </section>
          <Cartao>
            <h3>Lembrete: PDU por camada</h3>
            <table>
              <tbody>
                {pdus.map((p) => (
                  <tr key={p.camada}><th scope="row">{p.camada}</th><td>{p.pdu}</td></tr>
                ))}
              </tbody>
            </table>
          </Cartao>
          <section>
            <h2>Laboratórios</h2>
            {laboratorios.map((l) => (
              <Cartao key={l.aula}>
                <div className="aula-cabecalho">
                  <strong>Aula {l.aula}</strong>
                  <Selo estado={l.estado} />
                </div>
                <h3>{l.titulo}</h3>
                <ul className="comandos">{l.passos.map((p) => <li key={p}>{p}</li>)}</ul>
              </Cartao>
            ))}
          </section>
        </>
      )}

      <section>
        <h2>Conteúdos do programa</h2>
        <ul className="etiquetas">{modulo.conteudos.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>

      <nav className="paginacao">
        {anterior ? <button className="botao secundario" onClick={() => ir(`modulos/${anterior.numero}`)}>‹ Módulo {anterior.numero}</button> : <span />}
        {seguinte && <button className="botao secundario" onClick={() => ir(`modulos/${seguinte.numero}`)}>Módulo {seguinte.numero} ›</button>}
      </nav>
    </div>
  );
}
