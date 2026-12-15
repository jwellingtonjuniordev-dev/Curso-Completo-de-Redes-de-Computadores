// Avaliações oficiais: só os enunciados. As soluções estão no servidor e são devolvidas depois de submeter.
// Para acrescentar uma avaliação: juntar aqui os enunciados e gravar o gabarito com POST /api/avaliacao { acao: "configurar" }.

export interface PerguntaAvaliacao {
  id: string;
  enunciado: string;
  opcoes: string[];
}

export interface AvaliacaoOficial {
  id: string;
  aula: string;
  modulo: number;
  titulo: string;
  tipo: "avaliacao" | "consolidacao";
  descricao: string;
  perguntas: PerguntaAvaliacao[];
}

export const MINIMO = 80;

export const avaliacoesOficiais: AvaliacaoOficial[] = [
  {
    id: "a35",
    aula: "3.5",
    modulo: 3,
    titulo: "Avaliação da Aula 3.5: IPv4, máscaras e sub-redes",
    tipo: "avaliacao",
    descricao: "5 perguntas de escolha múltipla. Objetivo: 80% ou mais.",
    perguntas: [
      { id: "q1", enunciado: "Um computador tem o IP 192.168.100.152 e a máscara 255.255.255.0. Qual é o endereço de rede?", opcoes: ["192.168.0.0", "192.168.100.0", "192.168.100.255", "192.168.100.1"] },
      { id: "q2", enunciado: "A máscara 255.255.255.0 corresponde a que prefixo CIDR?", opcoes: ["/8", "/16", "/24", "/32"] },
      {
        id: "q3",
        enunciado: "Um PC com 192.168.100.152/24 quer comunicar com 192.168.101.20. O que acontece?",
        opcoes: [
          "Envia diretamente pelo switch, porque ambos começam por 192.168",
          "Envia o pedido ao servidor DNS, que encaminha o pacote",
          "Não consegue enviar nada sem alterar a máscara para /16",
          "Envia o pacote ao gateway predefinido, porque o destino está noutra rede",
        ],
      },
      { id: "q4", enunciado: "Quantos endereços utilizáveis para hosts existem numa rede /24?", opcoes: ["254", "256", "255", "253"] },
      {
        id: "q5",
        enunciado: "Um PC tem IP 192.168.100.152, máscara 255.255.255.0 e gateway 192.168.10.253. Comunica com os colegas da mesma sala, mas não acede à Internet. Qual é a causa mais provável?",
        opcoes: [
          "A máscara deveria ser 255.255.0.0",
          "O endereço IP é público",
          "O cabo de rede está avariado",
          "O gateway não pertence à rede local do PC",
        ],
      },
    ],
  },
  {
    id: "a32-rec",
    aula: "3.2",
    modulo: 3,
    titulo: "Avaliação de recuperação da Aula 3.2: Modelo TCP/IP",
    tipo: "avaliacao",
    descricao: "5 perguntas de escolha múltipla, sem repetir a aula. Objetivo: 80% ou mais.",
    perguntas: [
      { id: "q1", enunciado: "Segundo o modelo TCP/IP clássico (RFC 1122), quantas camadas tem o modelo?", opcoes: ["7", "4", "5", "3"] },
      { id: "q2", enunciado: "Em que camada do modelo TCP/IP funciona o protocolo IP?", opcoes: ["Aplicação", "Transporte", "Internet", "Acesso à rede"] },
      { id: "q3", enunciado: "As camadas Aplicação, Apresentação e Sessão do OSI correspondem a que camada do TCP/IP?", opcoes: ["Aplicação", "Transporte", "Internet", "Acesso à rede"] },
      { id: "q4", enunciado: "Que protocolo de transporte é orientado à ligação e confirma a entrega dos dados?", opcoes: ["UDP", "IP", "ARP", "TCP"] },
      { id: "q5", enunciado: "A camada Acesso à rede do TCP/IP corresponde a que camadas do OSI?", opcoes: ["Física e Ligação de dados", "Rede e Transporte", "Sessão e Apresentação", "Apenas a Física"] },
    ],
  },
  {
    id: "v34",
    aula: "3.4",
    modulo: 3,
    titulo: "Verificação da Aula 3.4: protocolos e comunicação entre dispositivos",
    tipo: "avaliacao",
    descricao: "5 perguntas de escolha múltipla sobre os conteúdos do Módulo 3 ainda sem avaliação. Objetivo: 80% ou mais.",
    perguntas: [
      { id: "q1", enunciado: "O que é um protocolo de comunicação?", opcoes: ["Um cabo que liga dois equipamentos de rede", "Um conjunto de regras que define o formato, a ordem e as ações na troca de mensagens", "Um programa que protege o computador contra vírus", "O endereço físico gravado na placa de rede"] },
      { id: "q2", enunciado: "Que protocolo descobre o endereço MAC que corresponde a um endereço IP na rede local?", opcoes: ["DNS", "DHCP", "ARP", "HTTP"] },
      { id: "q3", enunciado: "Um PC envia uma trama para outro PC da mesma LAN. Que informação usa o switch para escolher a porta de saída?", opcoes: ["O endereço IP de destino", "O endereço MAC de destino", "A porta TCP de destino", "O nome DNS do destino"] },
      { id: "q4", enunciado: "Ao abrir uma página web numa rede com cabo, que sequência de protocolos é usada, da aplicação para o meio físico?", opcoes: ["HTTP → UDP → ARP → IP", "TCP → HTTP → IP → Ethernet", "IP → TCP → HTTP → Ethernet", "HTTP → TCP → IP → Ethernet"] },
      { id: "q5", enunciado: "Que tipo de comunicação entrega uma mensagem a todos os dispositivos da rede local?", opcoes: ["Unicast", "Multicast", "Broadcast", "Anycast"] },
    ],
  },
  {
    id: "e35",
    aula: "3.5",
    modulo: 3,
    titulo: "Exercícios de consolidação da Aula 3.5",
    tipo: "consolidacao",
    descricao: "3 exercícios curtos, corrigidos e registados como os da aula.",
    perguntas: [
      { id: "e1", enunciado: "Quantos bits tem um endereço IPv4?", opcoes: ["8", "16", "32", "128"] },
      { id: "e2", enunciado: "Qual é o valor decimal do octeto binário 11000000?", opcoes: ["128", "192", "224", "255"] },
      { id: "e3", enunciado: "No endereço 10.20.30.40/16, qual é a porção de rede?", opcoes: ["10", "10.20", "10.20.30", "10.20.30.40"] },
    ],
  },
];
