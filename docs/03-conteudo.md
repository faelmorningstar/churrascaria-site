# 03 — Conteúdo

Use os textos exatamente como estão aqui. Não reescreva nem "melhore" sem pedir ao Rafael.

## Informações gerais

| Informação | Valor |
|---|---|
| Nome | Churrascaria Roda Branca |
| Endereço | Avenida Juca Stockler, 1975 — Passos/MG |
| Telefone | (35) 3521-1836 |
| Instagram | @rodabranca_churrascaria |
| Horários | **PENDENTE** |
| Link do delivery | **PENDENTE** (plataforma contratada recentemente pela cliente) |
| WhatsApp / reservas | **PENDENTE** (confirmar com a social media se terá) |
| Facebook | **PENDENTE** (o cardápio antigo tem um link; confirmar endereço) |

**Horários:** guarde-os num formato que o JavaScript consiga ler (por exemplo, um objeto por dia da semana com abertura e fechamento), para calcular o status **"Aberto agora / Fechado agora"** e mostrar "Hoje: 11h às 15h". Considere dias com dois turnos (almoço e jantar) e o fuso de São Paulo.

## Frase da marca (do guia)

> **Desde 1967, fazendo parte do caminho.**
> Uma parada que se tornou tradição para quem passa e para quem sempre volta.

## Nossa História

Texto do cardápio impresso. Confirmar com a social media se é o mesmo "texto já pronto" que ela citou.

**NOSSA HISTÓRIA NA SUA MESA**

Nossa jornada começou em 1967, com José Osvaldo, o Zé Zoiúdo, e seu irmão Maurício Campos. O que nasceu como um ponto de apoio para caminhoneiros às margens da MG-050 logo cresceu, ganhou a presença indispensável de Milton Campos e conquistou as famílias de Passos e região.

Hoje, o Roda Branca faz parte do caminho de quem percorre as estradas de Minas Gerais. Uma parada que se tornou tradição para quem passa e para quem sempre volta.

Em 2002, a história da casa ganhou um novo capítulo, com a filha e o genro de Zé Zoiúdo dando continuidade a esse legado e assumindo o compromisso inegociável de preservar suas receitas originais e o jeito único de servir que faz parte da identidade do Roda Branca.

Mais de meio século depois, continuamos sendo uma família servindo a sua. Mais do que servir uma boa carne, temos o prazer de reunir gerações à mesa e proporcionar momentos que resgatam lembranças e permanecem na história de Passos.

Você faz parte dessa história.

*Sinta-se em casa, saboreie nossa tradição.*

**Fotos históricas:** caminhões antigos, a equipe e o fundador. Ficam em `assets/fotos/historia/`. PENDENTE: arquivos originais em boa resolução.

## Cardápio

Todo o cardápio está em `dados/cardapio.json`. Estrutura:

```
grupos[]       → Comidas, Bebidas, Para Finalizar (para agrupar a barra de categorias)
categorias[]
  id, nome, grupo
  observacao   → texto da categoria, ex.: "Acompanham arroz, fritas e entradinha do Roda."
  sabores      → só em Refrigerantes e Sucos: sabores de suco disponíveis
  pendente     → aviso para o Rafael (não exibir no site)
  itens[]
    id, nome, descricao
    precos[]   → { rotulo, valor }. rotulo null = preço único; senão "Meia"/"Inteira" ou "Meio"/"Completo"
    serve      → número de pessoas (ex.: 3 → exibir "Serve 3")
    porcao     → ex.: "9 unid."
    foto       → caminho da foto principal, ou null quando o item não tem foto (mostrar o espaço neutro)
    fotosExtras → outras fotos do mesmo item (lista, pode ser vazia), para uso futuro
    destaque   → true para aparecer em "Destaques" (PENDENTE: cliente escolher)
    pendente   → aviso para o Rafael (não exibir no site)
```

Exibição de preço: formato brasileiro, `R$ 245,00`. Use `toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })`.
