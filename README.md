# Almo Rael — cópia da versão original

Cópia da página pública **https://almorael.vercel.app/**, restaurada em 17/12/2026 sem os ajustes visuais da versão clara. Cores, fontes, textos, dimensões, imagens, vídeo, animações, cenas 3D e formulário originais preservados.

Prévia: **https://edsantos93.github.io/almo-rael/**

## Arquivos

- `original/`: os 23 arquivos públicos de produção, preservados byte a byte, com URLs e SHA-256 no manifesto. Todos foram novamente baixados e comparados com a Vercel em 17/12/2026: nenhuma diferença.
- `original/external/google-fonts/`: cópia do stylesheet e das dez fontes WOFF2, com manifesto e licenças OFL de Manrope e DM Mono. A página continua usando os endereços Google Fonts originais.
- `src/index.html`, `src/site.js`, `src/site.css`: HTML, JavaScript e CSS originais, sem mudanças. É o código de produção entregue ao navegador; o código-fonte de desenvolvimento não disponibilizado pela Vercel não está acessível por esse link.
- `docs/`: publicação no GitHub Pages. Apenas o prefixo de 22 URLs de assets no HTML e JS foi adaptado de `/assets/` para `/almo-rael/assets/`. Não há alterações de conteúdo, estilo ou comportamento.
- `scripts/build.py`: gera a publicação e valida os hashes do arquivo original.
- `scripts/verify-copy.py`: compara fonte e publicação com os bytes originais, descontando somente o prefixo de hospedagem.
- `scripts/verify-published.py`: compara cada arquivo do build com o GitHub Pages.

## Build e conferência

Requisito: Python 3. Não há dependências para instalar.

```sh
python scripts/build.py
python scripts/verify-copy.py
python scripts/verify-published.py
```

Também é possível usar `npm run build` e `npm test`. O último comando acima deve ser executado após a publicação terminar.

Para prévia local:

```sh
python scripts/build.py --out .preview/almo-rael
python -m http.server 4173 --directory .preview
```

Abrir http://localhost:4173/almo-rael/. Hospedagem: branch `main`, pasta `/docs`.

## Backup da versão clara

A versão anterior está preservada na branch [`backup/versao-clara-2026-12-17`](https://github.com/edsantos93/almo-rael/tree/backup/versao-clara-2026-12-17) e na tag `backup-versao-clara-2026-12-17`, ambas apontando para `b4338a9a4cac9ae8cac4beb926724c97dacf6443`. Os backups anteriores também foram mantidos.

O formulário restaurado é o original, em três etapas, com envio pelo WhatsApp. A integração de e-mail preparada na versão clara está somente no backup; nenhuma mensagem de teste ou ativação foi enviada.
