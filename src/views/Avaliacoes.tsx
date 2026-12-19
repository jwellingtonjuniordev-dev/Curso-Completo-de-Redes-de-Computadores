import { useEffect, useMemo, useState } from "react";
import { Barra, Cartao } from "../components/ui";
import { MINIMO, avaliacoesOficiais, type AvaliacaoOficial } from "../data/avaliacoes";
import {
  apagarRascunho,
  carregarAvaliacoes,
  guardarRascunho,
  lerRascunho,
  submeterAvaliacao,
  useAvaliacoes,
  type Rascunho,
  type ResultadoAvaliacao,
} from "../lib/avaliacoes";
import { criarCodigo, useSync } from "../lib/progresso";
import { explicarAvaliacao, lerExplicacao, mensagemErroIA, useIaDisponivel, type ExplicacaoAvaliacao } from "../lib/ia";
import { testesIA } from "../data/testes-ia";

const LETRAS = "ABCDEF";

function baralhar<T>(lista: T[]): T[] {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const pct = (r: ResultadoAvaliacao) => Math.round((r.certas / r.total) * 100);

function novoRascunho(a: AvaliacaoOficial): Rascunho {
  return {
    ordem: baralhar(a.perguntas.map((p) => p.id)),
    opcoes: Object.fromEntries(a.perguntas.map((p) => [p.id, baralhar(p.opcoes.map((_, i) => i))])),
    respostas: {},
  };
}

function textoParaChat(a: AvaliacaoOficial, r: ResultadoAvaliacao) {
  const linhas = a.perguntas.map((p, i) => `${i + 1}) ${LETRAS[r.respostas[p.id]]}`);
  return `${a.titulo} (feita no site): ${linhas.join(" · ")} · Resultado: ${r.certas}/${r.total} (${pct(r)}%)`;
}

/* ---------- Resultado e correção ---------- */

function Correcao({ a, r, codigo, ir }: { a: AvaliacaoOficial; r: ResultadoAvaliacao; codigo: string | null; ir: (rota: string) => void }) {
  const [copiado, setCopiado] = useState(false);
  const aprovado = pct(r) >= MINIMO;
  const ia = useIaDisponivel();
  const [exp, setExp] = useState<ExplicacaoAvaliacao | null>(() => lerExplicacao(a.id));
  const [aPedir, setAPedir] = useState(false);
  const [erroIa, setErroIa] = useState<string | null>(null);
  const erros = r.total - r.certas;
  const treino = testesIA.find((t) => t.aula === a.aula);
  const pedirExplicacao = async () => {
    if (!codigo) return;
    setAPedir(true);
    setErroIa(null);
    const res = await explicarAvaliacao(codigo, a.id);
    setAPedir(false);
    if (res.ok) setExp(res.explicacao);
    else setErroIa(mensagemErroIA(res.erro));
  };
  return (
    <>
      <Cartao className="resultado-final">
        <p className="numero-grande">{r.certas}<small>/{r.total}</small></p>
        <Barra valor={pct(r)} meta={MINIMO} />
        <p>
          <strong>{pct(r)}%.</strong>{" "}
          {a.tipo === "consolidacao"
            ? "Exercícios corrigidos e registados."
            : aprovado
              ? "Objetivo atingido! Esta aula fica fechada."
              : "Abaixo dos 80%. Revê a correção em baixo; a seguir há reforço e uma nova avaliação de recuperação no chat do curso."}
        </p>
        <p className="nota">Feita a {new Date(r.t).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" })}.</p>
        <button
          className="botao secundario largo"
          onClick={() => {
            void navigator.clipboard?.writeText(textoParaChat(a, r)).then(() => setCopiado(true));
          }}
        >
          {copiado ? "Copiado! Cola no chat do curso" : "Copiar resultado para o chat do curso"}
        </button>
      </Cartao>
      {(erros > 0 || treino) && (
        <Cartao className="destaque explicacao-ia">
          <h3>Aprender com os erros</h3>
          {exp ? (
            <>
              <p>{exp.resumo}</p>
              {exp.revisao.length > 0 && (
                <ul className="lista-revisao">
                  {exp.revisao.map((x, i) => <li key={i}><strong>{x.topico}.</strong> {x.motivo}</li>)}
                </ul>
              )}
              <p className="nota">A explicação de cada erro aparece em baixo, na correção.</p>
            </>
          ) : erros > 0 && ia && codigo ? (
            <>
              <p>A IA explica cada resposta errada: porque é que a opção que escolheste parecia certa, qual é a ideia correta e como não voltar a errar.</p>
              <button className="botao largo" onClick={() => void pedirExplicacao()} disabled={aPedir}>
                {aPedir ? "A preparar a explicação…" : `Explicar ${erros === 1 ? "o meu erro" : `os meus ${erros} erros`} com IA`}
              </button>
              {erroIa && <p className="mensagem erro">{erroIa}</p>}
            </>
          ) : erros > 0 ? (
            <p>Lê a explicação de cada pergunta em baixo.</p>
          ) : null}
          {treino && (
            <button className="ligacao" onClick={() => ir(`testes-ia/${treino.id}`)}>
              Treinar esta aula com perguntas abertas corrigidas por IA →
            </button>
          )}
        </Cartao>
      )}
      <h2>Correção</h2>
      <ol className="lista-correcao">
        {a.perguntas.map((p, i) => {
          const escolhida = r.respostas[p.id];
          const c = r.correcao[p.id];
          const certa = escolhida === c?.correta;
          return (
            <li key={p.id} className={`cartao correcao ${certa ? "certo" : "errado"}`}>
              <p className="correcao-titulo"><strong>{i + 1}.</strong> {p.enunciado}</p>
              <p>
                A tua resposta: <strong>{LETRAS[escolhida]}) {p.opcoes[escolhida]}</strong> {certa ? "✓" : "✗"}
              </p>
              {!certa && c && (
                <p>Resposta certa: <strong>{LETRAS[c.correta]}) {p.opcoes[c.correta]}</strong></p>
              )}
              {!certa && exp?.explicacoes[p.id] && <p className="feedback-ia" data-origem="IA">{exp.explicacoes[p.id]}</p>}
              {c?.explicacao && <p className="nota">{c.explicacao}</p>}
            </li>
          );
        })}
      </ol>
      <p className="nota">As letras correspondem à ordem original das opções, a mesma do chat do curso.</p>
    </>
  );
}

/* ---------- Responder ---------- */

function Responder({ a, codigo, aoTerminar }: { a: AvaliacaoOficial; codigo: string; aoTerminar: () => void }) {
  const [r, setR] = useState<Rascunho>(() => lerRascunho(a.id) ?? novoRascunho(a));
  const [indice, setIndice] = useState(() => {
    const i = r.ordem.findIndex((q) => r.respostas[q] === undefined);
    return i === -1 ? r.ordem.length : i;
  });
  const [confirmar, setConfirmar] = useState(false);
  const [aEnviar, setAEnviar] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => guardarRascunho(a.id, r), [a.id, r]);

  const total = r.ordem.length;
  const respondidas = Object.keys(r.respostas).length;
  const rever = indice >= total;

  const escolher = (q: string, original: number) => {
    setR({ ...r, respostas: { ...r.respostas, [q]: original } });
    setConfirmar(false);
  };

  const submeter = async () => {
    setAEnviar(true);
    setErro(null);
    const res = await submeterAvaliacao(codigo, a.id, r.respostas);
    setAEnviar(false);
    if (res.ok || res.erro === "ja-submetida") {
      apagarRascunho(a.id);
      aoTerminar();
    } else {
      setErro(res.erro === "offline" ? "Sem ligação à Internet. As tuas respostas estão guardadas: tenta de novo quando houver rede." : "Não foi possível submeter. As respostas estão guardadas: tenta outra vez.");
    }
  };

  if (rever) {
    return (
      <div className="sessao">
        <h2>Rever as respostas</h2>
        <p className="subtexto">{respondidas} de {total} respondidas. Toca numa pergunta para mudar a resposta.</p>
        <ol className="lista-rever">
          {r.ordem.map((q, i) => {
            const p = a.perguntas.find((x) => x.id === q)!;
            const v = r.respostas[q];
            return (
              <li key={q}>
                <button className="rever-item" onClick={() => setIndice(i)}>
                  <span>{i + 1}. {p.enunciado}</span>
                  <strong>{v === undefined ? "Por responder" : p.opcoes[v]}</strong>
                </button>
              </li>
            );
          })}
        </ol>
        {respondidas < total ? (
          <p className="nota">Responde a todas as perguntas para poderes submeter.</p>
        ) : confirmar ? (
          <div className="confirmar">
            <p><strong>Submeter agora?</strong> Depois de submeter não podes alterar as respostas.</p>
            <div className="acoes">
              <button className="botao" onClick={() => void submeter()} disabled={aEnviar}>{aEnviar ? "A submeter…" : "Sim, submeter"}</button>
              <button className="botao secundario" onClick={() => setConfirmar(false)} disabled={aEnviar}>Ainda não</button>
            </div>
          </div>
        ) : (
          <button className="botao largo" onClick={() => setConfirmar(true)}>Submeter avaliação</button>
        )}
        {erro && <p className="mensagem erro">{erro}</p>}
      </div>
    );
  }

  const qid = r.ordem[indice];
  const p = a.perguntas.find((x) => x.id === qid)!;
  const escolhida = r.respostas[qid];
  return (
    <div className="sessao">
      <div className="sessao-topo">
        <span>Pergunta {indice + 1} de {total}</span>
        <span>{respondidas} respondidas</span>
      </div>
      <Barra valor={Math.round((respondidas / total) * 100)} />
      <h2 className="pergunta" key={qid}>{p.enunciado}</h2>
      <div className="opcoes">
        {r.opcoes[qid].map((original, i) => (
          <button
            key={`${qid}-${original}`}
            className={`opcao ${escolhida === original ? "escolhida" : ""}`}
            onClick={() => escolher(qid, original)}
            aria-pressed={escolhida === original}
          >
            <span className="letra">{LETRAS[i]}</span>
            <span>{p.opcoes[original]}</span>
          </button>
        ))}
      </div>
      <div className="acoes">
        <button className="botao secundario" onClick={() => setIndice(indice - 1)} disabled={indice === 0}>Anterior</button>
        <button className="botao" onClick={() => setIndice(indice + 1)} disabled={escolhida === undefined}>
          {indice + 1 >= total ? "Rever e submeter" : "Seguinte"}
        </button>
      </div>
      <p className="nota">Sem dicas nem correção até submeteres. As respostas ficam guardadas neste dispositivo se saíres a meio.</p>
    </div>
  );
}

/* ---------- Vista ---------- */

export default function Avaliacoes({ id, ir }: { id?: string; ir: (r: string) => void }) {
  const sync = useSync();
  const estado = useAvaliacoes();
  const [aResponder, setAResponder] = useState(false);

  useEffect(() => {
    void carregarAvaliacoes(sync.codigo);
  }, [sync.codigo]);

  const a = useMemo(() => avaliacoesOficiais.find((x) => x.id === id), [id]);

  if (a) {
    const r = estado.resultados[a.id];
    const ativa = estado.ativas[a.id];
    return (
      <div className="vista">
        <p className="sobretitulo">Módulo {a.modulo} · Aula {a.aula}</p>
        <h1>{a.titulo}</h1>
        <p className="subtexto">{a.descricao}</p>
        {r ? (
          <Correcao a={a} r={r} codigo={sync.codigo} ir={ir} />
        ) : !sync.codigo ? (
          <Cartao className="destaque">
            <p>As avaliações ficam ligadas ao teu código de sincronização: assim o resultado fica guardado em todos os dispositivos e cada avaliação só se faz uma vez.</p>
            <button className="botao largo" onClick={() => void criarCodigo()}>Criar o meu código</button>
            <button className="ligacao" onClick={() => ir("sincronizar")}>Já tenho um código noutro dispositivo →</button>
          </Cartao>
        ) : !estado.carregado ? (
          <p>A carregar…</p>
        ) : !ativa ? (
          <Cartao>
            <p>{estado.erro ? "Não foi possível contactar o servidor. Verifica a ligação e tenta de novo." : "Esta avaliação ainda não está disponível no site."}</p>
            <button className="botao secundario" onClick={() => void carregarAvaliacoes(sync.codigo, true)}>Tentar de novo</button>
          </Cartao>
        ) : aResponder || lerRascunho(a.id) ? (
          <Responder a={a} codigo={sync.codigo} aoTerminar={() => { setAResponder(false); void carregarAvaliacoes(sync.codigo, true); }} />
        ) : (
          <Cartao className="destaque">
            <ul className="regras">
              <li>{a.perguntas.length} perguntas de escolha múltipla, uma só resposta certa em cada.</li>
              <li>A ordem das perguntas e das opções é sorteada.</li>
              <li>Sem dicas. Podes rever e mudar as respostas antes de submeter.</li>
              <li>Só se submete uma vez. A correção aparece logo a seguir.</li>
              {a.tipo === "avaliacao" && <li>Objetivo: {MINIMO}% ou mais.</li>}
            </ul>
            <button className="botao largo" onClick={() => setAResponder(true)}>Começar</button>
          </Cartao>
        )}
      </div>
    );
  }

  return (
    <div className="vista">
      <h1>Avaliações</h1>
      <p className="subtexto">
        Aqui medes o que aprendeste. As <strong>avaliações oficiais</strong> fecham cada aula (objetivo: {MINIMO}% ou mais) e só se fazem uma vez. Os <strong>testes com IA</strong> podes repetir quando quiseres para treinar respostas escritas.
      </p>
      <button className="cartao-avaliacoes ia" onClick={() => ir("testes-ia")}>
        <span>
          <span className="atalho-tipo">Treino · corrigido por IA</span>
          <strong>Testes com IA e revisão sugerida</strong>
          <small>Perguntas abertas e de escolha múltipla por módulo e por aula. A IA corrige o que escreves, explica cada erro e diz-te o que rever.</small>
        </span>
        <span className="seta" aria-hidden="true">›</span>
      </button>
      <h2>Avaliações oficiais das aulas</h2>
      {!sync.codigo && (
        <button className="aviso-sync" onClick={() => ir("sincronizar")}>
          Para fazer avaliações precisas de um código de sincronização. Toca para criar ou ligar o teu →
        </button>
      )}
      <div className="lista-conjuntos">
        {avaliacoesOficiais.map((x) => {
          const r = estado.resultados[x.id];
          const rasc = !r && lerRascunho(x.id);
          return (
            <button key={x.id} className="conjunto" onClick={() => ir(`avaliacoes/${x.id}`)}>
              <span className="conjunto-corpo">
                <span className="atalho-tipo">Aula {x.aula} · {x.perguntas.length} perguntas</span>
                <strong>{x.titulo}</strong>
                {r ? (
                  <span className={pct(r) >= MINIMO || x.tipo === "consolidacao" ? "melhor" : "melhor abaixo"}>
                    Feita: {r.certas}/{r.total} ({pct(r)}%)
                  </span>
                ) : (
                  <small>{rasc ? "Em curso: continua onde paraste" : estado.carregado && estado.ativas[x.id] === false ? "Ainda não disponível" : "Por fazer"}</small>
                )}
              </span>
              <span className="seta" aria-hidden="true">›</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
