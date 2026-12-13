import { Controlos, useLeitor } from "./Leitor";

const passos = [
  { nome: "Início", dir: null, envio: "", texto: "O PC liga-se à rede sem endereço IP. Precisa de um servidor DHCP, mas ainda não sabe onde está." },
  { nome: "Discover", dir: "direita", envio: "broadcast", texto: "O cliente grita para toda a rede: \"Há algum servidor DHCP?\" Como não tem IP, usa a origem 0.0.0.0 e o destino de broadcast 255.255.255.255." },
  { nome: "Offer", dir: "esquerda", envio: "oferta", texto: "O servidor responde com uma proposta: IP 10.0.0.50, máscara, gateway, DNS e tempo de concessão (lease)." },
  { nome: "Request", dir: "direita", envio: "broadcast", texto: "O cliente pede formalmente aquela oferta. Vai em broadcast para que outros servidores DHCP saibam que a deles não foi aceite." },
  { nome: "Acknowledge", dir: "esquerda", envio: "confirmação", texto: "O servidor confirma. O endereço fica reservado para o cliente durante o tempo de concessão." },
  { nome: "Configurado", dir: null, envio: "", texto: "O PC já tem IP, máscara, gateway e DNS. Antes de a concessão expirar, pede a renovação. Se nunca houver resposta, o Windows atribui um endereço APIPA 169.254.x.x." },
];

export default function FluxoDhcp() {
  const leitor = useLeitor(passos.length, 2600);
  const p = passos[leitor.passo];
  const configurado = leitor.passo === passos.length - 1;

  return (
    <div className="fluxo">
      <p className="fluxo-intro">Como um PC recebe a configuração IP automaticamente. Os 4 passos formam a sigla DORA: Discover, Offer, Request, Acknowledge.</p>
      <div className="dhcp">
        <div className={`dhcp-ator ${configurado ? "ok" : ""}`}>
          <span className="dhcp-icone" aria-hidden="true">💻</span>
          <strong>Cliente</strong>
          <small>{configurado || leitor.passo >= 4 ? "10.0.0.50" : "sem IP"}</small>
        </div>
        <div className="dhcp-linha">
          {passos.slice(1, 5).map((x, i) => (
            <div key={x.nome} className={`dhcp-msg ${x.dir} ${leitor.passo === i + 1 ? "ativa" : leitor.passo > i + 1 ? "feita" : ""}`}>
              <span className="dhcp-rotulo">{x.nome}</span>
              <span className="dhcp-seta" aria-hidden="true" />
              {leitor.passo === i + 1 && <span className="dhcp-envelope" aria-hidden="true">✉</span>}
            </div>
          ))}
        </div>
        <div className="dhcp-ator">
          <span className="dhcp-icone" aria-hidden="true">🖥️</span>
          <strong>Servidor DHCP</strong>
          <small>10.0.0.2</small>
        </div>
      </div>
      <p className="fluxo-legenda" aria-live="polite"><strong>{p.nome}.</strong> {p.texto}</p>
      <Controlos leitor={leitor} total={passos.length} />
      <p className="nota">Experimenta no Windows: <code>ipconfig /release</code> e depois <code>ipconfig /renew</code> repetem este processo.</p>
    </div>
  );
}
