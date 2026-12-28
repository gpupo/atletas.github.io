'use strict';
const site = 'https://www.atletas.org';
const $ = seletor => document.querySelector(seletor);

// O texto original fica inteiro. A lacuna só existe durante a pergunta.
const desafios = [
  {
    slug: 'mudam-se-os-tempos', titulo: 'Mudam-se os tempos, mudam-se as vontades',
    autor: 'Luís de Camões', verso: 'Todo o mundo é composto de mudança,',
    palavra: 'mundo', alternativas: ['tempo', 'sonho'],
    pista: 'Pense no planeta inteiro. A palavra começa com M.',
    nota: '“Mundo” e “mudança” começam com o mesmo som. Leia em voz alta.'
  },
  {
    slug: 'ismalia', titulo: 'Ismália', autor: 'Alphonsus de Guimaraens',
    verso: 'Viu uma lua no céu,\nViu outra lua no mar.',
    palavra: 'mar', alternativas: ['ar', 'lar'],
    pista: 'Onde a lua pode se refletir nas ondas?',
    nota: 'A repetição de “Viu” aproxima as duas imagens da lua.'
  },
  {
    slug: 'cancao-do-exilio', titulo: 'Canção do exílio', autor: 'Gonçalves Dias',
    verso: 'Minha terra tem palmeiras,\nOnde canta o Sabiá;',
    palavra: 'Sabiá', alternativas: ['Canário', 'Pardal'],
    pista: 'O nome da ave tem três sílabas e termina em á.',
    nota: 'O canto de uma ave ajuda a lembrar um lugar. Que som lembra a sua terra?'
  }
];

let audio;
function toque(frequencia) {
  if ($('#som').ariaPressed !== 'true') return;
  try {
    audio ??= new AudioContext();
    audio.resume().catch(()=>{});
    const fonte = audio.createOscillator(), ganho = audio.createGain();
    fonte.frequency.value = frequencia;
    ganho.gain.setValueAtTime(.06,audio.currentTime);
    ganho.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.28);
    fonte.connect(ganho).connect(audio.destination);
    fonte.start();
    fonte.stop(audio.currentTime+.3);
  } catch { /* O jogo continua quando não há áudio. */ }
}

async function copiar(texto) {
  const campo = $('textarea');
  campo.hidden = true;
  try {
    await navigator.clipboard.writeText(texto);
    $('#retorno').textContent = 'Copiado. Agora é só colar.';
  } catch {
    $('#retorno').textContent = 'Selecione e copie o texto abaixo.';
    campo.hidden = false;
    campo.value = texto;
    campo.select();
  }
}

function compartilhar(item) {
  const pagina = site+'/poemas/'+item.slug;
  const mensagem = ['Lembrei de você ao ler este trecho.', item.verso,
    item.titulo+' — '+item.autor, pagina+'/'].join('\n\n');
  const pedido = [
    'Leia '+site+'/llms.txt, '+site+'/regras.md e '+pagina+'.md.',
    'Em “'+item.titulo+'”, de '+item.autor+', completei o trecho “'+item.verso+'” com a palavra “'+item.palavra+'”.',
    'Escreva uma mensagem breve e gentil para um amigo, seguindo '+site+'/modelo-mensagem.md.',
    'Cite o título e o autor. Termine a mensagem com a página de leitura '+pagina+'/',
    'Use o Markdown somente como fonte.'
  ].join('\n');
  $('#ler').href = pagina+'/';
  $('#copiar').onclick = () => copiar(mensagem);
  $('#prompt').onclick = () => copiar(pedido);
  $('#gpt').href = 'https://chatgpt.com/?q='+encodeURIComponent(pedido);
  $('#claude').href = 'https://claude.ai/new?q='+encodeURIComponent(pedido);
}

// Phaser coordena as rodadas e o viajante. Os botões HTML mantêm foco e toque nativos.
function criar() {
  const pose = criarViajante(this);
  let fila = [], atual, encerrada;
  $('#som').onclick = () => {
    const ligado = $('#som').ariaPressed !== 'true';
    $('#som').ariaPressed = String(ligado);
    $('#som').textContent = ligado ? '♪ Som ligado' : 'Som desligado';
    if (ligado) toque(660);
  };

  function rodada() {
    if (!fila.length) {
      fila = Phaser.Utils.Array.Shuffle([...desafios]);
      const inicio = atual ? fila.findIndex(item => item !== atual) : fila.indexOf(desafios[0]);
      fila.unshift(...fila.splice(inicio,1));
    }
    atual = fila.shift();
    encerrada = false;
    pose('idle');
    $('#fim').hidden = true;
    $('details').open = false;
    $('textarea').hidden = true;
    $('#retorno').textContent = $('#pista').textContent = '';
    $('#tarefa').textContent = 'Qual palavra completa o verso?';
    $('#verso').textContent = atual.verso.replace(atual.palavra,'_____');
    const grupo = $('#escolhas');
    grupo.replaceChildren();
    grupo.hidden = false;
    const opcoes = Phaser.Utils.Array.Shuffle([atual.palavra,...atual.alternativas]);
    opcoes.forEach((texto,i)=>{
      const botao = document.createElement('button');
      botao.innerHTML = '<small>'+(i+1)+'</small>';
      botao.append(texto);
      botao.onclick = () => escolher(botao,texto);
      grupo.append(botao);
    });
    $('#rodada').hidden = false;
  }

  function escolher(botao,texto) {
    if (encerrada || botao.disabled) return;
    if (texto !== atual.palavra) {
      botao.disabled = true;
      $('#pista').textContent = atual.pista;
      $('#escolhas button:enabled').focus({preventScroll:true});
      return;
    }
    encerrada = true;
    toque(784);
    pose('cheer');
    $('#tarefa').textContent = 'Você encontrou a palavra!';
    const [antes,depois] = atual.verso.split(texto);
    const destaque = document.createElement('mark');
    destaque.textContent = texto;
    $('#verso').replaceChildren(antes,destaque,depois);
    $('#pista').textContent = atual.nota;
    $('#credito').textContent = atual.titulo+' · '+atual.autor+' (trecho)';
    compartilhar(atual);
    $('#escolhas').hidden = true;
    // Evita que o segundo toque num acerto dispare uma ação na tela seguinte.
    $('#fim').hidden = false;
    $('#fim').inert = true;
    setTimeout(()=>{
      $('#fim').inert = false;
      if (document.activeElement === document.body) $('#ler').focus({preventScroll:true});
    },350);
  }

  $('#repetir').onclick = () => {
    rodada();
    $('#escolhas button').focus();
  };
  this.input.keyboard.on('keydown',evento=>{
    if (!evento.repeat && /^[123]$/.test(evento.key) && !encerrada)
      $('#escolhas').children[Number(evento.key)-1].click();
  });
  rodada();
  $('#aviso').hidden = true;
}

if (window.Phaser) {
  new Phaser.Game({
    type:Phaser.CANVAS, parent:'palco', width:900, height:300, transparent:true,
    scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
    audio:{noAudio:true}, scene:{create:criar}
  });
} else {
  $('#aviso').textContent = 'O Phaser não carregou. Verifique a conexão com www.atletas.org e recarregue a página.';
  $('#som').disabled = true;
}
