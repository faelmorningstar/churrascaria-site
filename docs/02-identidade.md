# 02 — Identidade visual

Fonte: Guia de Identidade Visual da agência NaMesa (agosto de 2026). O guia é confidencial e não está no repositório. Tudo o que importa para o site está aqui.

## Paleta e papel de cada cor

O contraste foi medido sobre o fundo preto. Regra de acessibilidade: mínimo 4,5 para texto comum, 3 para texto grande e ícones.

| Cor | Hex | Significado na marca | Contraste no preto | Papel no site |
|---|---|---|---|---|
| Preto | `#000000` | Força e tradição | — | **Fundo principal** |
| Areia | `#F9F6EA` | Substitui o branco | 19,4 | **Todo o texto** e logos |
| Dourado | `#A17737` | O calor das brasas | 5,2 | **Destaque principal**: botão "Ver Cardápio", categoria ativa, linhas finas. **Não nos preços**: sobre o marrom dos cards o contraste cai para 3,5 (abaixo de 4,5); preços ficam em areia semibold |
| Marrom | `#46220F` | Madeira e couro | 1,4 | **Só superfície**: fundo dos cards e do cabeçalho fixo |
| Terracota | `#AA4825` | Tijolos | 3,7 | **Destaque raro**: ícones, status "Fechado agora" |
| Vermelho | `#751717` | A carne | 1,9 | **Reservado**: fundo da faixa de aviso/campanha, com texto areia (contraste 10,2) |

**Regras:**
- **Nunca use `#FFFFFF`.** O branco da marca é o areia.
- **Dourado em pouco espaço.** É a gravata dourada num terno preto: se tudo for destaque, nada é destaque.
- Marrom e vermelho **nunca** como cor de texto sobre o preto.

Sugestão de variáveis CSS:
```css
:root {
  --preto: #000000;
  --areia: #F9F6EA;
  --dourado: #A17737;
  --marrom: #46220F;
  --terracota: #AA4825;
  --vermelho: #751717;
}
```

## Tipografia

| Fonte | Uso | Regra |
|---|---|---|
| **Forum** | Títulos de seção e de categoria | Preferencialmente **CAIXA ALTA**, com espaçamento entre letras levemente aberto |
| **Roboto** | Textos, descrições, preços, botões | Pesos: 300 (light), 400 (regular), 600 (semibold) |

As duas são gratuitas no Google Fonts.

## Logos (`assets/logos/`)

Todos em PNG com fundo transparente.

| Arquivo | Descrição | Onde usar | Largura mínima |
|---|---|---|---|
| `logo-circular-dourado.png` | Circular, dourado + areia, com "Desde 1967" | Primeira tela | 170px |
| `logo-horizontal-dourado.png` | Horizontal (roda no lugar do "O"), dourado + areia, sem data | Cabeçalho fixo | 40px de altura |
| `logo-circular-areia.png` | Circular, só areia | Rodapé | 90px |
| `logo-circular-preto.png` | Circular, preto | Reserva para fundo areia | 170px |
| `simbolo-fundo-preto.jpg` | Só a roda, quadrado preto | Ícone da aba (favicon) | 20px |
| `simbolo-fundo-terracota.jpg` | Só a roda, quadrado terracota | Imagem de prévia do link (Open Graph) | — |

**Área de reserva:** espaço livre ao redor do logo igual à metade do diâmetro do símbolo da roda. Nada encosta no logo.

Os logos circulares **já contêm** "Roda Branca", "Churrascaria" e "Desde 1967". Não repita esses textos ao lado deles.

## Ícones (`assets/icones/`)

SVGs de uma cor só, criados pela NaMesa. No site, troque o `fill` por `currentColor` para pintar via CSS.

| Arquivo | Ícone | Uso |
|---|---|---|
| `espeto.svg` | Espetinho de churrasco | Categoria Churrasco |
| `livro.svg` | Livro aberto com coração | Seção Nossa História |
| `chama.svg` | Chama | Destaques / Especiais da Casa |
| `caneca.svg` | Caneca de chopp | Categorias de bebidas |
| `calendario.svg` | Calendário | Horários |

**Provisórios** (a NaMesa ainda vai entregar): localização, delivery e telefone. Use ícones simples de linha, com traço uniforme e pontas arredondadas, o mais próximo possível do estilo acima, e marque com `PENDENTE`.

## Fotos

Estilo do guia: **luz quente e natural, fundo desfocado**, enquadramentos variados. Nas fotos de produto, evite moldura branca. Os cards usam fundo marrom.

**Onde ficam:**
- `assets/fotos/cardapio/`: versões **comprimidas para web** (lado maior 1200px, cerca de 140 KB cada). **É a pasta que o site usa** e que entra no git.
- `assets/fotos/cardapio-imagens/`: originais em alta resolução. Fica **fora do git** (`.gitignore`) e nunca é usada pelo site.

Nome dos arquivos: `<nome><número>.jpg`, sem hífen antes do número (ex.: `picanha-fatiada1.jpg`). O número 1 é a foto principal.

**Nunca monte o caminho da foto a partir do nome do item.** O caminho certo está no campo `foto` de cada item no `cardapio.json`, porque alguns nomes de arquivo são diferentes do id (ex.: `gin-mule1.jpg` é a foto do item `gin-gin-mule`), e uma foto pode servir a mais de um item (os 4 chopps usam `chopp1.jpg`).
