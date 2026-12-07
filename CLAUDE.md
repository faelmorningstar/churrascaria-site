# Site da Churrascaria Roda Branca — instruções para o agente

Leia este arquivo inteiro antes de qualquer tarefa. Depois leia a pasta `docs/` na ordem numérica.

## O projeto em uma frase

Site de uma churrascaria tradicional de Passos/MG (desde 1967) em que **o cardápio é o centro**: o site é um cardápio digital com uma vitrine em volta, não um site institucional que tem um cardápio.

## Quem é quem

- **Rafael**: desenvolvedor do projeto, é com ele que você conversa.
- **Cliente**: a dona do restaurante. Aprova o resultado final.
- **Social media**: cuida das redes e organizou parte do conteúdo.
- **NaMesa**: agência que criou a identidade visual (logos, ícones, cores).

## Como trabalhar com o Rafael

- **Explique o porquê de cada decisão antes de mostrar o código.**
- Use uma analogia do dia a dia antes de um termo técnico novo.
- Quando houver mais de um caminho, mostre as opções lado a lado (tabela) e recomende um.
- **Comentários dentro do código sempre em português.**
- Prefira a solução simples à elegante.
- Não pule etapas: diga cada comando que vai rodar e o que ele faz.
- Antes de uma tarefa grande, **proponha um plano e espere aprovação**. Não escreva código no primeiro pedido de uma etapa nova.

## Stack (decidida, não trocar)

- **HTML + CSS + JavaScript puro.** Sem React, Vue, Tailwind, jQuery ou qualquer framework ou etapa de build.
  - Motivo: é uma vitrine de uma página. HTML puro aparece melhor no Google e na prévia de link do WhatsApp, carrega rápido no 4G e roda em qualquer hospedagem (a hospedagem é escolha da cliente).
- Fontes do Google Fonts: **Forum** e **Roboto**.
- O cardápio vem de **`dados/cardapio.json`**, lido via `fetch`. O JavaScript monta os cards a partir dele.
- Para testar localmente é **obrigatório um servidor** (extensão Live Server do VS Code ou `python -m http.server`), porque o `fetch` não funciona abrindo o `index.html` direto do disco.

## Estrutura de pastas

```
CLAUDE.md
docs/            ← briefing, identidade, conteúdo, layout (leia antes de tudo)
dados/
  cardapio.json  ← ÚNICA fonte de nomes, descrições e preços
assets/
  logos/  icones/  fotos/<id-da-categoria>/  video/
index.html
css/
js/
```

## Regras que nunca podem ser quebradas

1. **Nunca invente, arredonde ou "corrija" preço, nome ou descrição.** Tudo vem do `cardapio.json`. Se algo parecer errado, avise o Rafael em vez de mudar.
2. **Nunca escreva itens do cardápio direto no HTML.** Preço mudou = muda só o JSON.
3. **Itens com `"pendente"` preenchido** aparecem normalmente no site, mas liste-os para o Rafael ao final de cada etapa que mexer no cardápio.
4. **Nunca redesenhe, recrie ou distorça o logo.** Use os arquivos de `assets/logos/`, respeitando os tamanhos mínimos de `docs/02-identidade.md`.
5. **Nunca use branco puro (`#FFFFFF`).** O "branco" da marca é o areia `#F9F6EA`.
6. **Não use os grafismos de caminhão** (as faixas ornamentadas). Decisão da cliente: o site é sóbrio, só a paleta entra.
7. **Mobile primeiro.** Escreva o CSS para o celular e adapte para telas maiores com `min-width`.
8. Foto que não existir: nunca uma imagem quebrada. A roda (fundo marrom com o símbolo em baixa opacidade) só aparece quando falta foto num item de uma categoria que tem outras fotos. Categoria sem nenhuma foto usa card sem o espaço da foto.

## Método de trabalho

1. Trabalhe **uma seção por vez**, na ordem de `docs/04-layout.md`.
2. Ao terminar uma seção, diga ao Rafael o que testar no navegador (celular e computador).
3. Só siga para a próxima depois que ele confirmar. Sugira um commit a cada seção pronta, com mensagem em português.

## Pendências conhecidas (não bloqueiam o trabalho)

- Horários de funcionamento
- Link da plataforma de delivery
- Se haverá WhatsApp/reservas no site
- Acompanhamentos dos pratos executivos
- Confirmação do Café Expresso e do preço da Tilápia à Parmegiana
- Itens em destaque no cardápio
- Ícones de localização, delivery e telefone (provisórios até a NaMesa entregar)
- Remover o `noindex` do `index.html` no lançamento oficial (só existe para a prévia no GitHub Pages)

Use um valor provisório claramente marcado com `<!-- PENDENTE -->` ou `// PENDENTE` onde faltar informação.
