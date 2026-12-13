import { useState } from "react";

interface No {
  pergunta?: string;
  comando?: string;
  sim?: string;
  nao?: string;
  camada?: string;
  conclusao?: string;
}

const arvore: Record<string, No> = {
  ligacao: { pergunta: "A placa de rede mostra ligação (luz na porta ou ícone de rede ligado)?", comando: "Ver luzes / ícone de rede", sim: "ip", nao: "f-fisica" },
  ip: { pergunta: "O PC tem um endereço IP válido (não começa por 169.254)?", comando: "ipconfig", sim: "gw", nao: "f-dhcp" },
  gw: { pergunta: "O ping ao gateway responde?", comando: "ping <gateway>", sim: "inet", nao: "f-local" },
  inet: { pergunta: "O ping a um IP da Internet responde?", comando: "ping 8.8.8.8", sim: "dns", nao: "f-saida" },
  dns: { pergunta: "O DNS resolve nomes?", comando: "nslookup www.exemplo.pt", sim: "app", nao: "f-dns" },
  app: { pergunta: "O problema é só num site ou numa aplicação?", comando: "Testar outro site", sim: "f-app", nao: "f-ok" },
  "f-fisica": { camada: "Camada 1: Física", conclusao: "Verifica o cabo e a porta do switch, se o Wi-Fi está ligado e o driver da placa. Troca o cabo ou a porta para isolar." },
  "f-dhcp": { camada: "Camada 3: Endereçamento (DHCP)", conclusao: "O PC não obteve IP do servidor DHCP. Tenta ipconfig /release e /renew, verifica o servidor DHCP e se a porta está na VLAN certa." },
  "f-local": { camada: "Camada 2/3: Rede local", conclusao: "Revê com ipconfig /all toda a configuração IP do PC, confirma a ligação ao switch e a VLAN. Lembra-te: alguns gateways bloqueiam ping; arp -a mostra se o MAC do gateway foi aprendido." },
  "f-saida": { camada: "Camada 3: Saída da rede", conclusao: "A rede local funciona, mas não se sai dela. O problema está no router, no NAT, na firewall ou no operador. tracert 8.8.8.8 mostra onde o caminho para." },
  "f-dns": { camada: "Camada 7: DNS", conclusao: "Há ligação, mas os nomes não são resolvidos. Verifica os servidores DNS configurados, limpa a cache com ipconfig /flushdns e testa com outro servidor DNS." },
  "f-app": { camada: "Camada 7: Aplicação", conclusao: "A rede está bem. Pode ser o próprio serviço em baixo, um certificado, um proxy ou uma regra de firewall. Test-NetConnection <site> -Port 443 confirma se a porta responde." },
  "f-ok": { camada: "Rede operacional", conclusao: "Todas as camadas respondem. Volta a testar com o utilizador, recolhe o erro exato e documenta o que observaste." },
};

export default function FluxoDiagnostico() {
  const [caminho, setCaminho] = useState<{ id: string; resposta?: "Sim" | "Não" }[]>([{ id: "ligacao" }]);
  const atual = caminho[caminho.length - 1];
  const no = arvore[atual.id];

  const responder = (r: "Sim" | "Não") => {
    const prox = r === "Sim" ? no.sim! : no.nao!;
    setCaminho([...caminho.slice(0, -1), { ...atual, resposta: r }, { id: prox }]);
  };
  const recuar = () => {
    if (caminho.length < 2) return;
    const anterior = caminho.slice(0, -1);
    anterior[anterior.length - 1] = { id: anterior[anterior.length - 1].id };
    setCaminho(anterior);
  };

  return (
    <div className="fluxo">
      <p className="fluxo-intro">Um utilizador diz “não tenho Internet”. Segue o método de baixo para cima, uma pergunta de cada vez, como farias no suporte técnico.</p>
      <ol className="fluxograma diag">
        {caminho.slice(0, -1).map((p) => (
          <li key={p.id} className="fx-no feito">
            <span className="fx-titulo">{arvore[p.id].pergunta}</span>
            <span className={`fx-resposta ${p.resposta === "Sim" ? "sim" : "nao"}`}>{p.resposta}</span>
          </li>
        ))}
        {no.pergunta ? (
          <li className="fx-no fx-decisao ativo">
            <span className="fx-titulo">{no.pergunta}</span>
            <code className="fx-comando">{no.comando}</code>
            <div className="acoes">
              <button className="botao" onClick={() => responder("Sim")}>Sim</button>
              <button className="botao secundario" onClick={() => responder("Não")}>Não</button>
            </div>
          </li>
        ) : (
          <li className="fx-no fx-fim ativo" aria-live="polite">
            <span className="fx-etiqueta">{no.camada}</span>
            <p>{no.conclusao}</p>
          </li>
        )}
      </ol>
      <div className="acoes">
        <button className="botao secundario" onClick={recuar} disabled={caminho.length < 2}>Recuar</button>
        <button className="botao secundario" onClick={() => setCaminho([{ id: "ligacao" }])}>Recomeçar</button>
      </div>
    </div>
  );
}
