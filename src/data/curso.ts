// Dados do curso, a partir dos ficheiros de acompanhamento (curso-redes/*.md).
// Regra: este site mostra estrutura e progresso. Não publicar soluções de avaliações pendentes.

export type Estado = "concluido" | "em-curso" | "pendente" | "por-iniciar";

export interface Modulo {
  numero: number;
  titulo: string;
  estado: Estado;
  nota?: string;
  conteudos: string[];
}

export interface Aula {
  codigo: string;
  titulo: string;
  estado: Estado;
  resumo: string;
}

export interface Avaliacao {
  aula: string;
  resultado: string;
  percentagem?: number;
  estado: Estado;
  nota: string;
}

export const ultimaAtualizacao = "17/12/2026";

export const modulos: Modulo[] = [
  {
    numero: 1,
    titulo: "Introdução às redes de computadores",
    estado: "concluido",
    conteudos: [
      "O que são redes", "Objetivos", "LAN, MAN, WAN, PAN", "Redes domésticas e empresariais",
      "Internet e intranet", "Cliente-servidor e peer-to-peer", "Conceitos fundamentais",
    ],
  },
  {
    numero: 2,
    titulo: "Equipamentos e meios de transmissão",
    estado: "concluido",
    conteudos: [
      "Placas de rede", "Switches", "Routers", "Modems", "Access points", "Firewalls",
      "UTP e fibra", "Categorias Ethernet", "RJ45", "Velocidades", "Full-duplex e half-duplex",
      "Autonegociação", "Endereço MAC", "Meios físicos e sem fios",
    ],
  },
  {
    numero: 3,
    titulo: "Modelos OSI, TCP/IP e protocolos",
    estado: "concluido",
    nota: "Concluído a 17/12/2026",
    conteudos: [
      "Modelo OSI e as 7 camadas", "Modelo TCP/IP", "Comparação OSI vs. TCP/IP", "Protocolos",
      "Encapsulamento e desencapsulamento", "Fluxo de dados", "PDU: segmentos, pacotes, tramas, bits",
      "Comunicação entre dispositivos",
    ],
  },
  {
    numero: 4,
    titulo: "Endereçamento IP",
    estado: "em-curso",
    nota: "Próximo: Aula 4.1",
    conteudos: [
      "IPv4 e a sua estrutura", "Endereços públicos e privados", "Estáticos e dinâmicos", "Máscaras",
      "Gateway", "DNS", "DHCP", "Loopback", "APIPA", "Configuração IP no Windows",
    ],
  },
  {
    numero: 5,
    titulo: "Sub-redes e CIDR",
    estado: "por-iniciar",
    conteudos: [
      "Decimal e binário", "Classes", "Subnetting", "Máscaras", "CIDR", "Endereço de rede",
      "Broadcast", "Intervalos de hosts", "Cálculo", "Planeamento", "Exercícios",
    ],
  },
  {
    numero: 6,
    titulo: "Switching e VLANs",
    estado: "por-iniciar",
    conteudos: [
      "Switches", "Tabela MAC", "Aprendizagem MAC", "Domínios de colisão e de broadcast", "VLANs",
      "Portas access e trunk", "Tagging", "802.1Q", "Inter-VLAN", "Packet Tracer",
    ],
  },
  {
    numero: 7,
    titulo: "Routing e comunicação entre redes",
    estado: "por-iniciar",
    conteudos: [
      "Routers", "Tabelas de encaminhamento", "Rotas estáticas", "Routing dinâmico",
      "Default gateway", "NAT", "PAT", "Diagnóstico",
    ],
  },
  {
    numero: 8,
    titulo: "Protocolos e serviços de rede",
    estado: "por-iniciar",
    conteudos: [
      "TCP e UDP", "HTTP/HTTPS", "DNS", "DHCP", "FTP/SFTP", "SSH", "SMTP", "POP3/IMAP", "ICMP",
      "ARP", "Portas", "Serviços", "Análise de tráfego",
    ],
  },
  {
    numero: 9,
    titulo: "Redes sem fios",
    estado: "por-iniciar",
    conteudos: [
      "Wi-Fi", "802.11", "2,4 / 5 / 6 GHz", "Canais", "SSID", "WPA2 e WPA3", "Access point",
      "Roaming", "Segurança", "Diagnóstico",
    ],
  },
  {
    numero: 10,
    titulo: "Administração de redes em Windows",
    estado: "por-iniciar",
    conteudos: [
      "Placas de rede", "CMD", "PowerShell", "TCP/IP", "DNS e DHCP", "Partilhas", "Serviços",
      "Firewall do Windows", "Adaptadores", "Diagnóstico", "Comandos administrativos",
    ],
  },
  {
    numero: 11,
    titulo: "Diagnóstico e resolução de problemas",
    estado: "por-iniciar",
    conteudos: [
      "Metodologia de troubleshooting", "Diagnóstico por camadas", "Camada física", "Endereçamento",
      "DNS", "Gateway", "DHCP", "Routing", "Conectividade", "Cabos", "Interpretação de resultados",
      "Casos práticos",
    ],
  },
  {
    numero: 12,
    titulo: "Segurança de redes",
    estado: "por-iniciar",
    conteudos: [
      "Princípios", "Firewall", "ACL", "VPN", "Segmentação", "Autenticação", "Encriptação",
      "Segurança de switches e routers", "Ameaças", "Boas práticas", "Monitorização",
    ],
  },
  {
    numero: 13,
    titulo: "Redes empresariais",
    estado: "por-iniciar",
    conteudos: [
      "Arquitetura empresarial", "Modelo hierárquico (Core / Distribution / Access)", "Servidores",
      "Active Directory", "DNS e DHCP empresariais", "GPO", "Utilizadores", "Planeamento",
      "Alta disponibilidade",
    ],
  },
  {
    numero: 14,
    titulo: "Virtualização e laboratórios",
    estado: "por-iniciar",
    conteudos: [
      "Virtualização", "VirtualBox", "Máquinas virtuais", "Adaptadores virtuais", "NAT", "Bridge",
      "Host-only", "Internal Network", "Laboratórios",
    ],
  },
  {
    numero: 15,
    titulo: "Monitorização e análise de redes",
    estado: "por-iniciar",
    conteudos: [
      "Wireshark", "Captura de tráfego", "Filtros", "Análise de TCP/IP, DNS, ARP e ICMP", "netstat",
      "Monitorização", "Diagnóstico avançado",
    ],
  },
  {
    numero: 16,
    titulo: "Projeto final",
    estado: "por-iniciar",
    conteudos: ["Projeto de uma rede empresarial completa", "Documentação", "Apresentação"],
  },
];

export interface Fase {
  titulo: string;
  descricao: string;
  modulos: number[];
}

// Os 16 módulos agrupados em 6 partes, para o aluno ver em que etapa do percurso está.
export const fases: Fase[] = [
  { titulo: "Parte 1 · Fundamentos", descricao: "O que é uma rede, o hardware e os modelos em camadas.", modulos: [1, 2, 3] },
  { titulo: "Parte 2 · Endereçamento", descricao: "Como cada dispositivo é identificado e como se dividem as redes.", modulos: [4, 5] },
  { titulo: "Parte 3 · Comutação e encaminhamento", descricao: "Como os dados atravessam switches, VLANs e routers.", modulos: [6, 7] },
  { titulo: "Parte 4 · Serviços e redes sem fios", descricao: "Os protocolos que usas todos os dias e o Wi-Fi.", modulos: [8, 9] },
  { titulo: "Parte 5 · Administrar e diagnosticar", descricao: "Windows, resolução de problemas e segurança.", modulos: [10, 11, 12] },
  { titulo: "Parte 6 · Redes profissionais", descricao: "Empresas, virtualização, monitorização e projeto final.", modulos: [13, 14, 15, 16] },
];

export interface AulaCurso extends Aula {
  modulo: number;
  // Nome do ficheiro em aulas/ com o conteúdo completo da aula (Markdown), quando existe.
  ficheiro?: string;
  resultado?: string;
  temas?: string[];
}

export const aulasModulo3: Aula[] = [
  {
    codigo: "3.1",
    titulo: "Modelo OSI",
    estado: "concluido",
    resumo: "Concluída com avaliação de 100%. As 7 camadas, a função de cada uma e a comunicação entre camadas equivalentes.",
  },
  {
    codigo: "3.2",
    titulo: "Modelo TCP/IP",
    estado: "concluido",
    resumo: "Concluída na avaliação de recuperação (15/12/2026) com 80%. As 4 camadas do TCP/IP e a correspondência com o OSI.",
  },
  {
    codigo: "3.3",
    titulo: "Encapsulamento, desencapsulamento e fluxo de dados",
    estado: "concluido",
    resumo:
      "Concluída com avaliação de 80%. Processos de encapsulamento, percurso dos dados entre dispositivos e PDU de cada camada, com laboratório em Windows e Wireshark.",
  },
  {
    codigo: "3.4",
    titulo: "Protocolos e comunicação entre dispositivos",
    estado: "concluido",
    resumo:
      "Tema original por confirmar. Fechada com a verificação v34 (17/12/2026): 80%. O que é um protocolo, ARP, o papel do switch e unicast, multicast e broadcast.",
  },
  {
    codigo: "3.5",
    titulo: "IPv4, máscaras e sub-redes",
    estado: "concluido",
    resumo:
      "Concluída a 17/12/2026 (exercícios 3/3; avaliação 80%). Aula-ponte para os Módulos 4 e 5: estrutura do IPv4, binário, máscaras, CIDR, rede, broadcast e hosts, e decisão local vs. remoto.",
  },
];

const extraM3: Record<string, Partial<AulaCurso>> = {
  "3.1": { resultado: "5/5 · 100%", temas: ["7 camadas", "Função de cada camada", "Comunicação entre camadas"] },
  "3.2": { resultado: "4/5 · 80%", temas: ["4 camadas", "Correspondência com o OSI", "TCP e UDP"] },
  "3.3": { resultado: "4/5 · 80%", temas: ["Encapsulamento", "Desencapsulamento", "PDU por camada", "Wireshark"] },
  "3.4": { resultado: "4/5 · 80%", temas: ["Protocolos", "ARP", "Switch e MAC", "Unicast e broadcast"] },
  "3.5": {
    resultado: "4/5 · 80%",
    ficheiro: "Aula_3.5_IPv4_mascaras_sub-redes.md",
    temas: ["Estrutura IPv4", "Binário", "Máscara e CIDR", "Rede, broadcast e hosts", "Local ou gateway"],
  },
};

// Aulas conhecidas de cada módulo. As dos Módulos 1 e 2 foram dadas noutra plataforma e o detalhe não está disponível.
// As aulas dos módulos seguintes entram aqui à medida que forem dadas no chat do curso.
export const aulasPorModulo: Record<number, AulaCurso[]> = {
  3: aulasModulo3.map((a) => ({ ...a, modulo: 3, ...extraM3[a.codigo] })),
  4: [
    {
      modulo: 4,
      codigo: "4.1",
      titulo: "Endereços públicos e privados, estáticos e dinâmicos",
      estado: "por-iniciar",
      resumo: "Próxima aula, dada no chat do curso. Para te preparares, lê a explicação do Módulo 4 e revê a Aula 3.5.",
      temas: ["Públicos e privados", "Estáticos e dinâmicos"],
    },
  ],
};

export const todasAsAulas: AulaCurso[] = Object.values(aulasPorModulo).flat();

export const avaliacoes: Avaliacao[] = [
  { aula: "3.1", resultado: "5/5", percentagem: 100, estado: "concluido", nota: "Concluída" },
  { aula: "3.2", resultado: "4/5", percentagem: 80, estado: "concluido", nota: "Recuperação aprovada" },
  { aula: "3.3", resultado: "4/5", percentagem: 80, estado: "concluido", nota: "Concluída" },
  { aula: "3.4", resultado: "4/5", percentagem: 80, estado: "concluido", nota: "Verificação aprovada" },
  { aula: "3.5", resultado: "4/5", percentagem: 80, estado: "concluido", nota: "Concluída" },
];

export const conceitosDominados = [
  "Modelo OSI (100% na avaliação 3.1)",
  "Modelo TCP/IP (80% na recuperação 3.2)",
  "Encapsulamento e PDU (80% na avaliação 3.3)",
  "Protocolos e comunicação entre dispositivos (80% na verificação 3.4)",
  "Estrutura IPv4, binário, máscara, CIDR e decisão local/gateway (80% na 3.5; exercícios 3/3)",
];

// Erros das avaliações, com o ponto exato a rever e onde estudar no site.
export interface Dificuldade {
  origem: string;
  conceito: string;
  certo: string;
  rota: string;
  acao: string;
}

export const dificuldades: Dificuldade[] = [
  {
    origem: "Avaliação 3.5 · pergunta 4",
    conceito: "Hosts utilizáveis numa rede",
    certo: "Uma /24 tem 254 hosts (2^8 − 2). Só se retiram a rede e o broadcast; o gateway é um host normal.",
    rota: "curso/3/aula/3.5",
    acao: "Rever na Aula 3.5",
  },
  {
    origem: "Recuperação 3.2 · pergunta 5",
    conceito: "Correspondência TCP/IP ↔ OSI",
    certo: "A camada Acesso à rede do TCP/IP corresponde às camadas Física e Ligação de dados (1 e 2) do OSI.",
    rota: "curso/3/explicacao",
    acao: "Rever no Módulo 3",
  },
  {
    origem: "Avaliação 3.3",
    conceito: "PDU da camada de transporte",
    certo: "Transporte → segmento (TCP) ou datagrama (UDP). Rede → pacote. Ligação → trama. Física → bits.",
    rota: "fluxos/encapsulamento",
    acao: "Ver o fluxograma",
  },
];

export const conceitosAReforcar = dificuldades.map((d) => `${d.conceito}: ${d.certo}`);

export const pdus = [
  { camada: "Transporte", pdu: "Segmento (TCP) / Datagrama (UDP)" },
  { camada: "Rede", pdu: "Pacote" },
  { camada: "Ligação de dados", pdu: "Trama" },
  { camada: "Física", pdu: "Bits" },
];

export const laboratorios = [
  {
    aula: "3.3",
    titulo: "Windows e Wireshark",
    estado: "concluido" as Estado,
    passos: ["ipconfig", "arp", "ping", "tracert", "Test-NetConnection", "netstat"],
  },
  {
    aula: "3.5",
    titulo: "Ler e interpretar a configuração IPv4 (só leitura, opcional)",
    estado: "por-iniciar" as Estado,
    passos: [
      "ipconfig /all: anotar IPv4, máscara, gateway, DNS e DHCP",
      "Calcular endereço de rede, broadcast e intervalo de hosts",
      "route print -4: localizar a rota local e a rota 0.0.0.0",
      "ping ao gateway",
      "Get-NetIPAddress -AddressFamily IPv4 e Get-NetIPConfiguration",
      "Verificar se o gateway pertence à mesma rede e qual é o prefixo CIDR",
    ],
  },
];

export const proximosPassos = [
  "Indicar no chat do curso qual pergunta erraste na verificação 3.4, para a explicação ficar registada.",
  "Começar o Módulo 4 (Endereçamento IP) com a Aula 4.1: endereços públicos e privados, estáticos e dinâmicos.",
  "Opcional: fazer o laboratório em Windows da Aula 3.5 (ipconfig /all, route print, Get-NetIPAddress).",
  "Rever os 3 pontos fracos assinalados (hosts 2^n − 2, TCP/IP ↔ OSI, PDU de transporte).",
];
