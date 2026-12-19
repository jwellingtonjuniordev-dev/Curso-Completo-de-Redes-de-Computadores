// Testes corrigidos com IA: perguntas objetivas e abertas por aula.
// Aqui ficam só os enunciados. As soluções (opção certa, resposta-modelo e critérios) estão em api/ia.ts,
// que corrige no servidor: as objetivas por comparação e as abertas com o Claude.
// Regra: os testes das aulas com avaliação oficial só abrem depois de essa avaliação ser submetida (depoisDe),
// para não antecipar respostas. Mesmo assim, não se repetem perguntas das avaliações.
// Os ids (teste e pergunta) têm de ser iguais aos de api/ia.ts.

export interface PerguntaIA {
  id: string;
  tipo: "objetiva" | "aberta";
  enunciado: string;
  opcoes?: string[]; // só nas objetivas
  topico: string; // tema curto, usado na revisão sugerida
}

export interface TesteIA {
  id: string;
  modulo: number;
  aula?: string; // ex.: "3.5"; vazio nos testes de módulo
  // Avaliações oficiais (ids de src/data/avaliacoes.ts) que têm de estar submetidas antes deste teste,
  // para não antecipar as respostas. O servidor também o verifica.
  depoisDe?: string[];
  titulo: string;
  descricao: string;
  perguntas: PerguntaIA[];
}

export const testesIA: TesteIA[] = [
  {
    id: "ia-m1",
    modulo: 1,
    titulo: "Módulo 1: Introdução às redes",
    descricao: "Tipos de rede, modelos de comunicação e conceitos base.",
    perguntas: [
      { id: "o1", tipo: "objetiva", topico: "Tipos de rede", enunciado: "Os auscultadores sem fios ligados ao telemóvel por Bluetooth formam que tipo de rede?", opcoes: ["LAN", "PAN", "MAN", "WAN"] },
      { id: "o2", tipo: "objetiva", topico: "Internet e intranet", enunciado: "Uma escola tem um portal de notas que só funciona dentro da rede da escola. Esse portal faz parte de…", opcoes: ["Internet", "Extranet pública", "Intranet", "PAN"] },
      { id: "o3", tipo: "objetiva", topico: "Cliente-servidor e peer-to-peer", enunciado: "Qual é a principal desvantagem de uma rede peer-to-peer quando cresce para dezenas de PCs?", opcoes: ["Precisa obrigatoriamente de fibra ótica", "Não permite partilhar ficheiros", "A gestão e a segurança ficam espalhadas por cada PC", "Só funciona sem fios"] },
      { id: "a1", tipo: "aberta", topico: "Objetivos das redes", enunciado: "Explica, por palavras tuas, para que serve uma rede de computadores. Dá dois exemplos concretos de recursos que se partilham numa rede." },
      { id: "a2", tipo: "aberta", topico: "Cliente-servidor e peer-to-peer", enunciado: "Uma clínica com 25 PCs quer guardar as fichas dos pacientes num só sítio e controlar quem lhes acede. Recomendas cliente-servidor ou peer-to-peer? Justifica." },
      { id: "a3", tipo: "aberta", topico: "Tipos de rede", enunciado: "Qual é a diferença entre uma LAN e uma WAN? Indica um exemplo de cada." },
    ],
  },
  {
    id: "ia-m2",
    modulo: 2,
    titulo: "Módulo 2: Equipamentos e meios de transmissão",
    descricao: "Switches, routers, cabos, fibra, duplex e endereço MAC.",
    perguntas: [
      { id: "o1", tipo: "objetiva", topico: "Switches e routers", enunciado: "Que equipamento liga redes IP diferentes e escolhe o caminho dos pacotes?", opcoes: ["Switch", "Router", "Access point", "Placa de rede"] },
      { id: "o2", tipo: "objetiva", topico: "UTP e fibra", enunciado: "Qual é o comprimento máximo recomendado de um cabo UTP Ethernet entre dois equipamentos?", opcoes: ["10 m", "50 m", "100 m", "1 km"] },
      { id: "o3", tipo: "objetiva", topico: "Endereço MAC", enunciado: "Quantos bits tem um endereço MAC Ethernet?", opcoes: ["32", "48", "64", "128"] },
      { id: "a1", tipo: "aberta", topico: "Full-duplex e half-duplex", enunciado: "Explica a diferença entre full-duplex e half-duplex e dá um exemplo do dia a dia para cada um." },
      { id: "a2", tipo: "aberta", topico: "UTP e fibra", enunciado: "Uma fábrica precisa de ligar dois armazéns a 400 m de distância, perto de máquinas com motores elétricos. Que meio de transmissão escolhes e porquê?" },
      { id: "a3", tipo: "aberta", topico: "Switches e routers", enunciado: "Em casa, o equipamento do operador costuma chamar-se \"router\". Que funções diferentes estão juntas nessa caixa?" },
    ],
  },
  {
    id: "ia-31",
    modulo: 3,
    aula: "3.1",
    titulo: "Aula 3.1: Modelo OSI",
    descricao: "As 7 camadas, as suas funções e os equipamentos de cada uma.",
    perguntas: [
      { id: "o1", tipo: "objetiva", topico: "Camadas OSI", enunciado: "Em que camada do modelo OSI funciona um switch tradicional?", opcoes: ["Física", "Ligação de dados", "Rede", "Transporte"] },
      { id: "o2", tipo: "objetiva", topico: "Camadas OSI", enunciado: "Que camada OSI trata da encriptação e da conversão de formatos dos dados?", opcoes: ["Sessão", "Apresentação", "Aplicação", "Transporte"] },
      { id: "o3", tipo: "objetiva", topico: "Camadas OSI", enunciado: "A escolha do melhor caminho entre redes é função de que camada?", opcoes: ["Ligação de dados", "Rede", "Transporte", "Sessão"] },
      { id: "a1", tipo: "aberta", topico: "Utilidade do modelo OSI", enunciado: "Para que serve dividir a comunicação em camadas? Dá duas vantagens." },
      { id: "a2", tipo: "aberta", topico: "Camadas OSI", enunciado: "Um utilizador diz que o cabo de rede está desligado. Em que camada OSI está o problema e como o confirmarias?" },
      { id: "a3", tipo: "aberta", topico: "Camadas OSI", enunciado: "Descreve a função da camada de Transporte e indica os dois protocolos mais conhecidos desta camada." },
    ],
  },
  {
    id: "ia-32",
    modulo: 3,
    aula: "3.2",
    depoisDe: ["a32-rec"],
    titulo: "Aula 3.2: Modelo TCP/IP",
    descricao: "As 4 camadas do TCP/IP, a comparação com o OSI e TCP vs. UDP.",
    perguntas: [
      { id: "o1", tipo: "objetiva", topico: "Camadas TCP/IP", enunciado: "Em que camada do modelo TCP/IP funciona o protocolo HTTP?", opcoes: ["Aplicação", "Transporte", "Internet", "Acesso à rede"] },
      { id: "o2", tipo: "objetiva", topico: "TCP e UDP", enunciado: "Uma chamada de voz pela Internet prefere perder um pouco de som a ficar atrasada. Que protocolo de transporte usa normalmente?", opcoes: ["TCP", "UDP", "ARP", "ICMP"] },
      { id: "o3", tipo: "objetiva", topico: "Camadas TCP/IP", enunciado: "Em que camada do TCP/IP está o Ethernet?", opcoes: ["Aplicação", "Transporte", "Internet", "Acesso à rede"] },
      { id: "a1", tipo: "aberta", topico: "OSI vs. TCP/IP", enunciado: "Porque é que se diz que o TCP/IP é o modelo \"prático\" e o OSI é o modelo \"de referência\"?" },
      { id: "a2", tipo: "aberta", topico: "TCP e UDP", enunciado: "Compara TCP e UDP: diz duas diferenças e um exemplo de serviço que usa cada um." },
      { id: "a3", tipo: "aberta", topico: "Camadas TCP/IP", enunciado: "Descreve o que faz a camada Internet do modelo TCP/IP e indica o protocolo principal." },
    ],
  },
  {
    id: "ia-33",
    modulo: 3,
    aula: "3.3",
    titulo: "Aula 3.3: Encapsulamento e fluxo de dados",
    descricao: "Cabeçalhos, PDU de cada camada e o percurso dos dados.",
    perguntas: [
      { id: "o1", tipo: "objetiva", topico: "PDU", enunciado: "Como se chama a PDU da camada de Rede?", opcoes: ["Segmento", "Pacote", "Trama", "Bits"] },
      { id: "o2", tipo: "objetiva", topico: "PDU", enunciado: "Qual é a PDU da camada de Transporte quando se usa UDP?", opcoes: ["Segmento", "Datagrama", "Trama", "Pacote"] },
      { id: "o3", tipo: "objetiva", topico: "Encapsulamento", enunciado: "Que informação acrescenta a camada de Ligação de dados ao encapsular?", opcoes: ["Portas de origem e destino", "Endereços IP de origem e destino", "Endereços MAC de origem e destino e o FCS", "O nome DNS do destino"] },
      { id: "a1", tipo: "aberta", topico: "Encapsulamento", enunciado: "Explica o que é o encapsulamento, usando uma analogia do dia a dia." },
      { id: "a2", tipo: "aberta", topico: "Fluxo de dados", enunciado: "Quando um pacote passa por um router, que cabeçalho é trocado e qual se mantém igual de ponta a ponta? Explica porquê." },
      { id: "a3", tipo: "aberta", topico: "Desencapsulamento", enunciado: "Descreve o desencapsulamento no computador que recebe uma página web, da camada física até à aplicação." },
    ],
  },
  {
    id: "ia-34",
    modulo: 3,
    aula: "3.4",
    depoisDe: ["v34"],
    titulo: "Aula 3.4: Protocolos e comunicação entre dispositivos",
    descricao: "Protocolos, ARP, unicast, broadcast e o papel do switch e do router.",
    perguntas: [
      { id: "o1", tipo: "objetiva", topico: "Protocolos de serviço", enunciado: "Que protocolo atribui automaticamente o endereço IP a um computador quando se liga à rede?", opcoes: ["DNS", "DHCP", "ARP", "FTP"] },
      { id: "o2", tipo: "objetiva", topico: "Tipos de comunicação", enunciado: "Um vídeo é enviado só para os dispositivos que aderiram a um grupo. Que tipo de comunicação é?", opcoes: ["Unicast", "Multicast", "Broadcast", "Full-duplex"] },
      { id: "o3", tipo: "objetiva", topico: "Protocolos de serviço", enunciado: "Que protocolo traduz um nome como www.exemplo.pt num endereço IP?", opcoes: ["DHCP", "ARP", "DNS", "ICMP"] },
      { id: "a1", tipo: "aberta", topico: "ARP", enunciado: "Um PC quer enviar dados para outro PC da mesma rede e só sabe o IP dele. Explica, passo a passo, como descobre o endereço MAC." },
      { id: "a2", tipo: "aberta", topico: "Protocolos", enunciado: "Porque é que dois dispositivos de fabricantes diferentes conseguem comunicar? Usa a palavra \"protocolo\" na resposta." },
      { id: "a3", tipo: "aberta", topico: "Switch e router", enunciado: "Qual é a diferença entre o que o switch usa para decidir e o que o router usa para decidir?" },
    ],
  },
  {
    id: "ia-35",
    modulo: 3,
    aula: "3.5",
    depoisDe: ["a35", "e35"],
    titulo: "Aula 3.5: IPv4, máscaras e sub-redes",
    descricao: "Estrutura do IPv4, binário, CIDR, rede, broadcast, hosts e gateway.",
    perguntas: [
      { id: "o1", tipo: "objetiva", topico: "Endereço de rede", enunciado: "Qual é o endereço de rede de 172.16.45.200/16?", opcoes: ["172.0.0.0", "172.16.0.0", "172.16.45.0", "172.16.255.255"] },
      { id: "o2", tipo: "objetiva", topico: "Broadcast", enunciado: "Qual é o endereço de broadcast da rede 10.1.2.0/24?", opcoes: ["10.1.2.0", "10.1.2.254", "10.1.2.255", "10.1.255.255"] },
      { id: "o3", tipo: "objetiva", topico: "Binário", enunciado: "Qual é o valor decimal do octeto 11110000?", opcoes: ["192", "224", "240", "248"] },
      { id: "a1", tipo: "aberta", topico: "Máscaras", enunciado: "Para que serve a máscara de sub-rede? Explica usando o exemplo 10.0.5.20 com a máscara 255.255.255.0." },
      { id: "a2", tipo: "aberta", topico: "Decisão local ou remoto", enunciado: "O PC 10.0.5.20/24 quer falar com 10.0.6.7. Explica como decide se envia diretamente ou para o gateway, e o que faz." },
      { id: "a3", tipo: "aberta", topico: "Hosts utilizáveis", enunciado: "Numa rede /24 há 256 endereços, mas só 254 servem para hosts. Explica porquê." },
    ],
  },
];

export const testeIA = (id: string | undefined) => testesIA.find((t) => t.id === id);
