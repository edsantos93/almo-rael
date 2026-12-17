# Restauração da cópia original — 17/12/2026

O pedido atual substitui a rodada de ajustes da versão clara: restaurar a página pública da Vercel integralmente, sem ajustes de aparência, texto, mídia ou comportamento.

## Fonte e integridade

Os 23 arquivos de `https://almorael.vercel.app/` foram baixados novamente nesta data. Todos os SHA-256 são iguais aos do acervo original de 10/12/2026. O conjunto inclui HTML, CSS, JavaScript principal, chunk 3D, logo, favicon, imagens, vídeo e poster.

O stylesheet Google Fonts, suas dez fontes WOFF2 e as licenças OFL de Manrope e DM Mono também foram arquivados em `original/external/google-fonts/`, com manifesto próprio. As URLs originais continuam em uso na página.

`src/index.html`, `src/site.js` e `src/site.css` são cópias byte a byte dos arquivos públicos de produção. O link não disponibiliza o projeto de desenvolvimento anterior à compilação; nada desse código não publicado foi inventado ou reconstruído.

## Publicação

Somente os prefixos de assets no HTML (três ocorrências) e no JavaScript principal (19 ocorrências) são adaptados para o caminho do repositório no GitHub Pages. CSS, chunk 3D e mídias permanecem byte a byte iguais. Não são carregados os estilos claros, scripts auxiliares, imagens substitutas ou integração FormSubmit da rodada anterior.

Restaurados o vídeo da Hero, a demonstração LED interativa do topo e seus controles, a cena de engenharia, as animações GSAP, a estrutura de seções, tipografia, medidas e conteúdo. O formulário volta ao fluxo original de três etapas e encaminhamento ao WhatsApp. Nenhum teste comercial ou envio de mensagem é necessário para esta restauração.

## Backup

- Branch `backup/versao-clara-2026-12-17` e tag `backup-versao-clara-2026-12-17`: commit `b4338a9a4cac9ae8cac4beb926724c97dacf6443`.
- ZIP local `almo-rael-versao-clara-2026-12-17.zip`: arquivo íntegro; conteúdo conferido com os objetos Git. A exportação do HTML no ZIP usa CRLF, sem diferenças de conteúdo.
- Branch/tag e ZIP anteriores ao acervo, de 10/12/2026, preservados.

## Conferência

`scripts/verify-copy.py` verifica os hashes do acervo, a identidade dos três arquivos de fonte e todo o conjunto publicado, aceitando exclusivamente a diferença do prefixo de hospedagem. `scripts/verify-published.py` confere os bytes entregues pelo Pages após o deploy.

Comparação no navegador em 1280 px e 390 px: textos, títulos, imagens, fontes, estilos computados e medidas idênticos à Vercel na mesma largura de tela. Os dois canvases 3D carregaram e a paleta azul respondeu nas duas páginas. Vídeo original em reprodução. Fluxo das três etapas do formulário navegado localmente, sem abrir WhatsApp ou enviar dados. Nenhum erro de execução registrado no console da cópia.
