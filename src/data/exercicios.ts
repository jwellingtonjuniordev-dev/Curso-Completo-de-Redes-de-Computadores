// Exercícios de treino com dicas progressivas.
import { conjuntosModulos } from "./exercicios-modulos";
// Regra: nenhum exercício repete perguntas das avaliações ou dos exercícios pendentes (3.2 e 3.5),
// e as dicas explicam o método sem dar a resposta. Os valores usados são diferentes dos da avaliação.

export interface Exercicio {
  id: string;
  pergunta: string;
  opcoes: string[];
  correta: number;
  dicas: string[];
  explicacao: string;
}

export interface ConjuntoExercicios {
  id: string;
  titulo: string;
  modulo: number;
  descricao: string;
  preparaAvaliacao?: string;
  exercicios: Exercicio[];
}

const conjuntosBase: ConjuntoExercicios[] = [
  {
    id: "m1",
    titulo: "Fundamentos de redes",
    modulo: 1,
    descricao: "Revisão do Módulo 1: tipos de rede e modelos de comunicação.",
    exercicios: [
      {
        id: "m1-a",
        pergunta: "Uma empresa liga as suas sedes de Lisboa e do Porto. Que tipo de rede é esta ligação?",
        opcoes: ["PAN", "LAN", "MAN", "WAN"],
        correta: 3,
        dicas: ["Pensa na distância: é dentro de um edifício, de uma cidade ou entre cidades?", "Redes que ligam cidades ou países têm um nome próprio, com \"alargada\"."],
        explicacao: "Ligar cidades diferentes é uma WAN (rede alargada). Uma MAN ficaria dentro da mesma cidade.",
      },
      {
        id: "m1-b",
        pergunta: "Numa rede em que um servidor central guarda os ficheiros e os PCs lhe pedem acesso, que modelo é usado?",
        opcoes: ["Peer-to-peer", "Cliente-servidor", "Ad hoc", "Broadcast"],
        correta: 1,
        dicas: ["Há um equipamento \"especial\" que serve os outros?"],
        explicacao: "Um servidor central que fornece serviços aos clientes é o modelo cliente-servidor.",
      },
      {
        id: "m1-c",
        pergunta: "O portal interno de RH de uma empresa, só acessível aos funcionários, faz parte de…",
        opcoes: ["Internet", "Intranet", "WAN pública", "PAN"],
        correta: 1,
        dicas: ["É público para todo o mundo ou só para quem pertence à organização?"],
        explicacao: "Serviços internos e privados de uma organização formam a intranet.",
      },
    ],
  },
  {
    id: "m2",
    titulo: "Equipamentos e meios",
    modulo: 2,
    descricao: "Revisão do Módulo 2: que equipamento faz o quê e por onde viajam os dados.",
    exercicios: [
      {
        id: "m2-a",
        pergunta: "Que equipamento usa endereços MAC para entregar tramas dentro da mesma rede local?",
        opcoes: ["Router", "Switch", "Modem", "Firewall"],
        correta: 1,
        dicas: ["Endereços MAC só têm significado dentro da rede local.", "O equipamento que procuras não liga redes diferentes."],
        explicacao: "O switch aprende em que porta está cada MAC e entrega a trama só a essa porta.",
      },
      {
        id: "m2-b",
        pergunta: "Precisas de ligar dois edifícios a 400 m, numa fábrica com muitos motores elétricos. Que meio escolhes?",
        opcoes: ["UTP Cat5e", "UTP Cat6", "Fibra ótica", "Wi-Fi 2,4 GHz"],
        correta: 2,
        dicas: ["Lembra-te da distância máxima do cabo de cobre.", "Os motores criam interferência eletromagnética. Que meio não é afetado por ela?"],
        explicacao: "A fibra passa bem os 100 m do UTP e usa luz, por isso é imune à interferência dos motores.",
      },
      {
        id: "m2-c",
        pergunta: "Uma porta de switch está em half-duplex e o PC em full-duplex. Qual é o sintoma típico?",
        opcoes: ["Sem ligação nenhuma", "Ligação lenta com muitas colisões e erros", "IP 169.254.x.x", "Erro de DNS"],
        correta: 1,
        dicas: ["A ligação existe, mas os dois lados não se entendem sobre quando podem falar."],
        explicacao: "Um desacerto de duplex deixa a ligação ativa mas lenta, com colisões e erros. Corrige-se com autonegociação dos dois lados ou valores iguais.",
      },
    ],
  },
  {
    id: "osi",
    titulo: "Modelo OSI",
    modulo: 3,
    descricao: "Revisão da Aula 3.1 (concluída com 100%).",
    exercicios: [
      {
        id: "osi-a",
        pergunta: "Em que camada OSI se faz a cifragem e a compressão dos dados?",
        opcoes: ["Sessão", "Apresentação", "Transporte", "Aplicação"],
        correta: 1,
        dicas: ["É a camada que trata do formato em que os dados são \"apresentados\"."],
        explicacao: "A camada 6, Apresentação, trata da codificação, compressão e cifragem.",
      },
      {
        id: "osi-b",
        pergunta: "Um router toma decisões com base em que camada OSI?",
        opcoes: ["Física", "Ligação de dados", "Rede", "Transporte"],
        correta: 2,
        dicas: ["O router olha para endereços IP.", "Em que camada vivem os endereços IP?"],
        explicacao: "O router trabalha na camada 3, Rede, onde estão os endereços IP.",
      },
      {
        id: "osi-c",
        pergunta: "Um cabo cortado é um problema de que camada?",
        opcoes: ["Física", "Ligação de dados", "Rede", "Aplicação"],
        correta: 0,
        dicas: ["Que camada trata dos sinais e do meio de transmissão?"],
        explicacao: "Cabos, conectores e sinais são a camada 1, Física.",
      },
    ],
  },
  {
    id: "encap",
    titulo: "Encapsulamento e PDU",
    modulo: 3,
    descricao: "Revisão da Aula 3.3. Inclui o ponto fraco da avaliação: a PDU do Transporte.",
    exercicios: [
      {
        id: "encap-a",
        pergunta: "Um browser envia um pedido HTTPS com TCP. Como se chama a PDU depois de passar pela camada de Transporte?",
        opcoes: ["Pacote", "Trama", "Segmento", "Bits"],
        correta: 2,
        dicas: ["Este foi o ponto a rever na avaliação 3.3.", "O pacote é uma camada abaixo do Transporte."],
        explicacao: "Com TCP, a PDU da camada de Transporte é o segmento. O pacote só aparece na camada de Rede.",
      },
      {
        id: "encap-b",
        pergunta: "Qual é a ordem correta do encapsulamento ao enviar?",
        opcoes: [
          "Bits → Trama → Pacote → Segmento → Dados",
          "Dados → Segmento → Pacote → Trama → Bits",
          "Dados → Pacote → Segmento → Trama → Bits",
          "Segmento → Dados → Pacote → Bits → Trama",
        ],
        correta: 1,
        dicas: ["Ao enviar, desces as camadas, da Aplicação para a Física.", "Transporte vem antes de Rede."],
        explicacao: "Ao enviar: Dados (Aplicação) → Segmento (Transporte) → Pacote (Rede) → Trama (Ligação) → Bits (Física).",
      },
      {
        id: "encap-c",
        pergunta: "Que informação acrescenta a camada de Ligação de dados?",
        opcoes: ["Portas de origem e destino", "Endereços IP", "Endereços MAC e FCS", "Nome do domínio"],
        correta: 2,
        dicas: ["É a camada do switch.", "Para além do cabeçalho, esta camada acrescenta também um \"rodapé\" para detetar erros."],
        explicacao: "A trama leva os MAC de origem e destino no cabeçalho e o FCS no fim, para detetar erros.",
      },
      {
        id: "encap-d",
        pergunta: "Ao receber, que camada retira os endereços IP e entrega o segmento acima?",
        opcoes: ["Física", "Ligação de dados", "Rede", "Aplicação"],
        correta: 2,
        dicas: ["No desencapsulamento cada camada retira o cabeçalho que a sua par acrescentou."],
        explicacao: "A camada de Rede lê e retira o cabeçalho IP e entrega o segmento ao Transporte.",
      },
    ],
  },
  {
    id: "prep-32",
    titulo: "Preparar a avaliação 3.2",
    modulo: 3,
    preparaAvaliacao: "3.2",
    descricao: "Treino à volta do modelo TCP/IP, sem repetir as perguntas da avaliação. Antes de responder à avaliação, desenha os dois modelos lado a lado.",
    exercicios: [
      {
        id: "p32-a",
        pergunta: "Qual é a principal diferença de propósito entre o OSI e o TCP/IP?",
        opcoes: [
          "O OSI é usado na Internet e o TCP/IP só em laboratório",
          "O OSI é um modelo de referência; o TCP/IP é o modelo prático em que a Internet funciona",
          "São o mesmo modelo com nomes diferentes",
          "O TCP/IP só serve para redes sem fios",
        ],
        correta: 1,
        dicas: ["Qual dos dois foi desenhado para ensinar e comparar, e qual nasceu com a própria Internet?"],
        explicacao: "O OSI é um modelo de referência, ótimo para pensar e ensinar. O TCP/IP é o conjunto de protocolos que a Internet realmente usa.",
      },
      {
        id: "p32-b",
        pergunta: "No modelo TCP/IP, em que camada funcionam HTTP, DNS e DHCP?",
        opcoes: ["Aplicação", "Transporte", "Internet", "Acesso à rede"],
        correta: 0,
        dicas: ["São protocolos que os programas do utilizador (browser, cliente de email) usam diretamente."],
        explicacao: "HTTP, DNS e DHCP são protocolos de Aplicação: servem diretamente os programas.",
      },
      {
        id: "p32-c",
        pergunta: "Que protocolo usa o comando ping?",
        opcoes: ["ARP", "ICMP", "DNS", "SMTP"],
        correta: 1,
        dicas: ["O ping envia mensagens de controlo (echo request / echo reply)."],
        explicacao: "O ping usa ICMP, o protocolo de mensagens de controlo e erro.",
      },
      {
        id: "p32-d",
        pergunta: "O que permite ao PC saber a que aplicação entregar um segmento recebido?",
        opcoes: ["O endereço MAC", "O endereço IP", "O número de porta", "O SSID"],
        correta: 2,
        dicas: ["O IP leva ao dispositivo certo. Falta chegar ao programa certo dentro dele."],
        explicacao: "O número de porta identifica a aplicação ou serviço (ex.: 443 HTTPS, 53 DNS).",
      },
    ],
  },
  {
    id: "prep-35",
    titulo: "Preparar a avaliação 3.5",
    modulo: 3,
    preparaAvaliacao: "3.5",
    descricao: "Treino de IPv4 e máscaras com valores diferentes dos da avaliação. Usa papel: escreve os octetos e marca onde acaba a rede.",
    exercicios: [
      {
        id: "p35-a",
        pergunta: "Quanto vale o octeto binário 10100000 em decimal?",
        opcoes: ["96", "160", "192", "176"],
        correta: 1,
        dicas: ["Escreve os pesos 128 64 32 16 8 4 2 1 por cima dos bits.", "Soma só os pesos onde o bit é 1."],
        explicacao: "1·128 + 0·64 + 1·32 = 160.",
      },
      {
        id: "p35-b",
        pergunta: "Que prefixo CIDR corresponde à máscara 255.255.0.0?",
        opcoes: ["/8", "/16", "/24", "/32"],
        correta: 1,
        dicas: ["Cada 255 são 8 bits a 1.", "Conta quantos octetos estão a 255 e multiplica por 8."],
        explicacao: "Dois octetos a 255 = 16 bits a 1 = /16.",
      },
      {
        id: "p35-c",
        pergunta: "Qual é o endereço de rede de 10.45.7.200/8?",
        opcoes: ["10.45.7.0", "10.45.0.0", "10.0.0.0", "10.255.255.255"],
        correta: 2,
        dicas: ["Com /8, quantos octetos são de rede?", "Atalho: onde a máscara tem 255 copias o octeto; onde tem 0, fica 0."],
        explicacao: "Com /8 só o primeiro octeto é rede: 10.0.0.0.",
      },
      {
        id: "p35-d",
        pergunta: "Qual é o broadcast da rede 172.16.40.9/16?",
        opcoes: ["172.16.40.255", "172.16.255.255", "172.255.255.255", "172.16.0.0"],
        correta: 1,
        dicas: ["Primeiro descobre que octetos são de host.", "No broadcast, os bits de host ficam todos a 1."],
        explicacao: "Com /16 os dois últimos octetos são de host. Todos a 1 = 255.255, logo 172.16.255.255.",
      },
      {
        id: "p35-e",
        pergunta: "Quantos endereços utilizáveis para hosts tem uma rede /25?",
        opcoes: ["128", "127", "126", "254"],
        correta: 2,
        dicas: ["Bits de host = 32 − prefixo.", "Usa 2^n − 2 e lembra-te porque se tiram 2."],
        explicacao: "32 − 25 = 7 bits de host. 2^7 − 2 = 128 − 2 = 126 (tira-se a rede e o broadcast).",
      },
      {
        id: "p35-f",
        pergunta: "O PC 10.1.1.10/8 quer comunicar com 10.200.3.4. O que faz?",
        opcoes: [
          "Envia ao gateway, porque o segundo octeto é diferente",
          "Entrega diretamente na rede local, porque o destino está na mesma rede",
          "Pede ao DNS que encaminhe",
          "Não consegue comunicar",
        ],
        correta: 1,
        dicas: ["Calcula a rede do PC e a rede do destino usando a máscara do PC.", "Com /8, quais octetos contam para a comparação?"],
        explicacao: "Com /8 só o primeiro octeto é rede: ambos estão em 10.0.0.0, por isso a entrega é direta (ARP + switch).",
      },
      {
        id: "p35-g",
        pergunta: "Na rede 172.16.0.0/16, que endereço NÃO pode ser atribuído a um PC?",
        opcoes: ["172.16.0.1", "172.16.10.10", "172.16.255.254", "172.16.255.255"],
        correta: 3,
        dicas: ["Há dois endereços reservados em cada rede.", "Qual destes tem todos os bits de host a 1?"],
        explicacao: "172.16.255.255 é o broadcast desta rede (bits de host todos a 1). Não se atribui a dispositivos.",
      },
    ],
  },
];

export const conjuntos: ConjuntoExercicios[] = [...conjuntosBase, ...conjuntosModulos];
