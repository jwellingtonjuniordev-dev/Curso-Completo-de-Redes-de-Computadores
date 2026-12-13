import { useMemo, useState } from "react";
import {
  aulasModulo3,
  avaliacoes,
  conceitosAReforcar,
  conceitosDominados,
  laboratorios,
  modulos,
  pdus,
  proximosPassos,
  ultimaAtualizacao,
  type Estado,
  type Modulo,
} from "./data";

const rotulo: Record<Estado, string> = {
  concluido: "Concluído",
  "em-curso": "Em curso",
  pendente: "Avaliação pendente",
  "por-iniciar": "Por iniciar",
};

function Selo({ estado, texto }: { estado: Estado; texto?: string }) {
  return <span className={`selo selo-${estado}`}>{texto ?? rotulo[estado]}</span>;
}

type Filtro = "todos" | Estado;

function CartaoModulo({ modulo }: { modulo: Modulo }) {
  const [aberto, setAberto] = useState(modulo.estado === "em-curso");
  return (
    <article className={`modulo modulo-${modulo.estado}`}>
      <button
        className="modulo-cabecalho"
        aria-expanded={aberto}
        onClick={() => setAberto((a) => !a)}
      >
        <span className="modulo-numero">{String(modulo.numero).padStart(2, "0")}</span>
        <span className="modulo-titulo">{modulo.titulo}</span>
        <Selo estado={modulo.estado} />
      </button>
      {aberto && (
        <ul className="conteudos">
          {modulo.conteudos.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function App() {
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const concluidos = modulos.filter((m) => m.estado === "concluido").length;
  const aulasConcluidas = aulasModulo3.filter((a) => a.estado === "concluido").length;
  const progresso = Math.round(
    ((concluidos + aulasConcluidas / aulasModulo3.length) / modulos.length) * 100,
  );
  const progressoM3 = Math.round((aulasConcluidas / aulasModulo3.length) * 100);
  const avaliacoesFeitas = avaliacoes.filter((a) => a.percentagem !== undefined);
  const media = Math.round(
    avaliacoesFeitas.reduce((s, a) => s + (a.percentagem ?? 0), 0) / avaliacoesFeitas.length,
  );

  const visiveis = useMemo(
    () => (filtro === "todos" ? modulos : modulos.filter((m) => m.estado === filtro)),
    [filtro],
  );

  return (
    <>
      <header className="topo">
        <div className="largura">
          <p className="sobretitulo">16 módulos · Português europeu</p>
          <h1>Curso Completo de Redes de Computadores</h1>
          <p className="lead">
            Dos fundamentos ao projeto final: modelos OSI e TCP/IP, endereçamento, sub-redes,
            switching, routing, Wi-Fi, Windows, segurança e redes empresariais.
          </p>
          <nav className="menu">
            <a href="#progresso">Progresso</a>
            <a href="#modulos">Módulos</a>
            <a href="#modulo-3">Módulo 3</a>
            <a href="#avaliacoes">Avaliações</a>
            <a href="#laboratorios">Laboratórios</a>
            <a href="#proximos">Próximos passos</a>
          </nav>
        </div>
      </header>

      <main className="largura">
        <section id="progresso">
          <h2>Progresso do aluno</h2>
          <p className="subtexto">Última atualização: {ultimaAtualizacao}</p>
          <div className="barra" role="progressbar" aria-valuenow={progresso} aria-valuemin={0} aria-valuemax={100}>
            <div className="barra-preenchida" style={{ width: `${progresso}%` }} />
          </div>
          <p className="barra-legenda">{progresso}% do curso concluído</p>
          <div className="estatisticas">
            <div className="estatistica">
              <span className="valor">
                {concluidos}<small>/{modulos.length}</small>
              </span>
              <span className="legenda">Módulos concluídos</span>
            </div>
            <div className="estatistica">
              <span className="valor">M3</span>
              <span className="legenda">Módulo em curso ({progressoM3}% das aulas)</span>
            </div>
            <div className="estatistica">
              <span className="valor">3.5</span>
              <span className="legenda">Aula em curso</span>
            </div>
            <div className="estatistica">
              <span className="valor">{media}%</span>
              <span className="legenda">Média das avaliações feitas (objetivo ≥ 80%)</span>
            </div>
          </div>
          <div className="duas-colunas">
            <div className="painel">
              <h3>Conceitos dominados</h3>
              <ul>{conceitosDominados.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
            <div className="painel">
              <h3>A reforçar</h3>
              <ul>{conceitosAReforcar.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="modulos">
          <h2>Estrutura do curso</h2>
          <div className="filtros" role="group" aria-label="Filtrar módulos">
            {(["todos", "concluido", "em-curso", "por-iniciar"] as Filtro[]).map((f) => (
              <button
                key={f}
                className={filtro === f ? "ativo" : ""}
                onClick={() => setFiltro(f)}
              >
                {f === "todos" ? "Todos" : rotulo[f as Estado]}
              </button>
            ))}
          </div>
          <div className="grelha">
            {visiveis.map((m) => (
              <CartaoModulo key={m.numero} modulo={m} />
            ))}
          </div>
        </section>

        <section id="modulo-3">
          <h2>Módulo 3: aulas</h2>
          <ol className="linha-tempo">
            {aulasModulo3.map((a) => (
              <li key={a.codigo} className={`aula aula-${a.estado}`}>
                <div className="aula-cabecalho">
                  <strong>Aula {a.codigo}</strong>
                  <span>{a.titulo}</span>
                  <Selo estado={a.estado} />
                </div>
                <p>{a.resumo}</p>
              </li>
            ))}
          </ol>
          <div className="painel">
            <h3>Lembrete: PDU por camada</h3>
            <table>
              <thead>
                <tr><th>Camada</th><th>PDU</th></tr>
              </thead>
              <tbody>
                {pdus.map((p) => (
                  <tr key={p.camada}><td>{p.camada}</td><td>{p.pdu}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="avaliacoes">
          <h2>Avaliações</h2>
          <p className="subtexto">
            5 perguntas de escolha múltipla por aula, uma só correta. Objetivo: 80% ou mais.
          </p>
          <table className="tabela-avaliacoes">
            <thead>
              <tr><th>Aula</th><th>Resultado</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {avaliacoes.map((a) => (
                <tr key={a.aula}>
                  <td>{a.aula}</td>
                  <td>
                    {a.resultado}
                    {a.percentagem !== undefined && <span className="pct"> ({a.percentagem}%)</span>}
                  </td>
                  <td><Selo estado={a.estado} texto={a.nota} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="laboratorios">
          <h2>Laboratórios práticos</h2>
          <div className="duas-colunas">
            {laboratorios.map((l) => (
              <div className="painel" key={l.aula}>
                <div className="aula-cabecalho">
                  <strong>Aula {l.aula}</strong>
                  <Selo estado={l.estado} />
                </div>
                <h3>{l.titulo}</h3>
                <ul className="comandos">
                  {l.passos.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="proximos">
          <h2>Próximos passos</h2>
          <ol className="passos">
            {proximosPassos.map((p) => <li key={p}>{p}</li>)}
          </ol>
        </section>
      </main>

      <footer className="rodape">
        <div className="largura">Curso Completo de Redes de Computadores · Atualizado a {ultimaAtualizacao}</div>
      </footer>
    </>
  );
}
