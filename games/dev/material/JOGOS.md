# Jogos do atletas.org — Editorial e Design System

> Documento vivo. Nasceu em 27/12/2026, com o primeiro jogo, **A Travessia**, publicado em **www.atletas.org/games/**.
> Vale para todos os jogos da seção. Se um jogo precisar quebrar uma regra, a exceção é registrada aqui, com motivo.

## 1. O que é um jogo do atletas.org

O atletas.org é uma antologia pública de poesia e reflexão sobre **o esforço de existir** — atletismo e esporte como tema e metáfora. Manifesto: **"Somos todos atletas de alguma coisa."**

Um jogo da seção é uma **porta de entrada lúdica para a antologia**, não um produto separado:

- Joga-se para **encontrar poemas**, não para vencer alguém.
- O prêmio é uma **coleção, um texto ou um gesto** — nunca só um número.
- O fim natural de uma partida é o gesto central do site: **enviar um poema a um amigo** (copiar, ou pedir um texto ao próprio agente pelo link-prompt).
- Quem joga deve sair tendo lido poesia de verdade, sem perceber que "estudou".

## 2. Editorial

### 2.1 Tom

- **Instituição com décadas.** Nada de cara de lançamento, estreia ou campanha. O jogo nasce como quem já estava aqui: papel antigo, brasão, dignidade quieta. Sem data de fundação inventada — a idade está na matéria, não numa afirmação falsa.
- **Sem apresentação.** Não se apresentar, não explicar o projeto dentro do jogo. Vai direto ao jogo; quem quiser o manifesto, encontra no site.
- **Humor seco, breve, nos lugares certos.** Microtextos e comentários curtos ("o Bojador, hoje, é uma segunda-feira"; "Ficha grátis. Sem continues — e sem respostas erradas"). Nunca zombar do poema, do autor ou do jogador. Nada de meme, nada de gíria forçada.
- **Celebrar o acerto.** Cada escolha do jogador é reconhecida com alegria visível — brilho, partículas, palavra breve ("Isso.", "Boa escolha.", "Acertou o bolso da mochila."). O jogo torce pelo jogador.
- **Sem punição.** Sem timer, sem vidas, sem tela de derrota, sem resposta errada que envergonhe. Se houver acerto/erro, o erro é leve, instrutivo e rapidamente superado. O recorde, quando existe, é pessoal e bem-humorado ("7 versos, 0 respostas erradas").

### 2.2 Conteúdo

- **Só domínio público ou autorizado**, como no site. Na dúvida, reflexão + link para fonte autorizada, nunca o texto integral.
- **Traduções feitas para o atletas.org**, creditadas como tal. Nunca tradução de terceiros sem autorização.
- **Atribuição sempre**: autor e poema creditados; fonte quando couber. Na arte/tela, a referência pode ser pequenininha; na legenda/tela de revelação, completa.
- **A pergunta que orienta tudo**: *"Em que momento da vida eu teria gostado de encontrar este poema?"* Situações, notas e escolhas nascem dela.
- **Os cinco caminhos de leitura** organizam o conteúdo e podem organizar a mecânica: Corpo e tempo · Disciplina e perseverança · Derrota e recomeço · Silêncio e solidão · Fé e propósito.
- **Instruções mínimas.** Instrução é o mínimo para tocar e seguir; o conteúdo é o poema e a situação. Menos explicação, mais jogo. (Regra prática de 27/12/2026: ao revisar, cortar ~20% das instruções.)
- **Português** é a língua dos jogos; originais em espanhol/inglês aparecem com tradução, como no site ("como tem algumas bíblias": original e tradução lado a lado quando o formato permitir).

### 2.3 O fim da partida

Toda partida termina oferecendo, nesta ordem de importância:

1. **O que o jogador fez** (o poema montado, a coleção, o caminho predominante) — grande, legível, copiável.
2. **Enviar a um amigo**: copiar o texto pronto.
3. **Link-prompt**: botão para pedir um texto ao próprio agente (ChatGPT / Claude / copiar prompt), com o prompt apontando para `https://www.atletas.org/llms.txt` e `https://www.atletas.org/modelo-mensagem.md` e levando o resultado da partida (versos escolhidos, caminho predominante).
4. **Jogar de novo**, com variação real (situações/versos sorteados, sem repetição dentro da partida).
5. Link discreto para o site e para a seção: `atletas.org` · `atletas.org/games`.

## 3. Design System

### 3.1 Identidade

- **Papel creme envelhecido** com pátina discreta, textura de impressão antiga (letterpress), tinta **verde-escuro**.
- **Moldura Art Nouveau** fina com louros nos cantos — a mesma do site e das artes do Instagram.
- **Personagem no lugar da logo**: um pequeno **atleta-viajante** (mochila, cachecol dourado, coroa de louros), traço verde-escuro sobre creme, animado em **loops curtos estilo GIF** (poucos quadros, repetição contínua). Ele reage ao jogo: respira/pisca em repouso, caminha entre etapas, comemora a cada acerto, faz festa na chegada. Respeita `prefers-reduced-motion` (pose fixa).
- **Dourado** é a cor da celebração (brilho, partículas, louros acesos) — usado com parcimônia, nunca como fundo.
- Nada de imagens geradas realistas; ilustração é traço, gravura e papel. Fotos, quando houver, são Wikimedia Commons em preto e branco com crédito, como no site.

### 3.2 Tipografia e tela

- **Serifada elegante** para poema e texto (com reserva serifada do sistema se a webfont falhar). **Fonte pixel** (ex.: Press Start 2P) só para o toque arcade: HUD, cabeçalhos de etapa, recorde, "pressione para jogar".
- **O poema ocupa quase todo o espaço escrito.** Fonte grande, leitura confortável no celular sem zoom. Referências ao site e créditos na tela: pequenininhos e poucos.
- **Uma tela por vez, limpa.** Um toque decide, sem confirmação nem segundo clique; proteção contra toque duplo.
- **Smartphone e iPad primeiro**, desktop depois: alvos de toque grandes (≥ 44px), sem rolagem horizontal, sem overflow.

### 3.3 Toque arcade (um toque, não uma conversão)

Permitido e bem-vindo, com moderação:

- "PRESSIONE PARA …" piscando na abertura.
- HUD discreto em fonte pixel (ex.: `VERSOS 3/7`).
- Coleta com pop, partículas douradas e "+1" flutuante.
- Tela final em letras espaçadas (ex.: `TRAVESSIA COMPLETA`) e recorde pessoal.
- Trilha/progresso desenhado (louros que acendem) e personagem animado.

Proibido: estética neon/cyber, placar competitivo, moedas/loja, energia/vidas, anúncios, qualquer mecânica de retenção por ansiedade.

### 3.4 Som

- **Discreto e celebratório**, gerado via WebAudio, sem arquivos externos: clique suave, blip curto no acerto, fanfarra breve e digna na chegada.
- Só após o primeiro toque (autoplay/iOS: desbloquear no toque, respeitar o interruptor silencioso sem travar).
- **Botão visível de ligar/desligar**, volume baixo, **nunca em loop**, nenhuma música de fundo contínua.

### 3.5 Técnica

- **Engine de verdade**: Phaser 3.60.0 local, compartilhado em `/games/assets/js/phaser-3.60.0.min.js`. Carregue o script antes de iniciar a partida. Preserve uma mensagem de erro se o arquivo faltar.
- Canvas responsivo (FIT, centralizado), toque e mouse, teclado quando fizer sentido (1/2/3, Enter).
- Publicado em **www.atletas.org/games/** (um caminho por jogo, ex.: `/games/a-travessia/`), links relativos dentro da seção, rodapé discreto apontando para a seção.
- Sem coleta de dados do jogador além do necessário; recorde local pode ficar no navegador, declarado com honestidade quando for só da sessão.
- Acessibilidade: contraste, foco visível, `aria-live` para celebrações/resultados, `prefers-reduced-motion` respeitado.

### 3.6 Dependências compartilhadas

Para jogos com HTML completo e front matter Jekyll, use no cabeçalho e antes da inicialização, respectivamente:

```html
<link rel="stylesheet" href="{{ '/games/assets/fonts/fonts.css' | relative_url }}">
<script src="{{ '/games/assets/js/phaser-3.60.0.min.js' | relative_url }}"></script>
```

O layout padrão já carrega a folha local na seção de jogos. Ela inclui Spectral para o catálogo, Cormorant Garamond, EB Garamond e Press Start 2P. Os WOFF2 latinos vêm do Fontsource. As licenças OFL e MIT ficam junto aos arquivos. Ao importar uma versão nova, retire chamadas ao CDN e cópias embutidas. Teste com requisições externas bloqueadas.

## 4. O primeiro jogo: A Travessia (referência)

- **Mecânica**: 7 etapas da vida (partida, cansaço, derrota, espera, solidão, fé, chegada); em cada uma, uma situação humana curta e a escolha, entre 3 versos reais, de qual levar consigo. Sem resposta errada; cada escolha revela autor, poema, nota de leitura e caminho, e o verso entra na mochila (7 louros).
- **Final**: o poema da travessia montado com os 7 versos, o caminho predominante, copiar e enviar, link-prompt, jogar de novo (21 situações sorteadas, 21 versos distintos por partida).
- **Decisões registradas**: engine Phaser 3 (27/12/2026); humor seco + toque arcade; celebração do acerto; instruções enxutas; personagem GIF no lugar da logo; som discreto com botão; link-prompt ao final; casa em www.atletas.org/games/.

## 5. Como propor um jogo novo

1. Uma frase de mecânica que caiba no manifesto.
2. Quais poemas/caminhos ele faz encontrar, e o que o jogador leva no fim.
3. Como termina no gesto de enviar a um amigo.
4. Protótipo jogável antes de qualquer divulgação; revisão jogando uma partida completa, tela a tela, em celular e iPad.
