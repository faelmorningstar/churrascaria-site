// =========================================================
// Cardápio: lê dados/cardapio.json e monta categorias, cards e listas.
// Preço, nome ou descrição mudou? Mude só o JSON, nunca este arquivo.
// =========================================================

// Categorias mostradas em lista compacta, sem foto (decisão de aparência, não de conteúdo)
const CATEGORIAS_LISTA = [
  'churrasco-misto',
  'aguas',
  'refrigerantes-e-sucos',
  'cervejas-garrafa',
  'long-necks',
  'doses',
];

// Ícone ao lado do título da categoria (arquivos em assets/icones/)
const ICONES = {
  churrasco: 'espeto',
  especiais: 'chama',
};

// Troca caracteres especiais por códigos HTML: um "&" ou "<" digitado no JSON não quebra o card
function escaparHTML(texto) {
  const codigos = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(texto).replace(/[&<>"']/g, (caractere) => codigos[caractere]);
}

// 245 → "R$ 245,00"
function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Um ou mais preços lado a lado. Com rótulo (Meia/Inteira, Meio/Completo), o rótulo fica em cima do valor
function precosHTML(precos) {
  const html = precos.map((preco) => `
    <span class="preco">
      ${preco.rotulo ? `<span class="preco-rotulo">${escaparHTML(preco.rotulo)}</span>` : ''}
      ${formatarPreco(preco.valor)}
    </span>`).join('');
  return `<div class="precos">${html}</div>`;
}

// "Serve 3" e "9 unid." como etiquetas pequenas
function etiquetasHTML(item) {
  const etiquetas = [];
  if (item.serve) etiquetas.push(`Serve ${escaparHTML(item.serve)}`);
  if (item.porcao) etiquetas.push(escaparHTML(item.porcao));
  if (etiquetas.length === 0) return '';
  return `<p class="etiquetas">${etiquetas.map((t) => `<span class="etiqueta">${t}</span>`).join('')}</p>`;
}

// A miniatura tem o mesmo nome da foto grande, dentro da pasta mini/
const miniaturaDe = (foto) => foto.replace('assets/fotos/cardapio/', 'assets/fotos/cardapio/mini/');

// O que o leitor de tela anuncia no botão: a foto que aparece no próximo toque
function rotuloProximaFoto(nome, indiceProxima, total) {
  return `Próxima foto de ${nome} (${indiceProxima + 1} de ${total})`;
}

// Foto do card (miniatura). Com mais de uma foto, vira um botão que troca a foto a cada toque.
// Sem foto: a roda aparece só se a categoria tem outras fotos; senão, o card fica sem o espaço da foto.
function fotoHTML(item, categoriaTemFoto) {
  if (!item.foto) {
    return categoriaTemFoto ? '<div class="card-foto card-foto-vazia"></div>' : '';
  }
  const fotos = [item.foto, ...(item.fotosExtras || [])].map(miniaturaDe);
  const img = `<img class="card-foto" src="${escaparHTML(fotos[0])}" width="96" height="96" loading="lazy" alt="">`;
  if (fotos.length < 2) return img;

  return `
    <button type="button" class="card-foto-botao" data-fotos="${escaparHTML(JSON.stringify(fotos))}" data-atual="0"
            aria-label="${escaparHTML(rotuloProximaFoto(item.nome, 1, fotos.length))}">
      ${img}
      <span class="card-foto-seta" aria-hidden="true">›</span>
    </button>`;
}

// Toque na miniatura: mostra a próxima foto (1 → 2 → 3 → volta para a 1)
async function mostrarProximaFoto(botao) {
  if (botao.dataset.trocando) return; // toque enquanto a próxima ainda carrega: ignora, para não embaralhar
  const fotos = JSON.parse(botao.dataset.fotos);
  const proxima = (Number(botao.dataset.atual) + 1) % fotos.length;

  // Primeiro toque: já pede as fotos seguintes, para os próximos toques serem instantâneos
  if (proxima === 1) fotos.slice(2).forEach((foto) => { new Image().src = foto; });

  botao.dataset.trocando = 'sim';
  try {
    // Baixa e prepara a próxima fora da tela; a foto atual continua visível até ela ficar pronta
    const nova = new Image();
    nova.src = fotos[proxima];
    await nova.decode();

    botao.querySelector('img').src = fotos[proxima];
    botao.dataset.atual = proxima;
    const nome = botao.closest('.card').querySelector('.card-nome').textContent;
    botao.setAttribute('aria-label', rotuloProximaFoto(nome, (proxima + 1) % fotos.length, fotos.length));
  } catch {
    // Falhou (arquivo faltando, internet caiu): a foto atual fica na tela, sem erro
  } finally {
    delete botao.dataset.trocando;
  }
}

function cardHTML(item, categoriaTemFoto) {
  return `
    <article class="card">
      <div class="card-texto">
        <h4 class="card-nome">${escaparHTML(item.nome)}</h4>
        ${item.descricao ? `<p class="card-descricao">${escaparHTML(item.descricao)}</p>` : ''}
        ${etiquetasHTML(item)}
        ${precosHTML(item.precos)}
      </div>
      ${fotoHTML(item, categoriaTemFoto)}
    </article>`;
}

function linhaListaHTML(item) {
  return `
    <li class="lista-item">
      <div>
        <p class="lista-nome">${escaparHTML(item.nome)}</p>
        ${item.descricao ? `<p class="lista-descricao">${escaparHTML(item.descricao)}</p>` : ''}
        ${etiquetasHTML(item)}
      </div>
      ${precosHTML(item.precos)}
    </li>`;
}

function categoriaHTML(categoria) {
  const nomeIcone = ICONES[categoria.id] || (categoria.grupo === 'bebidas' ? 'caneca' : null);
  const icone = nomeIcone ? `<span class="icone icone-${nomeIcone}" aria-hidden="true"></span>` : '';

  let itens;
  if (CATEGORIAS_LISTA.includes(categoria.id)) {
    itens = `<ul class="itens lista">${categoria.itens.map(linhaListaHTML).join('')}</ul>`;
  } else {
    const temFoto = categoria.itens.some((item) => item.foto);
    itens = `<div class="itens">${categoria.itens.map((item) => cardHTML(item, temFoto)).join('')}</div>`;
  }

  return `
    <section class="categoria" id="${escaparHTML(categoria.id)}">
      <h3 class="categoria-titulo">${icone}${escaparHTML(categoria.nome)}</h3>
      ${categoria.observacao ? `<p class="categoria-observacao">${escaparHTML(categoria.observacao)}</p>` : ''}
      ${itens}
      ${categoria.sabores ? `<p class="categoria-sabores">Sabores de suco: ${categoria.sabores.map(escaparHTML).join(', ')}.</p>` : ''}
    </section>`;
}

// Barra de categorias: um bloco por grupo do JSON (Comidas, Bebidas, Para Finalizar).
// O nome do grupo fica preso à esquerda enquanto se desliza pelas categorias dele (só CSS).
// As setas são só para mouse (o CSS esconde no celular); teclado e leitor de tela usam os links
function barraHTML(dados) {
  const grupos = dados.grupos.map((grupo) => {
    const categorias = dados.categorias.filter((categoria) => categoria.grupo === grupo.id);
    if (categorias.length === 0) return ''; // grupo vazio no JSON: fica fora da barra em vez de quebrar o cardápio
    const links = categorias
      .map((categoria) => `<a class="barra-link" href="#${escaparHTML(categoria.id)}">${escaparHTML(categoria.nome)}</a>`)
      .join('');
    // O nome do grupo também é link: leva à primeira categoria dele (BEBIDAS → Águas)
    return `
      <div class="barra-grupo">
        <a class="barra-grupo-nome" href="#${escaparHTML(categorias[0].id)}">${escaparHTML(grupo.nome)}</a>${links}
      </div>`;
  }).join('');

  return `
    <nav class="barra" aria-label="Categorias do cardápio">
      <button type="button" class="barra-seta barra-seta-esquerda" tabindex="-1" aria-hidden="true">‹</button>
      <div class="barra-trilho">${grupos}</div>
      <button type="button" class="barra-seta barra-seta-direita" tabindex="-1" aria-hidden="true">›</button>
    </nav>`;
}

async function carregarCardapio() {
  const destino = document.getElementById('cardapio-conteudo');
  try {
    // no-cache: o navegador confere se o JSON mudou a cada visita, para nunca mostrar preço antigo
    const resposta = await fetch('dados/cardapio.json', { cache: 'no-cache' });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const dados = await resposta.json();
    // Monta tudo num texto só e escreve na página uma vez (mais rápido que 188 escritas)
    destino.innerHTML = barraHTML(dados) + dados.categorias.map(categoriaHTML).join('');

    // O navegador pula para o #endereço (ex.: /#cardapio do QR code) antes do cardápio existir,
    // e a montagem interrompe o pulo no meio. Refaz o pulo, direto, agora que tudo está na página.
    const alvo = location.hash && document.getElementById(location.hash.slice(1));
    if (alvo) alvo.scrollIntoView({ behavior: 'instant' });
  } catch (erro) {
    console.error('Erro ao carregar o cardápio:', erro);
    destino.innerHTML = `
      <p class="cardapio-aviso">
        Não conseguimos carregar o cardápio agora.
        Ligue para <a href="tel:+553535211836">(35) 3521-1836</a>.
      </p>`;
  } finally {
    // Avisa o js/video.js que a página já está na posição final (com ou sem erro)
    document.dispatchEvent(new Event('cardapio-pronto'));
  }
}

// Um "ouvido" só para todas as miniaturas (os cards ainda nem existem quando esta linha roda)
document.getElementById('cardapio-conteudo').addEventListener('click', (evento) => {
  const botao = evento.target.closest('.card-foto-botao');
  if (botao) mostrarProximaFoto(botao);
});

carregarCardapio();
