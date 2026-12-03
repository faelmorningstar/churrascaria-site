# 01 — Briefing

## O restaurante

Churrascaria Roda Branca, em Passos/MG. Fundada em 1967 por José Osvaldo, o Zé Zoiúdo, como ponto de apoio para caminhoneiros às margens da MG-050. É a churrascaria mais tradicional da cidade. Desde 2002 é tocada pela filha e pelo genro do fundador, que mantêm as receitas originais.

O nome vem das rodas dos caminhões, e as janelas do restaurante são redondas e brancas por causa disso.

## O que a cliente pediu (palavras dela)

> "eu imagino o site com fundo preto né com a identidade e tal da churrascaria e eu acho importante assim, a pessoa já abrir o site e já ser direcionada sabe, ela abre o site e já tem ali o que ela procura né, o cardápio, horários, essas coisas, sem precisar entrar no menuzinho do site, sem precisar procurar."

**Tradução em requisitos:**
- Fundo preto, com a identidade da marca.
- Na **primeira tela**, sem clicar em menu: acesso ao cardápio, horário, endereço e contato.
- Nada de esconder informação importante dentro de menu hambúrguer.

## O que a social media pediu

Seções: **Sobre nós** (história, texto pronto), **Cardápio** (fotos e descrições) e **Delivery** (link para a plataforma que a cliente contratou).

## Decisões já tomadas

| Decisão | Motivo |
|---|---|
| **O cardápio é o centro do site** | Definição do Rafael com a cliente: o site é decorrente do cardápio |
| **Uma página só**, com as "abas" virando atalhos para seções | Atende a cliente (tudo à vista) e a social media (seções nomeadas) |
| **Primeira tela com vídeo de fundo** + camada escura em degradê | Vídeo das carnes sendo preparadas; a camada garante leitura do texto |
| **Design sóbrio:** preto com poucos destaques de cor | A cliente não quer os grafismos de caminhão; só a paleta |
| **"Desde 1967"** em vez de "há X anos" | Nunca fica desatualizado. Em 2027 haverá campanha de 60 anos nas redes |
| **Espaço de aviso no topo**, desligado por padrão | Para a campanha dos 60 anos e futuros avisos (feriados, horários especiais) |
| **Foco em responsividade e facilidade de uso** | São 188 itens; a maioria vai acessar pelo celular |

## QR code nas mesas

Hoje existe um QR code nas mesas que leva ao cardápio antigo (dguests). Quando o site estiver no ar, um novo QR code vai apontar para o site. Por isso o endereço `/#cardapio` deve levar **direto ao cardápio**, pulando a primeira tela (quem está na mesa só quer o cardápio).

## Público

- Famílias de Passos e região, de todas as idades (inclusive idosos: letras legíveis, botões grandes).
- Viajantes da MG-050 procurando onde parar.
- Pessoas na mesa do restaurante, via QR code.
