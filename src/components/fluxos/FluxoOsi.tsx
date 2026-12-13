import { useState } from "react";
import { Controlos, useLeitor } from "./Leitor";

const camadas = [
  { n: 7, nome: "Aplicação", funcao: "Interface com os programas do utilizador: é aqui que o browser ou o cliente de email pedem serviços à rede.", exemplos: "HTTP, HTTPS, DNS, SMTP, FTP", pdu: "Dados", equip: "—" },
  { n: 6, nome: "Apresentação", funcao: "Formato dos dados: codificação de caracteres, compressão e cifragem.", exemplos: "TLS (cifragem), JPEG, UTF-8", pdu: "Dados", equip: "—" },
  { n: 5, nome: "Sessão", funcao: "Abre, mantém e termina o diálogo (sessão) entre duas aplicações.", exemplos: "RPC, NetBIOS", pdu: "Dados", equip: "—" },
  { n: 4, nome: "Transporte", funcao: "Entrega de ponta a ponta entre aplicações: divide os dados e usa portas para saber a que programa entregar.", exemplos: "TCP, UDP", pdu: "Segmento (TCP) / Datagrama (UDP)", equip: "Firewall (filtra por porta)" },
  { n: 3, nome: "Rede", funcao: "Endereçamento lógico (IP) e escolha do caminho entre redes diferentes.", exemplos: "IPv4, IPv6, ICMP", pdu: "Pacote", equip: "Router" },
  { n: 2, nome: "Ligação de dados", funcao: "Entrega dentro da rede local com endereços MAC e deteção de erros (FCS).", exemplos: "Ethernet, Wi-Fi (802.11)", pdu: "Trama", equip: "Switch, access point" },
  { n: 1, nome: "Física", funcao: "Transmite os bits como sinais elétricos, luz ou ondas de rádio.", exemplos: "Cabo UTP, fibra, RJ45, rádio", pdu: "Bits", equip: "Cabos, hub, repetidor" },
];

// Passos: 0–6 descem no emissor (7→1), 7 é o meio físico, 8–14 sobem no recetor (1→7).
const TOTAL = 15;

export default function FluxoOsi() {
  const leitor = useLeitor(TOTAL, 1100);
  const [selecionada, setSelecionada] = useState(4);
  const p = leitor.passo;

  const ativaEmissor = p <= 6 ? 7 - p : null;
  const ativaRecetor = p >= 8 ? p - 7 : null;
  const camadaPasso = ativaEmissor ?? ativaRecetor;
  const detalhe = camadas.find((c) => c.n === (leitor.aTocar && camadaPasso ? camadaPasso : selecionada))!;

  const texto =
    p <= 6 ? `Emissor: a camada ${7 - p} (${camadas[p].nome}) trata os dados e passa-os à camada de baixo.`
    : p === 7 ? "Os bits viajam pelo meio físico: cabo, fibra ou rádio."
    : `Recetor: a camada ${p - 7} (${camadas[14 - p].nome}) lê a informação da sua camada par e entrega acima.`;

  return (
    <div className="fluxo">
      <p className="fluxo-intro">Toca numa camada para ver o que faz. Usa Reproduzir para ver os dados a descer no emissor e a subir no recetor.</p>
      <div className="osi">
        <div className="osi-coluna">
          <span className="osi-rotulo">Emissor</span>
          {camadas.map((c) => (
            <button
              key={c.n}
              className={`osi-camada c${c.n} ${ativaEmissor === c.n ? "pulsa" : ""} ${selecionada === c.n ? "sel" : ""}`}
              onClick={() => setSelecionada(c.n)}
            >
              <b>{c.n}</b> {c.nome}
            </button>
          ))}
        </div>
        <div className={`osi-meio ${p === 7 ? "ativo" : ""}`} aria-hidden="true">
          <span className="osi-bits">0101</span>
        </div>
        <div className="osi-coluna">
          <span className="osi-rotulo">Recetor</span>
          {camadas.map((c) => (
            <button
              key={c.n}
              className={`osi-camada c${c.n} ${ativaRecetor === c.n ? "pulsa" : ""} ${selecionada === c.n ? "sel" : ""}`}
              onClick={() => setSelecionada(c.n)}
            >
              <b>{c.n}</b> {c.nome}
            </button>
          ))}
        </div>
      </div>
      <p className="fluxo-legenda" aria-live="polite">{texto}</p>
      <Controlos leitor={leitor} total={TOTAL} />
      <div className={`detalhe-camada c${detalhe.n}`}>
        <h3>Camada {detalhe.n}: {detalhe.nome}</h3>
        <p>{detalhe.funcao}</p>
        <dl>
          <dt>Exemplos</dt><dd>{detalhe.exemplos}</dd>
          <dt>PDU</dt><dd>{detalhe.pdu}</dd>
          <dt>Equipamentos</dt><dd>{detalhe.equip}</dd>
        </dl>
      </div>
    </div>
  );
}
