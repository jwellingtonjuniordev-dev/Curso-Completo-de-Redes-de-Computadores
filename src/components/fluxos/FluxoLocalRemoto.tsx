import { useState } from "react";

// Cenários fixos, com valores diferentes dos da avaliação 3.5.
const cenarios = [
  { id: "a", pc: "10.0.5.20", prefixo: 24, destino: "10.0.5.99", gateway: "10.0.5.1" },
  { id: "b", pc: "10.0.5.20", prefixo: 24, destino: "10.0.6.7", gateway: "10.0.5.1" },
  { id: "c", pc: "172.16.3.4", prefixo: 16, destino: "172.16.200.1", gateway: "172.16.0.1" },
  { id: "d", pc: "172.16.3.4", prefixo: 16, destino: "172.17.3.4", gateway: "172.16.0.1" },
];

const octetos = (ip: string) => ip.split(".").map(Number);
const mascara = (prefixo: number) =>
  [0, 1, 2, 3].map((i) => {
    const bits = Math.max(0, Math.min(8, prefixo - i * 8));
    return bits === 0 ? 0 : (0xff << (8 - bits)) & 0xff;
  });
const rede = (ip: number[], m: number[]) => ip.map((o, i) => o & m[i]);
const txt = (o: number[]) => o.join(".");

function Octetos({ valores, prefixo }: { valores: number[]; prefixo: number }) {
  return (
    <span className="octetos">
      {valores.map((v, i) => (
        <span key={i} className={i * 8 < prefixo ? "oct-rede" : "oct-host"}>{v}</span>
      ))}
    </span>
  );
}

export default function FluxoLocalRemoto() {
  const [cid, setCid] = useState("a");
  const [previsao, setPrevisao] = useState<"direto" | "gateway" | null>(null);
  const [passo, setPasso] = useState(-1);

  const c = cenarios.find((x) => x.id === cid)!;
  const m = mascara(c.prefixo);
  const redePc = rede(octetos(c.pc), m);
  const redeDst = rede(octetos(c.destino), m);
  const igual = txt(redePc) === txt(redeDst);
  const resultado = igual ? "direto" : "gateway";

  const mudar = (id: string) => {
    setCid(id);
    setPrevisao(null);
    setPasso(-1);
  };
  const prever = (v: "direto" | "gateway") => {
    setPrevisao(v);
    setPasso(0);
  };

  const ativo = (n: number) => (passo >= n ? "ativo" : "");
  const ramoSim = passo >= 3 && igual;
  const ramoNao = passo >= 3 && !igual;

  return (
    <div className="fluxo">
      <p className="fluxo-intro">Antes de enviar, o PC decide: o destino está na minha rede (entrega direta) ou noutra rede (envia ao gateway)? Escolhe um cenário, faz a tua previsão e segue o fluxo passo a passo.</p>

      <div className="cenarios" role="group" aria-label="Cenários">
        {cenarios.map((x, i) => (
          <button key={x.id} className={x.id === cid ? "ativo" : ""} onClick={() => mudar(x.id)}>Cenário {i + 1}</button>
        ))}
      </div>

      <div className="cenario-dados">
        <div><span>PC</span><strong>{c.pc}/{c.prefixo}</strong></div>
        <div><span>Destino</span><strong>{c.destino}</strong></div>
        <div><span>Gateway</span><strong>{c.gateway}</strong></div>
      </div>

      {previsao === null ? (
        <div className="previsao">
          <p><strong>A tua previsão:</strong> o que faz o PC?</p>
          <div className="acoes">
            <button className="botao" onClick={() => prever("direto")}>Entrega direta</button>
            <button className="botao" onClick={() => prever("gateway")}>Envia ao gateway</button>
          </div>
        </div>
      ) : (
        <>
          <ol className="fluxograma">
            <li className={`fx-no ${ativo(0)}`}>
              <span className="fx-titulo">1. Rede do PC = IP AND máscara</span>
              {passo >= 0 && (
                <div className="fx-conta">
                  <div><span>IP</span><Octetos valores={octetos(c.pc)} prefixo={c.prefixo} /></div>
                  <div><span>Máscara</span><Octetos valores={m} prefixo={c.prefixo} /></div>
                  <div className="fx-resultado"><span>Rede</span><Octetos valores={redePc} prefixo={c.prefixo} /></div>
                </div>
              )}
            </li>
            <li className={`fx-no ${ativo(1)}`}>
              <span className="fx-titulo">2. Rede do destino (com a máscara do PC)</span>
              {passo >= 1 && (
                <div className="fx-conta">
                  <div><span>Destino</span><Octetos valores={octetos(c.destino)} prefixo={c.prefixo} /></div>
                  <div className="fx-resultado"><span>Rede</span><Octetos valores={redeDst} prefixo={c.prefixo} /></div>
                </div>
              )}
            </li>
            <li className={`fx-no fx-decisao ${ativo(2)}`}>
              <span className="fx-titulo">3. As duas redes são iguais?</span>
              {passo >= 2 && <span className="fx-resposta">{txt(redePc)} {igual ? "=" : "≠"} {txt(redeDst)}</span>}
            </li>
            <li className="fx-ramos">
              <div className={`fx-ramo ${ramoSim ? "ativo" : passo >= 3 ? "inativo" : ""}`}>
                <span className="fx-etiqueta">Sim</span>
                <div className="fx-no">ARP: qual é o MAC de {c.destino}?</div>
                <div className="fx-no fx-fim">Trama entregue diretamente pelo switch</div>
              </div>
              <div className={`fx-ramo ${ramoNao ? "ativo" : passo >= 3 ? "inativo" : ""}`}>
                <span className="fx-etiqueta">Não</span>
                <div className="fx-no">ARP: qual é o MAC do gateway {c.gateway}?</div>
                <div className="fx-no fx-fim">Trama enviada ao gateway, que encaminha o pacote</div>
              </div>
            </li>
          </ol>

          {passo < 3 ? (
            <button className="botao largo" onClick={() => setPasso((p) => p + 1)}>Passo seguinte</button>
          ) : (
            <div className={`veredicto ${previsao === resultado ? "certo" : "errado"}`} aria-live="polite">
              <strong>{previsao === resultado ? "Acertaste!" : "Não foi desta."}</strong>{" "}
              {igual
                ? `Com /${c.prefixo}, os octetos de rede são iguais: o destino está na mesma rede e a entrega é direta.`
                : `Com /${c.prefixo}, os octetos de rede são diferentes: o destino está noutra rede e o pacote vai para o gateway.`}
              <div className="acoes">
                <button className="botao secundario" onClick={() => mudar(cid)}>Repetir</button>
                {cid !== "d" && (
                  <button className="botao" onClick={() => mudar(cenarios[cenarios.findIndex((x) => x.id === cid) + 1].id)}>Próximo cenário</button>
                )}
              </div>
            </div>
          )}
        </>
      )}
      <p className="legenda-octetos"><span className="oct-rede">rede</span> <span className="oct-host">host</span> Octetos coloridos segundo a máscara.</p>
    </div>
  );
}
