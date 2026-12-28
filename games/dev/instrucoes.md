# Instruções para o Codex CLI • atletas.org

Trabalhe em português, a partir da raiz deste kit. O objetivo é que uma pessoa encontre poesia ao brincar, perceba um detalhe do texto e possa enviar uma leitura a alguém.

## Início e escopo

- Se o desenvolvedor indicar uma tarefa, abra o arquivo em `tarefas/`. Leia a proposta correspondente em `README.md`, as regras de `material/JOGOS.md` e os critérios de `material/ENTREGA.md`. Examine o exemplo em `hello-world/`.
- Quando solicitado a implementar, entregue uma partida completa do jogo solicitado, teste e corrija o que encontrar. Se o pedido for apenas diagnóstico ou revisão, respeite esse escopo.
- Confira o estado dos arquivos antes de editar. Continue do código existente. Preserve modificações do desenvolvedor, as demais entregas, o exemplo e o verificador comum. Se a pasta do jogo ainda não existir, crie-a na raiz usando o slug definido na tarefa.
- O pacote é independente do site. A curadoria integra o protótipo ao Jekyll depois da revisão. Sem publicação, push, credenciais, alteração do site ou envio de mensagens nesta etapa.

## Dez entregas independentes

- Duas melhorias em pastas já existentes, quatro jogos com briefing e quatro criações do desenvolvedor. O Hello World é apenas um exemplo. Execute uma entrega por sessão.
- Para as melhorias, parta dos fontes do ZIP. Não substitua os jogos pelo exemplo. Para as quatro criações, use `tarefas/autoral.md` com o número e a ideia do desenvolvedor. Cada criação tem slug, pasta, teste e ficha próprios.
- O desenvolvedor define a proposta autoral. Não escolha por ele. Não trate fichas vazias como ideias aprovadas. Respeite o cronograma combinado diretamente com a curadoria.

## Implementação

- Entregue `<slug>/index.html` sem YAML, com CSS, JS e recursos próprios relativos à pasta. Funcione em HTTP local e em `/games/<slug>/`. Nada pode depender de arquivos de outra pasta do kit em tempo de execução.
- Phaser **3.60.0** obrigatório. Use exatamente os dois endereços abaixo no HTML local de cada protótipo. Essa regra prevalece sobre os exemplos Liquid da equipe de integração em JOGOS.md.
  - https://www.atletas.org/games/assets/js/phaser-3.60.0.min.js
  - https://www.atletas.org/games/assets/fonts/fonts.css
- Carregue o Phaser antes da cena. Não embarque cópias da biblioteca, fontes, CDN de reserva ou Base64. Mostre aviso útil se a biblioteca falhar. Sem instalações de runtime no jogo. Node e Playwright ficam em `qa/` e servem somente aos testes.
- Use o viajante, as cores e a tipografia do exemplo. Mantenha instruções breves, ações com pelo menos 44 × 44 px, foco visível, teclado, toque, movimento reduzido, controle de som e alternativa ao arrasto. Uma pista deve ajudar a reler. Sem vidas, punições, cronômetro ou coleta de dados.
- Comece com `material/trechos.json`. Selecione textos que atendam à mecânica. Copie só os registros necessários para o jogo. Confira a edição contra o Markdown público. Preserve autor, título, pontuação, quebras de verso e créditos. Frases do jogo e alternativas inventadas nunca saem como citação. Registre a fonte na ficha.
- Na chegada, mostre o que o jogador construiu, ofereça copiar para enviar, pedir um texto, repetir com variação e voltar à Casa de Jogos. A mensagem para a pessoa termina em `https://www.atletas.org/poemas/<slug-do-poema>/`. O pedido ao agente inclui o resultado e usa `.md` como fonte, conforme `hello-world/jogo.js`.
- Teste links de agentes inspecionando a URL e o pedido decodificado. Não abra conversas reais nem transmita dados de teste.

## Como comprovar a entrega

1. Verifique Python 3, Node.js e npm. Se necessário, rode `npm --prefix qa ci` e, dentro de `qa/`, `npx playwright install chromium`. A rede é necessária para baixar os recursos do atletas.org. Se houver bloqueio, relate qual etapa falhou e prossiga nos testes possíveis.
2. Na raiz, rode `python3 conferir.py --trechos` e `python3 conferir.py <slug>`. Ajuste o comando do Python ao sistema.
3. Escreva `qa/partidas/<slug>.cjs` usando o contrato de `qa/partidas/hello-world.cjs`. Exporte uma função assíncrona que recebe `page` e `{width, capturar, assert}`. Resolva o jogo por ações de usuário e valide o resultado visível. Não force vitória no estado interno. Trate sorteios sem depender da ordem inicial.
4. Rode `npm --prefix qa test -- <slug>`. O executor inicia um servidor temporário isolado, verifica recursos e executa a partida em 320, 390, 820 e 1280 px. Inspecione as imagens em `qa/capturas/<slug>/`. Registre início, tentativa, revelação e final. Corrija falhas sem afrouxar os critérios. Diferencie emulação de aparelho real.
5. Para a prévia humana, use `python3 -m http.server 8040 --bind 127.0.0.1` na raiz. Reutilize um servidor do kit já ativo ou escolha outra porta livre. Informe a URL local real.
6. Crie `entregas/<slug>.md` a partir de `material/ENTREGA.md`. Relate o que mudou, resultados, testes não feitos e riscos. Só marque testes efetivamente realizados. Mantenha testes e ficha fora da pasta publicável.
