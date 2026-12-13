import { useRota } from "./hooks";
import Inicio from "./views/Inicio";
import Modulos from "./views/Modulos";
import ModuloDetalhe from "./views/ModuloDetalhe";
import Fluxos from "./views/Fluxos";
import Praticar from "./views/Praticar";
import Cartoes from "./views/Cartoes";

const separadores = [
  { rota: "", rotulo: "Progresso", icone: "M4 19h16M7 16V10M12 16V6M17 16v-4" },
  { rota: "modulos", rotulo: "Módulos", icone: "M4 5h16v4H4zM4 11h16v4H4zM4 17h10" },
  { rota: "fluxos", rotulo: "Fluxos", icone: "M6 4h6v4H6zM12 16h6v4h-6zM9 8v4h6v4" },
  { rota: "praticar", rotulo: "Praticar", icone: "M5 12l4 4L19 6" },
  { rota: "cartoes", rotulo: "Cartões", icone: "M7 4h10v16H7zM4 7v10M20 7v10" },
];

export default function App() {
  const [partes, ir] = useRota();
  const [seccao, sub] = partes;

  let vista;
  switch (seccao) {
    case "modulos":
      vista = sub ? <ModuloDetalhe numero={Number(sub)} ir={ir} /> : <Modulos ir={ir} />;
      break;
    case "fluxos":
      vista = <Fluxos ativo={sub} ir={ir} />;
      break;
    case "praticar":
      vista = <Praticar conjuntoId={sub} ir={ir} />;
      break;
    case "cartoes":
      vista = <Cartoes moduloInicial={sub ? Number(sub) : undefined} />;
      break;
    default:
      vista = <Inicio ir={ir} />;
  }

  const ativo = seccao ?? "";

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
          {separadores.map((s) => (
            <a key={s.rota} href={`#/${s.rota}`} className={ativo === s.rota ? "ativo" : ""}>{s.rotulo}</a>
          ))}
        </nav>
      </header>

      <main className="conteudo">{vista}</main>

      <nav className="nav-inferior" aria-label="Secções">
        {separadores.map((s) => (
          <a key={s.rota} href={`#/${s.rota}`} className={ativo === s.rota ? "ativo" : ""} aria-current={ativo === s.rota ? "page" : undefined}>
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
