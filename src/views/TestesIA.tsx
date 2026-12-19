import { useEffect, useMemo, useState } from "react";
import { Barra, Cartao } from "../components/ui";
import { MINIMO, avaliacoesOficiais } from "../data/avaliacoes";
import { testeIA, testesIA, type TesteIA } from "../data/testes-ia";
import { carregarAvaliacoes, useAvaliacoes } from "../lib/avaliacoes";
import {
  calcularDificuldades,
  contextoParaIA,
  corrigirTeste,
  guardarRascunhoIA,
  lerPlano,
  lerRascunhoIA,
  lerResultados,
  mensagemErroIA,
  pctIA,
  pedirPlano,
  useIaDisponivel,
  type CorrecaoPergunta,
  type Dificuldade,
  type PlanoRevisao,
  type RascunhoIA,
  type ResultadoIA,
  textoParaChatIA,
  corrigirComOllama,
  guardarConfigOllama,
  lerConfigOllama,
  modelosOllama,
  MODELO_OLLAMA_RECOMENDADO,
} from "../lib/ia";
import { criarCodigo, useProgresso, useSync } from "../lib/progresso";
import { fluxosInfo } from "./Fluxos";

const LETRAS = "ABCDEF";

function baralhar<T>(lista: T[]): T[] {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function novoRascunho(t: TesteIA): RascunhoIA {
  return {
    ordem: baralhar(t.perguntas.map((p) => p.id)),
    opcoes: Object.fromEntries(t.perguntas.filter((p) => p.opcoes).map((p) => [p.id, baralhar(p.opcoes!.map((_, i) => i))])),
    respostas: {},
  };
}

const respondida = (v: number | string | undefined) => (typeof v === "string" ? v.trim().length >= 3 : v !== undefined);

const ROTULO_ESTADO: Record<CorrecaoPergunta["estado"], string> = {
  certa: "Certa",
  parcial: "Parcialmente certa",
  errada: "Errada",
  "sem-ia": "Por corrigir",
};

// Que avaliação oficial falta fazer antes deste teste (para não antecipar respostas).
function useBloqueio() {
  const { resultados } = useAvaliacoes();
  return (t: TesteIA) => {
    const falta = (t.depoisDe ?? []).find((id) => !resultados[id]);
    return falta ? avaliacoesOficiais.find((a) => a.id === falta) ?? null : null;
  };
}

/* ---------- Responder ---------- */

function Responder({ t, codigo, contexto, aoTerminar }: { t: TesteIA; codigo: string; contexto: string[]; aoTerminar: (r: ResultadoIA) => void }) {
  const [r, setR] = useState<RascunhoIA>(() => lerRascunhoIA(t.id) ?? novoRascunho(t));
  const [indice, setIndice] = useState(() => {
    const i = r.ordem.findIndex((q) => !respondida(r.respostas[q]));
    return i === -1 ? r.ordem.length : i;
  });
  const [aEnviar, setAEnviar] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => guardarRascunhoIA(t.id, r), [t.id, r]);

  const total = r.ordem.length;
  const feitas = r.ordem.filter((q) => respondida(r.respostas[q])).length;
  const responder = (q: string, v: number | string) => setR({ ...r, respostas: { ...r.respostas, [q]: v } });

  const submeter = async () => {
    setAEnviar(true);
    setErro(null);
    const res = await corrigirTeste(codigo, t, r.respostas, contexto);
    setAEnviar(false);
    if (res.ok) aoTerminar(res.resultado);
    else setErro(mensagemErroIA(res.erro));
  };

  if (indice >= total) {
    return (
      <div className="sessao">
        <h2>Rever as respostas</h2>
        <p className="subtexto">{feitas} de {total} respondidas. Toca numa pergunta para a mudar.</p>
        <ol className="lista-rever">
          {r.ordem.map((q, i) => {
            const p = t.perguntas.find((x) => x.id === q)!;
            const v = r.respostas[q];
            return (
              <li key={q}>
                <button className="rever-item" onClick={() => setIndice(i)}>
                  <span>{i + 1}. {p.enunciado}</span>
                  <strong>{!respondida(v) ? "Por responder" : typeof v === "number" ? p.opcoes![v] : `${String(v).slice(0, 80)}${String(v).length > 80 ? "…" : ""}`}</strong>
                </button>
              </li>
            );
          })}
        </ol>
        {feitas < total ? (
          <p className="nota">Responde a todas as perguntas para pedires a correção.</p>
        ) : (
          <button className="botao largo" onClick={() => void submeter()} disabled={aEnviar}>
            {aEnviar ? "A corrigir… (pode demorar uns segundos)" : "Corrigir"}
          </button>
        )}
        {erro && <p className="mensagem erro">{erro}</p>}
      </div>
    );
  }

  const q = r.ordem[indice];
  const p = t.perguntas.find((x) => x.id === q)!;
  const v = r.respostas[q];
  return (
    <div className="sessao">
      <div className="sessao-topo">
        <span>Pergunta {indice + 1} de {total}</span>
        <span>{p.tipo === "aberta" ? "Resposta aberta" : "Escolha múltipla"}</span>
      </div>
      <Barra valor={Math.round((feitas / total) * 100)} />
      <h2 className="pergunta" key={q}>{p.enunciado}</h2>
      {p.tipo === "objetiva" ? (
        <div className="opcoes">
          {r.opcoes[q].map((original, i) => (
            <button key={`${q}-${original}`} className={`opcao ${v === original ? "escolhida" : ""}`} onClick={() => responder(q, original)} aria-pressed={v === original}>
              <span className="letra">{LETRAS[i]}</span>
              <span>{p.opcoes![original]}</span>
            </button>
          ))}
        </div>
      ) : (
        <label className="campo resposta-aberta">
          <span>A tua resposta</span>
          <textarea
            rows={6}
            maxLength={2000}
            value={typeof v === "string" ? v : ""}
            onChange={(e) => responder(q, e.target.value)}
            placeholder="Escreve por palavras tuas. Não precisa de ser longo: explica a ideia."
          />
          <small className="nota">{typeof v === "string" ? v.length : 0}/2000</small>
        </label>
      )}
      <div className="acoes">
        <button className="botao secundario" onClick={() => setIndice(indice - 1)} disabled={indice === 0}>Anterior</button>
        <button className="botao" onClick={() => setIndice(indice + 1)} disabled={!respondida(v)}>
          {indice + 1 >= total ? "Rever" : "Seguinte"}
        </button>
      </div>
      <p className="nota">As respostas ficam guardadas neste dispositivo se saíres a meio.</p>
    </div>
  );
}

/* ---------- Ollama ---------- */

function PainelOllama({ t, r, aoAtualizar }: { t: TesteIA; r: ResultadoIA; aoAtualizar: () => void }) {
  const [cfg, setCfg] = useState(lerConfigOllama);
  const [modelos, setModelos] = useState<string[] | null>(null);
  const [estado, setEstado] = useState<"" | "a-procurar" | "a-corrigir">("");
  const [andamento, setAndamento] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  const procurar = async () => {
    setEstado("a-procurar");
    setMsg(null);
    const m = await modelosOllama(cfg.url);
    setEstado("");
    if (!m) {
      setMsg("Não encontrei o Ollama neste endereço. Confirma que está aberto e que permite este site (vê os passos em baixo).");
      return;
    }
    setModelos(m);
    if (!m.length) setMsg(`O Ollama está ligado, mas não tem modelos. Instala um, por exemplo: ollama pull ${MODELO_OLLAMA_RECOMENDADO}`);
    else if (!m.includes(cfg.modelo)) setCfg({ ...cfg, modelo: m.includes(MODELO_OLLAMA_RECOMENDADO) ? MODELO_OLLAMA_RECOMENDADO : m[0] });
  };

  const corrigir = async () => {
    guardarConfigOllama(cfg);
    setEstado("a-corrigir");
    setMsg(null);
    const res = await corrigirComOllama(t, r, cfg, (f, n) => setAndamento(`${f} de ${n}`));
    setEstado("");
    if (res.ok) aoAtualizar();
    else setMsg(res.erro);
  };

  return (
    <details className="modelo ollama">
      <summary>Corrigir no meu computador com o Ollama</summary>
      <p className="nota">Se tens o Ollama instalado, um modelo grátis no teu PC corrige as respostas abertas. Nada passa pelo servidor do site.</p>
      <label className="campo">
        <span>Endereço do Ollama</span>
        <input value={cfg.url} onChange={(e) => setCfg({ ...cfg, url: e.target.value })} />
      </label>
      {modelos && modelos.length > 0 && (
        <label className="campo">
          <span>Modelo</span>
          <select value={cfg.modelo} onChange={(e) => setCfg({ ...cfg, modelo: e.target.value })}>
            {modelos.map((m) => <option key={m} value={m}>{m}{m === MODELO_OLLAMA_RECOMENDADO ? " (recomendado)" : ""}</option>)}
          </select>
        </label>
      )}
      <div className="acoes">
        <button className="botao secundario" onClick={() => void procurar()} disabled={estado !== ""}>{estado === "a-procurar" ? "A procurar…" : "Ligar ao Ollama"}</button>
        <button className="botao" onClick={() => void corrigir()} disabled={estado !== "" || !cfg.modelo}>{estado === "a-corrigir" ? `A corrigir… ${andamento}` : "Corrigir abertas"}</button>
      </div>
      {msg && <p className="mensagem erro">{msg}</p>}
      <p className="nota">
        Primeira vez: instala o Ollama (ollama.com), corre <code>ollama pull {MODELO_OLLAMA_RECOMENDADO}</code> e define a variável de ambiente <code>OLLAMA_ORIGINS</code> com o endereço deste site ({window.location.origin}) antes de abrir o Ollama. O navegador pode pedir autorização para aceder à rede local.
      </p>
    </details>
  );
}

/* ---------- Resultado ---------- */

function Resultado({ t, r, aoRepetir, aoAtualizar, ir }: { t: TesteIA; r: ResultadoIA; aoRepetir: () => void; aoAtualizar: () => void; ir: (rota: string) => void }) {
  const pct = pctIA(r);
  const semIa = Object.values(r.perguntas).some((c) => c.estado === "sem-ia");
  const automatica = r.modo === "automatica" || r.modo === "ollama";
  const origem = r.modo === "ollama" ? "Ollama" : r.modo === "automatica" ? "Automática" : "IA";
  const [copiado, setCopiado] = useState(false);
  return (
    <>
      <Cartao className="resultado-final">
        <p className="numero-grande">{r.pontos.toLocaleString("pt-PT")}<small>/{r.total}</small></p>
        <Barra valor={pct} meta={MINIMO} />
        <p><strong>{pct}%.</strong> {pct >= MINIMO ? "Muito bem, estás acima dos 80%." : "Ainda abaixo dos 80%: lê o feedback de cada resposta e revê os temas sugeridos."}</p>
        {r.resumo && <p>{r.resumo}</p>}
        {semIa && (
          <p className="nota">
            Algumas respostas abertas não foram corrigidas e não contam para a nota: compara-as com a resposta-modelo e os critérios.
          </p>
        )}
        <p className="nota">Feito a {new Date(r.t).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" })}. Respostas certas valem 1 ponto e parciais meio ponto.</p>
        <button className="botao secundario largo" onClick={aoRepetir}>Fazer o teste outra vez</button>
      </Cartao>

      {automatica && (
        <Cartao className="destaque">
          <h3>Correção sem custos</h3>
          {r.modo === "ollama" ? (
            <p>As respostas abertas foram corrigidas pelo Ollama no teu computador.</p>
          ) : (
            <p>As respostas abertas foram corrigidas por palavras-chave: o site procura as ideias da resposta-modelo no que escreveste. É uma correção aproximada.</p>
          )}
          <p>Para uma correção a sério, copia as respostas e cola-as no chat do curso: lá o Claude corrige-as e explica cada erro, sem custos extra.</p>
          <button
            className="botao largo"
            onClick={() => {
              void navigator.clipboard?.writeText(textoParaChatIA(t, r)).then(() => setCopiado(true));
            }}
          >
            {copiado ? "Copiado! Cola no chat do curso" : "Copiar respostas para o chat do curso"}
          </button>
          <PainelOllama t={t} r={r} aoAtualizar={aoAtualizar} />
        </Cartao>
      )}

      {r.revisao.length > 0 && (
        <Cartao className="destaque">
          <h3>O que rever</h3>
          <ul className="lista-revisao">
            {r.revisao.map((x, i) => (
              <li key={i}><strong>{x.topico}.</strong> {x.motivo}</li>
            ))}
          </ul>
          <div className="atalhos">
            <button className="atalho" onClick={() => ir(`modulos/${t.modulo}`)}>Explicação do Módulo {t.modulo}</button>
            <button className="atalho" onClick={() => ir(`cartoes/${t.modulo}`)}>Flashcards do Módulo {t.modulo}</button>
          </div>
        </Cartao>
      )}

      <h2>Correção</h2>
      <ol className="lista-correcao">
        {t.perguntas.map((p, i) => {
          const c = r.perguntas[p.id];
          if (!c) return null;
          return (
            <li key={p.id} className={`cartao correcao ${c.estado === "certa" ? "certo" : c.estado === "parcial" ? "parcial" : c.estado === "sem-ia" ? "neutro" : "errado"}`}>
              <p className="correcao-titulo"><strong>{i + 1}.</strong> {p.enunciado}</p>
              <p><span className={`estado-resposta ${c.estado}`}>{ROTULO_ESTADO[c.estado]}</span></p>
              {c.tipo === "objetiva" && c.escolhida !== undefined && c.correta !== undefined ? (
                <>
                  <p>A tua resposta: <strong>{p.opcoes![c.escolhida]}</strong></p>
                  {c.estado !== "certa" && <p>Resposta certa: <strong>{p.opcoes![c.correta]}</strong></p>}
                  {c.feedback && <p className="feedback-ia" data-origem={origem}>{c.feedback}</p>}
                  {c.explicacao && <p className="nota">{c.explicacao}</p>}
                </>
              ) : (
                <>
                  <blockquote className="resposta-aluno">{c.resposta}</blockquote>
                  {c.feedback && <p className="feedback-ia" data-origem={origem}>{c.feedback}</p>}
                  {c.melhorar && <p><strong>A melhorar:</strong> {c.melhorar}</p>}
                  <details className="modelo" open={c.estado === "sem-ia"}>
                    <summary>Ver resposta-modelo e critérios</summary>
                    <p>{c.modelo}</p>
                    {c.criterios && (
                      <ul>
                        {c.criterios.map((k, j) => <li key={j}>{k}</li>)}
                      </ul>
                    )}
                  </details>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <p className="nota">{r.modo === "automatica" ? "A correção automática procura palavras-chave e pode falhar" : "O feedback é gerado por IA e pode ter erros"}. Se discordares, compara com a resposta-modelo ou pergunta no chat do curso.</p>
    </>
  );
}

/* ---------- Revisão sugerida ---------- */

function RevisaoSugerida({ dificuldades, codigo, ia, ir }: { dificuldades: Dificuldade[]; codigo: string | null; ia: boolean | null; ir: (r: string) => void }) {
  const [plano, setPlano] = useState<PlanoRevisao | null>(lerPlano);
  const [aPedir, setAPedir] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const rotulos = useMemo(() => new Map(dificuldades.flatMap((d) => d.recursos).map((r) => [r.id, r.rotulo])), [dificuldades]);

  if (!dificuldades.length) {
    return (
      <Cartao>
        <h3>Revisão sugerida</h3>
        <p>Ainda não há dificuldades registadas. À medida que fizeres exercícios, avaliações e testes com IA, aparecem aqui os temas a rever, do mais urgente para o menos.</p>
      </Cartao>
    );
  }

  const pedir = async () => {
    if (!codigo) return;
    setAPedir(true);
    setErro(null);
    const r = await pedirPlano(codigo, dificuldades);
    setAPedir(false);
    if (r.ok) setPlano(r.plano);
    else setErro(mensagemErroIA(r.erro));
  };

  return (
    <>
      <ul className="lista-dificuldades">
        {dificuldades.slice(0, 5).map((d, i) => (
          <li key={i} className="cartao">
            <div className="linha-avaliacao">
              <strong>{d.tema}</strong>
              <span className={`pct ${d.pct >= MINIMO ? "ok" : "baixo"}`}>{d.pct}%</span>
            </div>
            <p className="nota">{d.detalhe}</p>
            <div className="chips-rolar">
              {d.recursos.slice(0, 4).map((r) => (
                <button key={r.id} onClick={() => ir(r.id)}>{r.rotulo.split(":")[0]}</button>
              ))}
            </div>
          </li>
        ))}
      </ul>

      {ia && codigo && (
        <Cartao className="destaque">
          <h3>Plano personalizado</h3>
          {plano ? (
            <>
              <p>{plano.mensagem}</p>
              <ol className="plano-passos">
                {plano.passos.map((p, i) => (
                  <li key={i}>
                    <strong>{p.passo}</strong>
                    <span className="nota">{p.porque}</span>
                    {rotulos.has(p.recurso) && <button className="ligacao" onClick={() => ir(p.recurso)}>{rotulos.get(p.recurso)} →</button>}
                  </li>
                ))}
              </ol>
              <p className="nota">Criado a {new Date(plano.t).toLocaleDateString("pt-PT")}.</p>
            </>
          ) : (
            <p>A IA olha para as tuas dificuldades e monta um plano curto, com os recursos do site pela ordem certa.</p>
          )}
          <button className="botao secundario largo" onClick={() => void pedir()} disabled={aPedir}>
            {aPedir ? "A preparar o plano…" : plano ? "Atualizar o plano" : "Criar o meu plano com IA"}
          </button>
          {erro && <p className="mensagem erro">{erro}</p>}
        </Cartao>
      )}
    </>
  );
}

/* ---------- Vista ---------- */

export default function TestesIA({ id, ir }: { id?: string; ir: (r: string) => void }) {
  const sync = useSync();
  const progresso = useProgresso();
  const { resultados } = useAvaliacoes();
  const ia = useIaDisponivel();
  const bloqueio = useBloqueio();
  const [, setVersao] = useState(0);
  const [aResponder, setAResponder] = useState(false);

  useEffect(() => {
    void carregarAvaliacoes(sync.codigo);
  }, [sync.codigo]);

  const dificuldades = useMemo(() => calcularDificuldades(progresso, resultados, fluxosInfo), [progresso, resultados]);
  const t = testeIA(id);

  if (t) {
    const ultimo = lerResultados(t.id)[0];
    const falta = bloqueio(t);
    return (
      <div className="vista">
        <button className="voltar" onClick={() => ir("testes-ia")}>‹ Testes com IA</button>
        <p className="sobretitulo">Módulo {t.modulo}{t.aula ? ` · Aula ${t.aula}` : ""}</p>
        <h1>{t.titulo}</h1>
        <p className="subtexto">{t.descricao}</p>
        {!sync.codigo ? (
          <Cartao className="destaque">
            <p>Os testes com IA usam o teu código de sincronização, como as avaliações: assim o progresso fica em todos os dispositivos.</p>
            <button className="botao largo" onClick={() => void criarCodigo()}>Criar o meu código</button>
            <button className="ligacao" onClick={() => ir("sincronizar")}>Já tenho um código noutro dispositivo →</button>
          </Cartao>
        ) : falta ? (
          <Cartao>
            <p>Este teste abre depois de submeteres <strong>{falta.titulo}</strong>, para não antecipar as respostas da avaliação.</p>
            <button className="botao" onClick={() => ir(`avaliacoes/${falta.id}`)}>Ir para a avaliação</button>
          </Cartao>
        ) : aResponder || lerRascunhoIA(t.id) ? (
          <Responder
            t={t}
            codigo={sync.codigo}
            contexto={contextoParaIA(dificuldades)}
            aoTerminar={() => {
              setAResponder(false);
              setVersao((v) => v + 1);
              window.scrollTo({ top: 0 });
            }}
          />
        ) : ultimo ? (
          <Resultado key={`${ultimo.t}-${ultimo.modo}`} t={t} r={ultimo} ir={ir} aoRepetir={() => setAResponder(true)} aoAtualizar={() => setVersao((v) => v + 1)} />
        ) : (
          <Cartao className="destaque">
            <ul className="regras">
              <li>{t.perguntas.filter((p) => p.tipo === "objetiva").length} perguntas de escolha múltipla e {t.perguntas.filter((p) => p.tipo === "aberta").length} de resposta aberta.</li>
              <li>Nas abertas, escreve por palavras tuas: a IA aceita formulações diferentes se a ideia estiver certa.</li>
              <li>Recebes feedback em cada resposta, com o que está bem, o que falta e porquê.</li>
              <li>Podes repetir o teste as vezes que quiseres. É treino: não substitui a avaliação oficial.</li>
              {ia === false && <li>Sem IA ligada, as abertas são corrigidas automaticamente por palavras-chave (aproximado). Depois podes copiar as respostas para o chat do curso e pedir uma correção completa.</li>}
            </ul>
            <button className="botao largo" onClick={() => setAResponder(true)}>Começar</button>
          </Cartao>
        )}
      </div>
    );
  }

  const porModulo = [...new Set(testesIA.map((x) => x.modulo))];
  return (
    <div className="vista">
      <button className="voltar" onClick={() => ir("praticar")}>‹ Praticar</button>
      <h1>Testes com IA</h1>
      <p className="subtexto">
        Perguntas de escolha múltipla e de resposta aberta, por aula. A IA corrige as respostas escritas, explica cada erro e sugere o que rever com base nas tuas dificuldades.
      </p>
      {ia === false && <p className="aviso-sync">Modo sem custos: as respostas abertas são corrigidas automaticamente por palavras-chave, e podes copiá-las para o chat do curso para uma correção completa.</p>}
      {!sync.codigo && (
        <button className="aviso-sync" onClick={() => ir("sincronizar")}>Para fazer testes com IA precisas de um código de sincronização. Toca para criar ou ligar o teu →</button>
      )}

      <section>
        <h2>Revisão sugerida</h2>
        <RevisaoSugerida dificuldades={dificuldades} codigo={sync.codigo} ia={ia} ir={ir} />
      </section>

      {porModulo.map((m) => (
        <section key={m}>
          <h2>Módulo {m}</h2>
          <div className="lista-conjuntos">
            {testesIA.filter((x) => x.modulo === m).map((x) => {
              const r = lerResultados(x.id)[0];
              const falta = bloqueio(x);
              const emCurso = !r && lerRascunhoIA(x.id);
              return (
                <button key={x.id} className="conjunto" onClick={() => ir(`testes-ia/${x.id}`)}>
                  <span className="conjunto-corpo">
                    <span className="atalho-tipo">{x.aula ? `Aula ${x.aula}` : "Módulo"} · {x.perguntas.length} perguntas</span>
                    <strong>{x.titulo}</strong>
                    <small>{x.descricao}</small>
                    {r ? (
                      <span className={pctIA(r) >= MINIMO ? "melhor" : "melhor abaixo"}>Último: {pctIA(r)}%</span>
                    ) : falta ? (
                      <small>Abre depois da avaliação oficial</small>
                    ) : emCurso ? (
                      <small>Em curso: continua onde paraste</small>
                    ) : null}
                  </span>
                  <span className="seta" aria-hidden="true">›</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
