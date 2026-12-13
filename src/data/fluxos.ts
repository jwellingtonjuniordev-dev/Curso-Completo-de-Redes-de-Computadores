// Fluxogramas alimentados por dados, um ou mais por módulo.
// Os valores de exemplo são diferentes dos das avaliações pendentes.
import type { DefFluxo } from "../components/fluxos/motores";

export interface FluxoDadosInfo {
  id: string;
  titulo: string;
  modulos: number[];
  resumo: string;
  def: DefFluxo;
}

export const fluxosDados: FluxoDadosInfo[] = [
  {
    id: "tipos-rede",
    titulo: "Que tipo de rede é?",
    modulos: [1],
    resumo: "Classifica uma rede pelo alcance e pelo modelo.",
    def: {
      tipo: "arvore",
      intro: "Responde às perguntas para classificar uma rede. Experimenta com a rede da tua casa, do trabalho e com a Internet.",
      inicio: "alcance",
      nos: {
        alcance: {
          pergunta: "Qual é o alcance da rede?",
          opcoes: [
            { rotulo: "Poucos metros, à volta de uma pessoa", para: "pan" },
            { rotulo: "Uma casa, escritório ou edifício", para: "modelo" },
            { rotulo: "Vários edifícios na mesma cidade", para: "man" },
            { rotulo: "Cidades ou países", para: "wan" },
          ],
        },
        modelo: {
          pergunta: "Há um servidor central que fornece os serviços (ficheiros, impressão, autenticação)?",
          opcoes: [
            { rotulo: "Sim", para: "lan-cs" },
            { rotulo: "Não", para: "lan-p2p" },
          ],
        },
        pan: { titulo: "PAN: rede pessoal", conclusao: "Ex.: telemóvel ligado a auscultadores ou a um relógio por Bluetooth." },
        man: { titulo: "MAN: rede metropolitana", conclusao: "Ex.: uma câmara municipal que liga as escolas e bibliotecas da cidade por fibra." },
        wan: { titulo: "WAN: rede alargada", conclusao: "Ex.: a ligação entre as sedes de Lisboa e do Porto de uma empresa. A Internet é a maior WAN." },
        "lan-cs": { titulo: "LAN cliente-servidor", conclusao: "Típica das empresas: um servidor central gere utilizadores, ficheiros e permissões. Mais controlo e segurança." },
        "lan-p2p": { titulo: "LAN peer-to-peer", conclusao: "Típica de casa ou de escritórios muito pequenos: os PCs partilham diretamente entre si. Simples, mas difícil de gerir quando cresce." },
      },
    },
  },
  {
    id: "equipamentos",
    titulo: "Que equipamento preciso?",
    modulos: [2],
    resumo: "Escolhe o equipamento e o meio certos para cada necessidade.",
    def: {
      tipo: "arvore",
      intro: "Escolhe o que precisas de fazer e descobre o equipamento e o meio adequados.",
      inicio: "objetivo",
      nos: {
        objetivo: {
          pergunta: "O que precisas de fazer?",
          opcoes: [
            { rotulo: "Ligar vários PCs da mesma rede", para: "distancia" },
            { rotulo: "Ligar a minha rede a outra rede", para: "router" },
            { rotulo: "Ligar dispositivos sem fios", para: "ap" },
            { rotulo: "Controlar o tráfego que entra e sai", para: "firewall" },
            { rotulo: "Ligar à linha do operador", para: "modem" },
          ],
        },
        distancia: {
          pergunta: "Algum dos equipamentos está a mais de 100 m ou num ambiente com muita interferência elétrica?",
          opcoes: [
            { rotulo: "Não", para: "switch-utp" },
            { rotulo: "Sim", para: "switch-fibra" },
          ],
        },
        "switch-utp": { titulo: "Switch + cabo UTP", conclusao: "Um switch liga os PCs da mesma rede e entrega cada trama à porta certa. Cabo UTP Cat6 com RJ45, até 100 m." },
        "switch-fibra": { titulo: "Switch + fibra ótica", conclusao: "Usa um switch com portas de fibra (SFP). A fibra vai muito além dos 100 m e não sofre interferência eletromagnética." },
        router: { titulo: "Router", conclusao: "Liga redes diferentes e escolhe o caminho dos pacotes. Em casa, o \"router\" do operador junta router, switch, AP e modem numa só caixa." },
        ap: { titulo: "Access point", conclusao: "Liga os dispositivos sem fios à rede com cabo. Em espaços grandes, usam-se vários APs com o mesmo SSID para permitir roaming." },
        firewall: { titulo: "Firewall", conclusao: "Filtra o tráfego segundo regras. Pode ser um equipamento dedicado ou software (como a Firewall do Windows)." },
        modem: { titulo: "Modem / ONT", conclusao: "Converte o sinal da linha do operador (cobre, cabo coaxial ou fibra) para a tua rede. Na fibra chama-se ONT." },
      },
    },
  },
  {
    id: "sub-rede",
    titulo: "Calcular uma sub-rede",
    modulos: [5],
    resumo: "Rede, broadcast e intervalo de hosts, passo a passo.",
    def: {
      tipo: "percurso",
      intro: "O método é sempre o mesmo. Segue os passos e, antes de avançar, tenta calcular tu o valor seguinte.",
      nos: [
        { id: "host", titulo: "1. Bits de host = 32 − prefixo" },
        { id: "bloco", titulo: "2. Tamanho do bloco = 2^bits de host (no octeto que muda)" },
        { id: "rede", titulo: "3. Endereço de rede = múltiplo do bloco imediatamente abaixo" },
        { id: "bcast", titulo: "4. Broadcast = próxima rede − 1" },
        { id: "hosts", titulo: "5. Hosts = da rede + 1 ao broadcast − 1" },
        { id: "total", titulo: "6. Hosts utilizáveis = 2^n − 2", tipo: "fim" },
      ],
      cenarios: [
        {
          nome: "10.10.10.77/26",
          descricao: "Calcular a sub-rede do endereço 10.10.10.77/26.",
          passos: [
            { no: "host", texto: "32 − 26 = 6 bits de host, todos no último octeto.", resultado: "6 bits" },
            { no: "bloco", texto: "2^6 = 64. As sub-redes começam em .0, .64, .128 e .192.", resultado: "64" },
            { no: "rede", texto: "77 está entre 64 e 128, por isso a rede é 10.10.10.64.", resultado: "10.10.10.64" },
            { no: "bcast", texto: "A próxima rede é .128, logo o broadcast é .127.", resultado: "10.10.10.127" },
            { no: "hosts", texto: "Os hosts vão de .65 a .126.", resultado: ".65 – .126" },
            { no: "total", texto: "2^6 − 2 = 62 endereços utilizáveis.", resultado: "62" },
          ],
        },
        {
          nome: "172.16.9.200/27",
          descricao: "Calcular a sub-rede do endereço 172.16.9.200/27.",
          passos: [
            { no: "host", texto: "32 − 27 = 5 bits de host.", resultado: "5 bits" },
            { no: "bloco", texto: "2^5 = 32. Blocos: .0, .32, .64, .96, .128, .160, .192, .224.", resultado: "32" },
            { no: "rede", texto: "200 está entre 192 e 224, por isso a rede é 172.16.9.192.", resultado: "172.16.9.192" },
            { no: "bcast", texto: "A próxima rede é .224, logo o broadcast é .223.", resultado: "172.16.9.223" },
            { no: "hosts", texto: "Os hosts vão de .193 a .222.", resultado: ".193 – .222" },
            { no: "total", texto: "2^5 − 2 = 30 endereços utilizáveis.", resultado: "30" },
          ],
        },
      ],
    },
  },
  {
    id: "switch-mac",
    titulo: "Como o switch aprende",
    modulos: [6],
    resumo: "Tabela MAC, inundação e entrega direta.",
    def: {
      tipo: "sequencia",
      intro: "O switch começa com a tabela MAC vazia. Vê como a preenche só a observar as tramas.",
      atores: [
        { nome: "PC A", icone: "💻", sub: "porta 1" },
        { nome: "Switch", icone: "🔀" },
        { nome: "PC B", icone: "💻", sub: "porta 2" },
        { nome: "PC C", icone: "💻", sub: "porta 3" },
      ],
      passos: [
        { de: 0, para: 1, rotulo: "Trama A → B", texto: "O PC A envia uma trama para o MAC de B. O switch lê o MAC de ORIGEM e regista que A está na porta 1.", estado: "A → porta 1" },
        { de: 1, para: 3, rotulo: "Inundação (portas 2 e 3)", texto: "O switch ainda não sabe onde está B, por isso reenvia a trama por todas as portas menos a de origem. C recebe-a e descarta-a." },
        { de: 2, para: 1, rotulo: "Resposta B → A", texto: "B responde. O switch regista o MAC de origem: B está na porta 2.", estado: "A → porta 1 · B → porta 2" },
        { de: 1, para: 0, rotulo: "Entrega direta", texto: "O switch já conhece A, por isso entrega só pela porta 1." },
        { de: 0, para: 1, rotulo: "Nova trama A → B", texto: "A volta a enviar para B." },
        { de: 1, para: 2, rotulo: "Entrega direta", texto: "Agora a trama sai só pela porta 2. C nem a vê. É isto que torna o switch mais eficiente do que um hub." },
      ],
      nota: "Num switch Cisco, show mac address-table mostra esta tabela. As entradas expiram ao fim de algum tempo sem tráfego (normalmente 5 minutos).",
    },
  },
  {
    id: "routing-nat",
    titulo: "Viagem entre redes (routing e NAT)",
    modulos: [7],
    resumo: "Do PC ao servidor na Internet, router a router.",
    def: {
      tipo: "sequencia",
      intro: "Segue um pacote desde um PC numa rede privada até um servidor na Internet, e a resposta de volta.",
      atores: [
        { nome: "PC", icone: "💻", sub: "10.0.1.10" },
        { nome: "R1", icone: "📶", sub: "router da empresa" },
        { nome: "R2", icone: "🌐", sub: "operador" },
        { nome: "Servidor", icone: "🖥️", sub: "203.0.113.80" },
      ],
      passos: [
        { de: 0, para: 1, rotulo: "Pacote para 203.0.113.80", texto: "O destino está noutra rede, por isso o PC entrega o pacote ao seu gateway, R1." },
        { de: 1, para: 1, rotulo: "Consulta a tabela", texto: "R1 procura uma rota para 203.0.113.80. Não tem nenhuma específica e usa a rota predefinida 0.0.0.0/0.", estado: "R1: 0.0.0.0/0 → R2" },
        { de: 1, para: 1, rotulo: "NAT/PAT", texto: "Um IP privado não pode circular na Internet. R1 troca a origem pelo seu IP público e regista a tradução.", estado: "NAT: 10.0.1.10:51000 ↔ 198.51.100.2:62001" },
        { de: 1, para: 2, rotulo: "Próximo salto", texto: "R1 encaminha o pacote para R2. Cada router só decide o salto seguinte, não o caminho inteiro." },
        { de: 2, para: 3, rotulo: "Entrega", texto: "R2 conhece a rede do servidor e entrega-lhe o pacote." },
        { de: 3, para: 1, rotulo: "Resposta", texto: "O servidor responde para o IP público de R1 (198.51.100.2, porta 62001)." },
        { de: 1, para: 0, rotulo: "Tradução inversa", texto: "R1 consulta a tabela NAT, repõe o destino 10.0.1.10:51000 e entrega a resposta ao PC." },
      ],
      nota: "tracert 8.8.8.8 mostra cada router (salto) do caminho real a partir do teu PC.",
    },
  },
  {
    id: "dns",
    titulo: "Resolução DNS",
    modulos: [8],
    resumo: "Como um nome se transforma num endereço IP.",
    def: {
      tipo: "sequencia",
      intro: "Escreves www.exemplo.pt no browser. Vê quem é consultado até se chegar ao endereço IP.",
      atores: [
        { nome: "PC", icone: "💻" },
        { nome: "DNS local", icone: "📒" },
        { nome: "Raiz", icone: "🌳" },
        { nome: ".pt", icone: "🇵🇹" },
        { nome: "exemplo.pt", icone: "🏢" },
      ],
      passos: [
        { de: 0, para: 1, rotulo: "IP de www.exemplo.pt?", texto: "O PC pergunta ao servidor DNS configurado na placa de rede (porta 53)." },
        { de: 1, para: 2, rotulo: "Pergunta à raiz", texto: "Se não tiver a resposta em cache, o servidor DNS local começa pela raiz." },
        { de: 2, para: 1, rotulo: "Pergunta ao .pt", texto: "A raiz não sabe o IP, mas indica os servidores do domínio de topo .pt." },
        { de: 1, para: 3, rotulo: "Pergunta ao .pt", texto: "O DNS local pergunta aos servidores do .pt." },
        { de: 3, para: 1, rotulo: "Pergunta ao exemplo.pt", texto: "O .pt indica o servidor autoritativo do domínio exemplo.pt." },
        { de: 1, para: 4, rotulo: "Pergunta ao autoritativo", texto: "O DNS local pergunta ao servidor que tem a resposta oficial." },
        { de: 4, para: 1, rotulo: "203.0.113.80", texto: "O servidor autoritativo responde com o registo A de www.exemplo.pt." },
        { de: 1, para: 0, rotulo: "Resposta", texto: "O DNS local guarda a resposta em cache durante o TTL e entrega-a ao PC. Da próxima vez responde logo.", estado: "Cache: www.exemplo.pt → 203.0.113.80" },
      ],
      nota: "nslookup www.exemplo.pt faz a pergunta; ipconfig /displaydns mostra a cache do Windows e ipconfig /flushdns limpa-a.",
    },
  },
  {
    id: "wifi",
    titulo: "Ligar a uma rede Wi-Fi",
    modulos: [9],
    resumo: "Do anúncio do SSID até ter IP.",
    def: {
      tipo: "sequencia",
      intro: "O que acontece entre escolher uma rede Wi-Fi e conseguir navegar.",
      atores: [
        { nome: "Portátil", icone: "💻" },
        { nome: "Access point", icone: "📡" },
        { nome: "Servidor DHCP", icone: "🖥️" },
      ],
      passos: [
        { de: 1, para: 0, rotulo: "Beacon", texto: "O AP anuncia várias vezes por segundo o SSID, o canal e a segurança suportada (WPA2/WPA3)." },
        { de: 0, para: 1, rotulo: "Pedido de associação", texto: "Escolhes a rede e o portátil pede para se associar ao AP." },
        { de: 1, para: 0, rotulo: "Associação aceite", texto: "O AP aceita. Ainda não há tráfego de dados: falta provar a palavra-passe.", estado: "Associado, sem chaves" },
        { de: 1, para: 0, rotulo: "Handshake 1/4 e 3/4", texto: "Começa o handshake de 4 vias. Os dois lados trocam números aleatórios…" },
        { de: 0, para: 1, rotulo: "Handshake 2/4 e 4/4", texto: "…e provam que conhecem a palavra-passe sem a enviar. No fim, geram as chaves que cifram esta sessão.", estado: "Ligado e cifrado" },
        { de: 0, para: 2, rotulo: "DHCP (DORA)", texto: "Só agora o portátil pede configuração IP. O pedido passa pelo AP até ao servidor DHCP." },
        { de: 2, para: 0, rotulo: "IP atribuído", texto: "O portátil recebe IP, máscara, gateway e DNS e já pode navegar.", estado: "Ligado, cifrado e com IP" },
      ],
      nota: "No Windows, netsh wlan show interfaces mostra o SSID, o canal, a banda e a intensidade do sinal.",
    },
  },
  {
    id: "comandos",
    titulo: "Que comando usar?",
    modulos: [10],
    resumo: "O comando certo do Windows para cada pergunta.",
    def: {
      tipo: "arvore",
      intro: "Escolhe o que queres descobrir e vê o comando do Windows (CMD ou PowerShell) que responde.",
      inicio: "o-que",
      nos: {
        "o-que": {
          pergunta: "O que queres saber?",
          opcoes: [
            { rotulo: "A minha configuração IP", para: "ipconfig" },
            { rotulo: "Se um equipamento responde", para: "ping" },
            { rotulo: "Por onde passam os pacotes", para: "tracert" },
            { rotulo: "Se um nome DNS resolve", para: "nslookup" },
            { rotulo: "Se uma porta está aberta num servidor", para: "tnc" },
            { rotulo: "Que ligações o PC tem abertas", para: "netstat" },
            { rotulo: "O MAC de um IP da rede local", para: "arp" },
          ],
        },
        ipconfig: { titulo: "ipconfig /all · Get-NetIPConfiguration", conclusao: "Mostra IP, máscara, gateway, DNS, MAC e se o DHCP está ativo. É o primeiro comando de qualquer diagnóstico." },
        ping: { titulo: "ping <destino> · Test-Connection", conclusao: "Envia ICMP echo request e mede o tempo de resposta. Atenção: algumas firewalls bloqueiam ICMP, por isso sem resposta não quer dizer sempre desligado." },
        tracert: { titulo: "tracert <destino>", conclusao: "Mostra cada router do caminho. Útil para ver onde a ligação para. pathping junta tracert e estatísticas de perda." },
        nslookup: { titulo: "nslookup <nome> · Resolve-DnsName", conclusao: "Pergunta ao servidor DNS o IP de um nome. Se falhar, mas o ping ao IP funcionar, o problema é de DNS." },
        tnc: { titulo: "Test-NetConnection <host> -Port <n>", conclusao: "Testa se uma porta TCP responde (ex.: -Port 443 para HTTPS, -Port 3389 para RDP). TcpTestSucceeded : True quer dizer aberta." },
        netstat: { titulo: "netstat -ano · Get-NetTCPConnection", conclusao: "Lista ligações e portas em escuta, com o PID do processo. Combina com o Gestor de Tarefas para saber que programa é." },
        arp: { titulo: "arp -a · Get-NetNeighbor", conclusao: "Mostra a cache ARP: que MAC corresponde a cada IP da rede local com que o PC falou recentemente." },
      },
    },
  },
  {
    id: "acl",
    titulo: "Firewall: como as regras decidem",
    modulos: [12],
    resumo: "Regras lidas de cima para baixo e a negação implícita.",
    def: {
      tipo: "percurso",
      intro: "Uma ACL é lida de cima para baixo e a primeira regra que corresponde decide. Experimenta os três pacotes.",
      nos: [
        { id: "chega", titulo: "Pacote chega à interface" },
        { id: "r1", titulo: "Regra 1: permitir TCP 443 para o servidor web 10.0.0.10", tipo: "decisao" },
        { id: "r2", titulo: "Regra 2: permitir TCP 22 vindo da rede de gestão 10.0.99.0/24", tipo: "decisao" },
        { id: "r3", titulo: "Regra implícita final: negar tudo o resto", tipo: "decisao" },
        { id: "fim", titulo: "Decisão aplicada", tipo: "fim" },
      ],
      cenarios: [
        {
          nome: "HTTPS da Internet",
          descricao: "Pacote de 198.51.100.7 para 10.0.0.10, porta 443.",
          passos: [
            { no: "chega", texto: "Chega um pacote da Internet para o servidor web, porta 443." },
            { no: "r1", texto: "Corresponde à regra 1: destino 10.0.0.10 e porta 443.", resultado: "Corresponde" },
            { no: "fim", texto: "O pacote passa. As regras abaixo já não são avaliadas.", resultado: "Permitido" },
          ],
        },
        {
          nome: "SSH da Internet",
          descricao: "Pacote de 198.51.100.7 para 10.0.0.10, porta 22.",
          passos: [
            { no: "chega", texto: "Alguém na Internet tenta abrir SSH no servidor." },
            { no: "r1", texto: "A porta é 22, não 443.", resultado: "Não corresponde" },
            { no: "r2", texto: "A porta é a certa, mas a origem não está na rede de gestão.", resultado: "Não corresponde" },
            { no: "r3", texto: "Nenhuma regra permitiu, por isso aplica-se a negação implícita.", resultado: "Negar" },
            { no: "fim", texto: "O pacote é descartado. Numa ACL, o que não está explicitamente permitido é bloqueado.", resultado: "Negado" },
          ],
        },
        {
          nome: "SSH da gestão",
          descricao: "Pacote de 10.0.99.5 para 10.0.0.10, porta 22.",
          passos: [
            { no: "chega", texto: "Um administrador na rede de gestão abre SSH para o servidor." },
            { no: "r1", texto: "A porta é 22, não 443.", resultado: "Não corresponde" },
            { no: "r2", texto: "Porta 22 e origem dentro de 10.0.99.0/24.", resultado: "Corresponde" },
            { no: "fim", texto: "O pacote passa. É o princípio do menor privilégio: SSH só para quem precisa.", resultado: "Permitido" },
          ],
        },
      ],
    },
  },
  {
    id: "hierarquia",
    titulo: "Rede hierárquica: Access, Distribution, Core",
    modulos: [13],
    resumo: "O caminho de um pedido entre dois edifícios.",
    def: {
      tipo: "percurso",
      intro: "Um utilizador no edifício A abre um ficheiro num servidor do edifício B. Vê o papel de cada camada do desenho hierárquico.",
      nos: [
        { id: "pc", titulo: "PC do utilizador (edifício A)" },
        { id: "acc-a", titulo: "Access A: switch do piso" },
        { id: "dist-a", titulo: "Distribution A: agrega o edifício" },
        { id: "core", titulo: "Core: espinha dorsal" },
        { id: "dist-b", titulo: "Distribution B" },
        { id: "acc-b", titulo: "Access B: switch da sala de servidores" },
        { id: "srv", titulo: "Servidor de ficheiros (edifício B)", tipo: "fim" },
      ],
      cenarios: [
        {
          nome: "Pedido entre edifícios",
          descricao: "Abrir \\\\ficheiros\\partilha a partir do edifício A.",
          passos: [
            { no: "pc", texto: "O PC está na VLAN 10 (Utilizadores) e envia o pedido SMB ao seu gateway." },
            { no: "acc-a", texto: "A camada de acesso liga os PCs, aplica a VLAN da porta e segurança como port security." },
            { no: "dist-a", texto: "A distribuição faz o routing entre VLANs (é o gateway da VLAN 10) e aplica ACL e políticas." },
            { no: "core", texto: "O Core só transporta, o mais depressa possível e com ligações redundantes. Não filtra nem complica." },
            { no: "dist-b", texto: "A distribuição do edifício B encaminha para a VLAN 50 (Servidores)." },
            { no: "acc-b", texto: "O switch de acesso entrega a trama à porta do servidor." },
            { no: "srv", texto: "O servidor responde e a resposta faz o caminho inverso.", resultado: "Entregue" },
          ],
        },
      ],
    },
  },
  {
    id: "vm-rede",
    titulo: "Que modo de rede para a VM?",
    modulos: [14],
    resumo: "NAT, Bridge, Host-only ou Internal Network.",
    def: {
      tipo: "arvore",
      intro: "Escolhe o modo de rede de uma máquina virtual (VirtualBox) conforme o que o laboratório precisa.",
      inicio: "fisica",
      nos: {
        fisica: {
          pergunta: "A VM tem de ser acessível a partir de outros PCs da rede física?",
          opcoes: [{ rotulo: "Sim", para: "bridge" }, { rotulo: "Não", para: "internet" }],
        },
        internet: {
          pergunta: "A VM precisa de aceder à Internet?",
          opcoes: [{ rotulo: "Sim", para: "nat" }, { rotulo: "Não", para: "anfitriao" }],
        },
        anfitriao: {
          pergunta: "A VM precisa de falar com o computador anfitrião?",
          opcoes: [{ rotulo: "Sim", para: "hostonly" }, { rotulo: "Não", para: "interna" }],
        },
        bridge: { titulo: "Bridge", conclusao: "A VM aparece na rede física como mais um PC, com IP do DHCP da rede. Cuidado em redes de trabalho: fica exposta como qualquer outro equipamento." },
        nat: { titulo: "NAT", conclusao: "A VM sai para a Internet através do anfitrião, mas ninguém da rede física a vê. É o modo predefinido e o mais seguro para começar." },
        hostonly: { titulo: "Host-only", conclusao: "A VM fala só com o anfitrião e com outras VMs host-only. Bom para testar serviços a partir do teu PC sem tocar na rede." },
        interna: { titulo: "Internal Network", conclusao: "As VMs falam só entre si, totalmente isoladas. Ideal para laboratórios de routing, DHCP ou segurança." },
      },
    },
  },
  {
    id: "wireshark-ping",
    titulo: "Um ping visto no Wireshark",
    modulos: [15],
    resumo: "ARP e ICMP, trama a trama.",
    def: {
      tipo: "sequencia",
      intro: "Corres ping ao gateway com a cache ARP vazia e o Wireshark a capturar. Estas são as tramas que vais ver.",
      atores: [
        { nome: "PC", icone: "💻", sub: "10.0.1.10" },
        { nome: "Gateway", icone: "📶", sub: "10.0.1.1" },
      ],
      passos: [
        { de: 0, para: 1, rotulo: "ARP request (broadcast)", texto: "\"Quem tem 10.0.1.1?\" O PC ainda não sabe o MAC do gateway e pergunta a toda a rede. Filtro: arp" },
        { de: 1, para: 0, rotulo: "ARP reply", texto: "\"10.0.1.1 está em 00:1a:2b:3c:4d:5e.\" O PC guarda a resposta na cache ARP.", estado: "Cache ARP: 10.0.1.1 → 00:1a:2b:3c:4d:5e" },
        { de: 0, para: 1, rotulo: "ICMP echo request", texto: "Agora sim, o ping (ICMP tipo 8). Filtro: icmp" },
        { de: 1, para: 0, rotulo: "ICMP echo reply", texto: "Resposta (ICMP tipo 0). O tempo entre pedido e resposta é o valor em ms que o ping mostra." },
        { de: 0, para: 1, rotulo: "Echo request n.º 2", texto: "O segundo ping já não precisa de ARP: o MAC está em cache." },
        { de: 1, para: 0, rotulo: "Echo reply n.º 2", texto: "O ping do Windows repete 4 vezes por predefinição." },
      ],
      nota: "Experimenta: no Wireshark, clica numa trama e expande as camadas (Ethernet II, Internet Protocol, ICMP). É o encapsulamento à vista.",
    },
  },
  {
    id: "projeto",
    titulo: "Etapas do projeto final",
    modulos: [16],
    resumo: "Do levantamento à apresentação.",
    def: {
      tipo: "percurso",
      intro: "O projeto final segue as etapas de um projeto real. Vê o que entregas em cada uma.",
      nos: [
        { id: "lev", titulo: "1. Levantamento de requisitos" },
        { id: "des", titulo: "2. Desenho lógico e físico" },
        { id: "end", titulo: "3. Plano de endereçamento e VLANs" },
        { id: "imp", titulo: "4. Implementação em laboratório" },
        { id: "seg", titulo: "5. Segurança" },
        { id: "tes", titulo: "6. Testes e validação" },
        { id: "doc", titulo: "7. Documentação e apresentação", tipo: "fim" },
      ],
      cenarios: [
        {
          nome: "PME com 3 departamentos",
          descricao: "Exemplo: empresa com 40 utilizadores em Comercial, Financeiro e Armazém, mais Wi-Fi para convidados.",
          passos: [
            { no: "lev", texto: "Quantos utilizadores e dispositivos por departamento, que serviços (ficheiros, impressão, email), que requisitos de segurança e de crescimento." },
            { no: "des", texto: "Diagrama da rede: switches, router, firewall, APs, servidores e ligações. Modelo hierárquico simplificado." },
            { no: "end", texto: "Uma VLAN e uma sub-rede por departamento, mais convidados e servidores, com margem para crescer." },
            { no: "imp", texto: "Configuração no Packet Tracer ou em VMs: VLANs, trunks, routing inter-VLAN, DHCP e DNS." },
            { no: "seg", texto: "ACL entre VLANs, rede de convidados isolada, WPA3, palavras-passe e acesso de gestão só por SSH." },
            { no: "tes", texto: "Plano de testes: cada VLAN obtém IP, comunica com o que deve e não comunica com o que não deve." },
            { no: "doc", texto: "Relatório com diagramas, tabela de endereços, configurações e resultados dos testes, e apresentação final.", resultado: "Concluído" },
          ],
        },
      ],
    },
  },
];
