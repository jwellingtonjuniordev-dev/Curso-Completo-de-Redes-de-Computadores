import { Controlos, useLeitor } from "./Leitor";

type Bloco = "mac" | "ip" | "tcp" | "dados" | "fcs" | "bits";

interface Passo {
  lado: "Emissor" | "Meio" | "Recetor";
  camada: string;
  pdu: string;
  blocos: Bloco[];
  texto: string;
}

const passos: Passo[] = [
  { lado: "Emissor", camada: "Aplicação", pdu: "Dados", blocos: ["dados"], texto: "O browser cria o pedido (por exemplo, abrir uma página)." },
  { lado: "Emissor", camada: "Transporte", pdu: "Segmento", blocos: ["tcp", "dados"], texto: "Junta o cabeçalho TCP com as portas de origem e destino (ex.: 51000 → 443). Passa a chamar-se segmento." },
  { lado: "Emissor", camada: "Rede", pdu: "Pacote", blocos: ["ip", "tcp", "dados"], texto: "Junta o cabeçalho IP com os endereços IP de origem e destino. Agora é um pacote." },
  { lado: "Emissor", camada: "Ligação de dados", pdu: "Trama", blocos: ["mac", "ip", "tcp", "dados", "fcs"], texto: "Junta o cabeçalho com os MAC de origem e destino e, no fim, o FCS para detetar erros. Agora é uma trama." },
  { lado: "Emissor", camada: "Física", pdu: "Bits", blocos: ["bits"], texto: "A trama é convertida em bits e enviada como sinal elétrico, luz ou rádio." },
  { lado: "Recetor", camada: "Física", pdu: "Bits", blocos: ["bits"], texto: "O recetor recebe o sinal e reconstrói os bits." },
  { lado: "Recetor", camada: "Ligação de dados", pdu: "Trama", blocos: ["mac", "ip", "tcp", "dados", "fcs"], texto: "Verifica o FCS. Se o MAC de destino é o seu, retira cabeçalho e FCS e entrega o pacote acima." },
  { lado: "Recetor", camada: "Rede", pdu: "Pacote", blocos: ["ip", "tcp", "dados"], texto: "Confirma que o IP de destino é o seu, retira o cabeçalho IP e entrega o segmento." },
  { lado: "Recetor", camada: "Transporte", pdu: "Segmento", blocos: ["tcp", "dados"], texto: "Lê a porta de destino (443) para saber a que serviço entregar e retira o cabeçalho TCP." },
  { lado: "Recetor", camada: "Aplicação", pdu: "Dados", blocos: ["dados"], texto: "O servidor web recebe o pedido original, intacto." },
];

const rotuloBloco: Record<Bloco, string> = {
  mac: "MAC",
  ip: "IP",
  tcp: "TCP",
  dados: "Dados",
  fcs: "FCS",
  bits: "0110100101110010…",
};

const ordemCamadas = ["Aplicação", "Transporte", "Rede", "Ligação de dados", "Física"];

export default function FluxoEncapsulamento() {
  const leitor = useLeitor(passos.length, 2400);
  const p = passos[leitor.passo];
  const descer = leitor.passo < 5;

  return (
    <div className="fluxo">
      <p className="fluxo-intro">Vê a mesma mensagem a ganhar cabeçalhos ao descer as camadas (encapsulamento) e a perdê-los ao subir no destino (desencapsulamento).</p>
      <div className="encap">
        <ol className="encap-camadas" aria-hidden="true">
          {ordemCamadas.map((c) => (
            <li key={c} className={c === p.camada ? "ativa" : ""}>{c}</li>
          ))}
        </ol>
        <div className="encap-palco">
          <div className="encap-topo">
            <span className={`encap-lado ${p.lado === "Emissor" ? "emissor" : "recetor"}`}>{p.lado}</span>
            <span className="encap-seta">{descer ? "↓ encapsular" : "↑ desencapsular"}</span>
          </div>
          <div className="encap-pdu" key={leitor.passo}>
            {p.blocos.map((b) => (
              <span key={b} className={`bloco bloco-${b}`}>{rotuloBloco[b]}</span>
            ))}
          </div>
          <p className="encap-nome">PDU: <strong>{p.pdu}</strong></p>
        </div>
      </div>
      <p className="fluxo-legenda" aria-live="polite"><strong>{p.camada}.</strong> {p.texto}</p>
      <Controlos leitor={leitor} total={passos.length} />
    </div>
  );
}
