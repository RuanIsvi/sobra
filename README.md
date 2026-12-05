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
- **Reações (online):** o botão 😀 na lateral da mesa abre 12 emojis; a reação sobe da mão (ou da ficha) de quem mandou, no celular de todo mundo, com o nome junto.
Para instalar: no Android, menu do Chrome → *Instalar app*; no iPhone, Safari → *Compartilhar* → *Adicionar à Tela de Início*.

## Arquivos
- `index.html` – menu de jogos
- `sobra.html` – o jogo SOBRA
- `valendo.html` – o jogo VALENDO! (letra + tema contra o relógio)
- `quem.html` – o jogo Quem é você?
- `tabuleiro.html` – o jogo Tabuleiro (xadrez ou dama)
- `CNAME` – liga o site ao domínio orgulhodesobra.online
- `sw.js` – guarda o jogo no celular para funcionar offline
- `manifest.webmanifest` e `icons/` – nome, ícone e cores do app instalado
- `vendor/` – PeerJS (conexão entre celulares) e qrcode-generator (QR code), ambos licença MIT

## Publicar uma atualização
Ao mudar qualquer página, troque também `VERSAO` em `sw.js` (por exemplo, `sobra-v2`).
Assim os celulares que já instalaram baixam a versão nova.

## Quem é você?

Para 3 a 12 pessoas, sem tempo e sem pontuação automática. O **juiz** vê o personagem e responde só sim ou não; o resto da turma pergunta. Quem acertar primeiro ganha o ponto (o juiz toca no **+** da pessoa), e a vez de juiz passa para o próximo da lista a cada personagem. O juiz não pontua.

- **Neste celular:** o celular passa de mão em mão até o juiz da vez; funciona sem internet.
- **Sala online:** cada um no seu celular (bom para jogar numa chamada de vídeo). Quem cria a sala mostra o QR code ou manda o link; dá para convidar mais gente no meio do jogo. O personagem só aparece no celular do juiz. Se alguém cair, a vez de juiz pula essa pessoa, e quem abrir o link de novo volta com os mesmos pontos.

## Modo Turma do VALENDO!

Letra e tema aparecem para todos, com 30 s por rodada; quem falar primeiro uma resposta válida ganha o ponto no **+**. Sem pontuação automática.

- **Neste celular:** de 2 a 12 pessoas, um celular só no meio da roda; quem segura o celular dá os pontos. Os nomes cadastrados valem também para o Quem é você? (neste celular).
- **Sala online:** de 3 a 12 pessoas, cada um no seu celular (bom para jogar numa chamada de vídeo). A cada rodada, um **juiz** solta a letra, ouve as respostas e dá o **+**; o juiz não joga naquela rodada e a vez passa para o próximo da lista quando a rodada acaba (ponto ou tempo esgotado). O relógio roda no celular de quem criou a sala; o Desfazer volta só o ponto da última rodada.

## Tabuleiro

Xadrez ou dama para 2, no tabuleiro com o azul e o rosa da bandeira trans. Ao entrar, escolha o jogo e o modo.

- **1 celular:** deitado na mesa; as peças de quem joga em cima ficam viradas para essa pessoa. Funciona sem internet, tem **Desfazer** e a partida fica guardada no celular (dá para continuar depois).
- **2 celulares:** quem cria a sala escolhe o jogo e mostra o QR code ou manda o link. Cada um vê as próprias peças embaixo. Dá para propor empate (o outro aceita ou recusa) e desistir. A cada **Jogar de novo**, as cores trocam.
- **Xadrez:** regras oficiais (roque, en passant, promoção, xeque-mate, empate por afogamento, material insuficiente, repetição tripla e 50 lances).
- **Dama:** regras brasileiras (captura obrigatória para frente e para trás, lei da maioria, dama voadora, empate após 20 lances seguidos só de damas sem captura).
