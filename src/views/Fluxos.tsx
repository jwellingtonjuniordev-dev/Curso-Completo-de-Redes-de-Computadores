import type { ComponentType } from "react";
import FluxoDhcp from "../components/fluxos/FluxoDhcp";
import FluxoDiagnostico from "../components/fluxos/FluxoDiagnostico";
import FluxoEncapsulamento from "../components/fluxos/FluxoEncapsulamento";
import FluxoLocalRemoto from "../components/fluxos/FluxoLocalRemoto";
import FluxoOsi from "../components/fluxos/FluxoOsi";
import { FluxoDados } from "../components/fluxos/motores";
import { fluxosDados } from "../data/fluxos";
import { modulos } from "../data/curso";

interface FluxoInfo {
  id: string;
  titulo: string;
  modulos: number[];
  resumo: string;
  Componente: ComponentType;
}

const especificos: FluxoInfo[] = [
  { id: "osi", titulo: "As 7 camadas OSI", modulos: [3], resumo: "Toca em cada camada e vê os dados a descer e a subir.", Componente: FluxoOsi },
  { id: "encapsulamento", titulo: "Encapsulamento", modulos: [3, 15], resumo: "A mensagem a ganhar e a perder cabeçalhos, camada a camada.", Componente: FluxoEncapsulamento },
  { id: "local-remoto", titulo: "Local ou gateway?", modulos: [4, 5], resumo: "Como o PC decide para onde enviar um pacote. Faz a tua previsão.", Componente: FluxoLocalRemoto },
  { id: "dhcp", titulo: "DHCP passo a passo", modulos: [4, 8], resumo: "Discover, Offer, Request, Acknowledge.", Componente: FluxoDhcp },
  { id: "diagnostico", titulo: "Diagnóstico por camadas", modulos: [11], resumo: "\"Não tenho Internet\": resolve com método.", Componente: FluxoDiagnostico },
];

export const fluxosInfo: FluxoInfo[] = [
  ...especificos,
  ...fluxosDados.map((f) => ({ id: f.id, titulo: f.titulo, modulos: f.modulos, resumo: f.resumo, Componente: () => <FluxoDados def={f.def} /> })),
];

export const fluxosDoModulo = (n: number) => fluxosInfo.filter((f) => f.modulos.includes(n));

export default function Fluxos({ ativo, ir }: { ativo?: string; ir: (r: string) => void }) {
  const fluxo = fluxosInfo.find((f) => f.id === ativo);

  if (!fluxo) {
    return (
      <div className="vista">
        <h1>Fluxogramas</h1>
        <p className="subtexto">{fluxosInfo.length} diagramas animados e interativos, pelo menos um por módulo, para perceber os processos e não só decorá-los.</p>
        {modulos.map((m) => {
          const lista = fluxosDoModulo(m.numero);
          if (!lista.length) return null;
          return (
            <section key={m.numero} className="grupo-fluxos">
              <h2><span className="grupo-num">M{m.numero}</span> {m.titulo}</h2>
              <div className="lista-fluxos">
                {lista.map((f) => (
                  <button key={f.id} className="cartao-fluxo" onClick={() => ir(`fluxos/${f.id}`)}>
                    <span>
                      <strong>{f.titulo}</strong>
                      <small>{f.resumo}</small>
                    </span>
                    <span className="seta" aria-hidden="true">›</span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    );
  }

  const { Componente } = fluxo;
  const principal = fluxo.modulos[0];
  const irmaos = fluxosDoModulo(principal);
  return (
    <div className="vista">
      <button className="voltar" onClick={() => ir("fluxos")}>‹ Fluxogramas</button>
      <p className="sobretitulo">
        {fluxo.modulos.map((n) => `Módulo ${n}`).join(" · ")}
      </p>
      <h1>{fluxo.titulo}</h1>
      {irmaos.length > 1 && (
        <div className="chips-rolar" role="tablist">
          {irmaos.map((f) => (
            <button key={f.id} role="tab" aria-selected={f.id === ativo} className={f.id === ativo ? "ativo" : ""} onClick={() => ir(`fluxos/${f.id}`)}>
              {f.titulo}
            </button>
          ))}
        </div>
      )}
      <Componente key={fluxo.id} />
      <div className="acoes">
        <button className="botao secundario" onClick={() => ir(`modulos/${principal}`)}>Ver o Módulo {principal}</button>
      </div>
    </div>
  );
}
