# Orgulho de Sobra

Coleção de jogos para 2 em orgulhodesobra.online. Jogos disponíveis: **SOBRA** e **VALENDO!**

## SOBRA

Jogo de cartas caótico: 2 pessoas num celular só, sem internet, ou de 2 a 4 online, cada um no seu.
Jogue uma carta do mesmo naipe, número ou símbolo; quem zerar a mão primeiro vence a rodada.
O caos vem do acúmulo total de +2 e +4, do Inverter que devolve o acúmulo, do limite de 20 cartas na mão
e da carta TROCA. Os naipes são as bandeiras Arco-íris, Bissexual, Pansexual e Trans.

## Como jogar
- **1 celular:** deite o aparelho na mesa entre os dois jogadores e toque em **Começar**. Funciona sem internet.
- **Online (2, 3 ou 4 pessoas):** um escolhe quantas pessoas vão jogar, toca em **Criar sala** e mostra o QR code (ou manda o link pelo WhatsApp); os outros apontam a câmera e entram. A partida começa quando a sala enche (ou antes, com o botão **Começar**). Precisa de internet só para conectar; quem cria a sala é o "juiz" da partida.
- **Regras com 3 ou 4:** o jogo começa no sentido horário; Inverter muda o sentido; CANCELADE! pula o próximo; TROCA faz todo mundo passar a mão para o próximo no sentido do jogo; quem chega a 20 cartas sai da rodada. Se alguém cair, a partida pausa até a pessoa voltar (o anfitrião pode seguir sem ela).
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

## Modo Turma (Quem é você? e VALENDO!)

Um celular só, sem pontuação automática (3 a 12 pessoas no **Quem é você?**, 2 a 12 no **VALENDO!**): cada nome tem um botão **+** e quem acertar primeiro ganha o ponto. No **Quem é você?**, quem segura o celular vê o personagem e a turma pergunta; no **VALENDO!**, a letra e o tema aparecem para todos, com 30 s por rodada. Os nomes cadastrados valem para os dois jogos.
