import type { ReactNode } from "react";
import { Cartao, Selo } from "../components/ui";
import { fases, laboratorios, modulos, pdus } from "../data/curso";
import { explicacoes } from "../data/explicacoes";
import { aprofundar } from "../data/aprofundar";
import { conjuntos } from "../data/exercicios";
import { flashcards } from "../data/flashcards";
import { avaliacoesOficiais } from "../data/avaliacoes";
import { testesIA } from "../data/testes-ia";
import { usePercurso } from "../lib/percurso";
import { useProgresso } from "../lib/progresso";
import { fluxosInfo } from "./Fluxos";

type Separador = "aulas" | "explicacao" | "praticar";

const separadores: { id: Separador; rotulo: string; sufixo: string }[] = [
  { id: "aulas", rotulo: "Aulas", sufixo: "" },
  { id: "explicacao", rotulo: "Explicação", sufixo: "/explicacao" },
  { id: "praticar", rotulo: "Praticar", sufixo: "/praticar" },
];

// Título numerado de cada etapa da explicação: o aluno sabe em que passo vai e quantos faltam.
function Passo({ n, total, titulo, children }: { n: number; total: number; titulo: string; children: ReactNode }) {
  return (
    <section className="passo-estudo" aria-labelledby={`passo-${n}`}>
      <h2 id={`passo-${n}`} className="passo-titulo">
        <span className="passo-num" aria-hidden="true">{n}</span>
        <span>
          {titulo}
          <small>Passo {n} de {total}</small>
        </span>
      </h2>
      {children}
    </section>
  );
}

export default function ModuloDetalhe({ numero, separador, ir }: { numero: number; separador: Separador; ir: (r: string) => void }) {
  const modulo = modulos.find((m) => m.numero === numero);
  const exp = explicacoes[numero];
  const { aulasDe, moduloAtual } = usePercurso();
  const melhores = useProgresso().exercicios;

  if (!modulo || !exp) {
    return (
      <div className="vista">
        <p>Módulo não encontrado.</p>
        <button className="botao" onClick={() => ir("curso")}>Ver o curso</button>
      </div>
    );
  }

  const extra = aprofundar[numero];
  const aulas = aulasDe(numero);
  const fase = fases.find((f) => f.modulos.includes(numero));
  const anterior = modulos.find((m) => m.numero === numero - 1);
  const seguinte = modulos.find((m) => m.numero === numero + 1);
  const sufixo = separadores.find((s) => s.id === separador)?.sufixo ?? "";
  const conjuntosModulo = conjuntos.filter((c) => c.modulo === numero);
  const cartoesModulo = flashcards.filter((f) => f.modulo === numero);
  const fluxos = fluxosInfo.filter((f) => exp.fluxos?.includes(f.id) || f.modulos.includes(numero));
  const avaliacoesModulo = avaliacoesOficiais.filter((a) => a.modulo === numero);
  const testesModulo = testesIA.filter((t) => t.modulo === numero);
  const labs = laboratorios.filter((l) => aulas.some((a) => a.codigo === l.aula));

  const palavras = [exp.resumo, exp.porqueImporta, exp.analogia, ...exp.pontosChave.map((p) => p.explicacao)]
    .concat(extra ? [extra.exemplo.cenario, ...extra.exemplo.passos, ...extra.pontosAtencao, ...extra.resumoFinal] : [])
    .join(" ")
    .split(/\s+/).length;
  const minutos = Math.max(3, Math.round(palavras / 180));
  const totalPassos = extra ? 8 : 4;

  return (
    <div className="vista">
      <header className="cabecalho-modulo">
        <span className="modulo-numero grande">{String(numero).padStart(2, "0")}</span>
        <div>
          {fase && <p className="sobretitulo">{fase.titulo}</p>}
          <h1>{modulo.titulo}</h1>
          <div className="modulo-meta">
            <Selo estado={modulo.estado} />
            {numero === moduloAtual.numero && <span className="selo selo-em-curso">Estás aqui</span>}
          </div>
        </div>
      </header>

      <nav className="separadores" aria-label="Partes do módulo">
        {separadores.map((s) => (
          <a key={s.id} href={`#/curso/${numero}${s.sufixo}`} className={separador === s.id ? "ativo" : ""} aria-current={separador === s.id ? "page" : undefined}>
            {s.rotulo}
            {s.id === "aulas" && aulas.length > 0 && <small>{aulas.length}</small>}
          </a>
        ))}
      </nav>

      {separador === "aulas" && (
        <>
          {aulas.length > 0 ? (
            <ol className="lista-aulas">
              {aulas.map((a) => (
                <li key={a.codigo}>
                  <button className={`aula-cartao aula-${a.estado}`} onClick={() => ir(`curso/${numero}/aula/${a.codigo}`)}>
                    <span className="aula-codigo">{a.codigo}</span>
                    <span className="aula-corpo">
                      <strong>{a.titulo}</strong>
                      <span className="modulo-meta">
                        <Selo estado={a.estado} texto={a.estado === "por-iniciar" ? "Próxima aula" : undefined} />
                        {a.resultado && <small>Avaliação {a.resultado}</small>}
                        {a.ficheiro && <small className="tem-conteudo">Aula completa</small>}
                      </span>
                      {a.temas && <span className="temas">{a.temas.join(" · ")}</span>}
                    </span>
                    <span className="seta" aria-hidden="true">›</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <Cartao className="destaque">
              {modulo.estado === "concluido" ? (
                <p>
                  Este módulo foi feito antes deste site e o detalhe das aulas não ficou disponível. Para rever a matéria, usa a{" "}
                  <strong>explicação</strong> (com exemplo resolvido e resumo) e depois <strong>pratica</strong>.
                </p>
              ) : (
                <p>
                  As aulas deste módulo aparecem aqui à medida que forem dadas no chat do curso. Para chegares preparado, começa
                  pela <strong>explicação</strong>: tem o essencial em {minutos} minutos de leitura.
                </p>
              )}
              <div className="acoes">
                <button className="botao" onClick={() => ir(`curso/${numero}/explicacao`)}>Ler a explicação</button>
                <button className="botao secundario" onClick={() => ir(`curso/${numero}/praticar`)}>Praticar</button>
              </div>
            </Cartao>
          )}

          {labs.length > 0 && (
            <section>
              <h2>Laboratórios</h2>
              {labs.map((l) => (
                <Cartao key={l.aula}>
                  <div className="aula-cabecalho">
                    <strong>Aula {l.aula}</strong>
                    <Selo estado={l.estado} texto={l.estado === "por-iniciar" ? "Por fazer (opcional)" : undefined} />
                  </div>
                  <h3>{l.titulo}</h3>
                  <ul className="comandos">{l.passos.map((p) => <li key={p}>{p}</li>)}</ul>
                </Cartao>
              ))}
            </section>
          )}

          {numero === 3 && (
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
          )}

          <section>
            <h2>O que vais aprender neste módulo</h2>
            <ul className="etiquetas">{modulo.conteudos.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>
        </>
      )}

      {separador === "explicacao" && (
        <div className="explicacao">
          <p className="subtexto">
            Cerca de {minutos} minutos. Lê pela ordem: cada passo apoia-se no anterior. No fim, verifica se percebeste antes de praticar.
          </p>

          <Passo n={1} total={totalPassos} titulo="Em poucas palavras">
            <Cartao className="destaque"><p className="texto-lido">{exp.resumo}</p></Cartao>
          </Passo>

          <Passo n={2} total={totalPassos} titulo="Porque é importante e uma imagem para lembrar">
            <div className="grelha-2">
              <Cartao><h3>Porque é importante</h3><p>{exp.porqueImporta}</p></Cartao>
              <Cartao className="analogia"><h3>💡 Analogia</h3><p>{exp.analogia}</p></Cartao>
            </div>
          </Passo>

          <Passo n={3} total={totalPassos} titulo="Conceitos-chave">
            <Cartao>
              <dl className="glossario">
                {exp.pontosChave.map((p) => (
                  <div key={p.termo}>
                    <dt>{p.termo}</dt>
                    <dd>{p.explicacao}</dd>
                  </div>
                ))}
              </dl>
            </Cartao>
          </Passo>

          {extra && (
            <>
              <Passo n={4} total={totalPassos} titulo="Exemplo resolvido">
                <Cartao>
                  <h3>{extra.exemplo.titulo}</h3>
                  <p className="cenario"><strong>Cenário:</strong> {extra.exemplo.cenario}</p>
                  <ol className="passos-exemplo">
                    {extra.exemplo.passos.map((p) => <li key={p}>{p}</li>)}
                  </ol>
                  <p className="conclusao-exemplo"><strong>Conclusão:</strong> {extra.exemplo.conclusao}</p>
                </Cartao>
              </Passo>

              <Passo n={5} total={totalPassos} titulo="Diagrama">
                <Cartao>
                  <h3>{extra.diagrama.titulo}</h3>
                  <pre className="diagrama-texto" tabIndex={0} aria-label={extra.diagrama.titulo}>{extra.diagrama.texto}</pre>
                  {fluxos.length > 0 && (
                    <button className="ligacao" onClick={() => ir(`fluxos/${fluxos[0].id}`)}>
                      Ver em movimento: {fluxos[0].titulo} →
                    </button>
                  )}
                </Cartao>
              </Passo>

              <Passo n={6} total={totalPassos} titulo="Erros comuns">
                <Cartao className="atencao">
                  <ul className="lista-atencao">
                    {extra.pontosAtencao.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </Cartao>
              </Passo>

              <Passo n={7} total={totalPassos} titulo="Resumo final">
                <Cartao className="destaque">
                  <ul className="lista-resumo">
                    {extra.resumoFinal.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </Cartao>
              </Passo>
            </>
          )}

          <Passo n={totalPassos} total={totalPassos} titulo="Verifica se percebeste">
            <p className="subtexto">Responde de cabeça e só depois toca para ver a resposta.</p>
            <div className="verifica">
              {cartoesModulo.slice(0, 4).map((c) => (
                <details key={c.id} className="cartao verifica-item">
                  <summary>{c.frente}</summary>
                  <p>{c.verso}</p>
                </details>
              ))}
            </div>
            <Cartao className="proximo-passo">
              <p><strong>Já percebeste?</strong> Passa à prática: exercícios com dicas, flashcards e fluxogramas deste módulo.</p>
              <button className="botao largo" onClick={() => ir(`curso/${numero}/praticar`)}>Praticar o Módulo {numero}</button>
            </Cartao>
          </Passo>
        </div>
      )}

      {separador === "praticar" && (
        <>
          <p className="subtexto">Sugestão de ordem: ver o fluxograma, fazer os exercícios com dicas, rever os flashcards e, no fim, o teste rápido.</p>

          {fluxos.length > 0 && (
            <section>
              <h2>1. Ver o processo</h2>
              <div className="atalhos">
                {fluxos.map((f) => (
                  <button key={f.id} className="atalho" onClick={() => ir(`fluxos/${f.id}`)}>
                    <span className="atalho-tipo">Fluxograma</span>
                    {f.titulo}
                  </button>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2>{fluxos.length ? "2" : "1"}. Treinar com dicas</h2>
            <div className="lista-conjuntos">
              {conjuntosModulo.map((c) => {
                const melhor = melhores[c.id];
                return (
                  <button key={c.id} className="conjunto" onClick={() => ir(`praticar/${c.id}`)}>
                    <span className="conjunto-corpo">
                      <span className="atalho-tipo">{c.exercicios.length} perguntas</span>
                      <strong>{c.titulo}</strong>
                      <small>{c.descricao}</small>
                      {melhor !== undefined && <span className="melhor">Melhor: {melhor}/{c.exercicios.length}</span>}
                    </span>
                    <span className="seta" aria-hidden="true">›</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h2>{fluxos.length ? "3" : "2"}. Memorizar e testar</h2>
            <div className="atalhos">
              {cartoesModulo.length > 0 && (
                <button className="atalho" onClick={() => ir(`cartoes/${numero}`)}>
                  <span className="atalho-tipo">Flashcards</span>
                  {cartoesModulo.length} cartões do módulo
                </button>
              )}
              <button className="atalho" onClick={() => ir(`praticar/aleatorio/${numero}`)}>
                <span className="atalho-tipo">Teste rápido</span>
                5 perguntas sorteadas
              </button>
              {testesModulo.map((t) => (
                <button key={t.id} className="atalho" onClick={() => ir(`testes-ia/${t.id}`)}>
                  <span className="atalho-tipo">Teste com IA</span>
                  {t.titulo}
                </button>
              ))}
            </div>
          </section>

          {avaliacoesModulo.length > 0 && (
            <section>
              <h2>Avaliações oficiais deste módulo</h2>
              <div className="atalhos">
                {avaliacoesModulo.map((a) => (
                  <button key={a.id} className="atalho" onClick={() => ir(`avaliacoes/${a.id}`)}>
                    <span className="atalho-tipo">Aula {a.aula}</span>
                    {a.titulo}
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <nav className="paginacao" aria-label="Outros módulos">
        {anterior ? <button className="botao secundario" onClick={() => ir(`curso/${anterior.numero}${sufixo}`)}>‹ Módulo {anterior.numero}</button> : <span />}
        {seguinte && <button className="botao secundario" onClick={() => ir(`curso/${seguinte.numero}${sufixo}`)}>Módulo {seguinte.numero} ›</button>}
      </nav>
    </div>
  );
}
