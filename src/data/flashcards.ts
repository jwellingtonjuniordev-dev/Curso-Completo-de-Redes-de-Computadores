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

  // Módulo 4
  { id: "m4-1", modulo: 4, tema: "Endereços", frente: "Intervalos de endereços IPv4 privados", verso: "10.0.0.0/8, 172.16.0.0 a 172.31.255.255 e 192.168.0.0/16." },
  { id: "m4-2", modulo: 4, tema: "Endereços", frente: "O que indica um IP 169.254.x.x?", verso: "APIPA: o PC não obteve resposta do servidor DHCP e atribuiu um endereço a si próprio." },
  { id: "m4-3", modulo: 4, tema: "Endereços", frente: "Para que serve 127.0.0.1?", verso: "Loopback: o próprio computador. Testa a pilha TCP/IP local." },
  { id: "m4-4", modulo: 4, tema: "Serviços", frente: "O que faz o DNS?", verso: "Traduz nomes (www.exemplo.pt) em endereços IP." },
  { id: "m4-5", modulo: 4, tema: "Serviços", frente: "O que entrega o DHCP a um cliente?", verso: "IP, máscara, gateway, servidores DNS e o tempo de concessão (lease)." },
  { id: "m4-6", modulo: 4, tema: "Serviços", frente: "Os 4 passos do DHCP", verso: "DORA: Discover, Offer, Request, Acknowledge." },
  { id: "m4-7", modulo: 4, tema: "Serviços", frente: "Gateway predefinido", verso: "O router para onde o PC envia o tráfego destinado a outras redes." },
  { id: "m4-8", modulo: 4, tema: "Endereços", frente: "IP estático vs. dinâmico", verso: "Estático: configurado à mão (servidores, impressoras). Dinâmico: atribuído por DHCP (PCs e telemóveis)." },

  // Módulo 5
  { id: "m5-1", modulo: 5, tema: "Cálculo", frente: "Que máscara corresponde a /25?", verso: "255.255.255.128." },
  { id: "m5-2", modulo: 5, tema: "Cálculo", frente: "Que máscara corresponde a /26?", verso: "255.255.255.192." },
  { id: "m5-3", modulo: 5, tema: "Cálculo", frente: "Que máscara corresponde a /27?", verso: "255.255.255.224." },
  { id: "m5-4", modulo: 5, tema: "Cálculo", frente: "Que máscara corresponde a /30?", verso: "255.255.255.252 (2 hosts: ideal para ligações entre routers)." },
  { id: "m5-5", modulo: 5, tema: "Cálculo", frente: "Hosts utilizáveis numa /26", verso: "62 (2^6 − 2)." },
  { id: "m5-6", modulo: 5, tema: "Cálculo", frente: "Hosts utilizáveis numa /27", verso: "30 (2^5 − 2)." },
  { id: "m5-7", modulo: 5, tema: "Cálculo", frente: "Tamanho do bloco numa /28", verso: "16 endereços (2^4)." },
  { id: "m5-8", modulo: 5, tema: "Conceitos", frente: "Quantas sub-redes se obtêm emprestando n bits?", verso: "2^n sub-redes." },

  // Módulo 6
  { id: "m6-1", modulo: 6, tema: "Switch", frente: "Como aprende o switch os endereços MAC?", verso: "Lê o MAC de origem de cada trama e regista a porta por onde chegou." },
  { id: "m6-2", modulo: 6, tema: "Switch", frente: "O que é flooding?", verso: "Enviar uma trama por todas as portas menos a de origem, quando o MAC de destino é desconhecido." },
  { id: "m6-3", modulo: 6, tema: "VLAN", frente: "Porta access", verso: "Pertence a uma só VLAN. É onde se liga um PC." },
  { id: "m6-4", modulo: 6, tema: "VLAN", frente: "Porta trunk", verso: "Transporta várias VLANs entre switches, com etiquetas 802.1Q." },
  { id: "m6-5", modulo: 6, tema: "VLAN", frente: "Norma de etiquetagem de VLANs", verso: "IEEE 802.1Q." },
  { id: "m6-6", modulo: 6, tema: "Domínios", frente: "O que separa domínios de broadcast?", verso: "Routers e VLANs." },
  { id: "m6-7", modulo: 6, tema: "Domínios", frente: "Cada porta de um switch é um domínio de…", verso: "Colisão." },

  // Módulo 7
  { id: "m7-1", modulo: 7, tema: "Routing", frente: "Rota 0.0.0.0/0", verso: "Rota predefinida: usada quando não há rota mais específica." },
  { id: "m7-2", modulo: 7, tema: "Routing", frente: "Rota estática", verso: "Configurada à mão. Simples e previsível, mas não reage a falhas." },
  { id: "m7-3", modulo: 7, tema: "Routing", frente: "Routing dinâmico", verso: "Os routers trocam rotas entre si (ex.: OSPF, RIP) e adaptam-se a mudanças." },
  { id: "m7-4", modulo: 7, tema: "NAT", frente: "O que faz o NAT?", verso: "Traduz endereços IP privados num endereço público, e vice-versa." },
  { id: "m7-5", modulo: 7, tema: "NAT", frente: "O que é o PAT?", verso: "NAT com portas: muitos dispositivos partilham um só IP público, distinguidos pela porta." },
  { id: "m7-6", modulo: 7, tema: "Routing", frente: "Comando que mostra os saltos até um destino", verso: "tracert (Windows) / traceroute (Linux)." },

  // Módulo 8
  { id: "m8-1", modulo: 8, tema: "Portas", frente: "Porta do HTTP", verso: "80." },
  { id: "m8-2", modulo: 8, tema: "Portas", frente: "Porta do HTTPS", verso: "443." },
  { id: "m8-3", modulo: 8, tema: "Portas", frente: "Porta do DNS", verso: "53." },
  { id: "m8-4", modulo: 8, tema: "Portas", frente: "Porta do SSH", verso: "22." },
  { id: "m8-5", modulo: 8, tema: "Portas", frente: "Porta do SMTP", verso: "25 (587 para envio autenticado)." },
  { id: "m8-6", modulo: 8, tema: "Portas", frente: "Porta do RDP", verso: "3389." },
  { id: "m8-7", modulo: 8, tema: "Email", frente: "POP3 vs. IMAP", verso: "POP3 descarrega (e normalmente apaga do servidor). IMAP sincroniza e mantém tudo no servidor." },
  { id: "m8-8", modulo: 8, tema: "Protocolos", frente: "Que protocolo descobre o MAC a partir do IP?", verso: "ARP." },
  { id: "m8-9", modulo: 8, tema: "Protocolos", frente: "Porque não usar Telnet?", verso: "Envia tudo em texto simples, incluindo palavras-passe. Usa-se SSH." },

  // Módulo 9
  { id: "m9-1", modulo: 9, tema: "Bandas", frente: "Canais de 2,4 GHz que não se sobrepõem", verso: "1, 6 e 11." },
  { id: "m9-2", modulo: 9, tema: "Bandas", frente: "2,4 GHz vs. 5 GHz", verso: "2,4: mais alcance, menos velocidade, mais interferência. 5: mais velocidade e canais, menos alcance." },
  { id: "m9-3", modulo: 9, tema: "Conceitos", frente: "O que é o SSID?", verso: "O nome da rede Wi-Fi." },
  { id: "m9-4", modulo: 9, tema: "Segurança", frente: "Segurança Wi-Fi recomendada", verso: "WPA3 (ou WPA2-AES se o equipamento não suportar WPA3)." },
  { id: "m9-5", modulo: 9, tema: "Conceitos", frente: "Roaming", verso: "Passar de um AP para outro sem perder a ligação." },
  { id: "m9-6", modulo: 9, tema: "Normas", frente: "Família de normas do Wi-Fi", verso: "IEEE 802.11 (ex.: 802.11ac = Wi-Fi 5, 802.11ax = Wi-Fi 6)." },

  // Módulo 10
  { id: "m10-1", modulo: 10, tema: "Comandos", frente: "Renovar o IP por DHCP", verso: "ipconfig /release e depois ipconfig /renew." },
  { id: "m10-2", modulo: 10, tema: "Comandos", frente: "Limpar a cache DNS", verso: "ipconfig /flushdns." },
  { id: "m10-3", modulo: 10, tema: "Comandos", frente: "Testar uma porta TCP em PowerShell", verso: "Test-NetConnection <host> -Port <n>." },
  { id: "m10-4", modulo: 10, tema: "Comandos", frente: "Ver ligações abertas e o processo", verso: "netstat -ano." },
  { id: "m10-5", modulo: 10, tema: "Comandos", frente: "Resumo de IP, gateway e DNS em PowerShell", verso: "Get-NetIPConfiguration." },
  { id: "m10-6", modulo: 10, tema: "Firewall", frente: "Perfis da Firewall do Windows", verso: "Domínio, Privado e Público (o mais restritivo)." },

  // Módulo 11
  { id: "m11-1", modulo: 11, tema: "Método", frente: "Ordem do diagnóstico por camadas", verso: "Físico → IP → gateway → Internet por IP → DNS → aplicação." },
  { id: "m11-2", modulo: 11, tema: "Método", frente: "Ping ao IP funciona, ao nome não", verso: "Problema de DNS." },
  { id: "m11-3", modulo: 11, tema: "Método", frente: "Só um utilizador afetado", verso: "Procura uma causa local: PC, cabo, porta ou configuração." },
  { id: "m11-4", modulo: 11, tema: "Método", frente: "Regra de ouro", verso: "Uma alteração de cada vez: mudar, testar, registar." },
  { id: "m11-5", modulo: 11, tema: "Método", frente: "Para que serve documentar?", verso: "Para resolver mais depressa da próxima vez e para quem vier a seguir." },

  // Módulo 12
  { id: "m12-1", modulo: 12, tema: "Princípios", frente: "Tríade CIA", verso: "Confidencialidade, Integridade, Disponibilidade." },
  { id: "m12-2", modulo: 12, tema: "Firewall", frente: "Como é lida uma ACL?", verso: "De cima para baixo; a primeira regra que corresponde decide." },
  { id: "m12-3", modulo: 12, tema: "Firewall", frente: "Regra implícita no fim de uma ACL", verso: "Negar tudo o que não foi permitido." },
  { id: "m12-4", modulo: 12, tema: "Acesso", frente: "O que é uma VPN?", verso: "Um túnel cifrado sobre uma rede pública." },
  { id: "m12-5", modulo: 12, tema: "Princípios", frente: "Menor privilégio", verso: "Cada utilizador e serviço só tem o acesso estritamente necessário." },
  { id: "m12-6", modulo: 12, tema: "Princípios", frente: "Defesa em profundidade", verso: "Várias camadas de proteção: se uma falha, as outras continuam." },

  // Módulo 13
  { id: "m13-1", modulo: 13, tema: "Hierarquia", frente: "Camadas do modelo hierárquico", verso: "Access, Distribution e Core." },
  { id: "m13-2", modulo: 13, tema: "Hierarquia", frente: "Função da camada Access", verso: "Ligar os dispositivos finais." },
  { id: "m13-3", modulo: 13, tema: "Hierarquia", frente: "Função da camada Distribution", verso: "Agregar o acesso, routing entre VLANs e políticas." },
  { id: "m13-4", modulo: 13, tema: "Hierarquia", frente: "Função do Core", verso: "Transporte rápido e redundante entre zonas." },
  { id: "m13-5", modulo: 13, tema: "Serviços", frente: "Active Directory", verso: "Diretório central de utilizadores, computadores e permissões de um domínio." },
  { id: "m13-6", modulo: 13, tema: "Serviços", frente: "GPO", verso: "Política de grupo: aplica configurações a muitos utilizadores ou PCs de uma vez." },

  // Módulo 14
  { id: "m14-1", modulo: 14, tema: "Modos", frente: "Modo NAT da VM", verso: "Sai para a Internet pelo anfitrião, invisível na rede física." },
  { id: "m14-2", modulo: 14, tema: "Modos", frente: "Modo Bridge da VM", verso: "Aparece na rede física como mais um dispositivo, com IP próprio." },
  { id: "m14-3", modulo: 14, tema: "Modos", frente: "Modo Host-only", verso: "A VM fala só com o anfitrião (e outras VMs host-only)." },
  { id: "m14-4", modulo: 14, tema: "Modos", frente: "Internal Network", verso: "As VMs falam só entre si, isoladas." },
  { id: "m14-5", modulo: 14, tema: "Conceitos", frente: "Snapshot", verso: "Fotografia do estado da VM para voltar atrás se algo correr mal." },

  // Módulo 15
  { id: "m15-1", modulo: 15, tema: "Wireshark", frente: "Filtro para ver só ARP", verso: "arp." },
  { id: "m15-2", modulo: 15, tema: "Wireshark", frente: "Filtro por endereço IP", verso: "ip.addr == 10.0.1.10." },
  { id: "m15-3", modulo: 15, tema: "Wireshark", frente: "Filtro para ver só ping", verso: "icmp." },
  { id: "m15-4", modulo: 15, tema: "ICMP", frente: "Tipo ICMP do echo request e do echo reply", verso: "Request = tipo 8; reply = tipo 0." },
  { id: "m15-5", modulo: 15, tema: "Monitorização", frente: "O que é uma linha de base?", verso: "O comportamento normal da rede, para reconhecer o que é anormal." },
  { id: "m15-6", modulo: 15, tema: "Wireshark", frente: "Filtro de captura vs. filtro de visualização", verso: "O de captura decide o que é gravado; o de visualização só esconde o que já foi capturado." },

  // Módulo 16
  { id: "m16-1", modulo: 16, tema: "Etapas", frente: "Primeira etapa do projeto", verso: "Levantamento de requisitos." },
  { id: "m16-2", modulo: 16, tema: "Etapas", frente: "O que leva um plano de endereçamento?", verso: "Sub-redes e VLANs por departamento, gateways e margem para crescer." },
  { id: "m16-3", modulo: 16, tema: "Etapas", frente: "Como se prova que a rede cumpre os requisitos?", verso: "Com um plano de testes e os resultados." },
  { id: "m16-4", modulo: 16, tema: "Etapas", frente: "O que entra na documentação final?", verso: "Diagramas, tabela de endereços, configurações, testes e procedimentos." },
];
