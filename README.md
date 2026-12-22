# Almo Rael — versão original e ajustes solicitados

Cópia da página pública **https://almorael.vercel.app/**, restaurada em 17/12/2026. A versão atual mantém a paleta original escura e reaplica os ajustes de conteúdo, navegação, fotos e legibilidade do PDF da cliente, conforme solicitação de 18/12/2026. O estado de cada item e as pendências estão em [conferência do PDF](project-notes/pdf-adjustments-dark-2026-12-18.md).

Prévia: **https://edsantos93.github.io/almo-rael/**

## Arquivos

- `original/`: os 23 arquivos públicos de produção, preservados byte a byte, com URLs e SHA-256 no manifesto. Todos foram novamente baixados e comparados com a Vercel em 17/12/2026: nenhuma diferença.
- `original/external/google-fonts/`: cópia do stylesheet e das dez fontes WOFF2, com manifesto e licenças OFL de Manrope e DM Mono. A página continua usando os endereços Google Fonts originais.
- `src/index.html` e `src/site.css`: HTML de entrada e CSS originais. `src/site.js`: vendor de produção preservado e conteúdo atualizado conforme o PDF. O código-fonte de desenvolvimento não disponibilizado pela Vercel não está acessível por esse link.
- `src/adjustments.css`: correção restrita à engenharia, com área própria para a cena 3D, legendas e textos.
- `src/client-adjustments.css`: apresentação dos carrosséis, formulário único, novos registros reais e melhorias de leitura, usando a paleta original.
- `src/interactions.js`: carrosséis, validação e preparação de envio por WhatsApp/e-mail. `tests/`: 23 testes de formulário com transporte simulado, sem submissão real.
- `public/assets/`: 22 imagens preservadas do backup anterior e uma foto de Sistema Lift identificada no Drive. Hashes e origens em `project-notes/media-restored-2026-12-18.json`.
- `docs/`: publicação no GitHub Pages. O prefixo dos assets é adaptado para `/almo-rael/assets/`; as referências ao JS e CSS recebem uma versão por hash para atualizar o cache após mudanças.
- `scripts/build.py`: gera a publicação e valida os hashes do arquivo original.
- `scripts/verify-copy.py`: valida a integridade do arquivo original e compara a publicação com as fontes atuais, incluindo os ajustes e as versões dos assets.
- `scripts/verify-published.py`: compara cada arquivo do build com o GitHub Pages.

## Build e conferência

Requisitos: Python 3 e Node.js 20 ou superior para os testes. Não há dependências para instalar.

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

A restauração exata está no commit `01a16f7bd9e8d2c119ed5733256de1f31a413ce7`. As duas primeiras correções estão em `project-notes/adjustments-2026-12-17.md`; a reaplicação completa do PDF está na conferência de 18/12/2026.

## Backup da versão clara

A versão anterior está preservada na branch [`backup/versao-clara-2026-12-17`](https://github.com/edsantos93/almo-rael/tree/backup/versao-clara-2026-12-17) e na tag `backup-versao-clara-2026-12-17`, ambas apontando para `b4338a9a4cac9ae8cac4beb926724c97dacf6443`. Os backups anteriores também foram mantidos.

A versão escura anterior a esta rodada está preservada na branch [`backup/escura-antes-ajustes-pdf-2026-12-18`](https://github.com/edsantos93/almo-rael/tree/backup/escura-antes-ajustes-pdf-2026-12-18), commit `430521c9af6d933a18a2920d02502510943ee5c2`.

O formulário atual tem uma etapa e seis campos: nome, telefone, bairro, cidade, aplicação e mensagem. O botão de WhatsApp prepara a mensagem com esses dados; o botão de orçamento prepara o envio a `vendas@almorael.com.br` com assunto `Novo pedido de orçamento // LP Almo Rael`. Detalhes em [ajustes do formulário](project-notes/form-simplification-2026-12-22.md).

O e-mail usa a integração FormSubmit já preparada anteriormente; ativação da caixa e recebimento real continuam sem confirmação. O usuário pediu para não disparar teste nem ativação: nenhuma submissão real foi feita.
