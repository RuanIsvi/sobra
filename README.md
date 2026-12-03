# Orgulho de Sobra

Coleção de jogos para 2 em orgulhodesobra.online. Jogos disponíveis: **SOBRA** e **VALENDO!**

## SOBRA

Jogo de cartas caótico para 2 pessoas: num celular só, sem internet, ou cada um no seu.
Jogue uma carta do mesmo naipe, número ou símbolo; quem zerar a mão primeiro vence a rodada.
O caos vem do acúmulo total de +2 e +4, do Inverter que devolve o acúmulo, do limite de 20 cartas na mão
e da carta TROCA. Os naipes são as bandeiras Arco-íris, Bissexual, Pansexual e Trans.

## Como jogar
- **1 celular:** deite o aparelho na mesa entre os dois jogadores e toque em **Começar**. Funciona sem internet.
- **2 celulares:** um toca em **Criar sala** e mostra o QR code (ou manda o link pelo WhatsApp); o outro aponta a câmera e entra. Precisa de internet só para conectar; quem cria a sala é o "juiz" da partida.
Para instalar: no Android, menu do Chrome → *Instalar app*; no iPhone, Safari → *Compartilhar* → *Adicionar à Tela de Início*.

## Arquivos
- `index.html` – menu de jogos
- `sobra.html` – o jogo SOBRA
- `valendo.html` – o jogo VALENDO! (letra + tema contra o relógio)
- `CNAME` – liga o site ao domínio orgulhodesobra.online
- `sw.js` – guarda o jogo no celular para funcionar offline
- `manifest.webmanifest` e `icons/` – nome, ícone e cores do app instalado
- `vendor/` – PeerJS (conexão entre celulares) e qrcode-generator (QR code), ambos licença MIT

## Publicar uma atualização
Ao mudar qualquer página, troque também `VERSAO` em `sw.js` (por exemplo, `sobra-v2`).
Assim os celulares que já instalaram baixam a versão nova.
