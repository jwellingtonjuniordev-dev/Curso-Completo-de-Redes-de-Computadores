import { useRota } from "./hooks";
import Inicio from "./views/Inicio";
import Modulos from "./views/Modulos";
import ModuloDetalhe from "./views/ModuloDetalhe";
import Fluxos from "./views/Fluxos";
import Praticar from "./views/Praticar";
import Cartoes from "./views/Cartoes";
import Sincronizar from "./views/Sincronizar";
import Avaliacoes from "./views/Avaliacoes";
import TestesIA from "./views/TestesIA";
import { useSync } from "./lib/progresso";

const separadores = [
  { rota: "", rotulo: "Progresso", icone: "M4 19h16M7 16V10M12 16V6M17 16v-4" },
  { rota: "modulos", rotulo: "Módulos", icone: "M4 5h16v4H4zM4 11h16v4H4zM4 17h10" },
  { rota: "fluxos", rotulo: "Fluxos", icone: "M6 4h6v4H6zM12 16h6v4h-6zM9 8v4h6v4" },
  { rota: "praticar", rotulo: "Praticar", icone: "M5 12l4 4L19 6" },
  { rota: "cartoes", rotulo: "Cartões", icone: "M7 4h10v16H7zM4 7v10M20 7v10" },
];

export default function App() {
  const [partes, ir] = useRota();
  const [seccao, sub, extra] = partes;

  let vista;
  switch (seccao) {
    case "modulos":
      vista = sub ? <ModuloDetalhe numero={Number(sub)} ir={ir} /> : <Modulos ir={ir} />;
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
      vista = <Sincronizar ir={ir} />;
      break;
    case "cartoes":
      vista = <Cartoes moduloInicial={sub ? Number(sub) : undefined} />;
      break;
    default:
      vista = <Inicio ir={ir} />;
  }

  const ativo = seccao ?? "";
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
        <a href="#/sincronizar" className={`botao-sync ${sync.codigo ? "ligado" : ""} estado-${sync.estado}`} aria-label="Sincronizar progresso" title={sync.codigo ? "Sincronização ligada" : "Sincronizar entre dispositivos"}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.6 4.2 4.2 0 0 0 7 18z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            {sync.codigo && <path d="M9.5 13.5l2 2 3.5-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
        </a>
        <nav className="nav-larga" aria-label="Secções">
          {separadores.map((s) => (
            <a key={s.rota} href={`#/${s.rota}`} className={ativo === s.rota ? "ativo" : ""}>{s.rotulo}</a>
          ))}
        </nav>
      </header>

      <main className="conteudo">
        {vista}
        <p className="versao">Versão do site: {__VERSAO__}</p>
      </main>

      <nav className="nav-inferior" aria-label="Secções">
        {separadores.map((s) => (
          <a key={s.rota} href={`#/${s.rota}`} className={ativo === s.rota || (s.rota === "praticar" && (ativo === "avaliacoes" || ativo === "testes-ia")) ? "ativo" : ""} aria-current={ativo === s.rota ? "page" : undefined}>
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
