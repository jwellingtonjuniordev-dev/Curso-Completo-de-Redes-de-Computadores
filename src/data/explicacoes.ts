// Explicações claras de cada módulo.
// Regra editorial: nada aqui pode responder diretamente a perguntas de avaliações ainda pendentes
// (3.2 Modelo TCP/IP e 3.5 IPv4). Os factos dessas avaliações entram depois da correção.

export interface PontoChave {
  termo: string;
  explicacao: string;
}

export interface Explicacao {
  resumo: string;
  porqueImporta: string;
  analogia: string;
  pontosChave: PontoChave[];
  fluxos?: string[];
}

export const explicacoes: Record<number, Explicacao> = {
  1: {
    resumo:
      "Uma rede de computadores é um conjunto de dispositivos ligados entre si para partilhar informação e recursos: ficheiros, impressoras, acesso à Internet. Este módulo dá-te o vocabulário base que vais usar em todo o curso.",
    porqueImporta:
      "Sem estes conceitos não consegues descrever um problema nem perceber uma documentação técnica. São a língua comum de qualquer técnico de redes.",
    analogia:
      "Uma rede é como um sistema de estradas: os dispositivos são as casas, os cabos e o Wi-Fi são as estradas, e as regras de trânsito são os protocolos.",
    pontosChave: [
      { termo: "PAN", explicacao: "Rede pessoal, de poucos metros: telemóvel ligado aos auscultadores por Bluetooth." },
      { termo: "LAN", explicacao: "Rede local: uma casa, um escritório, um edifício. Rápida e gerida por quem a usa." },
      { termo: "MAN", explicacao: "Rede metropolitana: liga vários edifícios dentro de uma cidade." },
      { termo: "WAN", explicacao: "Rede alargada: liga cidades e países. A Internet é a maior WAN que existe." },
      { termo: "Internet vs. intranet", explicacao: "A Internet é pública e global; a intranet é uma rede interna e privada de uma organização, com serviços só para quem lá trabalha." },
      { termo: "Cliente-servidor", explicacao: "Um servidor central fornece serviços e os clientes pedem-nos. Mais controlo e segurança; é o modelo das empresas." },
      { termo: "Peer-to-peer", explicacao: "Todos os computadores são iguais e partilham entre si, sem servidor central. Simples, mas difícil de gerir em grande escala." },
    ],
    fluxos: ["tipos-rede"],
  },
  2: {
    resumo:
      "Aqui conheces o hardware que constrói uma rede e os meios por onde os dados viajam: cabos de cobre, fibra ótica e ondas de rádio. Cada equipamento tem uma função própria.",
    porqueImporta:
      "Muitos problemas de rede são físicos: um cabo mal cravado, uma porta em half-duplex, um access point mal colocado. Saber o que cada peça faz é o primeiro passo do diagnóstico.",
    analogia:
      "O switch é o carteiro do prédio (entrega dentro do edifício), o router é a estação de correios (envia para outras cidades) e o modem é a ponte entre a tua rua e a rede do operador.",
    pontosChave: [
      { termo: "Placa de rede (NIC)", explicacao: "Liga o dispositivo à rede. Tem um endereço MAC gravado de fábrica." },
      { termo: "Switch", explicacao: "Liga dispositivos da mesma rede local e entrega cada trama apenas à porta certa, usando os endereços MAC." },
      { termo: "Router", explicacao: "Liga redes diferentes e escolhe o caminho para os dados chegarem a outra rede." },
      { termo: "Access point", explicacao: "Liga dispositivos sem fios à rede com cabo." },
      { termo: "Firewall", explicacao: "Filtra o tráfego segundo regras: deixa passar o que é permitido e bloqueia o resto." },
      { termo: "UTP e fibra", explicacao: "UTP é cobre entrançado (barato, até 100 m). Fibra usa luz: maiores distâncias e imune a interferências elétricas." },
      { termo: "Full-duplex", explicacao: "Envia e recebe ao mesmo tempo. Half-duplex só faz uma coisa de cada vez. A autonegociação acerta isto entre os dois lados." },
      { termo: "Endereço MAC", explicacao: "Identificador de 48 bits da placa de rede, escrito em hexadecimal (ex.: 00-1A-2B-3C-4D-5E). Serve dentro da rede local." },
    ],
    fluxos: ["equipamentos"],
  },
  3: {
    resumo:
      "Os modelos OSI e TCP/IP dividem a comunicação em camadas. Cada camada tem uma tarefa e fala com a camada equivalente do outro lado. Quando envias dados, cada camada acrescenta a sua informação (encapsulamento); quem recebe retira-a pela ordem inversa (desencapsulamento).",
    porqueImporta:
      "As camadas são o mapa do diagnóstico: \"o problema é físico, de endereçamento ou da aplicação?\". Também são a linguagem de toda a documentação de redes.",
    analogia:
      "Enviar dados é como mandar uma encomenda: pões o objeto numa caixa, a caixa num envelope com morada, o envelope num camião. Quem recebe abre tudo pela ordem inversa.",
    pontosChave: [
      { termo: "Modelo OSI", explicacao: "Modelo de referência com 7 camadas: Física, Ligação de dados, Rede, Transporte, Sessão, Apresentação e Aplicação. Ajuda a pensar e a ensinar." },
      { termo: "Modelo TCP/IP", explicacao: "O modelo prático em que a Internet funciona. Agrupa algumas camadas do OSI. Revê a Aula 3.2 e compara os dois modelos lado a lado." },
      { termo: "Encapsulamento", explicacao: "Ao descer as camadas, cada uma junta um cabeçalho com a informação de que precisa (portas, endereços IP, endereços MAC)." },
      { termo: "PDU", explicacao: "Nome da unidade de dados em cada camada: segmento (Transporte, TCP), pacote (Rede), trama (Ligação de dados), bits (Física)." },
      { termo: "Segmento", explicacao: "A PDU da camada de Transporte com TCP. Foi o ponto a rever da avaliação 3.3: não confundir com pacote." },
      { termo: "Comunicação entre camadas pares", explicacao: "A camada de Rede de quem envia \"fala\" com a camada de Rede de quem recebe, através dos cabeçalhos." },
    ],
    fluxos: ["osi", "encapsulamento"],
  },
  4: {
    resumo:
      "O endereço IP diz onde está um dispositivo e em que rede se encontra. Neste módulo aprendes a ler e configurar endereços IPv4, e os serviços que os acompanham: gateway, DNS e DHCP.",
    porqueImporta:
      "\"Tenho rede mas não tenho Internet\" quase sempre se resolve olhando para o IP, a máscara, o gateway e o DNS. É o pão nosso de cada dia no suporte técnico.",
    analogia:
      "O IP é a morada completa: a parte de rede é a rua e a parte de host é o número da porta. A máscara diz onde acaba o nome da rua.",
    pontosChave: [
      { termo: "Octeto", explicacao: "Grupo de 8 bits do endereço, escrito em decimal de 0 a 255 e separado por pontos." },
      { termo: "Máscara", explicacao: "Indica que parte do endereço é rede e que parte é host. Os bits a 1 marcam a rede." },
      { termo: "Gateway predefinido", explicacao: "O router para onde o PC envia tudo o que não é da sua rede local." },
      { termo: "DNS", explicacao: "Traduz nomes (www.exemplo.pt) em endereços IP. Sem DNS, a Internet \"não funciona\" mesmo com ligação." },
      { termo: "DHCP", explicacao: "Atribui automaticamente IP, máscara, gateway e DNS aos dispositivos, em 4 passos: Discover, Offer, Request, Acknowledge." },
      { termo: "Privados vs. públicos", explicacao: "Os privados (10.x, 172.16–31.x, 192.168.x) usam-se dentro das redes locais; os públicos são únicos na Internet." },
      { termo: "APIPA (169.254.x.x)", explicacao: "Endereço que o Windows dá a si próprio quando não encontra servidor DHCP. Sinal claro de problema." },
      { termo: "Loopback (127.0.0.1)", explicacao: "O próprio computador. Serve para testar a pilha TCP/IP local." },
    ],
    fluxos: ["local-remoto", "dhcp"],
  },
  5: {
    resumo:
      "Subnetting é dividir uma rede em redes mais pequenas, \"emprestando\" bits da parte de host para a parte de rede. Aprendes a calcular rede, broadcast e intervalo de hosts de qualquer sub-rede.",
    porqueImporta:
      "Redes divididas têm menos tráfego de broadcast, ficam mais organizadas (uma sub-rede por departamento) e mais seguras. É também matéria obrigatória em qualquer certificação.",
    analogia:
      "Dividir uma rede é como dividir um andar de escritórios em salas: o andar é o mesmo, mas cada sala tem a sua porta e as suas pessoas.",
    pontosChave: [
      { termo: "Pesos binários", explicacao: "Cada bit de um octeto vale 128, 64, 32, 16, 8, 4, 2, 1. Somas os pesos dos bits a 1." },
      { termo: "CIDR", explicacao: "Forma curta de escrever a máscara: /n significa n bits a 1." },
      { termo: "Endereço de rede", explicacao: "Todos os bits de host a 0. Identifica a rede e não se atribui a dispositivos." },
      { termo: "Broadcast", explicacao: "Todos os bits de host a 1. Chega a todos os dispositivos da rede." },
      { termo: "Fórmula de hosts", explicacao: "2^n − 2, em que n é o número de bits de host. Tiram-se 2 por causa da rede e do broadcast." },
      { termo: "Operação AND", explicacao: "IP AND máscara, bit a bit, dá o endereço de rede. 1 AND 1 = 1; todos os outros casos dão 0." },
    ],
    fluxos: ["sub-rede", "local-remoto"],
  },
  6: {
    resumo:
      "O switch aprende onde está cada dispositivo e entrega as tramas só à porta certa. As VLANs dividem um switch físico em várias redes lógicas separadas.",
    porqueImporta:
      "Em qualquer empresa, separar voz, dados, convidados e servidores em VLANs é o básico da organização e da segurança da rede.",
    analogia:
      "Um switch com VLANs é um prédio com vários condomínios: partilham as escadas, mas cada condomínio só ouve os seus avisos.",
    pontosChave: [
      { termo: "Tabela MAC", explicacao: "Lista de \"este MAC está nesta porta\", que o switch constrói ao ler o MAC de origem das tramas." },
      { termo: "Domínio de colisão", explicacao: "Zona onde duas transmissões podem chocar. Cada porta de switch é um domínio próprio." },
      { termo: "Domínio de broadcast", explicacao: "Zona alcançada por um broadcast. Os routers e as VLANs separam-nos." },
      { termo: "Porta access", explicacao: "Pertence a uma só VLAN; é onde ligas um PC." },
      { termo: "Porta trunk", explicacao: "Transporta várias VLANs entre switches, marcando cada trama com a sua etiqueta 802.1Q." },
      { termo: "Inter-VLAN", explicacao: "Para VLANs diferentes comunicarem é preciso um router ou um switch de camada 3." },
    ],
    fluxos: ["switch-mac"],
  },
  7: {
    resumo:
      "O routing é o trabalho de levar pacotes de uma rede para outra. Os routers consultam a tabela de encaminhamento e escolhem o próximo salto. O NAT permite que muitos dispositivos privados partilhem um IP público.",
    porqueImporta:
      "Sempre que sais da tua rede local, há um router a decidir o caminho. Perceber a tabela de rotas explica porque é que algo chega ou não chega ao destino.",
    analogia:
      "O router é um posto de correios com um mapa: olha para o código postal do destino e decide para que posto seguinte enviar a carta.",
    pontosChave: [
      { termo: "Tabela de encaminhamento", explicacao: "Lista de redes conhecidas e por onde se chega a cada uma." },
      { termo: "Rota estática", explicacao: "Configurada à mão. Simples e previsível, mas não se adapta a falhas." },
      { termo: "Routing dinâmico", explicacao: "Os routers trocam informação (OSPF, RIP) e ajustam as rotas sozinhos." },
      { termo: "Rota predefinida (0.0.0.0/0)", explicacao: "\"Tudo o que não conheço vai por aqui.\" É o gateway dos routers." },
      { termo: "NAT e PAT", explicacao: "Trocam o IP privado pelo público à saída. O PAT usa portas para que muitos dispositivos partilhem um só IP." },
    ],
    fluxos: ["routing-nat"],
  },
  8: {
    resumo:
      "Os protocolos de transporte e de aplicação são o que o utilizador realmente usa: navegar, enviar email, transferir ficheiros, aceder remotamente. Cada serviço tem as suas portas e o seu comportamento.",
    porqueImporta:
      "Saber que porta e que protocolo cada serviço usa é essencial para configurar firewalls e para ler uma captura de tráfego.",
    analogia:
      "O IP leva-te ao prédio certo; a porta leva-te ao apartamento certo (porta 443 = web segura, 53 = DNS, 22 = SSH).",
    pontosChave: [
      { termo: "Portas", explicacao: "Números que identificam o serviço num dispositivo: 80 HTTP, 443 HTTPS, 53 DNS, 22 SSH, 25 SMTP, 3389 RDP." },
      { termo: "HTTP/HTTPS", explicacao: "Protocolo da web. O HTTPS cifra a ligação com TLS." },
      { termo: "SSH", explicacao: "Acesso remoto seguro por linha de comandos. Substitui o Telnet, que não cifra nada." },
      { termo: "Email", explicacao: "SMTP envia; POP3 descarrega e (normalmente) apaga do servidor; IMAP sincroniza e mantém no servidor." },
      { termo: "ICMP", explicacao: "Mensagens de controlo e erro. É o que o ping e o tracert usam." },
      { termo: "ARP", explicacao: "Descobre o MAC a partir de um IP na rede local." },
    ],
    fluxos: ["dns", "dhcp"],
  },
  9: {
    resumo:
      "As redes sem fios usam ondas de rádio segundo as normas 802.11. Aprendes as bandas, os canais, a segurança (WPA2/WPA3) e como diagnosticar uma rede Wi-Fi lenta.",
    porqueImporta:
      "Hoje a maioria dos utilizadores liga-se por Wi-Fi. Interferência, canais sobrepostos e más configurações de segurança são queixas diárias.",
    analogia:
      "Os canais são faixas de uma autoestrada: se todos usarem a mesma faixa, há trânsito; se os canais se sobrepõem, há acidentes.",
    pontosChave: [
      { termo: "2,4 GHz", explicacao: "Maior alcance, atravessa melhor paredes, mas é mais lento e congestionado. Só 1, 6 e 11 não se sobrepõem." },
      { termo: "5 e 6 GHz", explicacao: "Mais canais e velocidade, menos alcance." },
      { termo: "SSID", explicacao: "O nome da rede Wi-Fi." },
      { termo: "WPA2 e WPA3", explicacao: "Protocolos de segurança. WPA3 é o mais recente e resiste melhor a ataques à palavra-passe." },
      { termo: "Roaming", explicacao: "Passar de um access point para outro sem perder a ligação." },
    ],
    fluxos: ["wifi"],
  },
  10: {
    resumo:
      "O Windows tem tudo o que precisas para configurar e diagnosticar a rede: a linha de comandos (CMD), o PowerShell, a firewall, as partilhas e os serviços.",
    porqueImporta:
      "No suporte técnico, a maior parte do trabalho é feita num PC Windows. Dominar estes comandos poupa horas de cliques.",
    analogia:
      "O CMD e o PowerShell são o painel de instrumentos do carro: em segundos vês velocidade, combustível e avisos.",
    pontosChave: [
      { termo: "ipconfig /all", explicacao: "Mostra a configuração IP completa. /release e /renew pedem novo IP por DHCP; /flushdns limpa a cache DNS." },
      { termo: "Get-NetIPConfiguration", explicacao: "Resumo em PowerShell de IP, gateway e DNS por adaptador." },
      { termo: "Test-NetConnection", explicacao: "Testa ligação a um host e, com -Port, se uma porta responde." },
      { termo: "Firewall do Windows", explicacao: "Regras de entrada e saída por programa, porta e perfil de rede (domínio, privado, público)." },
      { termo: "Partilhas", explicacao: "Pastas disponibilizadas na rede, com permissões de partilha e NTFS." },
    ],
    fluxos: ["comandos"],
  },
  11: {
    resumo:
      "Resolver problemas de rede exige método: começar pela camada física e subir, testando uma coisa de cada vez, e registar o que se fez.",
    porqueImporta:
      "Sem método, mudas várias coisas ao mesmo tempo e não sabes o que resolveu (ou o que estragou). O método por camadas é rápido e defensável.",
    analogia:
      "É como um médico: primeiro os sinais vitais (há luz na porta?), depois análises mais específicas (IP, gateway, DNS).",
    pontosChave: [
      { termo: "De baixo para cima", explicacao: "Cabo e luzes → IP válido → gateway → Internet por IP → nomes (DNS) → aplicação." },
      { termo: "Isolar o problema", explicacao: "Afeta um utilizador ou todos? Um site ou todos? A resposta indica a camada." },
      { termo: "Uma alteração de cada vez", explicacao: "Muda, testa, regista. Se não resolveu, volta atrás." },
      { termo: "Documentar", explicacao: "Sintoma, causa, solução. A próxima vez será mais rápida." },
    ],
    fluxos: ["diagnostico"],
  },
  12: {
    resumo:
      "Segurança de redes é proteger a confidencialidade, a integridade e a disponibilidade da informação, com camadas de defesa: firewalls, ACL, VPN, segmentação e autenticação forte.",
    porqueImporta:
      "Um único equipamento mal configurado pode abrir a porta a toda a rede. A segurança é responsabilidade de quem configura.",
    analogia:
      "Defesa em profundidade é um castelo: muralha, fosso, portão e guardas. Se uma camada falha, as outras continuam a proteger.",
    pontosChave: [
      { termo: "CIA", explicacao: "Confidencialidade (só quem pode vê), Integridade (não é alterado), Disponibilidade (está acessível quando é preciso)." },
      { termo: "ACL", explicacao: "Listas de regras num router ou switch que permitem ou negam tráfego." },
      { termo: "VPN", explicacao: "Túnel cifrado sobre uma rede pública, para ligar utilizadores ou sedes com segurança." },
      { termo: "Segmentação", explicacao: "Separar a rede em zonas (VLANs, sub-redes) para limitar o alcance de um ataque." },
      { termo: "Menor privilégio", explicacao: "Cada utilizador e serviço só tem o acesso de que precisa." },
    ],
    fluxos: ["acl"],
  },
  13: {
    resumo:
      "As redes empresariais seguem um desenho hierárquico (Core, Distribution, Access) e apoiam-se em serviços centrais: Active Directory, DNS, DHCP e políticas de grupo.",
    porqueImporta:
      "É assim que estão organizadas as redes onde vais trabalhar. Perceber o desenho ajuda a localizar problemas e a planear crescimento.",
    analogia:
      "Core é a autoestrada principal, Distribution são as estradas nacionais e Access são as ruas onde estão as casas (os utilizadores).",
    pontosChave: [
      { termo: "Access", explicacao: "Onde se ligam os utilizadores e dispositivos finais." },
      { termo: "Distribution", explicacao: "Agrega a camada de acesso, aplica políticas e faz routing entre VLANs." },
      { termo: "Core", explicacao: "Espinha dorsal de alta velocidade; deve ser simples e redundante." },
      { termo: "Active Directory", explicacao: "Diretório central de utilizadores, computadores e permissões num domínio Windows." },
      { termo: "GPO", explicacao: "Políticas de grupo que aplicam configurações a muitos PCs e utilizadores de uma vez." },
    ],
    fluxos: ["hierarquia"],
  },
  14: {
    resumo:
      "A virtualização permite correr vários computadores (máquinas virtuais) num só. É a forma mais segura e barata de montar laboratórios de rede.",
    porqueImporta:
      "Podes testar configurações, servidores e ataques num ambiente fechado, sem tocar na rede real.",
    analogia:
      "Uma VM é um apartamento dentro de um prédio: tem a sua porta e as suas regras, mas partilha a estrutura do edifício.",
    pontosChave: [
      { termo: "NAT", explicacao: "A VM sai para a Internet através do anfitrião, mas não é visível na rede física." },
      { termo: "Bridge", explicacao: "A VM aparece na rede física como mais um dispositivo, com IP próprio." },
      { termo: "Host-only", explicacao: "A VM só fala com o anfitrião (e com outras VMs host-only)." },
      { termo: "Internal Network", explicacao: "As VMs falam só entre si, isoladas do anfitrião e da rede física." },
    ],
    fluxos: ["vm-rede"],
  },
  15: {
    resumo:
      "Monitorizar é observar a rede para perceber o que lá passa. O Wireshark mostra cada trama capturada, camada a camada.",
    porqueImporta:
      "Quando os comandos simples não chegam, a captura de tráfego mostra a verdade: quem fala com quem, que erros acontecem e onde.",
    analogia:
      "O Wireshark é um raio-X da rede: vês por dentro de cada \"encomenda\" sem a abrir.",
    pontosChave: [
      { termo: "Captura", explicacao: "Gravar o tráfego de uma interface durante um período." },
      { termo: "Filtros de visualização", explicacao: "Mostram só o que interessa, por exemplo dns, arp, icmp ou ip.addr == 10.0.0.5." },
      { termo: "netstat", explicacao: "Lista as ligações e as portas abertas no próprio PC." },
      { termo: "Linha de base", explicacao: "Saber como a rede se comporta quando está bem, para reconhecer o que é anormal." },
    ],
    fluxos: ["wireshark-ping", "encapsulamento"],
  },
  16: {
    resumo:
      "O projeto final junta tudo: desenhar, endereçar, configurar, proteger e documentar uma rede empresarial completa, e apresentá-la.",
    porqueImporta:
      "É a prova de que sabes aplicar o que aprendeste e fica como portefólio para mostrar a empregadores.",
    analogia:
      "É a obra completa do arquiteto: planta, materiais, construção e entrega das chaves com manual.",
    pontosChave: [
      { termo: "Levantamento", explicacao: "Quantos utilizadores, departamentos, serviços e requisitos de segurança." },
      { termo: "Plano de endereçamento", explicacao: "Sub-redes e VLANs por departamento, com espaço para crescer." },
      { termo: "Implementação", explicacao: "Configuração em laboratório (Packet Tracer ou VMs) e testes." },
      { termo: "Documentação", explicacao: "Diagramas, tabelas de IP, configurações e procedimentos." },
    ],
    fluxos: ["projeto"],
  },
};
