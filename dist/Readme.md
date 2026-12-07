# PWA Ebac — Otimização de Performance

Aplicativo web progressivo (PWA) de gerenciamento de tarefas e painel de produtividade, otimizado com base em auditorias do Google Lighthouse.

## Relatório inicial


- **Entrega de imagem:** ~29 KiB no relatório inicial
- **Bloqueio de renderização e dependnecy tree:** *Render blocking requests* (570 ms estimados), *Network dependency tree*, carregamento de fonte via `@import` e regras CSS duplicadas ou sem uso.
- **Diagnósticos (bfcache):** *Page prevented back/forward cache restoration* 
- **Acessibilidade:** contraste insuficiente em elementos de texto secundário.
- **SEO:** ausência de meta tags descritivas relevantes na página.



### Melhorias
- **Meta tags (SEO):** adicionadas meta tags para corrigir o apontamento de SEO no Lighthouse
- **Prioridade da imagem:** configurado fetchpriority="high" na imagem principal para priorizar o carregamento do recurso.
- **Contraste de cores:** ajustadas as cores de texto e fundo para melhorar a legibilidade e a pontuação de acessibilidade.
- **Imagem otimizada:** imagem principal convertida para .avif e redimensionada fisicamente para 300x300, alinhada às dimensões exibidas e com width/height definidos no HTML.
- **Limpeza e refatoração do CSS:** removidas regras duplicadas e seletores sem uso
- **JavaScript e Service Worker:** removido ouvinte duplicado de beforeinstallprompt
- **Minificação:** geradas versões minificadas de HTML, CSS e JS, reduzindo o peso transferido e eliminando os alertas correspondentes no Lighthouse.
- **Remoção da fonte externa:** removida a dependência externa de fonte 
