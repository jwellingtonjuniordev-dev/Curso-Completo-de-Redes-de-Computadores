import { useEffect } from "react";
import { useRota } from "./hooks";
import Inicio from "./views/Inicio";
import Curso from "./views/Curso";
import ModuloDetalhe from "./views/ModuloDetalhe";
import AulaVista from "./views/Aula";
import Fluxos from "./views/Fluxos";
import Praticar from "./views/Praticar";
import Cartoes from "./views/Cartoes";
import Sincronizar from "./views/Sincronizar";
import Avaliacoes from "./views/Avaliacoes";
import TestesIA from "./views/TestesIA";
import Progresso from "./views/Progresso";
import Migalhas from "./components/Migalhas";
import { useSync } from "./lib/progresso";
import { migalhas, rotaAtualizada, seccaoDe, seccoes } from "./lib/rotas";

export default function App() {
  const [partes, ir] = useRota();
  const [seccao, sub, extra, quarto] = partes;

  // Ligações antigas (#/modulos/3) passam para a nova estrutura (#/curso/3).
  const nova = rotaAtualizada(partes);
  useEffect(() => {
    if (nova !== null) window.location.replace(`#/${nova}`);
  }, [nova]);

  const caminho = migalhas(partes);
  const pagina = caminho[caminho.length - 1]?.rotulo;
  useEffect(() => {
    document.title = pagina ? `${pagina} · Redes de Computadores` : "Curso de Redes de Computadores";
  }, [pagina]);

  let vista;
  switch (seccao) {
    case "curso":
      if (!sub) vista = <Curso ir={ir} />;
      else if (extra === "aula" && quarto) vista = <AulaVista key={quarto} codigo={quarto} ir={ir} />;
      else vista = <ModuloDetalhe numero={Number(sub)} separador={extra === "explicacao" || extra === "praticar" ? extra : "aulas"} ir={ir} />;
      break;
    case "fluxos":
      vista = <Fluxos ativo={sub} ir={ir} />;
      break;
    case "praticar":
      vista = <Praticar key={`${sub}-${extra}`} conjuntoId={sub} extra={extra} ir={ir} />;
      break;
    case "avaliacoes":
      vista = <Avaliacoes key={sub ?? "lista"} id={sub} ir={ir} />;
      break;
    case "testes-ia":
      vista = <TestesIA key={sub ?? "lista"} id={sub} ir={ir} />;
      break;
    case "sincronizar":
      vista = <Sincronizar />;
      break;
    case "cartoes":
      vista = <Cartoes moduloInicial={sub ? Number(sub) : undefined} />;
      break;
    case "progresso":
      vista = <Progresso ir={ir} />;
      break;
    default:
      vista = <Inicio ir={ir} />;
  }

  const ativo = seccaoDe(partes);
  const sync = useSync();

  return (
    <div className="app">
      <header className="barra-topo">
        <a href="#/" className="marca">
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span>
            <strong>Redes de Computadores</strong>
            <small>Curso completo · 16 módulos</small>
          </span>
        </a>
        <nav className="nav-larga" aria-label="Secções">
          {seccoes.map((s) => (
            <a key={s.id} href={`#/${s.rota}`} className={ativo === s.id ? "ativo" : ""} aria-current={ativo === s.id ? "page" : undefined}>{s.rotulo}</a>
          ))}
        </nav>
        <a href="#/sincronizar" className={`botao-sync ${sync.codigo ? "ligado" : ""} estado-${sync.estado}`} aria-label="Sincronizar progresso" title={sync.codigo ? "Sincronização ligada" : "Sincronizar entre dispositivos"}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.6 4.2 4.2 0 0 0 7 18z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            {sync.codigo && <path d="M9.5 13.5l2 2 3.5-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
        </a>
      </header>

      <main className="conteudo">
        <Migalhas itens={caminho} />
        {vista}
        <p className="versao">Versão do site: {__VERSAO__}</p>
      </main>

      <nav className="nav-inferior" aria-label="Secções">
        {seccoes.map((s) => (
          <a key={s.id} href={`#/${s.rota}`} className={ativo === s.id ? "ativo" : ""} aria-current={ativo === s.id ? "page" : undefined}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d={s.icone} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{s.rotulo}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
