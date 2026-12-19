import { useState } from "react";
import { Barra, Cartao } from "../components/ui";
import { conjuntos, type ConjuntoExercicios, type Exercicio } from "../data/exercicios";
import { modulos } from "../data/curso";
import { iniciarTentativa, registarExercicios, registarResposta, useProgresso } from "../lib/progresso";

function baralhar<T>(lista: T[]): T[] {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Sorteia a ordem das perguntas e, em cada uma, a ordem das opções (a resposta certa acompanha a sua opção).
function sortear<T extends Exercicio>(exercicios: T[], quantas?: number): T[] {
  return baralhar(exercicios)
    .slice(0, quantas ?? exercicios.length)
    .map((ex) => {
      const ordem = baralhar(ex.opcoes.map((_, i) => i));
      return { ...ex, opcoes: ordem.map((i) => ex.opcoes[i]), correta: ordem.indexOf(ex.correta) };
    });
}

const TAMANHO_TESTE = 5;
const todasAsPerguntas = conjuntos.flatMap((c) => c.exercicios.map((e) => ({ ...e, modulo: c.modulo })));

type ExercicioComModulo = Exercicio & { modulo?: number };

function Sessao({
  conjunto,
  quantas,
  tipo,
  ref,
  aoTerminar,
}: {
  conjunto: ConjuntoExercicios;
  quantas?: number;
  tipo: "treino" | "aleatorio";
  ref: string;
  aoTerminar?: (certos: number) => void;
}) {
  const [exercicios, setExercicios] = useState<ExercicioComModulo[]>(() => sortear(conjunto.exercicios, quantas));
  const novaTentativa = (n: number) => iniciarTentativa(tipo, ref, conjunto.titulo, n);
  const [tentativa, setTentativa] = useState(() => novaTentativa(exercicios.length));
  const [indice, setIndice] = useState(0);
  const [escolha, setEscolha] = useState<number | null>(null);
  const [dicas, setDicas] = useState(0);
  const [certos, setCertos] = useState(0);
  const [semDica, setSemDica] = useState(0);
  const [fim, setFim] = useState(false);

  const ex = exercicios[indice];
  const total = exercicios.length;

  const responder = (i: number) => {
    if (escolha !== null) return;
    setEscolha(i);
    registarResposta(tentativa, ex.id, i === ex.correta, ex.modulo ?? conjunto.modulo);
    if (i === ex.correta) {
      setCertos((c) => c + 1);
      if (dicas === 0) setSemDica((s) => s + 1);
    }
  };

  const seguinte = () => {
    if (indice + 1 >= total) {
      setFim(true);
      aoTerminar?.(certos);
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
        <button className="botao" onClick={() => { const novos = sortear(conjunto.exercicios, quantas); setExercicios(novos); setTentativa(novaTentativa(novos.length)); setIndice(0); setEscolha(null); setDicas(0); setCertos(0); setSemDica(0); setFim(false); }}>
          {quantas ? "Sortear outras perguntas" : "Repetir (nova ordem)"}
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
      <h2 className="pergunta" key={ex.id}>{ex.pergunta}</h2>
      <div className="opcoes">
        {ex.opcoes.map((o, i) => {
          let classe = "opcao";
          if (respondido && i === ex.correta) classe += " certa";
          else if (respondido && i === escolha) classe += " errada";
          return (
            <button key={`${ex.id}-${o}`} className={classe} onClick={() => responder(i)} disabled={respondido}>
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

export default function Praticar({ conjuntoId, extra, ir }: { conjuntoId?: string; extra?: string; ir: (r: string) => void }) {
  const melhores = useProgresso().exercicios;
  const conjunto = conjuntos.find((c) => c.id === conjuntoId);
  const [moduloTeste, setModuloTeste] = useState<string>("todos");

  if (conjuntoId === "aleatorio") {
    const m = extra && extra !== "todos" ? Number(extra) : null;
    const banco = m ? todasAsPerguntas.filter((e) => e.modulo === m) : todasAsPerguntas;
    const virtual: ConjuntoExercicios = {
      id: "aleatorio",
      titulo: m ? `Teste aleatório · Módulo ${m}` : "Teste aleatório · Todos",
      modulo: m ?? 0,
      descricao: "",
      exercicios: banco,
    };
    return (
      <div className="vista">
        <button className="voltar" onClick={() => ir("praticar")}>‹ Praticar</button>
        <h1>Teste aleatório</h1>
        <p className="subtexto">
          {Math.min(TAMANHO_TESTE, banco.length)} perguntas sorteadas {m ? `do Módulo ${m}` : "de todos os módulos"}, com as opções baralhadas. Objetivo: 80% ou mais, como nas avaliações.
        </p>
        <Sessao key={`aleatorio-${extra}`} conjunto={virtual} quantas={TAMANHO_TESTE} tipo="aleatorio" ref={m ? `m${m}` : "todos"} />
      </div>
    );
  }

  if (conjunto) {
    return (
      <div className="vista">
        <button className="voltar" onClick={() => ir("praticar")}>‹ Praticar</button>
        <h1>{conjunto.titulo}</h1>
        <p className="subtexto">{conjunto.descricao}</p>
        <Sessao
          key={conjunto.id}
          conjunto={conjunto}
          tipo="treino"
          ref={conjunto.id}
          aoTerminar={(certos) => registarExercicios(conjunto.id, certos)}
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
      <p className="subtexto">Exercícios de treino com dicas. Pede uma dica quando precisares: cada uma aponta o método, nunca a resposta. Em cada sessão, a ordem das perguntas e das opções é sorteada. Estes exercícios não são as avaliações.</p>
      <button className="cartao-avaliacoes" onClick={() => ir("avaliacoes")}>
        <span>
          <span className="atalho-tipo">Oficial</span>
          <strong>Avaliações das aulas</strong>
          <small>3.2 (recuperação), 3.4 (verificação), 3.5 e exercícios de consolidação da 3.5. Corrigidas no servidor e registadas no teu progresso.</small>
        </span>
        <span className="seta" aria-hidden="true">›</span>
      </button>
      <button className="cartao-avaliacoes ia" onClick={() => ir("testes-ia")}>
        <span>
          <span className="atalho-tipo">Novo · corrigido por IA</span>
          <strong>Testes com IA e revisão sugerida</strong>
          <small>Perguntas abertas e de escolha múltipla por aula. A IA corrige o que escreves, explica cada erro e diz-te o que rever.</small>
        </span>
        <span className="seta" aria-hidden="true">›</span>
      </button>
      <Cartao className="destaque teste-aleatorio">
        <h2>Teste aleatório</h2>
        <p className="subtexto">{TAMANHO_TESTE} perguntas sorteadas do banco de {todasAsPerguntas.length}, no formato das avaliações. Cada teste é diferente.</p>
        <label className="campo">
          <span>Perguntas de</span>
          <select value={moduloTeste} onChange={(e) => setModuloTeste(e.target.value)}>
            <option value="todos">Todos os módulos</option>
            {modulos.map((md) => (
              <option key={md.numero} value={String(md.numero)}>Módulo {md.numero}: {md.titulo}</option>
            ))}
          </select>
        </label>
        <button className="botao largo" onClick={() => ir(`praticar/aleatorio/${moduloTeste}`)}>Sortear perguntas</button>
      </Cartao>
      <h2>Preparar as avaliações pendentes</h2>
      <Lista itens={preparacao} />
      <h2>Revisão</h2>
      <Lista itens={revisao} />
    </div>
  );
}
