import type { ReactNode } from "react";
import type { Estado } from "../data/curso";

export const rotuloEstado: Record<Estado, string> = {
  concluido: "Concluído",
  "em-curso": "Em curso",
  pendente: "Avaliação pendente",
  "por-iniciar": "Por iniciar",
};

export function Selo({ estado, texto }: { estado: Estado; texto?: string }) {
  return <span className={`selo selo-${estado}`}>{texto ?? rotuloEstado[estado]}</span>;
}

export function Cartao({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`cartao ${className}`}>{children}</div>;
}

export function Anel({ valor, tamanho = 132, espessura = 12, rotulo }: { valor: number; tamanho?: number; espessura?: number; rotulo?: string }) {
  const r = (tamanho - espessura) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg className="anel" width={tamanho} height={tamanho} viewBox={`0 0 ${tamanho} ${tamanho}`} role="img" aria-label={`${valor}% ${rotulo ?? ""}`}>
      <circle cx={tamanho / 2} cy={tamanho / 2} r={r} className="anel-fundo" strokeWidth={espessura} fill="none" />
      <circle
        cx={tamanho / 2}
        cy={tamanho / 2}
        r={r}
        className="anel-valor"
        strokeWidth={espessura}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - valor / 100)}
        transform={`rotate(-90 ${tamanho / 2} ${tamanho / 2})`}
      />
      <text x="50%" y="48%" textAnchor="middle" dominantBaseline="middle" className="anel-texto">{valor}%</text>
      {rotulo && <text x="50%" y="66%" textAnchor="middle" className="anel-rotulo">{rotulo}</text>}
    </svg>
  );
}

export function Barra({ valor, meta }: { valor: number; meta?: number }) {
  return (
    <div className="barra" role="progressbar" aria-valuenow={valor} aria-valuemin={0} aria-valuemax={100}>
      <div className="barra-preenchida" style={{ width: `${valor}%` }} />
      {meta !== undefined && <div className="barra-meta" style={{ left: `${meta}%` }} title={`Objetivo: ${meta}%`} />}
    </div>
  );
}
