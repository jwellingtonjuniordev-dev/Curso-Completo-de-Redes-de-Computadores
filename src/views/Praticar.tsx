import { useState } from "react";
import { Barra, Cartao } from "../components/ui";
import { conjuntos, type ConjuntoExercicios } from "../data/exercicios";
import { CHAVE_EXERCICIOS, useGuardado } from "../hooks";

function Sessao({ conjunto, aoTerminar }: { conjunto: ConjuntoExercicios; aoTerminar: (certos: number) => void }) {
  const [indice, setIndice] = useState(0);
  const [escolha, setEscolha] = useState<number | null>(null);
  const [dicas, setDicas] = useState(0);
  const [certos, setCertos] = useState(0);
  const [semDica, setSemDica] = useState(0);
  const [fim, setFim] = useState(false);

  const ex = conjunto.exercicios[indice];
  const total = conjunto.exercicios.length;

  const responder = (i: number) => {
    if (escolha !== null) return;
    setEscolha(i);
    if (i === ex.correta) {
      setCertos((c) => c + 1);
      if (dicas === 0) setSemDica((s) => s + 1);
    }
  };

  const seguinte = () => {
    if (indice + 1 >= total) {
      setFim(true);
      aoTerminar(certos);
      return;
    }
    setIndice(indice + 1);
    setEscolha(null);
    setDicas(0);
  };

  if (fim) {
    const pct = Math.round((certos / total) * 100);
    return (
      <Cartao className="resultado-final">
        <p className="numero-grande">{certos}<small>/{total}</small></p>
        <Barra valor={pct} meta={80} />
        <p>
          {pct >= 80
            ? "Muito bem! Estás acima dos 80%."
            : "Ainda abaixo dos 80%. Revê as explicações e os flashcards deste tema e tenta de novo."}
          {" "}Acertaste {semDica} sem pedir dicas.
        </p>
        {conjunto.preparaAvaliacao && pct >= 80 && (
          <p className="nota">Quando te sentires seguro, responde à avaliação {conjunto.preparaAvaliacao} no chat do curso.</p>
        )}
        <button className="botao" onClick={() => { setIndice(0); setEscolha(null); setDicas(0); setCertos(0); setSemDica(0); setFim(false); }}>
          Repetir
        </button>
      </Cartao>
    );
  }

  const respondido = escolha !== null;
  return (
    <div className="sessao">
      <div className="sessao-topo">
        <span>Pergunta {indice + 1} de {total}</span>
        <span>{certos} certas</span>
      </div>
      <Barra valor={Math.round((indice / total) * 100)} />
      <h2 className="pergunta">{ex.pergunta}</h2>
      <div className="opcoes">
        {ex.opcoes.map((o, i) => {
          let classe = "opcao";
          if (respondido && i === ex.correta) classe += " certa";
          else if (respondido && i === escolha) classe += " errada";
          return (
            <button key={o} className={classe} onClick={() => responder(i)} disabled={respondido}>
              <span className="letra">{"ABCD"[i]}</span>
              <span>{o}</span>
            </button>
          );
        })}
      </div>

      {!respondido && (
        <div className="dicas">
          {ex.dicas.slice(0, dicas).map((d, i) => (
            <p key={i} className="dica"><strong>Dica {i + 1}:</strong> {d}</p>
          ))}
          {dicas < ex.dicas.length && (
            <button className="botao secundario" onClick={() => setDicas(dicas + 1)}>
              {dicas === 0 ? "Preciso de uma dica" : "Outra dica"}
            </button>
          )}
        </div>
      )}

      {respondido && (
        <div className={`feedback ${escolha === ex.correta ? "certo" : "errado"}`} aria-live="polite">
          <strong>{escolha === ex.correta ? "Certo!" : "Ainda não."}</strong> {ex.explicacao}
          <button className="botao largo" onClick={seguinte}>{indice + 1 >= total ? "Ver resultado" : "Seguinte"}</button>
        </div>
      )}
    </div>
  );
}

export default function Praticar({ conjuntoId, ir }: { conjuntoId?: string; ir: (r: string) => void }) {
  const [melhores, setMelhores] = useGuardado<Record<string, number>>(CHAVE_EXERCICIOS, {});
  const conjunto = conjuntos.find((c) => c.id === conjuntoId);

  if (conjunto) {
    return (
      <div className="vista">
        <button className="voltar" onClick={() => ir("praticar")}>‹ Praticar</button>
        <h1>{conjunto.titulo}</h1>
        <p className="subtexto">{conjunto.descricao}</p>
        <Sessao
          key={conjunto.id}
          conjunto={conjunto}
          aoTerminar={(certos) => setMelhores((m) => ({ ...m, [conjunto.id]: Math.max(m[conjunto.id] ?? 0, certos) }))}
        />
      </div>
    );
  }

  const preparacao = conjuntos.filter((c) => c.preparaAvaliacao);
  const revisao = conjuntos.filter((c) => !c.preparaAvaliacao);

  const Lista = ({ itens }: { itens: ConjuntoExercicios[] }) => (
    <div className="lista-conjuntos">
      {itens.map((c) => {
        const melhor = melhores[c.id];
        const pct = melhor !== undefined ? Math.round((melhor / c.exercicios.length) * 100) : null;
        return (
          <button key={c.id} className="conjunto" onClick={() => ir(`praticar/${c.id}`)}>
            <span className="conjunto-corpo">
              <span className="atalho-tipo">Módulo {c.modulo} · {c.exercicios.length} perguntas</span>
              <strong>{c.titulo}</strong>
              <small>{c.descricao}</small>
              {pct !== null && <span className="melhor">Melhor: {melhor}/{c.exercicios.length} ({pct}%)</span>}
            </span>
            <span className="seta" aria-hidden="true">›</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="vista">
      <h1>Praticar</h1>
      <p className="subtexto">Exercícios de treino com dicas. Pede uma dica quando precisares: cada uma aponta o método, nunca a resposta. Estes exercícios não são as avaliações.</p>
      <h2>Preparar as avaliações pendentes</h2>
      <Lista itens={preparacao} />
      <h2>Revisão</h2>
      <Lista itens={revisao} />
    </div>
  );
}
