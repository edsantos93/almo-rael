# Almo Rael — versão original e ajustes solicitados

Cópia da página pública **https://almorael.vercel.app/**, restaurada em 17/12/2026 sem os ajustes visuais da versão clara. Após a restauração, foram solicitadas duas alterações: remover a seção “Uma tela que responde ao seu toque” e impedir que o 3D da engenharia cubra os textos e as legendas. O restante mantém a base original escura.

Prévia: **https://edsantos93.github.io/almo-rael/**

## Arquivos

- `original/`: os 23 arquivos públicos de produção, preservados byte a byte, com URLs e SHA-256 no manifesto. Todos foram novamente baixados e comparados com a Vercel em 17/12/2026: nenhuma diferença.
- `original/external/google-fonts/`: cópia do stylesheet e das dez fontes WOFF2, com manifesto e licenças OFL de Manrope e DM Mono. A página continua usando os endereços Google Fonts originais.
- `src/index.html` e `src/site.css`: HTML de entrada e CSS originais. `src/site.js`: código de produção com a seção interativa e sua inicialização removidas. O código-fonte de desenvolvimento não disponibilizado pela Vercel não está acessível por esse link.
- `src/adjustments.css`: correção restrita à engenharia, com área própria para a cena 3D, legendas e textos.
- `docs/`: publicação no GitHub Pages. O prefixo dos assets é adaptado para `/almo-rael/assets/`; as referências ao JS e CSS recebem uma versão por hash para atualizar o cache após mudanças.
- `scripts/build.py`: gera a publicação e valida os hashes do arquivo original.
- `scripts/verify-copy.py`: valida a integridade do arquivo original e compara a publicação com as fontes atuais, incluindo os ajustes e as versões dos assets.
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

A restauração exata está no commit `01a16f7bd9e8d2c119ed5733256de1f31a413ce7`. As alterações posteriores estão descritas em `project-notes/adjustments-2026-12-17.md`.

## Backup da versão clara

A versão anterior está preservada na branch [`backup/versao-clara-2026-12-17`](https://github.com/edsantos93/almo-rael/tree/backup/versao-clara-2026-12-17) e na tag `backup-versao-clara-2026-12-17`, ambas apontando para `b4338a9a4cac9ae8cac4beb926724c97dacf6443`. Os backups anteriores também foram mantidos.

O formulário restaurado é o original, em três etapas, com envio pelo WhatsApp. A integração de e-mail preparada na versão clara está somente no backup; nenhuma mensagem de teste ou ativação foi enviada.
