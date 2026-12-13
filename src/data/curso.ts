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

export const ultimaAtualizacao = "13/12/2026";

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
    estado: "em-curso",
    nota: "Aula 3.5 em curso",
    conteudos: [
      "Modelo OSI e as 7 camadas", "Modelo TCP/IP", "Comparação OSI vs. TCP/IP", "Protocolos",
      "Encapsulamento e desencapsulamento", "Fluxo de dados", "PDU: segmentos, pacotes, tramas, bits",
      "Comunicação entre dispositivos",
    ],
  },
  {
    numero: 4,
    titulo: "Endereçamento IP",
    estado: "por-iniciar",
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

export const aulasModulo3: Aula[] = [
  {
    codigo: "3.1",
    titulo: "Modelo OSI",
    estado: "concluido",
    resumo: "Concluída com avaliação de 100%.",
  },
  {
    codigo: "3.2",
    titulo: "Modelo TCP/IP",
    estado: "pendente",
    resumo: "Lecionada. Avaliação de recuperação apresentada, a aguardar respostas.",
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
    titulo: "Tema por confirmar",
    estado: "pendente",
    resumo:
      "Lecionada segundo o histórico. Será fechada com uma verificação de 5 perguntas sobre os conteúdos do Módulo 3 ainda sem evidência.",
  },
  {
    codigo: "3.5",
    titulo: "IPv4, máscaras e sub-redes",
    estado: "em-curso",
    resumo:
      "Aula-ponte para os Módulos 4 e 5: estrutura do IPv4, binário, máscaras, CIDR, rede, broadcast e hosts, decisão local vs. remoto e laboratório em Windows. A aguardar exercícios e avaliação.",
  },
];

export const avaliacoes: Avaliacao[] = [
  { aula: "3.1", resultado: "5/5", percentagem: 100, estado: "concluido", nota: "Concluída" },
  { aula: "3.2", resultado: "—", estado: "pendente", nota: "Avaliação de recuperação por responder" },
  { aula: "3.3", resultado: "4/5", percentagem: 80, estado: "concluido", nota: "Concluída" },
  { aula: "3.4", resultado: "—", estado: "pendente", nota: "Tema por confirmar; verificação antes de fechar o M3" },
  { aula: "3.5", resultado: "—", estado: "em-curso", nota: "Por responder" },
];

export const conceitosDominados = [
  "Modelo OSI (100% na avaliação 3.1)",
  "Encapsulamento e fluxo de dados (80% na avaliação 3.3)",
];

export const conceitosAReforcar = [
  "PDU da camada de transporte: segmento (TCP) ou datagrama (UDP)",
  "Modelo TCP/IP (Aula 3.2): sem avaliação respondida",
  "Tema da Aula 3.4: domínio ainda não demonstrado",
];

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
    titulo: "Ler e interpretar a configuração IPv4 (só leitura)",
    estado: "em-curso" as Estado,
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
  "Aula 3.5: responder aos 3 exercícios de consolidação e às 5 perguntas da avaliação.",
  "Aula 3.5: fazer o laboratório em Windows (opcional, recomendado).",
  "Aula 3.2: responder à avaliação de recuperação.",
  "Aula 3.4: verificação de 5 perguntas antes de fechar o Módulo 3.",
  "Fechar o Módulo 3 quando 3.2, 3.4 e 3.5 tiverem avaliação ≥ 80% e avançar para o Módulo 4: Endereçamento IP.",
];
