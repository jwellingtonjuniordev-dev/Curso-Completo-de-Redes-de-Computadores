import FluxoDhcp from "../components/fluxos/FluxoDhcp";
import FluxoDiagnostico from "../components/fluxos/FluxoDiagnostico";
import FluxoEncapsulamento from "../components/fluxos/FluxoEncapsulamento";
import FluxoLocalRemoto from "../components/fluxos/FluxoLocalRemoto";
import FluxoOsi from "../components/fluxos/FluxoOsi";

export const fluxosInfo = [
  { id: "osi", titulo: "As 7 camadas OSI", modulo: "Módulo 3", resumo: "Toca em cada camada e vê os dados a descer e a subir.", Componente: FluxoOsi },
  { id: "encapsulamento", titulo: "Encapsulamento", modulo: "Módulo 3", resumo: "A mensagem a ganhar e a perder cabeçalhos, camada a camada.", Componente: FluxoEncapsulamento },
  { id: "local-remoto", titulo: "Local ou gateway?", modulo: "Módulos 4 e 5", resumo: "Como o PC decide para onde enviar um pacote. Faz a tua previsão.", Componente: FluxoLocalRemoto },
  { id: "dhcp", titulo: "DHCP passo a passo", modulo: "Módulo 4", resumo: "Discover, Offer, Request, Acknowledge.", Componente: FluxoDhcp },
  { id: "diagnostico", titulo: "Diagnóstico por camadas", modulo: "Módulo 11", resumo: "\"Não tenho Internet\": resolve com método.", Componente: FluxoDiagnostico },
];

export default function Fluxos({ ativo, ir }: { ativo?: string; ir: (r: string) => void }) {
  const fluxo = fluxosInfo.find((f) => f.id === ativo);

  if (!fluxo) {
    return (
      <div className="vista">
        <h1>Fluxogramas</h1>
        <p className="subtexto">Diagramas animados e interativos para perceber os processos, não só decorá-los.</p>
        <div className="lista-fluxos">
          {fluxosInfo.map((f, i) => (
            <button key={f.id} className="cartao-fluxo" onClick={() => ir(`fluxos/${f.id}`)}>
              <span className="cartao-fluxo-num">{i + 1}</span>
              <span>
                <span className="atalho-tipo">{f.modulo}</span>
                <strong>{f.titulo}</strong>
                <small>{f.resumo}</small>
              </span>
              <span className="seta" aria-hidden="true">›</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const { Componente } = fluxo;
  return (
    <div className="vista">
      <button className="voltar" onClick={() => ir("fluxos")}>‹ Fluxogramas</button>
      <div className="chips-rolar" role="tablist">
        {fluxosInfo.map((f) => (
          <button key={f.id} role="tab" aria-selected={f.id === ativo} className={f.id === ativo ? "ativo" : ""} onClick={() => ir(`fluxos/${f.id}`)}>
            {f.titulo}
          </button>
        ))}
      </div>
      <h1>{fluxo.titulo}</h1>
      <Componente key={fluxo.id} />
    </div>
  );
}
