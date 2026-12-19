# MÓDULO 3 — AULA 3.5 · IPv4, máscaras e sub-redes

> **Versão revista (19/12/2026).** Mais exemplos resolvidos passo a passo, analogias, diagramas, pontos de atenção, autoverificação e correção comentada da avaliação. A matéria é a mesma da versão original.

## 1. Identificação
Módulo 3 (Modelos OSI, TCP/IP e protocolos) · Aula 3.5 · IPv4, máscaras e sub-redes.
Esta aula faz a ponte entre o Módulo 3 e os Módulos 4 e 5: aqui ficam as bases; o cálculo aprofundado de sub-redes (subnetting) vem no Módulo 5.

**Tempo estimado:** 60 a 90 minutos (teoria 30 min · exemplos 20 min · laboratório 20 min · exercícios 15 min).
**Pré-requisitos:** Aula 3.3 (encapsulamento e PDU) e saber o que fazem o switch e o router (Módulo 2).

## 2. Objetivos de aprendizagem
No fim desta aula deves conseguir:
- Situar o IPv4 na camada de rede e saber que a sua PDU é o **pacote**.
- Descrever a estrutura de um endereço IPv4 (32 bits, 4 octetos).
- Converter um octeto entre decimal e binário.
- Explicar para que serve a máscara e distinguir porção de rede e porção de host.
- Ler a notação CIDR (/8, /16, /24).
- Calcular, numa rede /8, /16 ou /24, o endereço de rede, o broadcast e o intervalo de hosts.
- Explicar como um PC decide se entrega um pacote diretamente ou o envia ao gateway.

### Mapa da aula
```
 Endereço IPv4 (32 bits)
        │
        ├── Máscara ──► separa REDE │ HOST
        │                     │
        │                     ├── Endereço de rede (host a 0)
        │                     ├── Broadcast       (host a 1)
        │                     └── Hosts utilizáveis = 2^n − 2
        │
        └── Decisão do PC: destino na minha rede?
                 ├── Sim ──► entrega direta (ARP + switch)
                 └── Não ──► gateway predefinido (router)
```

## 3. Explicação teórica

### 3.1 Onde estamos no modelo
Na Aula 3.3 viste o encapsulamento. Relembro, porque foi o teu erro na avaliação dessa aula:

```
 Camada OSI           PDU                    Endereço usado
 ─────────────────    ─────────────────────  ───────────────────
 4 Transporte         segmento (TCP)         porta (ex.: 443)
                      datagrama (UDP)
 3 Rede               PACOTE  ◄── IPv4 vive aqui   endereço IP
 2 Ligação de dados   trama                  endereço MAC
 1 Física             bits                   —
```

O endereço MAC identifica a placa **dentro da rede local**. O endereço IP identifica o dispositivo **e a rede onde ele está**, e é isso que permite chegar a redes diferentes.

> **Analogia:** o MAC é o nome da pessoa (serve para a chamar dentro de casa); o IP é a morada completa (serve para lhe enviar uma carta de qualquer parte do mundo).

### 3.2 Estrutura de um endereço IPv4
Um endereço IPv4 tem **32 bits**, divididos em **4 octetos** (grupos de 8 bits). Para ser legível, escrevemos cada octeto em decimal, separado por pontos: notação decimal pontuada.

```
     192   .   168   .   100   .   152          ← decimal (o que lês)
  11000000 . 10101000 . 01100100 . 10011000     ← binário (o que o PC usa)
  └──8──┘    └──8──┘    └──8──┘    └──8──┘
  └──────────────── 32 bits ───────────────┘
```

Cada octeto vai de **0 a 255**, porque 8 bits dão 2^8 = 256 combinações (de 00000000 a 11111111).
Por isso, `192.168.1.300` **não é** um endereço válido: 300 não cabe em 8 bits.

### 3.3 Decimal ↔ binário (só o essencial)
Pesos dos 8 bits de um octeto (cada um é o dobro do da direita):
```
128  64  32  16   8   4   2   1
```

**Binário → decimal:** soma os pesos onde o bit está a 1.
```
 1   0   1   0   1   0   0   0
128     32       8              → 128 + 32 + 8 = 168
```

**Decimal → binário (método da subtração):** percorre os pesos da esquerda para a direita; se o peso cabe no que resta, escreve 1 e subtrai; se não cabe, escreve 0.

Exemplo resolvido: 152
```
 Peso   Cabe em?        Bit   Resta
 128    128 ≤ 152 sim    1    152 − 128 = 24
  64     64 ≤ 24  não    0    24
  32     32 ≤ 24  não    0    24
  16     16 ≤ 24  sim    1    24 − 16 = 8
   8      8 ≤ 8   sim    1    8 − 8 = 0
   4                     0
   2                     0
   1                     0
 Resultado: 10011000
```

O endereço de laboratório completo:
```
192 = 11000000  (128+64)
168 = 10101000  (128+32+8)
100 = 01100100  (64+32+4)
152 = 10011000  (128+16+8)
192.168.100.152 = 11000000.10101000.01100100.10011000
```

Valores que convém saber de cor (aparecem sempre nas máscaras):

| Binário | Decimal |
|---|---|
| 10000000 | 128 |
| 11000000 | 192 |
| 11100000 | 224 |
| 11110000 | 240 |
| 11111000 | 248 |
| 11111100 | 252 |
| 11111110 | 254 |
| 11111111 | 255 |

### 3.4 Porção de rede e porção de host
Todo o endereço IP tem duas partes:
- **Rede**: identifica a rede (igual para todos os dispositivos dessa rede).
- **Host**: identifica o dispositivo dentro dessa rede (único).

```
       192.168.100   .   152
     └─── REDE ───┘     └HOST┘        (com máscara /24)
     "a rua"            "o n.º da porta"
```

O endereço sozinho não diz onde está a fronteira. Quem diz é a **máscara**.

### 3.5 A máscara de rede
A máscara também tem 32 bits: uma sequência de **1s seguida de 0s**, sem misturas. Os 1s marcam a porção de rede; os 0s marcam a porção de host.
```
IP       11000000.10101000.01100100.10011000   192.168.100.152
Máscara  11111111.11111111.11111111.00000000   255.255.255.0
         └──────────── rede ──────────┘└host─┘
```
Leitura: os 3 primeiros octetos são rede, o último é host.

| Máscara | Binário (resumido) | CIDR | Bits de host | Endereços no total | Hosts utilizáveis |
|---|---|---|---|---|---|
| 255.0.0.0 | 8 uns | /8 | 24 | 16 777 216 | 16 777 214 |
| 255.255.0.0 | 16 uns | /16 | 16 | 65 536 | 65 534 |
| 255.255.255.0 | 24 uns | /24 | 8 | 256 | 254 |

**CIDR** (Classless Inter-Domain Routing) é a forma curta de escrever a máscara: o número depois da barra é a quantidade de bits a 1. `192.168.100.152/24` = IP 192.168.100.152 com máscara 255.255.255.0.

> **Regra prática:** bits de rede + bits de host = 32. Numa /24 há 24 de rede e 32 − 24 = **8 de host**.

### 3.6 Endereço de rede, broadcast e hosts
Em cada rede há **dois** endereços reservados:
- **Endereço de rede**: todos os bits de host a 0. Identifica a rede, não se atribui a nenhum PC.
- **Broadcast**: todos os bits de host a 1. Um pacote enviado para aqui chega a todos os dispositivos da rede.

O resto são os endereços utilizáveis para hosts. Fórmula: **2^n − 2**, onde n = bits de host.

```
 Rede 192.168.100.0/24  (256 endereços, de .0 a .255)

 .0     .1  .2  .3  ...  .152  ...  .253  .254    .255
 │      └──────────── 254 hosts utilizáveis ─┘     │
 REDE    (PCs, impressoras, gateway, servidores)   BROADCAST
 reservado                                         reservado
```

Para /24: 2^8 − 2 = 256 − 2 = **254**. Só se tiram **2**: o de rede e o de broadcast. O gateway, o DNS e as impressoras **ocupam** endereços desses 254, mas não são "reservados" pela fórmula.

#### Exemplo resolvido 1 — 192.168.100.152/24 (o laboratório)
1. Máscara /24 → os 3 primeiros octetos são rede, o último é host.
2. Rede: copio os 3 primeiros octetos e ponho o host a 0 → **192.168.100.0**
3. Broadcast: host todo a 1 (255) → **192.168.100.255**
4. Primeiro host: rede + 1 → **192.168.100.1**
5. Último host: broadcast − 1 → **192.168.100.254**
6. Hosts: 2^8 − 2 = **254**

O gateway 192.168.100.253 e o DNS 192.168.100.12 estão dentro do intervalo .1–.254, portanto na mesma rede que o PC. ✔

#### Exemplo resolvido 2 — 10.20.30.40/16
1. Máscara /16 → os 2 primeiros octetos são rede, os 2 últimos são host.
2. Rede: **10.20.0.0**
3. Broadcast: **10.20.255.255**
4. Primeiro host: **10.20.0.1** · Último host: **10.20.255.254**
5. Hosts: 2^16 − 2 = **65 534**

Repara: 10.20.30.**255** é um host perfeitamente válido nesta rede, porque o broadcast é 10.20.**255.255**. Só é broadcast quando **todos** os bits de host estão a 1.

#### Exemplo resolvido 3 — 172.16.5.9/8
1. Máscara /8 → só o 1.º octeto é rede.
2. Rede: **172.0.0.0** · Broadcast: **172.255.255.255**
3. Hosts: **172.0.0.1** a **172.255.255.254** (2^24 − 2 = 16 777 214)

> Este exemplo serve só para treinar o cálculo. Na prática, 172.16.x.x usa-se quase sempre com máscaras maiores (/16, /24...). Vais ver porquê no Módulo 4 (endereços privados).

### 3.7 Como o PC calcula a rede: a operação AND
O sistema faz um AND lógico bit a bit entre o IP e a máscara. Tabela do AND:

| A | B | A AND B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

> **Analogia:** a máscara é um **molde de recortar**. Onde a máscara tem 1, o bit do IP "passa" tal como está; onde tem 0, é apagado.

```
IP      11000000.10101000.01100100.10011000   (192.168.100.152)
Máscara 11111111.11111111.11111111.00000000   (255.255.255.0)
        ───────────────────────────────────── AND
Rede    11000000.10101000.01100100.00000000   (192.168.100.0)
```
**Atalho para /8, /16 e /24:** onde a máscara tem 255 copia-se o octeto; onde tem 0 fica 0. Só precisas do binário quando a máscara tem valores como 128, 192, 224... (Módulo 5).

### 3.8 A decisão mais importante: local ou remoto?
Antes de enviar um pacote, o PC faz **duas** contas com a **sua** máscara e compara:

```
           ┌────────────────────────────────────────┐
           │ Rede do PC   = IP do PC   AND máscara  │
           │ Rede destino = IP destino AND máscara  │
           └───────────────────┬────────────────────┘
                               │
                    São iguais?│
              ┌────── Sim ─────┴───── Não ──────┐
              ▼                                  ▼
     ENTREGA DIRETA                      ENVIA AO GATEWAY
  ARP pergunta o MAC do destino      ARP pergunta o MAC do GATEWAY
  trama vai pelo switch              o router encaminha o pacote
```

Exemplo: PC 192.168.100.152/24

| Destino | Rede do destino | Igual a 192.168.100.0? | Decisão |
|---|---|---|---|
| 192.168.100.12 | 192.168.100.0 | Sim | Direto |
| 192.168.101.20 | 192.168.101.0 | Não | Gateway |
| 8.8.8.8 | 8.8.8.0 | Não | Gateway |

```
   Sala (rede 192.168.100.0/24)                    Outras redes
 ┌──────────────────────────────────────┐
 │  PC .152 ──┐                         │
 │  DNS .12 ──┼── SWITCH ── ROUTER .253 ─┼──────► 192.168.101.0/24
 │  Impr. .50─┘   (entrega    (gateway)  │──────► Internet
 │                 direta)               │
 └──────────────────────────────────────┘
```

Por isso o gateway **tem de estar na mesma rede do PC**: o PC só consegue entregar tramas diretamente a quem está na sua rede local, e o gateway é a "porta de saída" dessa rede.

### 3.9 E as sub-redes?
Sub-redes são divisões de uma rede maior em redes mais pequenas, **emprestando bits de host para a porção de rede**. Pré-visualização (vais aprofundar no Módulo 5):

```
 /24  rede rede rede │ hhhhhhhh        1 rede de 254 hosts
 /25  rede rede rede │ R hhhhhhh       2 sub-redes de 126 hosts
                       ▲
                       1 bit emprestado ao host → 2^1 = 2 sub-redes
                       ficam 7 bits de host    → 2^7 − 2 = 126 hosts
```

- 192.168.100.0/24 → 1 rede com 254 hosts.
- Com /25 (255.255.255.128) passam a existir 2 sub-redes de 126 hosts:

```
 192.168.100.0/25                    192.168.100.128/25
 ┌──────────────────────────────┐   ┌──────────────────────────────┐
 │ rede .0 · hosts .1–.126       │   │ rede .128 · hosts .129–.254   │
 │ broadcast .127                │   │ broadcast .255                │
 └──────────────────────────────┘   └──────────────────────────────┘
                                          ▲ 192.168.100.152 está aqui
```

- O mesmo IP 192.168.100.152 com /25 fica na sub-rede **192.168.100.128**, broadcast 192.168.100.255, hosts .129 a .254.

**Conclusão: o mesmo IP com outra máscara pertence a outra rede.** A máscara não é um detalhe; muda a forma como o PC vê o mundo.

Porque se divide? Menos broadcast por segmento, organização (ex.: uma sub-rede por departamento) e segurança (separar equipamentos).

## 4. Analogias
- **Morada postal**: a porção de rede é a rua; a porção de host é o número da porta. A máscara diz onde acaba o nome da rua. Duas casas na mesma rua visitam-se a pé; para outra rua, usa-se o correio.
- **Gateway = porteiro do prédio**: para falares com um vizinho do teu andar vais diretamente; para enviares algo para outra cidade, entregas ao porteiro, que trata do envio. Se o porteiro estiver noutro prédio (gateway fora da rede), não lhe consegues entregar nada.
- **Broadcast = altifalante do prédio**: toda a gente ouve. Por isso não se dá esse "número" a ninguém.
- **Endereço de rede = nome do prédio**: identifica o conjunto, não é a casa de ninguém.
- **Máscara = molde de recortar**: deixa passar os bits de rede e apaga os de host.
- **Sub-redes = dividir um andar em salas**: o andar é o mesmo, mas cada sala tem a sua porta e as suas pessoas.

## 5. Exemplos reais de suporte técnico
1. **"Vejo a impressora, mas não tenho Internet."** O técnico corre `ipconfig` e vê gateway 192.168.10.253 num PC 192.168.100.152/24. O gateway está noutra rede, por isso o PC nunca consegue chegar ao router. A rede local funciona; tudo o que sai dela falha.
   *Como pensar:* o PC calcula a sua rede (192.168.100.0) e a do gateway (192.168.10.0). São diferentes → o gateway é inalcançável. Correção: gateway 192.168.100.253.
2. **Máscara errada.** Um PC configurado manualmente com 255.255.0.0 numa rede /24 acha que 192.168.101.x é local e tenta entregar diretamente (ARP) em vez de usar o gateway: a comunicação com essas redes falha de forma "estranha", e o resto funciona.
   *Como pensar:* com /16, a rede do PC é 192.168.0.0, que "engole" 192.168.101.x. Ninguém responde ao ARP, porque o destino está do outro lado do router.
3. **IP igual ao broadcast ou ao endereço de rede.** Alguém atribui 192.168.100.255 a uma impressora. O Windows recusa ou o equipamento comporta-se mal, porque é o endereço de broadcast.
4. **"Dois PCs ligados ao mesmo switch não se veem."** Um tem 192.168.100.20/24 e o outro 192.168.1.20/24. Estão fisicamente juntos, mas em redes IP diferentes: cada um acha que o outro é remoto e manda tudo ao gateway.

## 6. Demonstração prática (Windows)
**ipconfig /all** · Finalidade: mostrar a configuração IP completa de cada adaptador. Sintaxe: `ipconfig /all`. Resultado esperado (exemplo):
```
Endereço IPv4. . . . . . . . . . : 192.168.100.152(Preferencial)
Máscara de Sub-rede . . . . . . : 255.255.255.0
Gateway Predefinido . . . . . . : 192.168.100.253
Servidores DNS . . . . . . . . .: 192.168.100.12
```
Interpretação: /24, rede 192.168.100.0, gateway dentro da rede. Aplicação: primeiro comando em qualquer problema de conectividade.

**route print -4** · Finalidade: mostrar a tabela de encaminhamento IPv4 do PC. Exemplo (resumido):
```
Destino de rede    Máscara de rede    Gateway            Interface
        0.0.0.0           0.0.0.0     192.168.100.253    192.168.100.152
  192.168.100.0     255.255.255.0     Na ligação         192.168.100.152
```
Interpretação: a linha `192.168.100.0  255.255.255.0  Na ligação` (On-link) é a rede local, entregue diretamente; a linha `0.0.0.0  0.0.0.0  192.168.100.253` é a rota predefinida, ou seja, "tudo o resto vai para o gateway". É a decisão local/remoto da secção 3.8, escrita numa tabela.

**Get-NetIPAddress -AddressFamily IPv4** (PowerShell) · Finalidade: listar endereços IPv4. Interpretação: o campo `PrefixLength : 24` é a máscara em CIDR.

**Get-NetIPConfiguration** (PowerShell) · Finalidade: resumo de IP, gateway e DNS por adaptador, útil para ler rapidamente.

## 7. Laboratório (só leitura, não altera nada)
1. Abre o CMD e corre `ipconfig /all`. Anota IPv4, máscara, gateway, DNS e se o DHCP está ativado.
2. Calcula à mão: endereço de rede, broadcast, primeiro e último host.
3. Corre `route print -4`. Encontra a rota da tua rede local e a rota 0.0.0.0.
4. Corre `ping` ao teu gateway. Responde?
5. No PowerShell corre `Get-NetIPAddress -AddressFamily IPv4` e confirma o PrefixLength.
6. Pergunta final do laboratório: o teu gateway está dentro do intervalo de hosts que calculaste?

Ficha para preencher:

| Campo | Valor |
|---|---|
| Endereço IPv4 | |
| Máscara / CIDR | |
| Gateway | |
| DNS | |
| DHCP ativo? | |
| Endereço de rede (calculado) | |
| Broadcast (calculado) | |
| Primeiro e último host | |
| Gateway dentro do intervalo? | |

Se estiveres numa rede de trabalho, estes comandos são apenas de leitura e seguros.

## 8. Pontos de atenção (erros mais comuns)
1. **Hosts de uma /24 são 254, não 253.** A fórmula 2^n − 2 tira só a rede e o broadcast. O gateway ocupa um dos 254, mas não é "descontado". *(Foi o erro na avaliação desta aula.)*
2. **Começar pelos mesmos números não quer dizer "mesma rede".** 192.168.100.x e 192.168.101.x são redes diferentes numa /24. Quem decide é a máscara.
3. **O gateway tem de estar dentro da rede do PC.** Se não estiver, a rede local funciona e tudo o resto falha.
4. **Rede e broadcast não se atribuem a dispositivos.** Numa /24: nem .0 nem .255.
5. **Um octeto a 255 nem sempre é broadcast.** Em 10.20.30.255/16, é um host válido.
6. **A máscara é contínua:** 1s seguidos de 0s. 255.0.255.0 não é uma máscara válida.
7. **PDU da camada de rede = pacote; de transporte (TCP) = segmento.** Não trocar.

## 9. Verifica se percebeste (autoavaliação rápida)
Tenta responder antes de abrir a solução.

<details><summary>1. Qual é o broadcast de 172.16.40.7/16?</summary>

**172.16.255.255.** /16 → 2 octetos de host, todos a 1.
</details>

<details><summary>2. 192.168.1.10/24 e 192.168.1.200/24 estão na mesma rede?</summary>

**Sim.** Ambos dão rede 192.168.1.0.
</details>

<details><summary>3. Quantos hosts utilizáveis tem uma /16?</summary>

**65 534** (2^16 − 2 = 65 536 − 2).
</details>

<details><summary>4. Um PC 10.0.0.5/8 tem gateway 11.0.0.1. Isto funciona?</summary>

**Não.** A rede do PC é 10.0.0.0; o gateway está em 11.0.0.0, fora da rede local.
</details>

<details><summary>5. Converte 224 para binário.</summary>

**11100000** (128 + 64 + 32).
</details>

## 10. Exercícios de consolidação
**E1.** Quantos bits tem um endereço IPv4?
A) 8 · B) 16 · C) 32 · D) 128

**E2.** Qual é o valor decimal do octeto binário 11000000?
A) 128 · B) 192 · C) 224 · D) 255

**E3.** No endereço 10.20.30.40/16, qual é a porção de rede?
A) 10 · B) 10.20 · C) 10.20.30 · D) 10.20.30.40

<details><summary>Soluções comentadas dos exercícios</summary>

- **E1 → C (32).** 4 octetos × 8 bits. 128 bits é o IPv6.
- **E2 → B (192).** 128 + 64 = 192.
- **E3 → B (10.20).** /16 = 16 bits = 2 octetos de rede.
</details>

## 11. Avaliação (5 perguntas)
**1.** Um computador tem o IP 192.168.100.152 e a máscara 255.255.255.0. Qual é o endereço de rede?
A) 192.168.0.0 · B) 192.168.100.0 · C) 192.168.100.255 · D) 192.168.100.1

**2.** A máscara 255.255.255.0 corresponde a que prefixo CIDR?
A) /8 · B) /16 · C) /24 · D) /32

**3.** Um PC com 192.168.100.152/24 quer comunicar com 192.168.101.20. O que acontece?
A) Envia diretamente pelo switch, porque ambos começam por 192.168
B) Envia o pedido ao servidor DNS, que encaminha o pacote
C) Não consegue enviar nada sem alterar a máscara para /16
D) Envia o pacote ao gateway predefinido, porque o destino está noutra rede

**4.** Quantos endereços utilizáveis para hosts existem numa rede /24?
A) 254 · B) 256 · C) 255 · D) 253

**5.** Um PC tem IP 192.168.100.152, máscara 255.255.255.0 e gateway 192.168.10.253. Comunica com os colegas da mesma sala, mas não acede à Internet. Qual é a causa mais provável?
A) A máscara deveria ser 255.255.0.0
B) O endereço IP é público
C) O cabo de rede está avariado
D) O gateway não pertence à rede local do PC

## 12. Correção comentada (avaliação feita a 17/12/2026: 4/5, 80%, aprovada)
| # | Correta | Tua resposta | Porquê |
|---|---|---|---|
| 1 | B | B ✔ | IP AND máscara: copia 192.168.100 e põe o host a 0. |
| 2 | C | C ✔ | 255.255.255.0 = 24 bits a 1. |
| 3 | D | D ✔ | Rede do destino 192.168.101.0 ≠ 192.168.100.0 → gateway. A opção A é a armadilha do "começam igual". |
| 4 | A | D ✘ | 2^8 − 2 = 254. Só rede e broadcast são reservados; o gateway é um host normal. |
| 5 | D | D ✔ | 192.168.10.253 está na rede 192.168.10.0, não na do PC. A rede local funciona (os colegas respondem), por isso não é o cabo. |

**Para fixar o erro da pergunta 4:**
```
 256 endereços numa /24
 − 1 endereço de rede   (.0)
 − 1 broadcast          (.255)
 ─────────────────────────────
 = 254 hosts  ← o gateway (.253) está AQUI dentro, conta como host
```

## 13. Resumo final
| Conceito | Em uma frase |
|---|---|
| IPv4 | 32 bits, 4 octetos (0–255), camada de rede, PDU = pacote. |
| Máscara | 1s = rede, 0s = host; contínua. |
| CIDR /n | n bits de rede; 32 − n bits de host. |
| Endereço de rede | Bits de host a 0. Não se atribui. |
| Broadcast | Bits de host a 1. Não se atribui. |
| Hosts utilizáveis | 2^n − 2 (n = bits de host). /24 = 254. |
| AND | IP AND máscara = endereço de rede. |
| Local vs. remoto | Mesma rede → direto (ARP + switch); outra rede → gateway. |
| Gateway | Tem de estar na mesma rede do PC. |
| Sub-redes | Emprestar bits de host; o mesmo IP com outra máscara está noutra rede. |

## 14. Continuidade
Resultado registado (4/5, 80%). Próximo passo: Módulo 4 — Endereçamento IP (públicos e privados, DHCP, DNS, APIPA, loopback, configuração no Windows). O cálculo de hosts (ponto de atenção 1) volta a ser treinado no Módulo 5.
