import type { Migalha } from "../lib/rotas";

// Caminho até à página atual. A última migalha é a página onde o aluno está.
export default function Migalhas({ itens }: { itens: Migalha[] }) {
  if (itens.length < 2) return null;
  return (
    <nav className="migalhas" aria-label="Onde estás">
      <ol>
        {itens.map((m, i) => {
          const ultimo = i === itens.length - 1;
          return (
            <li key={`${m.rotulo}-${i}`}>
              {!ultimo && m.rota !== undefined ? <a href={`#/${m.rota}`}>{m.rotulo}</a> : <span aria-current={ultimo ? "page" : undefined}>{m.rotulo}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
