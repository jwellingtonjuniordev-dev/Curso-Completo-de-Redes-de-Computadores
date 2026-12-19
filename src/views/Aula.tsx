import { useEffect, useMemo, useRef, useState } from "react";
import { marked } from "marked";
import { Cartao, Selo } from "../components/ui";
import { modulos } from "../data/curso";
import { explicacoes } from "../data/explicacoes";
import { conjuntos } from "../data/exercicios";
import { usePercurso } from "../lib/percurso";
import { fluxosInfo } from "./Fluxos";

// Conteúdo completo das aulas, em Markdown (pasta aulas/ do repositório). Só é carregado ao abrir a aula.
const ficheiros = import.meta.glob("../../aulas/*.md", { query: "?raw", import: "default" }) as Record<string, () => Promise<string>>;

interface Seccao {
  id: string;
  titulo: string;
  curto: string;
  html: string;
  tipo: "normal" | "objetivos" | "atencao" | "verifica" | "resumo" | "avaliacao";
}

function tipoDe(titulo: string): Seccao["tipo"] {
  const t = titulo.toLowerCase();
  if (t.includes("objetivo")) return "objetivos";
  if (t.includes("atenção") || t.includes("erros")) return "atencao";
  if (t.includes("verifica")) return "verifica";
  if (t.includes("resumo")) return "resumo";
  if (t.includes("avaliação") || t.includes("correção")) return "avaliacao";
  return "normal";
}

const paraHtml = (md: string) =>
  (marked.parse(md, { async: false }) as string)
    .replaceAll("<table>", '<div class="tabela"><table>')
    .replaceAll("</table>", "</table></div>");

// Divide a aula pelos títulos de nível 2: cada um passa a ser uma secção com entrada no índice.
function dividir(md: string): { intro: string; seccoes: Seccao[] } {
  const semTitulo = md.replace(/^# .*\n/, "");
  const partes = semTitulo.split(/^## /m);
  const intro = paraHtml(partes.shift() ?? "");
  const seccoes = partes.map((p, i) => {
    const quebra = p.indexOf("\n");
    const titulo = p.slice(0, quebra).trim();
    const curto = titulo.replace(/^\d+\.\s*/, "").replace(/\s*\(.*\)$/, "");
    return { id: `s${i + 1}`, titulo, curto, html: paraHtml(p.slice(quebra + 1)), tipo: tipoDe(titulo) };
  });
  return { intro, seccoes };
}

export default function AulaVista({ codigo, ir }: { codigo: string; ir: (r: string) => void }) {
  const { aulasDe } = usePercurso();
  const numero = Number(codigo.split(".")[0]);
  const aulas = aulasDe(numero);
  const aula = aulas.find((a) => a.codigo === codigo);
  const modulo = modulos.find((m) => m.numero === numero);
  const [md, setMd] = useState<string | null>(null);
  const [erro, setErro] = useState(false);
  const [atual, setAtual] = useState("s1");
  const [lido, setLido] = useState(0);
  const corpo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aula?.ficheiro) return;
    const carregar = ficheiros[`../../aulas/${aula.ficheiro}`];
    if (!carregar) {
      setErro(true);
      return;
    }
    carregar().then(setMd, () => setErro(true));
  }, [aula?.ficheiro]);

  const conteudo = useMemo(() => (md ? dividir(md) : null), [md]);

  // Secção visível no ecrã (para o índice) e percentagem lida da aula.
  useEffect(() => {
    if (!conteudo || !corpo.current) return;
    const alvos = [...corpo.current.querySelectorAll<HTMLElement>("section[data-seccao]")];
    const aoRolar = () => {
      const el = corpo.current;
      if (!el) return;
      // A secção atual é a última cujo topo já passou por baixo do índice fixo.
      const passou = alvos.filter((a) => a.getBoundingClientRect().top < 160);
      setAtual(passou.length ? passou[passou.length - 1].dataset.seccao! : alvos[0]?.dataset.seccao ?? "s1");
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setLido(Math.max(0, Math.min(100, Math.round((-r.top / Math.max(total, 1)) * 100))));
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();
    return () => {
      window.removeEventListener("scroll", aoRolar);
    };
  }, [conteudo]);

  // Mantém visível no índice horizontal a secção atual.
  useEffect(() => {
    document.querySelector(`.indice-aula [data-alvo="${atual}"]`)?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [atual]);

  if (!aula || !modulo) {
    return (
      <div className="vista">
        <p>Aula não encontrada.</p>
        <button className="botao" onClick={() => ir("curso")}>Ver o curso</button>
      </div>
    );
  }

  const i = aulas.indexOf(aula);
  const anterior = aulas[i - 1];
  const seguinte = aulas[i + 1];
  const irPara = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const fluxos = fluxosInfo.filter((f) => explicacoes[numero]?.fluxos?.includes(f.id) || f.modulos.includes(numero)).slice(0, 3);
  const exercicios = conjuntos.filter((c) => c.modulo === numero);

  return (
    <div className="vista aula-vista">
      {conteudo && <div className="progresso-leitura" style={{ width: `${lido}%` }} aria-hidden="true" />}
      <header className="cabecalho-aula">
        <p className="sobretitulo">Módulo {numero} · {modulo.titulo}</p>
        <h1><span className="aula-codigo grande">{aula.codigo}</span> {aula.titulo}</h1>
        <div className="modulo-meta">
          <Selo estado={aula.estado} texto={aula.estado === "por-iniciar" ? "Próxima aula" : undefined} />
          {aula.resultado && <small>Avaliação: {aula.resultado}</small>}
        </div>
        {aula.temas && <ul className="etiquetas">{aula.temas.map((t) => <li key={t}>{t}</li>)}</ul>}
      </header>

      {aula.ficheiro && !conteudo && !erro && <p className="subtexto">A carregar a aula…</p>}
      {erro && <Cartao><p>Não foi possível carregar o conteúdo desta aula.</p></Cartao>}

      {conteudo && (
        <>
          <nav className="indice-aula" aria-label="Nesta aula">
            <span className="indice-rotulo">Nesta aula</span>
            <div className="chips-rolar">
              {conteudo.seccoes.map((s, n) => (
                <button key={s.id} data-alvo={s.id} className={atual === s.id ? "ativo" : ""} onClick={() => irPara(s.id)}>
                  {n + 1}. {s.curto}
                </button>
              ))}
            </div>
          </nav>
          <div className="aula-texto aula-intro" dangerouslySetInnerHTML={{ __html: conteudo.intro }} />
          <div ref={corpo}>
            {conteudo.seccoes.map((s) => (
              <section key={s.id} id={s.id} data-seccao={s.id} className={`seccao-aula seccao-${s.tipo}`}>
                <h2>{s.titulo}</h2>
                <div className="aula-texto" dangerouslySetInnerHTML={{ __html: s.html }} />
              </section>
            ))}
          </div>
        </>
      )}

      {!aula.ficheiro && (
        <>
          <Cartao className="destaque">
            <h2>Sobre esta aula</h2>
            <p>{aula.resumo}</p>
          </Cartao>
          <Cartao>
            <h3>Como rever esta matéria</h3>
            <p className="subtexto">
              {aula.estado === "por-iniciar"
                ? "Esta aula vai ser dada no chat do curso. Para chegares preparado:"
                : "O texto completo desta aula não ficou guardado no site. Revê a matéria assim:"}
            </p>
            <ol className="passos">
              <li><button className="ligacao" onClick={() => ir(`curso/${numero}/explicacao`)}>Ler a explicação do Módulo {numero} →</button></li>
              {fluxos.map((f) => (
                <li key={f.id}><button className="ligacao" onClick={() => ir(`fluxos/${f.id}`)}>Ver o fluxograma "{f.titulo}" →</button></li>
              ))}
              {exercicios.slice(0, 2).map((c) => (
                <li key={c.id}><button className="ligacao" onClick={() => ir(`praticar/${c.id}`)}>Treinar: {c.titulo} →</button></li>
              ))}
            </ol>
          </Cartao>
        </>
      )}

      <Cartao className="proximo-passo">
        <p><strong>Terminaste a leitura?</strong> Consolida com os exercícios e os flashcards do Módulo {numero}.</p>
        <button className="botao largo" onClick={() => ir(`curso/${numero}/praticar`)}>Praticar esta matéria</button>
      </Cartao>

      <nav className="paginacao" aria-label="Outras aulas">
        {anterior ? <button className="botao secundario" onClick={() => ir(`curso/${numero}/aula/${anterior.codigo}`)}>‹ Aula {anterior.codigo}</button> : <span />}
        {seguinte ? (
          <button className="botao secundario" onClick={() => ir(`curso/${numero}/aula/${seguinte.codigo}`)}>Aula {seguinte.codigo} ›</button>
        ) : (
          <button className="botao secundario" onClick={() => ir(`curso/${numero}`)}>Aulas do módulo</button>
        )}
      </nav>
    </div>
  );
}
