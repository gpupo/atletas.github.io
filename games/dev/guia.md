# Dez jogos para o atletas.org

**Guia de desenvolvimento • 28 de dezembro de 2026**

“Somos todos atletas de alguma coisa.” A antologia reúne poemas sobre o esforço de existir. A missão desta série é fazer o leitor notar algo em um verso enquanto joga e, no fim, dar a ele um bom motivo para enviar o poema a alguém.

O programa reúne dez entregas. O desenvolvedor melhora dois jogos publicados, cria quatro a partir das propostas deste guia e inventa outros quatro por conta própria. O Hello World é um exemplo técnico e fica fora da contagem.

## Desenvolvimento com Codex CLI

Extraia o pacote em uma pasta de trabalho própria. Abra o terminal na pasta que contém `AGENTS.md`, `README.md` e `tarefas/`. O [Codex CLI](https://developers.openai.com/codex/cli/) deve estar instalado e autenticado. Para conferir as instruções que o Codex lê ao começar, consulte o [guia de AGENTS.md](https://developers.openai.com/codex/guides/agents-md/).

**Primeiro comando.** O diagnóstico prepara o ambiente de testes, verifica os versos e joga o exemplo. Os jogos permanecem intactos durante o diagnóstico.

~~~bash
codex "Leia AGENTS.md e execute tarefas/00-diagnostico.md"
~~~

**Entregas 1 e 2 · Melhorar os jogos publicados**

O ZIP contém cópias editáveis de A Travessia e Bloco a Bloco. Jogue a versão inicial antes de alterar o código. Compare antes e depois no celular e no tablet. Trabalhe em um jogo por sessão.

~~~bash
codex "Leia AGENTS.md e execute tarefas/melhorar-a-travessia.md"
codex "Leia AGENTS.md e execute tarefas/melhorar-bloco-a-bloco.md"
~~~

**Entregas 3 a 6 · Quatro jogos com briefing**

Use as propostas de memória, caça-palavras, sequência e quiz deste guia. Escolha uma linha por sessão.

~~~bash
codex "Leia AGENTS.md e execute tarefas/01-memoria-de-versos.md"
codex "Leia AGENTS.md e execute tarefas/02-jardim-de-palavras.md"
codex "Leia AGENTS.md e execute tarefas/03-oficina-de-estrofes.md"
codex "Leia AGENTS.md e execute tarefas/04-qual-e-o-poema.md"
~~~

**Entregas 7 a 10 · Quatro jogos autorais**

Agora é com você. Invente quatro jogos educativos diferentes entre si e dos seis anteriores. Escolha os nomes, as mecânicas e os poemas. Para cada criação, defina o que o jogador faz, o que descobre ao ler e o que leva da partida. Uma troca de tema ou de palavras numa mecânica já entregue não conta como um jogo novo.

Preencha a ficha correspondente em `ideias/` ou conte a ideia ao Codex. Use o agente para implementar, testar e refinar sua criação. Cada comando abaixo inicia uma entrega independente.

~~~bash
codex "Leia AGENTS.md e execute tarefas/autoral.md para a criação 1 usando ideias/autoral-1.md"
codex "Leia AGENTS.md e execute tarefas/autoral.md para a criação 2 usando ideias/autoral-2.md"
codex "Leia AGENTS.md e execute tarefas/autoral.md para a criação 3 usando ideias/autoral-3.md"
codex "Leia AGENTS.md e execute tarefas/autoral.md para a criação 4 usando ideias/autoral-4.md"
~~~

Cada entrega inclui código-fonte, partida jogável, teste da mecânica e ficha de validação. Jogue pessoalmente antes de enviar à curadoria.

**Revisão.** Substitua o slug pelo jogo que vai revisar. Confira também uma partida com uma pessoa.

~~~bash
codex "Leia AGENTS.md e execute tarefas/05-revisao.md para memoria-de-versos"
~~~

**Testes reproduzíveis.** Só o ambiente de QA usa Node.js, npm e Playwright. Com Node.js 22 ou 24 e Python 3, rode na raiz do kit. No Windows, adapte `python3` para `py -3`. Para jogar manualmente, basta o servidor Python descrito na próxima seção.

~~~bash
npm --prefix qa ci
cd qa
npx playwright install chromium
cd ..
python3 conferir.py hello-world
python3 conferir.py --trechos
npm --prefix qa test -- hello-world
~~~

Troque `hello-world` pelo slug da entrega. O executor usa uma porta temporária e salva capturas em `qa/capturas/<slug>/`. Quando o teste específico não existe, relata apenas a abertura e termina com falha. A ficha fica em `entregas/<slug>.md`. Para integrar ao site, envie a pasta do jogo, a ficha e as evidências separadas. A publicação fica com a equipe do atletas.org.

## Comece aqui

Extraia o ZIP. No terminal, entre na pasta que contém este arquivo e execute com Python 3 e conexão à internet.

~~~bash
python3 -m http.server 8040 --bind 127.0.0.1
~~~

No Windows, pode usar `py -3` no lugar de `python3`. Abra [o guia local](http://127.0.0.1:8040/) ou [o Hello World](http://127.0.0.1:8040/hello-world/). Para encerrar, use Ctrl+C no terminal. O endereço de loopback funciona no próprio computador. Use a emulação de dispositivos no navegador ou uma prévia HTTPS acessível pelo aparelho para testar em hardware real.

1. Jogue [A Travessia](https://www.atletas.org/games/a-travessia/) e [Bloco a Bloco](https://www.atletas.org/games/bloco-a-bloco/). Observe como a leitura nasce da ação e como o resultado pode ser compartilhado.
2. No exemplo, escolha uma palavra diferente de “mundo”. Leia a pista e tente novamente. Acerte, copie o trecho e abra o pedido para um amigo. Experimente as teclas 1, 2 e 3.
3. Somente para jogos novos, copie a pasta `hello-world/` para uma pasta com o nome curto do seu jogo. Mantenha o servidor na raiz do kit. Por exemplo, uma cópia chamada `memoria-de-versos/` abre em `http://127.0.0.1:8040/memoria-de-versos/`.
4. Construa primeiro uma rodada completa, incluindo o resultado. Valide com uma pessoa que não conhece o poema. Depois amplie o repertório. Repita esse ciclo para cada jogo.

**Ponto de partida.** Quem nunca leu poesia deve conseguir começar com um toque. Quem já conhece o poema deve encontrar uma releitura. Teste perguntando ao jogador “Que detalhe você percebeu no verso?” e “Para quem você mandaria este poema?”.

## Quatro propostas de jogo

Os nomes, tamanhos e regras abaixo são sugestões para o primeiro protótipo. Use mecânicas familiares e crie composição, ilustrações, textos, sons e progressão próprios. Cada jogo ensina uma habilidade diferente. Combine com a curadoria os poemas e a dificuldade antes de fechar o repertório.

### 01 · Memória de versos

**Clássico de referência:** jogo da memória. **Aprendizado:** reconhecer imagens poéticas e associar palavras a versos. **Pasta sugerida:** `memoria-de-versos/`.

- Disponha quatro pares em duas colunas. Cada par reúne uma palavra ilustrada e um verso que contém a palavra. Por exemplo, “girassol” e “O meu olhar é nítido como um girassol.”, de Alberto Caeiro.
- Vire duas cartas por toque ou teclado. Se o par combinar, revele título, autor e um detalhe da imagem. Se não combinar, mantenha as duas abertas até o próximo toque. Sem penalidade.
- Sorteie quatro poemas diferentes. Confira se cada palavra identifica um único verso no tabuleiro. No celular, leia o verso longo em uma área própria, sem reduzi-lo para caber na carta.
- **Desfecho:** galeria de quatro imagens. O jogador escolhe uma para copiar com o verso e o link do poema. **Teste decisivo:** um toque duplo na mesma carta não pode formar par.

### 02 · Jardim de palavras

**Clássico de referência:** caça-palavras. **Aprendizado:** descobrir vocabulário no contexto. **Pasta sugerida:** `jardim-de-palavras/`.

- Uma grade de 6 × 6 letras esconde três palavras. Comece com “terra”, “aves” e “canta”, de *Canção do exílio*. A cada descoberta, abra o verso exato de Gonçalves Dias e destaque a palavra.
- Permita arrastar ou tocar na primeira e na última letra. No teclado, use setas e Enter. Na primeira rodada, disponha as palavras apenas da esquerda para a direita ou de cima para baixo. Uma pista pode iluminar a inicial.
- Gere a grade a partir das respostas. Valide todas as posições antes de exibir. Se aparecer outra ocorrência válida, aceite-a. Preserve grafia e acentuação no verso revelado.
- **Desfecho:** a estrofe recuperada, acompanhada da pergunta “Que som lembra a sua terra?”. **Teste decisivo:** os três alvos precisam caber sem cortar palavras, inclusive em 320 px.

### 03 · Oficina de estrofes

**Clássico de referência:** quebra-cabeça de sequência. **Aprendizado:** perceber ordem, ritmo e encadeamento. **Pasta sugerida:** `oficina-de-estrofes/`.

- Mostre quatro tiras embaralhadas com a primeira estrofe de *Autopsicografia*, de Fernando Pessoa. O jogador monta a sequência publicada. Use duas tiras na rodada de introdução.
- Permita tocar em duas tiras para trocá-las, além de oferecer setas para subir ou descer. Uma pista fixa o primeiro verso ainda fora do lugar. Preserve a escolha do jogador até que ele peça a pista.
- Compare identificadores de posição, incluindo o caso de versos repetidos. Evite iniciar já na ordem da fonte. Enquanto a montagem estiver incompleta, identifique-a como tentativa do jogador.
- **Desfecho:** revele a ordem original e convide a ler em voz alta. Copie a estrofe conferida, com autoria. **Teste decisivo:** uma ordem alternativa nunca sai como citação do poeta.

### 04 · Qual é o poema?

**Clássico de referência:** quiz literário de múltipla escolha. **Aprendizado:** reconhecer uma figura de linguagem e sustentar a resposta com uma pista do texto. **Pasta sugerida:** `qual-e-o-poema/`.

- Mostre “Amor é fogo que arde sem se ver,” e pergunte “A que o amor é comparado?”. Ofereça “fogo”, “vento” e “água”. Após a escolha, destaque “Amor é fogo” e apresente Luís de Camões e o título do soneto.
- Faça três rodadas com poemas diferentes. Alterne perguntas de imagem, repetição e contraste. Em *Ismália*, por exemplo, peça os dois lugares em que aparece a lua. Dê uma pista para reler e permita outra tentativa.
- Uma pergunta factual tem uma resposta verificável. Perguntas pessoais, como “O que esse verso lembra?”, ficam para a reflexão e jamais recebem uma nota. Não apresente as demais opções como versos ou citações.
- **Desfecho:** caderno com três descobertas. O jogador seleciona o verso que deseja enviar. **Teste decisivo:** cada resposta vem com uma explicação curta apoiada no trecho visível.

## Tecnologia e endereços oficiais

Os jogos são páginas estáticas em HTML5, CSS e JavaScript com **Phaser 3.60.0**. O site usa Jekyll e é servido pelo GitHub Pages em [www.atletas.org](https://www.atletas.org/). O jogo roda sem Ruby, Node, instalação do Phaser, chave de API ou backend. O ambiente de testes é separado.

**Desenvolva localmente apontando diretamente para a infraestrutura do atletas.org.** Use estas URLs absolutas no HTML desde o primeiro teste. A folha de estilos busca os WOFF2 na mesma origem. Não faça cópias da biblioteca, não incorpore Base64 e não inclua CDN ou Google Fonts como reserva.

~~~html
<link rel="stylesheet" href="https://www.atletas.org/games/assets/fonts/fonts.css">
<script defer src="https://www.atletas.org/games/assets/js/phaser-3.60.0.min.js"></script>
<script defer src="./viajante.js"></script>
<script defer src="./jogo.js"></script>
~~~

- **Entrada:** `hello-world/index.html` mostra a ordem dos scripts e os controles. Mantenha imagens, dados, CSS e scripts exclusivos do jogo dentro da pasta do jogo, com caminhos relativos, por exemplo `./jogo.css`.
- **Cena Phaser:** `jogo.js` inicializa o canvas em FIT centralizado e gerencia rodadas, pistas, som, sorteio e resultado. O exemplo usa HTML para textos e botões acessíveis e canvas para o personagem. Se desenhar texto no canvas, aguarde `document.fonts.load()` com limite de espera e fonte serifada de reserva.
- **Personagem:** `viajante.js` reaproveita o desenho de *A Travessia*. Chame `const pose = criarViajante(this)` em uma cena com área de 900 × 300. Use `pose('idle')`, `pose('walk')` e `pose('cheer')`. Registre as texturas uma vez, como no exemplo. O código desse personagem se destina à série do atletas.org.
- **Dependência indisponível:** exiba uma mensagem clara de reconexão se o Phaser falhar. Se faltar uma fonte, use Georgia ou outra serifada do sistema. A primeira carga local exige internet. Não salve em cache uma cópia manual da biblioteca.
- **Desenvolvimento:** use o painel Rede do navegador, desative o cache durante a conferência e recarregue. Espere HTTP 200 para o Phaser, a folha e os pesos usados. Não deve haver pedidos de rede para outros fornecedores ao abrir a partida. O agente externo só é aberto por ação do jogador.

## Conteúdo e autoria

Comece em [llms.txt](https://www.atletas.org/llms.txt), leia [regras.md](https://www.atletas.org/regras.md) e escolha os textos no [índice da antologia](https://www.atletas.org/poemas.md). Os cinco caminhos são Corpo e tempo, Disciplina e perseverança, Derrota e recomeço, Silêncio e solidão, Fé e propósito.

O arquivo [material/trechos.json](material/trechos.json) reúne amostras de 12 leituras em português. Cada item traz versos em ordem, título, autor, fonte, caminho, pergunta, página e Markdown. O campo `publicacao` descreve a edição no site. A amostra do kit sempre é um trecho. Copie os registros usados para a pasta do jogo ou incorpore-os ao código. A publicação de um jogo não leva a pasta de material do kit.

- Use apenas obras em domínio público ou autorizadas. Confira o texto no Markdown de cada poema. Preserve pontuação, acentos, variantes e quebras. Mantenha separados o texto original, a transformação usada no desafio e o comentário pedagógico.
- Exiba autor e título na revelação. Documente a fonte e os direitos dos textos e das artes na entrega. Se houver tradução, mostre o original e credite “Tradução feita para o atletas.org”. Registre qualquer dúvida para a curadoria antes de publicar.
- **Para o agente:** [arquivo do poema](https://www.atletas.org/poemas/invictus.md). **Para o leitor:** [página de leitura](https://www.atletas.org/poemas/invictus/). Os dois endereços têm funções diferentes.
- O resultado deve ser legível, copiável e ligado ao que a pessoa fez. Em seguida, ofereça copiar para enviar, pedir uma mensagem ao agente e jogar outra vez com variação. Inclua os links de retorno à [Casa de Jogos](https://www.atletas.org/games/) e à [home](https://www.atletas.org/).
- O pedido ao agente leva o resultado, o título, os versos e as URLs de `llms.txt`, `regras.md`, da fonte e do [modelo de mensagem](https://www.atletas.org/modelo-mensagem.md). Use `encodeURIComponent` e ofereça “Copiar pedido” além de ChatGPT e Claude. O jogador revisa a mensagem e decide se envia. Evite levar dados pessoais em URLs.

## Direção de arte e interação

Papel creme `#fbf6e7`, tinta verde `#1f3d2e`, contorno `#b39959` e dourado `#846422` nos detalhes. Mantenha o viajante, os louros e a moldura Art Nouveau. Use Cormorant Garamond nos títulos e versos, EB Garamond na leitura e Press Start 2P em poucos rótulos. Há um guia editorial completo em [material/JOGOS.md](material/JOGOS.md). Para o protótipo local, prevalecem as URLs absolutas deste kit.

- Uma instrução curta por tela. Faça a primeira ação evidente. Celebre o acerto e explique uma pista do texto. Dê tempo para reler. Evite cronômetro, vidas, ranking, anúncios e punição por tentativa.
- Comece pelo celular. Alvos de pelo menos 44 × 44 pixels CSS depois da escala do canvas. Seis colunas exigem no mínimo 264 px úteis, antes das folgas. Evite arrastar como único controle.
- Garanta foco visível, acesso por teclado, rótulos e avisos em `aria-live` ou `role="status"`. Respeite movimento reduzido. Evite depender exclusivamente de cor, som ou animação.
- Use Web Audio em baixo volume, liberado por interação, botão de som visível e sem música em loop. Sem cadastro, publicidade ou rastreamento. Não perca a partida ao girar a tela.

## Teste local e entrega

No segundo terminal, dentro da pasta do kit, rode os dois testes. Substitua `hello-world` pelo nome da pasta de cada entrega.

~~~bash
python3 conferir.py hello-world
python3 conferir.py --trechos
~~~

O primeiro verifica referências HTML, recursos locais e respostas do servidor para Phaser e fontes. O segundo compara o acervo de exemplo com os arquivos públicos. Ambos usam somente a biblioteca padrão do Python. O teste de trechos cobre a seleção do kit. Confira à parte qualquer novo texto. O verificador não joga pelo usuário.

Para cada jogo, preencha uma cópia de [material/ENTREGA.md](material/ENTREGA.md). Entregue o código editável e todos os arquivos próprios em uma pasta por jogo. Inclua os testes realizados, limites conhecidos e capturas de uma rodada, da revelação e do final. Evite caminhos do computador, credenciais, dependências instaladas ou versões duplicadas de arquivos.

## Como o jogo chega ao site

1. **Game Dev.** Entrega `<slug>/index.html` funcionando em HTTP local, com título, chamada curta, descrição e slug sugeridos. Use nomes minúsculos sem acento e com hífens. Deixe o HTML do protótipo sem front matter para o navegador não imprimir YAML.
2. **Curadoria.** Revisa uma partida completa, confere versos, fontes, pistas e autoria e aprova a versão. O Hello World permanece no kit.
3. **Integração.** A equipe copia a pasta aprovada para `atletas-org-jekyll/games/<slug>/`, acrescenta o bloco abaixo antes do DOCTYPE e inclui `<link rel="canonical" href="{{ page.url | absolute_url | escape }}">` no head. Na integração, pode substituir a origem absoluta dos recursos compartilhados pelo filtro Liquid `relative_url` do site, mantendo os mesmos arquivos.
4. **Build.** O índice `/games/` lista páginas com `jogo: true` em ordem alfabética. O sitemap inclui essas páginas. O destaque na home é editorial e separado. A equipe executa `./bin/serve.sh` na porta 4003, `./bin/build.sh` e confere página, catálogo, sitemap, links e recursos. Após o commit com árvore limpa, executa `./bin/deploy.sh --check`.
5. **Publicação.** Com a versão aprovada, a equipe executa `./bin/deploy.sh`. O script publica a fonte e o build estático no GitHub Pages. Confira via HTTPS a página, a URL canônica, o carregamento do Phaser, a tipografia, a primeira jogada e o retorno ao catálogo. Preserve o repositório compilado sob controle do script.

Exemplo de metadados da equipe de integração para a primeira proposta:

~~~yaml
---
layout: null
jogo: true
title: Memória de versos
kicker: Quatro pares · Quatro poemas
descricao: Encontre a palavra que mora em cada verso e guarde uma imagem para enviar a um amigo.
---
~~~

Endereço previsto para esse exemplo após aprovação e publicação: `https://www.atletas.org/games/memoria-de-versos/`.
