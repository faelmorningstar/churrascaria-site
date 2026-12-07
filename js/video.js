// =========================================================
// Vídeo da primeira tela: escolhe a versão vertical (celular em pé)
// ou horizontal (computador, tela deitada) e só toca quando está à vista.
// A capa (imagem) vem do CSS e fica sozinha sempre que o vídeo não toca.
// =========================================================

const VIDEO_VERTICAL = 'assets/video/intro-vertical.mp4';
const VIDEO_HORIZONTAL = 'assets/video/intro-horizontal.mp4';

const video = document.querySelector('.hero-video');
const hero = document.querySelector('.hero');

// Mesma regra do CSS da capa. 'change' só dispara ao girar a tela;
// a barra de endereço do celular encolhendo na rolagem não dispara (o 'resize' dispararia)
const emPe = matchMedia('(orientation: portrait)');

// Quem pediu menos movimento ou economia de dados fica só com a capa: o vídeo nem é baixado
const semVideo =
  matchMedia('(prefers-reduced-motion: reduce)').matches ||
  navigator.connection?.saveData === true;

let heroVisivel = false;

function tocar() {
  // Coloca o arquivo certo (na primeira vez ou depois de girar a tela)
  const arquivo = emPe.matches ? VIDEO_VERTICAL : VIDEO_HORIZONTAL;
  if (!video.src.endsWith(arquivo)) {
    video.classList.remove('tocando'); // volta a capa enquanto a outra versão carrega
    video.src = arquivo;
  }

  // play() pode ser recusado (iPhone em economia de bateria bloqueia autoplay).
  // O catch trata a recusa sem erro no console: o vídeo fica invisível e a capa aparece
  video.play()
    .then(() => video.classList.add('tocando'))
    .catch(() => video.classList.remove('tocando'));
}

if (!semVideo) {
  // Só começa a vigiar depois que o cardápio montou: quem chega pelo QR code (/#cardapio)
  // já está lá embaixo e não baixa o vídeo. De quebra, no 4G o cardápio baixa primeiro.
  // (O cardapio.js roda antes deste arquivo, mas o aviso só sai quando o JSON chega.)
  document.addEventListener('cardapio-pronto', () => {
    // Toca só com a primeira tela à vista; pausa quando a pessoa desce para o cardápio (poupa bateria)
    new IntersectionObserver(([entrada]) => {
      heroVisivel = entrada.isIntersecting;
      if (heroVisivel) tocar();
      else video.pause();
      // -1px: parado no início do cardápio, a primeira tela só "encosta" na janela; sem isso contaria como visível
    }, { rootMargin: '-1px 0px' }).observe(hero);
  }, { once: true });

  // Girou a tela: troca a versão. Fora de vista, a troca espera a primeira tela voltar
  emPe.addEventListener('change', () => {
    if (heroVisivel) tocar();
  });
}
