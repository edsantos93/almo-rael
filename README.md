# Almo Rael

Landing page com a base pública preservada e ajustes visuais solicitados pela cliente.

Prévia: **https://edsantos93.github.io/almo-rael/**

## Base preservada

`original/` contém os **23 arquivos públicos** capturados de https://almorael.vercel.app/ em 10/12/2026, sem alteração nos bytes: HTML, scripts, CSS, chunk 3D, imagens, logo, favicon, vídeo e poster. O inventário `original/manifest.json` registra URL, tamanho e SHA-256. A tag `original-vercel-2026-12-10` identifica o commit de captura anterior aos ajustes.

Trata-se do código de produção entregue ao navegador, não do código-fonte de desenvolvimento não publicado. As fontes Manrope e DM Mono continuam carregadas do Google Fonts, como no original.

## Desenvolvimento

Requisitos: Python 3 e Node.js para os testes. O build não instala dependências.

```sh
npm test
python scripts/build.py
```

O build valida os 23 hashes originais e gera `docs/` para o GitHub Pages, com base `/almo-rael/` e arquivos JS/CSS versionados por hash. Publicação: branch `main`, pasta `/docs`.

Para prévia local:

```sh
python scripts/build.py --out .preview/almo-rael
python -m http.server 4173 --directory .preview
```

Abrir http://localhost:4173/almo-rael/.

## Onde editar

- `src/site.js`: bundle público formatado, estrutura da página e conteúdo. Mantém o runtime original de GSAP, ScrollTrigger e ScrollToPlugin.
- `src/original.css`: estilos originais, somente formatados para leitura.
- `src/visual-refresh.css`: alterações visuais e responsivas aplicadas sobre a base.
- `src/acervo.css`: apresentação das imagens reais do acervo, ampliação, acabamentos e novos cards de portfólio.
- `src/interactions.js`: carrosséis e formulário em uma etapa.
- `original/assets/led-scene-B-cxDlzE.js`: cena técnica 3D original, preservada e contida em uma área própria.
- `scripts/build.py`: build estático e verificação da integridade do acervo.

## Escopo e pendências

Os ajustes de texto, cores, brilho, navegação, organização e mobile foram aplicados; o bloco 3D interativo do topo foi removido conforme o PDF. Instalação e as quatro etapas de “Uma solução completa” foram mantidas. Confira o detalhamento em [project-notes/client-adjustments.md](project-notes/client-adjustments.md).

**Imagens e vídeo:** a Hero usa a nova foto mais aberta da piscina enviada pelo usuário; a primeira foto residencial permanece com o registro anterior. A curadoria do Drive reúne fotografias e frames reais de vídeos da cliente. O card “Estruturas em alumínio” usa uma ilustração autorizada, identificada no próprio card e baseada no visual das telas do acervo. Os cards são preenchidos por fotos selecionadas e pontos de enquadramento individuais; retratos que não cabem sem cortar o produto foram retirados dos carrosséis gerais. As fotos podem ser ampliadas. Origem e timestamps: [manifesto de mídia](project-notes/media-curation-2026-12-10.json). Alterações e pendências: [relatório da curadoria](project-notes/drive-photo-update-2026-12-10.md). Revisão atual: [seleção e enquadramentos](project-notes/photo-framing-2026-12-10.md). Imagens mais recentes e prompt: [Hero e estrutura de alumínio](project-notes/hero-and-aluminum-2026-12-10.md).

**Backup antes do novo acervo:** branch `backup/pre-acervo-2026-12-10` e tag `backup-pre-acervo-2026-12-10` preservadas no commit `64b2eb0`.

**Formulário:** os campos ficam visíveis em uma etapa. WhatsApp abre a mensagem preenchida para revisão e envio pelo visitante. O envio direto por e-mail usa o FormSubmit via AJAX, com destino a `vendas@almorael.com.br`, progresso, bloqueio de envio repetido e preservação dos campos em caso de erro. A confirmação da caixa destinatária e o teste de recebimento real são necessários antes de considerar a entrega concluída. Os dados passam pelo serviço, cuja documentação informa retenção por até 30 dias. Configuração e estado de ativação: [envio do formulário](project-notes/form-delivery-2026-12-10.md).
