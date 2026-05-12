# Refund — Gerenciador de Despesas

Pequeno app front-end para registrar e remover despesas, exibindo contagem e total.

**Funcionalidades**
- Adicionar despesa com categoria, descrição e valor formatado em BRL.
- Remover despesa (clicando no ícone de remoção).
- Atualiza contador de despesas e total acumulado automaticamente.
- Tratamento de entrada para aceitar apenas valores monetários (pt-BR).

**Como usar (desenvolvimento)**
1. Abra o arquivo `index.html` no navegador (duplo-clique ou `Live Server`).
2. Preencha a descrição, selecione a categoria e insira o valor no campo `amount`.
   - O campo aceita digitação no formato numérico; o script formata para `pt-BR` (ex.: `R$ 1.234,56`).
   - Recomenda-se usar `inputmode="decimal"` no HTML para melhor teclado em dispositivos móveis.
3. Clique em adicionar; a despesa aparecerá na lista e o total será atualizado.
4. Para remover, clique no ícone de remoção ao lado da despesa.

**Estrutura do projeto**
- `index.html` — markup principal.
- `styles.css` — estilos.
- `script.js` — lógica: manipulação do DOM, formatação de valores, soma e remoção.
- `img/` — ícones das categorias e ícone de remover.

**Notas técnicas importantes**
- O `script.js` armazena o valor numérico de cada item em `data-value` (número) para somas precisas.
- Há um parser `parseBRL()` que converte strings como `R$ 1.131,23` em `1131.23` para evitar erros com separadores de milhares.
- `updateTotalAmount()` soma `data-value` de cada item, com fallback para parsing do texto exibido quando necessário.

**Possíveis melhorias**
- Persistência em `localStorage` para manter itens entre recarregamentos.
- Suporte a edição de itens.
- Validações adicionais (campos obrigatórios, limites de valor).

**Testes rápidos**
- Adicionar `R$ 1.131,23` deve resultar em total `1.131,23` (com símbolo exibido no cabeçalho).
- Adicionar e remover itens deve atualizar contador e total corretamente.