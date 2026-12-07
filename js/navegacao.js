// =========================================================
// Navegação: cabeçalho compacto e barra de categorias do cardápio.
// A barra é montada pelo js/cardapio.js; aqui fica só o comportamento.
// =========================================================

// ---------- Cabeçalho: aparece quando a primeira tela sai de vista ----------
const cabecalho = document.querySelector('.cabecalho');

// -1px: mesmo motivo do js/video.js (a primeira tela só "encostando" na janela não conta como visível)
new IntersectionObserver(([entrada]) => {
  cabecalho.classList.toggle('visivel', !entrada.isIntersecting);
}, { rootMargin: '-1px 0px' }).observe(document.querySelector('.hero'));

// ---------- Barra de categorias ----------
function iniciarBarra() {
  const barra = document.querySelector('.barra');
  if (!barra) return; // o JSON não carregou: não há barra nem categorias

  const trilho = barra.querySelector('.barra-trilho');
  const links = [...trilho.querySelectorAll('.barra-link')];
  const secoes = links.map((link) => document.getElementById(link.hash.slice(1)));

  // Altura de cabeçalho + barra, lida das variáveis do CSS (uma fonte só para as duas coisas)
  const raiz = getComputedStyle(document.documentElement);
  const alturaTopo =
    parseFloat(raiz.getPropertyValue('--altura-cabecalho')) +
    parseFloat(raiz.getPropertyValue('--altura-barra'));

  // Destaca o link da seção e rola só a barra até ele.
  // (link.scrollIntoView rolaria a página também, brigando com o dedo no meio da rolagem)
  function ativar(secao) {
    const link = secao && links[secoes.indexOf(secao)];
    if (link && link.hasAttribute('aria-current')) return; // já é a ativa
    links.forEach((outro) => outro.removeAttribute('aria-current'));
    if (!link) return; // acima da primeira categoria: nenhuma ativa

    link.setAttribute('aria-current', 'location'); // o CSS pinta de dourado quem tem este atributo
    // Desconta o nome do grupo preso à esquerda, senão o link pararia escondido embaixo dele
    const nomeGrupo = link.parentElement.querySelector('.barra-grupo-nome');
    trilho.scrollTo({ left: link.offsetLeft - nomeGrupo.offsetWidth - 8 });
  }

  // Seção ativa = a primeira (de cima para baixo) que cruza a faixa logo abaixo da barra.
  // A faixa vai do pé da barra até 40% da tela: o título vira "atual" ao chegar perto do topo.
  // Exceção: no fim da página as últimas categorias (curtas) nunca chegam ao topo;
  // aí vale a última que aparece na tela
  const visiveis = new Set();
  let travado = false; // ligado depois de um toque, até a pessoa rolar por conta própria

  function atualizar() {
    if (travado) return;
    const noFim = innerHeight + scrollY >= document.documentElement.scrollHeight - 2; // -2: arredondamento
    const ultimaNaTela = noFim && secoes.findLast((secao) => secao.getBoundingClientRect().top < innerHeight);
    ativar(ultimaNaTela || secoes.find((secao) => visiveis.has(secao)));
  }

  // O observador só anota quem está na faixa; quem decide o destaque é o atualizar()
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) visiveis.add(entrada.target);
      else visiveis.delete(entrada.target);
    });
    atualizar();
  }, { rootMargin: `-${alturaTopo}px 0px -60% 0px` });
  secoes.forEach((secao) => observador.observe(secao));

  // A cada rolagem também, para perceber a chegada ao fim da página (ali nenhuma seção cruza a faixa)
  addEventListener('scroll', atualizar, { passive: true });

  // ---------- Toque numa categoria (ou no nome do grupo) ----------
  // A trava só solta quando a PESSOA rola: roda do mouse/trackpad, dedo na página, tecla de rolagem
  // ou clique fora da barra (clicar/arrastar a barra de rolagem do navegador dispara pointerdown).
  // A rolagem automática do toque não solta: assim "Licores" continua destacado mesmo sem chegar ao topo
  function destravar(evento) {
    if (!travado) return;
    // Dedo ou clique na barra de categorias (links, setas): está procurando outra categoria, não rolando a página
    if (evento.type !== 'wheel' && evento.type !== 'keydown' && evento.target.closest?.('.barra')) return;
    travado = false;
    atualizar();
  }
  const TECLAS_DE_ROLAGEM = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
  addEventListener('wheel', destravar, { passive: true });
  addEventListener('touchmove', destravar, { passive: true });
  addEventListener('pointerdown', destravar);
  addEventListener('keydown', (evento) => { if (TECLAS_DE_ROLAGEM.includes(evento.key)) destravar(evento); });

  trilho.addEventListener('click', (evento) => {
    const link = evento.target.closest('.barra-link, .barra-grupo-nome');
    if (!link) return;
    // Não grava #categoria no endereço: o "Voltar" do celular sai do site, sem passar categoria por categoria
    evento.preventDefault();
    const secao = document.getElementById(link.hash.slice(1));

    // Destaca já o destino e trava, para o destaque não piscar pelas categorias do meio do caminho
    ativar(secao);
    travado = true;
    // Respeita o scroll-margin-top (título livre da barra) e o "menos movimento" do CSS
    secao.scrollIntoView();
  });

  // ---------- Setas (só aparecem com mouse; o CSS esconde no celular) ----------
  const [setaEsquerda, setaDireita] = barra.querySelectorAll('.barra-seta');

  // Some a seta da ponta já alcançada (-1: arredondamento de telas com zoom)
  function atualizarSetas() {
    const fim = trilho.scrollWidth - trilho.clientWidth;
    setaEsquerda.classList.toggle('escondida', trilho.scrollLeft <= 1);
    setaDireita.classList.toggle('escondida', trilho.scrollLeft >= fim - 1);
  }

  // Uma "página" para o lado: 80% da largura, para a última categoria à vista continuar à vista
  setaEsquerda.addEventListener('click', () => trilho.scrollBy({ left: -trilho.clientWidth * 0.8 }));
  setaDireita.addEventListener('click', () => trilho.scrollBy({ left: trilho.clientWidth * 0.8 }));
  trilho.addEventListener('scroll', atualizarSetas, { passive: true });
  addEventListener('resize', atualizarSetas);
  atualizarSetas();
}

// A barra só existe depois que o cardápio monta (o aviso sai do js/cardapio.js)
document.addEventListener('cardapio-pronto', iniciarBarra, { once: true });
