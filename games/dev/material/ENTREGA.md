# Ficha de entrega do jogo

Copie esta ficha para cada jogo. Marque somente o que foi testado. Guarde a ficha fora da pasta que será publicada.

## Cartão da Casa de Jogos

- Título e slug
- Chamada de até uma linha
- Descrição em uma ou duas frases
- URL prevista em https://www.atletas.org/games/
- Versão, data e responsável

## Rodada

- O que o jogador aprende
- O que faz no primeiro toque
- Como recebe uma pista e como pode tentar outra vez
- O que lê e o que leva para enviar
- O que muda na segunda partida
- Limites conhecidos e adaptações ao guia de jogos

## Fontes e permissões

| Poema, autor ou recurso | URL de origem | Trecho, alteração ou tradução | Crédito e licença |
| --- | --- | --- | --- |
| | | | |

## Testes da versão entregue

Registre navegador, sistema, emulação ou aparelho e resultado. Anexe capturas de uma jogada, de uma revelação e do resultado.

| Cenário | Dispositivo e versão | Resultado e evidência |
| --- | --- | --- |
| 320 e 390 px, toque, retrato e paisagem | | |
| 820 px, tablet | | |
| 1280 px, mouse e teclado | | |
| Partida completa e repetição | | |
| Conexão lenta, fontes indisponíveis e falha do Phaser | | |
| Movimento reduzido, silêncio, contraste e foco | | |

- [ ] Conferi o HTML local com `python3 conferir.py <slug>` e registrei o resultado.
- [ ] Recursos compartilhados carregam do domínio www.atletas.org. Sem erro de rede ou de console na partida normal.
- [ ] Nenhuma ação essencial depende só de arrastar, escutar ou distinguir cores.
- [ ] Alvos de 44 × 44 px ou maiores, sem rolagem lateral. Texto longo e rotação preservam a partida.
- [ ] Toque duplo, repetição de tecla e troca de aba não duplicam jogadas.
- [ ] Erro dá uma pista útil. A ordem original dos versos é recuperável.
- [ ] Revisei fontes, pontuação e créditos da versão que o jogo exibe e copia.
- [ ] Mensagem termina em `/poemas/<slug>/` e o pedido ao agente contém a fonte .md.
- [ ] Testei a cópia, inclusive quando o navegador nega a área de transferência. Conferi os links dos agentes sem enviar dados pessoais.
- [ ] Joguei de novo com conteúdo ou disposição diferente e voltei à Casa de Jogos.
- [ ] Entreguei todos os arquivos necessários e o código legível, sem credenciais ou cópias do Phaser.
