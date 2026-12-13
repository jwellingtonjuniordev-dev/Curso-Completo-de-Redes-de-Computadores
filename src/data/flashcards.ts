// Flashcards de memorização.
// Ficam de fora, até à correção, os factos perguntados nas avaliações e exercícios pendentes (3.2 e 3.5).

export interface Flashcard {
  id: string;
  modulo: number;
  tema: string;
  frente: string;
  verso: string;
}

export const flashcards: Flashcard[] = [
  // Módulo 1
  { id: "m1-1", modulo: 1, tema: "Tipos de rede", frente: "O que é uma LAN?", verso: "Rede local: uma casa, escritório ou edifício. Gerida por quem a usa." },
  { id: "m1-2", modulo: 1, tema: "Tipos de rede", frente: "O que é uma WAN?", verso: "Rede alargada que liga cidades ou países. A Internet é a maior WAN." },
  { id: "m1-3", modulo: 1, tema: "Tipos de rede", frente: "Exemplo de PAN", verso: "Telemóvel ligado a auscultadores ou a um relógio por Bluetooth." },
  { id: "m1-4", modulo: 1, tema: "Tipos de rede", frente: "O que é uma MAN?", verso: "Rede metropolitana: liga vários edifícios dentro de uma cidade." },
  { id: "m1-5", modulo: 1, tema: "Modelos", frente: "Cliente-servidor vs. peer-to-peer", verso: "Cliente-servidor: um servidor central fornece serviços. Peer-to-peer: todos partilham entre si, sem servidor." },
  { id: "m1-6", modulo: 1, tema: "Conceitos", frente: "Intranet", verso: "Rede interna e privada de uma organização, com serviços só para quem lá trabalha." },

  // Módulo 2
  { id: "m2-1", modulo: 2, tema: "Equipamentos", frente: "Função do switch", verso: "Liga dispositivos da mesma rede local e entrega cada trama à porta certa, pelo endereço MAC." },
  { id: "m2-2", modulo: 2, tema: "Equipamentos", frente: "Função do router", verso: "Liga redes diferentes e escolhe o caminho dos pacotes entre elas." },
  { id: "m2-3", modulo: 2, tema: "Equipamentos", frente: "Função do access point", verso: "Liga dispositivos sem fios à rede com cabo." },
  { id: "m2-4", modulo: 2, tema: "Equipamentos", frente: "Função da firewall", verso: "Filtra tráfego segundo regras: permite o autorizado e bloqueia o resto." },
  { id: "m2-5", modulo: 2, tema: "Meios", frente: "Distância máxima típica de um cabo UTP Ethernet", verso: "100 metros." },
  { id: "m2-6", modulo: 2, tema: "Meios", frente: "Vantagens da fibra ótica", verso: "Grandes distâncias, grande largura de banda e imunidade a interferências eletromagnéticas." },
  { id: "m2-7", modulo: 2, tema: "Conceitos", frente: "Full-duplex", verso: "Enviar e receber ao mesmo tempo. Half-duplex: uma coisa de cada vez." },
  { id: "m2-8", modulo: 2, tema: "Conceitos", frente: "Tamanho de um endereço MAC", verso: "48 bits, escritos em 12 dígitos hexadecimais (ex.: 00-1A-2B-3C-4D-5E)." },
  { id: "m2-9", modulo: 2, tema: "Conceitos", frente: "Conector usado em cabos UTP", verso: "RJ45 (8 contactos)." },
  { id: "m2-10", modulo: 2, tema: "Conceitos", frente: "Autonegociação", verso: "Os dois lados de uma ligação acertam automaticamente velocidade e duplex." },

  // Módulo 3: OSI (3.1 concluída) e encapsulamento (3.3 concluída)
  { id: "m3-1", modulo: 3, tema: "OSI", frente: "As 7 camadas OSI, de baixo para cima", verso: "Física, Ligação de dados, Rede, Transporte, Sessão, Apresentação, Aplicação." },
  { id: "m3-2", modulo: 3, tema: "OSI", frente: "Mnemónica para as camadas OSI (de cima para baixo)", verso: "\"Aplicação Apresenta Sessões de Transporte em Rede Ligada Fisicamente\" (Aplicação, Apresentação, Sessão, Transporte, Rede, Ligação, Física)." },
  { id: "m3-3", modulo: 3, tema: "OSI", frente: "Camada OSI do switch (clássico)", verso: "Camada 2: Ligação de dados (usa endereços MAC)." },
  { id: "m3-4", modulo: 3, tema: "OSI", frente: "Camada OSI do router", verso: "Camada 3: Rede (usa endereços IP)." },
  { id: "m3-5", modulo: 3, tema: "OSI", frente: "Função da camada de Apresentação", verso: "Formato dos dados: codificação, compressão e cifragem." },
  { id: "m3-6", modulo: 3, tema: "OSI", frente: "Função da camada de Sessão", verso: "Abrir, manter e terminar sessões de diálogo entre aplicações." },
  { id: "m3-7", modulo: 3, tema: "OSI", frente: "Função da camada Física", verso: "Transmitir bits pelo meio: sinais elétricos, luz ou rádio." },
  { id: "m3-8", modulo: 3, tema: "PDU", frente: "PDU da camada de Transporte (TCP)", verso: "Segmento. (Com UDP chama-se datagrama.)" },
  { id: "m3-9", modulo: 3, tema: "PDU", frente: "PDU da camada de Rede", verso: "Pacote." },
  { id: "m3-10", modulo: 3, tema: "PDU", frente: "PDU da camada de Ligação de dados", verso: "Trama." },
  { id: "m3-11", modulo: 3, tema: "PDU", frente: "PDU da camada Física", verso: "Bits." },
  { id: "m3-12", modulo: 3, tema: "Encapsulamento", frente: "O que é encapsulamento?", verso: "Ao descer as camadas, cada uma acrescenta o seu cabeçalho aos dados recebidos da camada de cima." },
  { id: "m3-13", modulo: 3, tema: "Encapsulamento", frente: "O que é desencapsulamento?", verso: "No destino, cada camada lê e retira o seu cabeçalho e entrega o resto à camada de cima." },
  { id: "m3-14", modulo: 3, tema: "Encapsulamento", frente: "Que endereços vão no cabeçalho da trama?", verso: "Endereços MAC de origem e de destino." },
  { id: "m3-15", modulo: 3, tema: "Encapsulamento", frente: "Que endereços vão no cabeçalho do pacote?", verso: "Endereços IP de origem e de destino." },
  { id: "m3-16", modulo: 3, tema: "Encapsulamento", frente: "O que identifica a porta no segmento?", verso: "A aplicação ou serviço (ex.: 443 para HTTPS)." },
  { id: "m3-17", modulo: 3, tema: "Encapsulamento", frente: "Para que serve o FCS no fim da trama?", verso: "Verificar erros: se o valor calculado não bater certo, a trama é descartada." },

  // Módulo 3: binário (Aula 3.5, sem repetir exercícios ou avaliação pendentes)
  { id: "m3-18", modulo: 3, tema: "Binário", frente: "Pesos dos 8 bits de um octeto", verso: "128 64 32 16 8 4 2 1." },
  { id: "m3-19", modulo: 3, tema: "Binário", frente: "Quanto vale 10000000 em decimal?", verso: "128." },
  { id: "m3-20", modulo: 3, tema: "Binário", frente: "Quanto vale 11111111 em decimal?", verso: "255 (128+64+32+16+8+4+2+1)." },
  { id: "m3-21", modulo: 3, tema: "Binário", frente: "Quanto vale 00001010 em decimal?", verso: "10 (8+2)." },
  { id: "m3-22", modulo: 3, tema: "Endereçamento", frente: "Endereço de rede: bits de host a…?", verso: "A 0." },
  { id: "m3-23", modulo: 3, tema: "Endereçamento", frente: "Broadcast: bits de host a…?", verso: "A 1." },
  { id: "m3-24", modulo: 3, tema: "Endereçamento", frente: "Fórmula de hosts utilizáveis", verso: "2^n − 2, com n = número de bits de host." },
  { id: "m3-25", modulo: 3, tema: "Endereçamento", frente: "Que operação lógica dá o endereço de rede?", verso: "IP AND máscara, bit a bit." },
  { id: "m3-26", modulo: 3, tema: "Endereçamento", frente: "Que máscara corresponde a /16?", verso: "255.255.0.0." },
];
