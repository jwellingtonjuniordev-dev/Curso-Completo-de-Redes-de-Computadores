// Motores genéricos de fluxogramas, alimentados por dados (src/data/fluxos.ts).
import { useState } from "react";
import { Controlos, useLeitor } from "./Leitor";

/* ---------- Árvore de decisão: o aluno escolhe o caminho ---------- */

export interface NoArvore {
  pergunta?: string;
  comando?: string;
  opcoes?: { rotulo: string; para: string }[];
  titulo?: string;
  conclusao?: string;
}

export interface DefArvore {
  tipo: "arvore";
  intro: string;
  inicio: string;
  nos: Record<string, NoArvore>;
}

export function Arvore({ def }: { def: DefArvore }) {
  const [caminho, setCaminho] = useState<{ id: string; resposta?: string }[]>([{ id: def.inicio }]);
  const atual = caminho[caminho.length - 1];
  const no = def.nos[atual.id];

  const escolher = (rotulo: string, para: string) =>
    setCaminho([...caminho.slice(0, -1), { ...atual, resposta: rotulo }, { id: para }]);
  const recuar = () => {
    if (caminho.length < 2) return;
    const anterior = caminho.slice(0, -1);
    anterior[anterior.length - 1] = { id: anterior[anterior.length - 1].id };
    setCaminho(anterior);
  };

  return (
    <div className="fluxo">
      <p className="fluxo-intro">{def.intro}</p>
      <ol className="fluxograma diag">
        {caminho.slice(0, -1).map((p) => (
          <li key={p.id} className="fx-no feito">
            <span className="fx-titulo">{def.nos[p.id].pergunta}</span>
            <span className={`fx-resposta ${p.resposta === "Não" ? "nao" : "sim"}`}>{p.resposta}</span>
          </li>
        ))}
        {no.pergunta ? (
          <li className="fx-no fx-decisao ativo">
            <span className="fx-titulo">{no.pergunta}</span>
            {no.comando && <code className="fx-comando">{no.comando}</code>}
            <div className="acoes">
              {no.opcoes?.map((o, i) => (
                <button key={o.rotulo} className={`botao ${i > 0 ? "secundario" : ""}`} onClick={() => escolher(o.rotulo, o.para)}>
                  {o.rotulo}
                </button>
              ))}
            </div>
          </li>
        ) : (
          <li className="fx-no fx-fim ativo" aria-live="polite">
            <span className="fx-etiqueta">{no.titulo}</span>
            <p>{no.conclusao}</p>
          </li>
        )}
      </ol>
      <div className="acoes">
        <button className="botao secundario" onClick={recuar} disabled={caminho.length < 2}>Recuar</button>
        <button className="botao secundario" onClick={() => setCaminho([{ id: def.inicio }])}>Recomeçar</button>
      </div>
    </div>
  );
}

/* ---------- Diagrama de sequência animado: mensagens entre atores ---------- */

export interface DefSequencia {
  tipo: "sequencia";
  intro: string;
  atores: { nome: string; icone: string; sub?: string }[];
  passos: { de: number; para: number; rotulo: string; texto: string; estado?: string }[];
  nota?: string;
}

const proprioMargem = (proprio: boolean, span: number) => (proprio ? "2px" : `${50 / span}%`);

export function Sequencia({ def }: { def: DefSequencia }) {
  const leitor = useLeitor(def.passos.length, 2600);
  const n = def.atores.length;
  const p = def.passos[leitor.passo];
  const estado = [...def.passos.slice(0, leitor.passo + 1)].reverse().find((x) => x.estado)?.estado;

  return (
    <div className="fluxo">
      <p className="fluxo-intro">{def.intro}</p>
      <div className="seq" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
        {def.atores.map((a, i) => (
          <div key={a.nome} className="seq-ator" style={{ gridColumn: i + 1 }}>
            <span className="dhcp-icone" aria-hidden="true">{a.icone}</span>
            <strong>{a.nome}</strong>
            {a.sub && <small>{a.sub}</small>}
          </div>
        ))}
        {def.atores.map((a, i) => (
          <div key={`linha-${a.nome}`} className="seq-vida" style={{ gridColumn: i + 1, gridRow: `2 / span ${def.passos.length}` }} />
        ))}
        {def.passos.map((m, i) => {
          const min = Math.min(m.de, m.para);
          const max = Math.max(m.de, m.para);
          const span = max - min + 1;
          const margem = proprioMargem(m.de === m.para, span);
          const proprio = m.de === m.para;
          const estadoMsg = i === leitor.passo ? "ativa" : i < leitor.passo ? "feita" : "";
          return (
            <div
              key={i}
              className={`seq-msg ${estadoMsg} ${m.para >= m.de ? "direita" : "esquerda"} ${proprio ? "propria" : ""}`}
              style={{ gridColumn: `${min + 1} / span ${span}`, gridRow: i + 2 }}
            >
              <span className="seq-rotulo" style={{ marginLeft: margem, marginRight: margem }}>{m.rotulo}</span>
              {!proprio && <span className="seq-seta" style={{ marginLeft: margem, marginRight: margem }} />}
            </div>
          );
        })}
      </div>
      {estado && <div className="seq-estado"><strong>Estado:</strong> {estado}</div>}
      <p className="fluxo-legenda" aria-live="polite"><strong>{p.rotulo}.</strong> {p.texto}</p>
      <Controlos leitor={leitor} total={def.passos.length} />
      {def.nota && <p className="nota">{def.nota}</p>}
    </div>
  );
}

/* ---------- Percurso por cenários: um fluxograma fixo percorrido passo a passo ---------- */

export interface DefPercurso {
  tipo: "percurso";
  intro: string;
  nos: { id: string; titulo: string; tipo?: "decisao" | "fim" }[];
  cenarios: { nome: string; descricao: string; passos: { no: string; texto: string; resultado?: string }[] }[];
}

export function Percurso({ def }: { def: DefPercurso }) {
  const [ci, setCi] = useState(0);
  const cenario = def.cenarios[ci];
  return (
    <div className="fluxo">
      <p className="fluxo-intro">{def.intro}</p>
      {def.cenarios.length > 1 && (
        <div className="cenarios" role="group" aria-label="Cenários">
          {def.cenarios.map((c, i) => (
            <button key={c.nome} className={i === ci ? "ativo" : ""} onClick={() => setCi(i)}>{c.nome}</button>
          ))}
        </div>
      )}
      <PercursoCenario key={ci} def={def} cenario={cenario} />
    </div>
  );
}

function PercursoCenario({ def, cenario }: { def: DefPercurso; cenario: DefPercurso["cenarios"][number] }) {
  const leitor = useLeitor(cenario.passos.length, 2200);
  const feitos = cenario.passos.slice(0, leitor.passo + 1);
  const atual = cenario.passos[leitor.passo];
  const visitados = new Map(feitos.map((p) => [p.no, p.resultado]));

  return (
    <>
      <p className="cenario-descricao">{cenario.descricao}</p>
      <ol className="fluxograma percurso">
        {def.nos.map((no) => {
          const visitado = visitados.has(no.id);
          const ativo = atual.no === no.id;
          const resultado = visitados.get(no.id);
          return (
            <li
              key={no.id}
              className={`fx-no ${no.tipo === "decisao" ? "fx-decisao" : ""} ${no.tipo === "fim" ? "fx-fim" : ""} ${ativo ? "ativo" : visitado ? "feito" : "por-visitar"}`}
            >
              <span className="fx-titulo">{no.titulo}</span>
              {visitado && resultado && (
                <span className={`fx-resposta ${/^(não|negado|negar|descartad)/i.test(resultado) ? "nao" : "sim"}`}>{resultado}</span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="fluxo-legenda" aria-live="polite">{atual.texto}</p>
      <Controlos leitor={leitor} total={cenario.passos.length} />
    </>
  );
}

export type DefFluxo = DefArvore | DefSequencia | DefPercurso;

export function FluxoDados({ def }: { def: DefFluxo }) {
  if (def.tipo === "arvore") return <Arvore def={def} />;
  if (def.tipo === "sequencia") return <Sequencia def={def} />;
  return <Percurso def={def} />;
}
