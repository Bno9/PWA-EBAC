# PWA Ebac — Otimização de Performance

Aplicativo web progressivo (PWA) de gerenciamento de tarefas e painel de produtividade, otimizado com base em auditorias do Google Lighthouse.


## Relatório inicial

**Entrega de imagem:** ~29 KiB no relatório inicial
**Bloqueio de renderização e dependnecy tree:** *Render blocking requests* (570 ms estimados), *Network dependency tree*, carregamento de fonte via @import e regras CSS duplicadas ou sem uso
**Diagnósticos (bfcache):** *Page prevented back/forward cache restoration*
**Acessibilidade:** contraste insuficiente em elementos de texto secundário
**SEO:** ausência de meta tags descritivas relevantes na página


### Melhorias

**Meta tags (SEO):** adicionadas meta tags para corrigir o apontamento de SEO no Lighthouse
**Prioridade da imagem:** configurado fetchpriority="high" na imagem principal para priorizar o carregamento do recurso.
**Contraste de cores:** ajustadas as cores de texto e fundo para melhorar a legibilidade e a pontuação de acessibilidade.
**Imagem otimizada:** imagem principal convertida para .avif e redimensionada fisicamente para 300x300, alinhada às dimensões exibidas e com width/height definidos no HTML.
**Limpeza e refatoração do CSS:** removidas regras duplicadas e seletores sem uso
**JavaScript e Service Worker:** removido ouvinte duplicado de beforeinstallprompt
**Minificação:** geradas versões minificadas de HTML, CSS e JS, reduzindo o peso transferido e eliminando os alertas correspondentes no Lighthouse.
**Remoção da fonte externa:** removida a dependência externa de fonte


## Principais mudanças que mais contribuíram para a melhora

A conversão da imagem principal para `.avif` com redução de cerca de 85% no tamanho, a remoção da fonte externa e a entrega dos arquivos minificados com caminhos e cache do service worker corrigidos (sem erros 404) foram as mudanças que mais contribuíram para reduzir o peso transferido e melhorar o carregamento da página.


## Resultados (Antes vs. Depois)

As auditorias foram executadas no Google Lighthouse nas mesmas condições (mesmo dispositivo, modo de navegação e configuração de rede). Os relatórios completos e capturas de tela estão salvos em `relatorios/Antes` e `relatorios/depois`.

Os valores de métricas e tempos foram obtidos diretamente nas auditorias do Lighthouse (em segundos/milissegundos e pontuação), e os ganhos de tamanho/peso consideram a comparação direta entre os arquivos originais e os otimizados/minificados. Como a aplicação já carregava rapidamente em ambiente local, os tempos de renderização permaneceram estáveis na faixa verde, enquanto o maior impacto ocorreu na redução do peso dos ativos e nas melhorias de acessibilidade e SEO.

| Métrica | Antes | Depois | Observações |
| :--- | :--- | :--- | :--- |
| Performance (nota) | 100 | 100 | Imagem em `.avif` (~85% menor) e arquivos em `dist/` |
| First Contentful Paint (FCP) | 0.3 s | 0.3 s | — |
| Largest Contentful Paint (LCP) | 0.4 s | 0.4 s | — |
| Speed Index | 0.3 s | 0.3 s | — |
| Total Blocking Time (TBT) | 0 ms | 0 ms | — |
| Cumulative Layout Shift (CLS) | 0.014 | 0.034 | Oscilação entre testes |
| Accessibility | 93 | 100 | Contraste ajustado |
| Best Practices | 100 | 100 | — |
| SEO | 91 | 100 | Meta tags adicionadas |

### Ganhos mensuráveis em tamanho e carregamento
- **Imagem principal:** `./lista-tarefa.avif` com `4,9K` (~24 KiB em relação aos ~29 KiB apontados no relatório inicial) e dimensões `300x300`.
- **Arquivos minificados (`dist/`):**
  - HTML: `index.html` (`2,3K`) → `dist/index.min.html` (`1,8K`)
  - CSS: `style.css` (`3,9K`) → `dist/style.min.css` (`2,7K`)
  - JS: `script.js` (`4,3K`) → `dist/script.min.js` (`3,2K`)
- **Latência e requisições:** sem erros 404, sem fonte externa bloqueante e entrega estável dos recursos do PWA.