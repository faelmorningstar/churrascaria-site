# 04 — Layout e ordem de construção

## Estrutura da página (de cima para baixo)

### 0. Faixa de aviso (opcional, desligada por padrão)
Fundo vermelho, texto areia, uma linha, com botão de fechar. Deve ser ligada e editada num lugar só (uma variável ou um pequeno JSON). Uso previsto: campanha dos 60 anos em 2027, feriados e horários especiais.

### 1. Primeira tela (hero) com vídeo
```
┌─────────────────────────────┐
│   vídeo de fundo + degradê  │
│                             │
│   [logo circular dourado]   │
│                             │
│     ● Aberto agora          │
│     Hoje: 11h às 15h        │
│                             │
│   [ VER CARDÁPIO ]  dourado │
│ [ Delivery ] [ Como chegar ]│
│                             │
│  Av. Juca Stockler, 1975    │
│  (35) 3521-1836             │
│            ⌄                │
└─────────────────────────────┘
```
- **Vídeo:** `assets/video/` com versões horizontal e vertical; `autoplay muted loop playsinline`; imagem de capa (`poster`) para quando o vídeo não tocar.
- Com `prefers-reduced-motion`, mostrar só a imagem de capa.
- **Camada escura em degradê** sobre o vídeo, mais escura atrás do texto. Ajustável por uma variável CSS.
- **"Ver Cardápio":** botão preenchido em dourado (ação principal). **Delivery** e **Como chegar:** contorno areia.
- "Como chegar" abre o Google Maps com o endereço.
- Altura: perto da tela inteira no celular, usando unidades que respeitam a barra do navegador (`svh`).
- A versão (vertical/horizontal) segue `(orientation: portrait)`, no CSS (capa) e no `js/video.js` (vídeo), e troca ao girar a tela. Economia de dados (`saveData`) também mostra só a capa. O vídeo só é baixado quando a primeira tela aparece e pausa fora de vista.
- Reavaliar na Etapa 10: celular deitado recebe o vídeo horizontal (6,9 MB).

### 2. Cardápio (o coração do site)
- **Barra de categorias fixa** no topo ao rolar, deslizando na horizontal no celular, com a **categoria atual destacada automaticamente** durante a rolagem (`IntersectionObserver`). Tocar numa categoria rola até ela.
- **Campo de busca** acima das categorias: filtra pelo nome e pela descrição, sem diferenciar acentos e maiúsculas ("file" encontra "Filé"). Mostra os resultados de todas as categorias.
- **Cabeçalho fixo compacto** com o logo horizontal, aparecendo depois que a primeira tela sai de vista.
- **Destaques** (carrossel horizontal) com itens `destaque: true`. PENDENTE: a cliente escolher. Esconder a seção se não houver nenhum.
- **Cards** com foto à direita, nome, descrição e preço:
  - celular: 1 coluna; tablet e computador: 2 colunas.
  - fundo marrom, nome em areia, preço em areia semibold (dourado sobre marrom não passa no contraste).
  - **Meia/Inteira** ou **Meio/Completo** lado a lado, os dois visíveis.
  - "Serve 3" e "9 unid." como etiquetas pequenas.
  - **Fotos com `loading="lazy"`**: com 188 itens, carregar tudo de uma vez trava o 4G.
- **Churrasco Misto** (28 combinações) e **bebidas/doses:** lista compacta, sem foto no card, para não virar uma rolagem infinita. Confirmar com o Rafael.
- Observação da categoria (ex.: "Acompanham arroz, fritas...") logo abaixo do título.
- **Referência de layout:** o cardápio virtual atual (dguests): barra de categorias, destaques e cards em 2 colunas. **Não copiar** os corações/curtidas nem o visual branco.

### 3. Nossa História
Texto de `docs/03-conteudo.md` + fotos históricas. Ícone `livro.svg`.

### 4. Horários e localização
Tabela da semana com o dia atual destacado, endereço, mapa do Google incorporado e telefone clicável (`tel:`).

### 5. Rodapé
Logo circular areia, Instagram, endereço, telefone e "Desde 1967".

## Comportamentos

- O endereço **`/#cardapio`** (para o QR code das mesas) rola direto até o cardápio ao abrir.
- O cardápio é lido do JSON ao carregar a página. Se o carregamento falhar, mostrar uma mensagem amigável com o telefone.
- **Áreas de toque de no mínimo 44×44px.**
- Texto base de pelo menos 16px no celular.
- Testar em: celular pequeno (360px), celular grande (430px), tablet (768px) e computador (1280px ou mais).

## SEO e compartilhamento

- `<title>` e `<meta name="description">` em português, mencionando churrascaria, Passos/MG e "desde 1967".
- Tags Open Graph com `simbolo-fundo-terracota.jpg`, para a prévia bonita no WhatsApp.
- `lang="pt-BR"`.

## Ordem de construção (uma etapa por vez, com aprovação do Rafael entre elas)

1. Estrutura de pastas, `index.html` base, variáveis de cor, fontes e reset de CSS
2. Primeira tela (sem vídeo ainda)
3. Cardápio: leitura do JSON e cards
4. Cardápio: barra de categorias fixa e destaque automático
5. Cardápio: busca
6. Nossa História
7. Horários, localização e rodapé
8. Status "Aberto agora" (quando os horários chegarem)
9. Vídeo da primeira tela (antecipada: feita logo depois da Etapa 3, para a demonstração à cliente)
10. SEO, Open Graph, favicon e revisão de acessibilidade e desempenho
