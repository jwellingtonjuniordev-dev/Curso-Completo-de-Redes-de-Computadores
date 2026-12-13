import { useEffect, useState } from "react";
import { usePrefereMenosMovimento } from "../../hooks";

// Controlo comum de passo a passo, com reprodução automática.
export function useLeitor(total: number, intervalo = 2200) {
  const [passo, setPasso] = useState(0);
  const [aTocar, setATocar] = useState(false);
  const reduzir = usePrefereMenosMovimento();

  useEffect(() => {
    if (!aTocar) return;
    if (passo >= total - 1) {
      setATocar(false);
      return;
    }
    const t = setTimeout(() => setPasso((p) => p + 1), reduzir ? intervalo * 1.5 : intervalo);
    return () => clearTimeout(t);
  }, [aTocar, passo, total, intervalo, reduzir]);

  return {
    passo,
    aTocar,
    irPara: (p: number) => { setATocar(false); setPasso(Math.max(0, Math.min(total - 1, p))); },
    anterior: () => { setATocar(false); setPasso((p) => Math.max(0, p - 1)); },
    seguinte: () => { setATocar(false); setPasso((p) => Math.min(total - 1, p + 1)); },
    alternar: () => {
      if (passo >= total - 1) setPasso(0);
      setATocar((a) => !a);
    },
    reiniciar: () => { setATocar(false); setPasso(0); },
  };
}

export function Controlos({ leitor, total }: { leitor: ReturnType<typeof useLeitor>; total: number }) {
  return (
    <div className="controlos">
      <button className="botao-icone" onClick={leitor.anterior} disabled={leitor.passo === 0} aria-label="Passo anterior">‹</button>
      <button className="botao" onClick={leitor.alternar}>
        {leitor.aTocar ? "Pausa" : leitor.passo >= total - 1 ? "Repetir" : "Reproduzir"}
      </button>
      <button className="botao-icone" onClick={leitor.seguinte} disabled={leitor.passo >= total - 1} aria-label="Passo seguinte">›</button>
      <div className="pontos-passos" aria-label={`Passo ${leitor.passo + 1} de ${total}`}>
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            className={i === leitor.passo ? "ativo" : i < leitor.passo ? "feito" : ""}
            onClick={() => leitor.irPara(i)}
            aria-label={`Ir para o passo ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
