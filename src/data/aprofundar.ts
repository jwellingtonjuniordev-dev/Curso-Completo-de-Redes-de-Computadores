// Aprofundamento de cada módulo: exemplo prático resolvido, diagrama, pontos de atenção e resumo final.
// Complementa src/data/explicacoes.ts. Regra editorial: não responder a avaliações pendentes;
// os exemplos usam valores diferentes dos das avaliações.

export interface ExemploPratico {
  titulo: string;
  cenario: string;
  passos: string[];
  conclusao: string;
}

export interface Aprofundamento {
  exemplo: ExemploPratico;
  diagrama: { titulo: string; texto: string };
  pontosAtencao: string[];
  resumoFinal: string[];
}

export const aprofundar: Record<number, Aprofundamento> = {
  1: {
    exemplo: {
      titulo: "Classificar as redes de uma pequena empresa",
      cenario:
        "Uma loja tem 5 PCs e uma impressora no escritório, uma segunda loja noutra cidade, e o gerente usa auscultadores Bluetooth no telemóvel.",
      passos: [
        "Auscultadores ligados ao telemóvel, a poucos metros: PAN.",
        "PCs e impressora no mesmo escritório, ligados a um switch: LAN.",
        "Ligação entre as duas lojas, em cidades diferentes, através do operador: WAN.",
        "O portal interno de stocks, acessível só aos funcionários: intranet.",
        "A impressora partilhada por um servidor que gere quem imprime: modelo cliente-servidor.",
      ],
      conclusao: "O tipo de rede define-se pela área que cobre e por quem a gere, não pelo número de dispositivos.",
    },
    diagrama: {
      titulo: "Do mais pequeno ao maior",
      texto: [
        "PAN  ──►  LAN  ──►  MAN  ──►  WAN",
        "metros    edifício  cidade    países",
        "(BT)      (casa,    (campus,  (Internet,",
        "          escritório) câmara)  operadores)",
      ].join("\n"),
    },
    pontosAtencao: [
      "Internet e intranet não são a mesma coisa: a intranet é privada, mesmo que use as mesmas tecnologias da Internet.",
      "Peer-to-peer não é \"sem rede\": os PCs estão em rede, só não há um servidor central.",
      "Uma LAN pode ser grande (um edifício inteiro); o que a define é ser local e gerida pela própria organização.",
    ],
    resumoFinal: [
      "Rede = dispositivos ligados para partilhar dados e recursos.",
      "PAN < LAN < MAN < WAN, pela área coberta.",
      "Cliente-servidor centraliza e controla; peer-to-peer é simples mas difícil de escalar.",
    ],
  },
  2: {
    exemplo: {
      titulo: "Montar a rede de uma sala de formação",
      cenario: "Uma sala com 12 PCs, Wi-Fi para os formandos e acesso à Internet por fibra do operador.",
      passos: [
        "Cada PC tem uma placa de rede (NIC) com o seu endereço MAC.",
        "Os 12 PCs ligam-se por cabo UTP Cat6 (máx. 100 m) a um switch de 16 portas.",
        "Um access point, ligado ao mesmo switch, dá Wi-Fi aos portáteis.",
        "O switch liga ao router, que liga a sala a outras redes.",
        "O router liga ao equipamento de fibra do operador (ONT/modem), que é a ponte para a Internet.",
        "Uma firewall (dedicada ou no router) filtra o que entra e sai.",
      ],
      conclusao: "Cada peça tem um papel: o switch liga dentro da rede, o router liga redes diferentes.",
    },
    diagrama: {
      titulo: "Equipamentos de uma rede típica",
      texto: [
        "PCs ──UTP──┐",
        "           ├── SWITCH ── ROUTER ── FIREWALL ── MODEM/ONT ── Internet",
        "AP ((•)) ──┘   (MAC)      (IP)      (regras)     (operador)",
        "  └ portáteis e telemóveis por Wi-Fi",
      ].join("\n"),
    },
    pontosAtencao: [
      "Switch e router não são o mesmo: o switch usa MAC dentro da rede local; o router usa IP entre redes.",
      "O cabo UTP tem limite de 100 m. Acima disso, usa-se fibra ou um equipamento intermédio.",
      "Uma porta em half-duplex por erro de autonegociação deixa a ligação lenta e com erros, sem cair.",
      "O router doméstico costuma juntar router, switch, access point e firewall numa só caixa.",
    ],
    resumoFinal: [
      "NIC liga o dispositivo; switch liga dispositivos; router liga redes.",
      "UTP: barato, até 100 m. Fibra: luz, longas distâncias, imune a interferências.",
      "Full-duplex envia e recebe ao mesmo tempo; a autonegociação acerta velocidade e duplex.",
    ],
  },
  3: {
    exemplo: {
      titulo: "O que acontece quando abres uma página web",
      cenario: "Escreves www.exemplo.pt no browser e carregas Enter.",
      passos: [
        "Aplicação: o browser cria o pedido HTTP(S).",
        "Transporte: o TCP divide em segmentos e junta portas (origem aleatória, destino 443).",
        "Rede: o IP junta endereços IP de origem e destino; agora é um pacote.",
        "Ligação de dados: junta MAC de origem e MAC do próximo salto (o gateway); agora é uma trama.",
        "Física: a trama vira bits no cabo ou ondas no Wi-Fi.",
        "No servidor, o processo inverte-se: cada camada lê e retira o seu cabeçalho (desencapsulamento).",
      ],
      conclusao: "Cada camada junta só a informação de que precisa, e a camada equivalente do outro lado é quem a lê.",
    },
    diagrama: {
      titulo: "Encapsulamento e PDU por camada",
      texto: [
        "Camada OSI        Junta              PDU",
        "7-5 Aplicação     dados              dados",
        "4   Transporte    [portas]+dados     segmento (TCP) / datagrama (UDP)",
        "3   Rede          [IPs][portas]+d.   pacote",
        "2   Ligação       [MACs][IPs]...[FCS] trama",
        "1   Física        0101101...         bits",
        "",
        "Envio: desce ▼ (encapsula)   Receção: sobe ▲ (desencapsula)",
      ].join("\n"),
    },
    pontosAtencao: [
      "PDU do TCP = segmento, não pacote. Pacote é a PDU da camada de Rede.",
      "Acesso à rede (TCP/IP) corresponde a Física + Ligação de dados (OSI), não a Rede e Transporte.",
      "O MAC de destino na trama é o do próximo salto (muitas vezes o gateway), não o do servidor final.",
      "O OSI é um modelo de referência; o que corre de facto na Internet é o TCP/IP.",
    ],
    resumoFinal: [
      "OSI: 7 camadas. TCP/IP: 4 (Aplicação, Transporte, Internet, Acesso à rede).",
      "Encapsular = cada camada junta o seu cabeçalho ao descer.",
      "PDU: segmento → pacote → trama → bits.",
    ],
  },
  4: {
    exemplo: {
      titulo: "Ler um ipconfig /all e encontrar o problema",
      cenario:
        "Um utilizador diz \"não tenho Internet\". O ipconfig mostra: IPv4 169.254.33.10, máscara 255.255.0.0, gateway vazio.",
      passos: [
        "169.254.x.x é APIPA: o Windows não recebeu resposta de nenhum servidor DHCP.",
        "Sem DHCP, também não há gateway nem DNS: o PC só fala com outros PCs em APIPA.",
        "Verificar a camada física: cabo ligado? Luz na porta? Wi-Fi associado?",
        "Se a ligação física está bem, testar o servidor DHCP (está ligado? tem endereços livres?).",
        "Pedir novo endereço: ipconfig /release e depois ipconfig /renew.",
      ],
      conclusao: "Um endereço APIPA não é a causa, é o sintoma: o problema está entre o PC e o servidor DHCP.",
    },
    diagrama: {
      titulo: "As 4 peças de uma configuração IP",
      texto: [
        "  IP ............ quem sou      (ex.: 192.168.1.20)",
        "  Máscara ....... qual é a minha rede (ex.: /24)",
        "  Gateway ....... por onde saio (ex.: 192.168.1.1)",
        "  DNS ........... quem traduz nomes (ex.: 192.168.1.1)",
        "",
        "  DHCP:  PC ──Discover──► servidor",
        "         PC ◄──Offer───── servidor",
        "         PC ──Request───► servidor",
        "         PC ◄──Ack─────── servidor   (DORA)",
      ].join("\n"),
    },
    pontosAtencao: [
      "\"Tenho rede mas não tenho Internet\": verifica gateway e DNS antes de mexer em cabos.",
      "Se o ping a 8.8.8.8 funciona mas www.exemplo.pt não abre, o problema é o DNS.",
      "127.0.0.1 testa o próprio PC; não prova que a rede funciona.",
      "172.16.0.0 a 172.31.255.255 é privado; 172.32.x.x já é público.",
      "Em servidores e impressoras usa-se IP estático (ou reserva DHCP) para o endereço não mudar.",
    ],
    resumoFinal: [
      "IP + máscara + gateway + DNS = configuração completa.",
      "Privados: 10/8, 172.16/12, 192.168/16. Loopback: 127.0.0.1. APIPA: 169.254.x.x.",
      "DHCP atribui tudo automaticamente em 4 passos (DORA).",
    ],
  },
  5: {
    exemplo: {
      titulo: "Dividir 192.168.50.0/24 em 4 sub-redes",
      cenario: "Uma empresa quer 4 departamentos separados a partir de uma única /24.",
      passos: [
        "4 sub-redes = 2^2 → empresto 2 bits ao host. Nova máscara: /26 (255.255.255.192).",
        "Ficam 6 bits de host: 2^6 = 64 endereços por sub-rede, 64 − 2 = 62 hosts.",
        "O salto é 256 − 192 = 64. As sub-redes começam em .0, .64, .128 e .192.",
        "Sub-rede 1: rede .0, hosts .1–.62, broadcast .63.",
        "Sub-rede 2: rede .64, hosts .65–.126, broadcast .127.",
        "Sub-rede 3: rede .128, hosts .129–.190, broadcast .191.",
        "Sub-rede 4: rede .192, hosts .193–.254, broadcast .255.",
      ],
      conclusao: "Método: bits emprestados → nova máscara → salto (256 − valor do octeto) → listar redes, hosts e broadcasts.",
    },
    diagrama: {
      titulo: "Emprestar bits ao host",
      texto: [
        "/24  RRRRRRRR.RRRRRRRR.RRRRRRRR.hhhhhhhh   1 rede × 254 hosts",
        "/25  RRRRRRRR.RRRRRRRR.RRRRRRRR.Rhhhhhhh   2 redes × 126",
        "/26  RRRRRRRR.RRRRRRRR.RRRRRRRR.RRhhhhhh   4 redes × 62",
        "/27  RRRRRRRR.RRRRRRRR.RRRRRRRR.RRRhhhhh   8 redes × 30",
        "",
        "Último octeto da máscara:",
        "/25=128  /26=192  /27=224  /28=240",
        "Salto = 256 − valor:",
        "  128      64       32       16",
      ].join("\n"),
    },
    pontosAtencao: [
      "Hosts utilizáveis = 2^n − 2. Só se tiram rede e broadcast; o gateway conta como host. Numa /24 são 254, não 253.",
      "O número de sub-redes usa os bits emprestados (2^b); o número de hosts usa os bits que sobram (2^n − 2). Não trocar.",
      "O broadcast de uma sub-rede é o endereço imediatamente antes da sub-rede seguinte.",
      "Planeia com margem: se um departamento tem 30 PCs hoje, uma /27 (30 hosts) fica cheia logo.",
    ],
    resumoFinal: [
      "Subnetting = emprestar bits de host para a rede.",
      "Salto = 256 − valor da máscara no octeto onde ela \"corta\".",
      "Rede = host a 0; broadcast = host a 1; hosts = 2^n − 2.",
    ],
  },
  6: {
    exemplo: {
      titulo: "Como o switch aprende e separa VLANs",
      cenario: "Um switch com o PC-A (porta 1, VLAN 10), PC-B (porta 2, VLAN 10) e PC-C (porta 3, VLAN 20). A tabela MAC começa vazia.",
      passos: [
        "PC-A envia uma trama para PC-B. O switch regista \"MAC de A está na porta 1\".",
        "O switch ainda não conhece B: inunda a trama por todas as portas da VLAN 10 (não envia para a porta 3).",
        "PC-B responde. O switch regista \"MAC de B está na porta 2\" e entrega só na porta 1.",
        "A partir daqui, A e B falam diretamente, porta a porta.",
        "PC-C, na VLAN 20, nunca recebe estas tramas, nem os broadcasts da VLAN 10.",
        "Para A falar com C é preciso routing inter-VLAN (router ou switch de camada 3).",
      ],
      conclusao: "O switch aprende pelo MAC de origem e encaminha pelo MAC de destino; a VLAN limita até onde vai a trama.",
    },
    diagrama: {
      titulo: "Access e trunk",
      texto: [
        "SWITCH 1                         SWITCH 2",
        "p1 [VLAN10] PC-A                 p1 [VLAN10] PC-D",
        "p3 [VLAN20] PC-C                 p3 [VLAN20] PC-E",
        "p24 TRUNK ═══ 802.1Q (tag 10, tag 20) ═══ p24 TRUNK",
        "",
        "access = 1 VLAN, sem etiqueta   trunk = várias VLANs, com etiqueta",
      ].join("\n"),
    },
    pontosAtencao: [
      "O switch aprende pelo MAC de origem, não pelo de destino.",
      "VLANs diferentes são redes diferentes: precisam de sub-redes IP diferentes e de routing.",
      "Uma porta de PC deve ser access; trunk é para ligar switches (ou um router/servidor que entenda 802.1Q).",
      "Cada porta de switch é um domínio de colisão; cada VLAN é um domínio de broadcast.",
    ],
    resumoFinal: [
      "Tabela MAC = \"este MAC está nesta porta\".",
      "VLAN = rede lógica dentro do switch; separa broadcasts.",
      "Trunk 802.1Q transporta várias VLANs com etiqueta.",
    ],
  },
  7: {
    exemplo: {
      titulo: "Seguir um pacote até à Internet",
      cenario: "O PC 192.168.1.20/24 abre um site no IP público 93.184.216.34.",
      passos: [
        "O PC vê que o destino não está na sua rede e envia ao gateway 192.168.1.1.",
        "O router consulta a tabela: não tem rota específica para 93.184.216.0, usa a rota 0.0.0.0/0 para o operador.",
        "Antes de sair, o PAT troca 192.168.1.20:51000 pelo IP público do router, por exemplo 85.10.20.30:62001, e regista a troca.",
        "O pacote atravessa vários routers do operador, cada um a decidir o próximo salto.",
        "A resposta chega a 85.10.20.30:62001; o router consulta a tabela NAT e devolve-a a 192.168.1.20:51000.",
      ],
      conclusao: "Cada router decide só o próximo salto; o NAT/PAT permite a muitos PCs privados partilhar um IP público.",
    },
    diagrama: {
      titulo: "Tabela de encaminhamento de um router",
      texto: [
        "Destino            Próximo salto      Interface",
        "192.168.1.0/24     ligada diretamente G0/0 (LAN)",
        "10.0.0.0/8         172.16.0.2         G0/1",
        "0.0.0.0/0          85.10.20.1         G0/2 (operador)",
        "",
        "Regra: ganha a rota mais específica (maior prefixo).",
      ].join("\n"),
    },
    pontosAtencao: [
      "Ganha sempre a rota mais específica: /24 vence /8, que vence /0.",
      "Uma rota estática precisa de rota de volta no outro router; sem ela, o ping vai mas não volta.",
      "Sem NAT/PAT, um endereço privado não consegue navegar na Internet.",
      "tracert mostra os saltos; onde parar, é por aí que começa a investigação.",
    ],
    resumoFinal: [
      "Router = liga redes e escolhe o próximo salto.",
      "Rotas: diretas, estáticas, dinâmicas (OSPF, RIP) e predefinida 0.0.0.0/0.",
      "NAT troca IP privado por público; PAT usa portas para partilhar um só IP.",
    ],
  },
  8: {
    exemplo: {
      titulo: "TCP ou UDP? Escolher pelo serviço",
      cenario: "Uma empresa tem um site, um servidor de ficheiros, chamadas VoIP e um servidor DNS.",
      passos: [
        "Site (HTTPS, porta 443): TCP, porque a página tem de chegar completa e pela ordem certa.",
        "Transferência segura de ficheiros (SFTP, porta 22): TCP, nenhum byte se pode perder.",
        "VoIP: UDP, porque um pacote atrasado já não serve; é melhor perder um bocadinho de som do que esperar.",
        "Consultas DNS (porta 53): normalmente UDP, por serem pequenas e rápidas.",
        "Na firewall, cada regra abre a porta e o protocolo certos, e só esses.",
      ],
      conclusao: "TCP quando a fiabilidade importa; UDP quando a rapidez importa mais do que perder um pouco.",
    },
    diagrama: {
      titulo: "Handshake TCP (3 passos)",
      texto: [
        "Cliente                    Servidor",
        "   │ ──── SYN ───────────────► │",
        "   │ ◄─── SYN + ACK ────────── │",
        "   │ ──── ACK ───────────────► │",
        "   │   ligação estabelecida     │",
        "",
        "Portas úteis: 22 SSH · 25 SMTP · 53 DNS · 80 HTTP",
        "443 HTTPS · 110 POP3 · 143 IMAP · 3389 RDP",
      ].join("\n"),
    },
    pontosAtencao: [
      "ICMP não usa portas: está na camada de rede, ao lado do IP.",
      "ARP só funciona dentro da rede local; não atravessa routers.",
      "POP3 descarrega o email; IMAP mantém-no no servidor e sincroniza entre dispositivos.",
      "Telnet e FTP enviam palavras-passe em texto simples: preferir SSH e SFTP.",
    ],
    resumoFinal: [
      "TCP: fiável, com ligação (handshake). UDP: rápido, sem confirmação.",
      "A porta identifica o serviço dentro do dispositivo.",
      "ICMP = ping e tracert; ARP = IP → MAC na rede local.",
    ],
  },
  9: {
    exemplo: {
      titulo: "Wi-Fi lento num escritório",
      cenario: "Num open space, os portáteis ligam-se ao Wi-Fi mas tudo está lento à hora de ponta.",
      passos: [
        "Com uma app de análise Wi-Fi, vê-se que 6 redes vizinhas usam o canal 6 em 2,4 GHz.",
        "Mudar o AP para 5 GHz, onde há muito mais canais livres.",
        "Manter 2,4 GHz só para dispositivos antigos, num dos canais 1, 6 ou 11 (o menos usado).",
        "Verificar a segurança: WPA2-AES no mínimo, WPA3 se todos os dispositivos suportarem.",
        "Se houver zonas com sinal fraco, acrescentar um AP com o mesmo SSID para permitir roaming.",
      ],
      conclusao: "Em Wi-Fi, mais potência raramente resolve; menos interferência e boa escolha de canal resolvem.",
    },
    diagrama: {
      titulo: "Canais em 2,4 GHz",
      texto: [
        "Canal:  1   2   3   4   5   6   7   8   9  10  11",
        "       [════ 1 ════]       [════ 6 ════]       [════ 11 ═══]",
        "Só 1, 6 e 11 não se sobrepõem.",
        "",
        "2,4 GHz: mais alcance, menos velocidade, congestionado",
        "5 / 6 GHz: mais velocidade e canais, menos alcance",
      ].join("\n"),
    },
    pontosAtencao: [
      "WEP e WPA (original) estão quebrados: nunca usar.",
      "Esconder o SSID não é segurança; a rede continua visível para quem a procura.",
      "6 GHz exige dispositivos Wi-Fi 6E ou mais recentes.",
      "Dois APs vizinhos no mesmo canal interferem um com o outro.",
    ],
    resumoFinal: [
      "Wi-Fi = normas 802.11 em 2,4, 5 e 6 GHz.",
      "SSID é o nome; WPA2/WPA3 é a proteção.",
      "Interferência e canais sobrepostos são as causas mais comuns de lentidão.",
    ],
  },
  10: {
    exemplo: {
      titulo: "Diagnóstico rápido com 5 comandos",
      cenario: "Um PC Windows não abre sites. Tens 2 minutos.",
      passos: [
        "ipconfig /all → tem IP válido, máscara, gateway e DNS?",
        "ping <gateway> → chega ao router?",
        "ping 8.8.8.8 → chega à Internet por IP?",
        "nslookup www.exemplo.pt → o DNS responde?",
        "Test-NetConnection www.exemplo.pt -Port 443 → a porta do site está acessível?",
      ],
      conclusao: "Cada comando testa uma camada; o primeiro que falha diz onde está o problema.",
    },
    diagrama: {
      titulo: "CMD e PowerShell lado a lado",
      texto: [
        "Tarefa              CMD                 PowerShell",
        "Ver configuração    ipconfig /all       Get-NetIPConfiguration",
        "Testar ligação      ping 8.8.8.8        Test-NetConnection 8.8.8.8",
        "Testar porta        —                   Test-NetConnection x -Port 443",
        "Resolver nome       nslookup nome       Resolve-DnsName nome",
        "Ver rotas           route print         Get-NetRoute",
        "Limpar cache DNS    ipconfig /flushdns  Clear-DnsClientCache",
      ].join("\n"),
    },
    pontosAtencao: [
      "Muitos comandos de alteração (netsh, Set-NetIPAddress) exigem consola como administrador.",
      "Um ping sem resposta pode ser só a firewall a bloquear ICMP, não uma falha de rede.",
      "O perfil de rede (público/privado) muda as regras da firewall: em \"público\" a partilha fica bloqueada.",
      "Permissões efetivas de uma partilha = a mais restritiva entre partilha e NTFS.",
    ],
    resumoFinal: [
      "ipconfig, ping, nslookup, tracert e route são a base do CMD.",
      "O PowerShell dá o mesmo e mais (Test-NetConnection, Get-NetIPConfiguration).",
      "Firewall, partilhas e serviços completam a administração de rede no Windows.",
    ],
  },
  11: {
    exemplo: {
      titulo: "\"A Internet não funciona\" em 6 passos",
      cenario: "Um utilizador liga para o suporte. Segue o método por camadas, de baixo para cima.",
      passos: [
        "Física: cabo ligado e luz na porta? Wi-Fi associado?",
        "Endereçamento: ipconfig mostra IP válido (não 169.254.x.x)?",
        "Gateway: ping ao gateway responde?",
        "Internet por IP: ping 8.8.8.8 responde?",
        "DNS: nslookup de um nome funciona?",
        "Aplicação: o site abre noutro browser ou noutro PC?",
      ],
      conclusao: "Pára no primeiro passo que falha: é aí que está o problema. Regista sintoma, causa e solução.",
    },
    diagrama: {
      titulo: "Árvore de decisão",
      texto: [
        "Há ligação física? ── não ──► cabo, porta, Wi-Fi",
        "   │ sim",
        "IP válido?  ── não ──► DHCP / configuração",
        "   │ sim",
        "Ping gateway? ── não ──► gateway, máscara, VLAN",
        "   │ sim",
        "Ping 8.8.8.8? ── não ──► router, NAT, operador",
        "   │ sim",
        "Nome resolve? ── não ──► DNS",
        "   │ sim",
        "Problema na aplicação ou no servidor",
      ].join("\n"),
    },
    pontosAtencao: [
      "Muda uma coisa de cada vez e testa; senão não sabes o que resolveu.",
      "Pergunta sempre \"afeta só este utilizador ou todos?\": isola o problema logo de início.",
      "\"Funcionava ontem\" → pergunta o que mudou (atualização, cabo, palavra-passe Wi-Fi).",
      "Reiniciar pode resolver, mas não explica a causa: regista na mesma.",
    ],
    resumoFinal: [
      "Método por camadas: físico → IP → gateway → Internet → DNS → aplicação.",
      "Isolar, testar uma coisa de cada vez, documentar.",
    ],
  },
  12: {
    exemplo: {
      titulo: "Proteger a rede de um pequeno escritório",
      cenario: "10 colaboradores, um servidor de ficheiros, Wi-Fi para visitas e teletrabalho.",
      passos: [
        "Segmentar: VLAN de colaboradores, VLAN de servidores e VLAN de visitas (só Internet).",
        "Firewall/ACL: visitas não chegam às outras VLANs; colaboradores só chegam ao servidor nas portas necessárias.",
        "Teletrabalho por VPN, com autenticação multifator.",
        "Wi-Fi com WPA3 (ou WPA2-AES) e palavra-passe diferente para visitas.",
        "Atualizar firmware do router e dos switches; trocar palavras-passe de fábrica.",
        "Ativar registos (logs) e revê-los com regularidade.",
      ],
      conclusao: "Várias camadas de defesa: se uma falhar, as outras continuam a proteger.",
    },
    diagrama: {
      titulo: "Defesa em profundidade",
      texto: [
        "┌ Políticas e formação dos utilizadores ─────────────┐",
        "│ ┌ Firewall de perímetro / VPN ───────────────────┐ │",
        "│ │ ┌ Segmentação: VLANs + ACL ────────────────┐   │ │",
        "│ │ │ ┌ Autenticação forte + menor privilégio ┐│   │ │",
        "│ │ │ │   DADOS  (encriptação, backups)       ││   │ │",
        "│ │ │ └───────────────────────────────────────┘│   │ │",
        "│ │ └──────────────────────────────────────────┘   │ │",
        "│ └────────────────────────────────────────────────┘ │",
        "└────────────────────────────────────────────────────┘",
      ].join("\n"),
    },
    pontosAtencao: [
      "As ACL leem-se de cima para baixo e param na primeira regra que coincide; no fim há um \"negar tudo\" implícito.",
      "Uma VPN protege o caminho, não o dispositivo: um PC infetado continua infetado dentro da VPN.",
      "Palavras-passe de fábrica em routers e switches são uma das falhas mais exploradas.",
      "Segurança que ninguém monitoriza é só metade da segurança.",
    ],
    resumoFinal: [
      "CIA: confidencialidade, integridade, disponibilidade.",
      "Firewall, ACL, VPN, segmentação e autenticação forte, em camadas.",
      "Menor privilégio e monitorização contínua.",
    ],
  },
  13: {
    exemplo: {
      titulo: "Desenhar a rede de uma empresa com 3 pisos",
      cenario: "150 utilizadores em 3 pisos, uma sala de servidores e necessidade de alta disponibilidade.",
      passos: [
        "Access: um ou mais switches por piso, onde ligam PCs, telefones e APs.",
        "Distribution: dois switches de camada 3 que agregam os pisos e fazem routing entre VLANs.",
        "Core: ligação rápida e redundante entre distribuição, servidores e saída para a Internet.",
        "Servidores: Active Directory (com DNS integrado) e DHCP, pelo menos dois de cada para redundância.",
        "GPO para aplicar configurações (mapear unidades, políticas de segurança) a todos os PCs.",
      ],
      conclusao: "O desenho hierárquico torna a rede previsível: cada camada tem uma função e cresce sem refazer tudo.",
    },
    diagrama: {
      titulo: "Modelo hierárquico",
      texto: [
        "              [CORE-1]════[CORE-2]",
        "               ║     ╲  ╱     ║",
        "           [DIST-1]════[DIST-2]",
        "           ╱    │    ╲   │    ╲",
        "      [ACC-P1] [ACC-P2] [ACC-P3]",
        "       PCs/AP   PCs/AP   PCs/AP",
        "",
        "Ligações duplas = sem ponto único de falha",
      ].join("\n"),
    },
    pontosAtencao: [
      "Em redes pequenas, Core e Distribution podem estar no mesmo equipamento (\"collapsed core\").",
      "Num domínio, os PCs devem usar o DNS do AD, não o do operador; senão não encontram o domínio.",
      "Um único servidor DHCP ou DNS é um ponto único de falha.",
      "As GPO aplicam-se por ordem (local, site, domínio, OU); a última ganha em caso de conflito.",
    ],
    resumoFinal: [
      "Access (utilizadores) → Distribution (políticas, inter-VLAN) → Core (velocidade).",
      "AD, DNS, DHCP e GPO são os serviços centrais de uma rede Windows.",
      "Redundância em todas as camadas para alta disponibilidade.",
    ],
  },
  14: {
    exemplo: {
      titulo: "Montar um laboratório de rede no VirtualBox",
      cenario: "Queres um servidor Windows e um cliente a falar entre si, e o servidor com acesso à Internet.",
      passos: [
        "Criar duas VMs: SRV (Windows Server) e CLI (Windows 10/11).",
        "Em ambas, adaptador 1 em \"Rede interna\" com o nome LAB: falam só entre si.",
        "No SRV, adaptador 2 em NAT: dá-lhe Internet sem o expor à rede de casa.",
        "Configurar IPs fixos na rede LAB, por exemplo 10.10.10.1/24 (SRV) e 10.10.10.10/24 (CLI).",
        "Testar com ping entre as VMs; tirar um snapshot antes de cada experiência.",
      ],
      conclusao: "Escolher o modo de rede certo de cada adaptador define quem a VM consegue ver.",
    },
    diagrama: {
      titulo: "Modos de rede no VirtualBox",
      texto: [
        "Modo          Internet  Rede física  Anfitrião  Outras VMs",
        "NAT             sim       não          não*       não",
        "Bridge          sim       sim          sim        sim",
        "Host-only       não       não          sim        sim (host-only)",
        "Rede interna    não       não          não        sim (mesmo nome)",
        "",
        "* acessível só com reencaminhamento de portas",
      ].join("\n"),
    },
    pontosAtencao: [
      "Em Bridge, a VM aparece na rede real: cuidado em redes de trabalho (DHCP, conflitos de IP).",
      "VMs clonadas podem ficar com o mesmo MAC ou o mesmo SID: gerar novos ao clonar.",
      "Um servidor DHCP de laboratório em Bridge pode distribuir IPs à rede de casa inteira.",
      "Snapshots não são backups: dependem do disco original.",
    ],
    resumoFinal: [
      "VM = computador virtual a correr dentro de outro.",
      "NAT, Bridge, Host-only e Rede interna mudam quem a VM vê.",
      "Laboratórios virtuais permitem testar sem risco para a rede real.",
    ],
  },
  15: {
    exemplo: {
      titulo: "Ver um ping no Wireshark",
      cenario: "Queres confirmar com os teus olhos o que acontece num ping ao gateway.",
      passos: [
        "Abrir o Wireshark e começar a captura na interface ativa.",
        "Limpar a cache ARP (arp -d, como administrador) e fazer ping ao gateway.",
        "Aplicar o filtro arp or icmp.",
        "Ver o pedido ARP em broadcast (\"quem tem o IP do gateway?\") e a resposta com o MAC.",
        "Ver os pares Echo request / Echo reply do ICMP e expandir as camadas de cada trama.",
      ],
      conclusao: "A captura mostra o encapsulamento real: trama Ethernet → pacote IP → mensagem ICMP.",
    },
    diagrama: {
      titulo: "Filtros de visualização úteis",
      texto: [
        "ip.addr == 192.168.1.20     tráfego de/para um IP",
        "dns                         só DNS",
        "arp or icmp                 ARP e ping",
        "tcp.port == 443             HTTPS",
        "tcp.flags.syn == 1          inícios de ligação TCP",
        "!(arp or dns)               esconder ruído",
      ].join("\n"),
    },
    pontosAtencao: [
      "Filtros de captura (antes de capturar) e de visualização (depois) têm sintaxes diferentes.",
      "Capturar tráfego numa rede que não é tua sem autorização pode ser ilegal.",
      "Em HTTPS vês quem fala com quem, mas não o conteúdo (vai cifrado).",
      "Sem linha de base não sabes o que é \"normal\" e o que é anormal.",
    ],
    resumoFinal: [
      "Wireshark captura e mostra cada trama, camada a camada.",
      "Filtros de visualização separam o que interessa.",
      "netstat mostra ligações e portas do próprio PC.",
    ],
  },
  16: {
    exemplo: {
      titulo: "Plano de endereçamento do projeto",
      cenario: "Empresa fictícia com Direção (10 PCs), Comercial (40), Técnicos (25), Servidores (6) e Wi-Fi de visitas.",
      passos: [
        "Uma VLAN por departamento: 10 Direção, 20 Comercial, 30 Técnicos, 40 Servidores, 99 Visitas.",
        "Sub-redes com margem: Comercial /26 (62 hosts), Técnicos /26, Direção /27 (30), Servidores /28 (14).",
        "Gateway sempre no primeiro host de cada sub-rede, para ser fácil de lembrar.",
        "Servidores com IP fixo; os restantes por DHCP, com reservas para impressoras.",
        "Documentar tudo numa tabela: VLAN, sub-rede, gateway, intervalo DHCP, finalidade.",
      ],
      conclusao: "Um bom plano de endereçamento é previsível, tem margem para crescer e está documentado.",
    },
    diagrama: {
      titulo: "Fases do projeto",
      texto: [
        "1 Levantamento ──► 2 Desenho ──► 3 Endereçamento ──► 4 Configuração",
        "   requisitos       topologia     VLANs e IPs         Packet Tracer/VMs",
        "                                                          │",
        "6 Apresentação ◄── 5 Documentação e testes ◄──────────────┘",
      ].join("\n"),
    },
    pontosAtencao: [
      "Começa pelos requisitos, não pelos equipamentos.",
      "Deixa margem de crescimento em cada sub-rede.",
      "Testa cada requisito e regista o resultado: é a prova de que a rede faz o que prometeste.",
      "A documentação vale tanto como a configuração: sem ela, ninguém consegue manter a rede.",
    ],
    resumoFinal: [
      "Levantamento → desenho → endereçamento → configuração → testes → documentação.",
      "O projeto junta todos os módulos e fica como portefólio.",
    ],
  },
};
