# Curadoria e aplicação do acervo — 10/12/2026

> Registro da primeira aplicação do acervo. A seleção e o tratamento de fotos verticais descritos abaixo foram revistos após o feedback do usuário. O estado atual está em [Seleção e enquadramentos](photo-framing-2026-12-10.md): cards preenchidos, sem faixas e sem distorção, com retratos incompatíveis retirados dos carrosséis gerais.

## Backup preservado

Branch `backup/pre-acervo-2026-12-10` e tag `backup-pre-acervo-2026-12-10` continuam no commit `64b2eb03b22e90ed5655d2d937f31462664b33e1`, com a foto da piscina na Hero e no início do carrossel residencial. O ZIP local anterior não foi alterado. O arquivo `original/manifest.json` continua validando os 23 arquivos da versão Vercel original.

## Critério de seleção

Pastas e nomes do acervo foram usados para identificar produtos, projetos e eventos; todas as imagens aplicadas foram inspecionadas visualmente. Onde só havia vídeo, foi extraído um frame real, sem geração de imagens, composição fictícia ou alteração editorial. O tipo de origem e o timestamp constam em `media-curation-2026-12-10.json`. Os vídeos de origem e inventários completos permanecem apenas em `.review/`, fora da publicação e do Git.

Foram adicionados 18 arquivos de imagem. As fotografias verticais de produtos usam `contain` quando um recorte horizontal eliminaria parte do produto. As imagens novas podem ser abertas em tamanho maior pelo ícone de ampliação.

## Aplicado por seção

- **Hero:** mesma foto da piscina enviada pelo usuário, sem troca ou mudança de ordem.
- **Para sua casa:** piscina mantida como primeira; Home cinema e Outdoor Mastercasa preservados; acrescentado Slim Motion em ambiente com piscina (IGUI Conceito), identificado pelo acervo.
- **Para seu negócio (05):** fachada comercial GayLussac em primeiro; imagens de Totem Robust, Totem Slim, tela com poste e Slim em ambiente comercial. Removida a foto de evento da abertura desse carrossel.
- **Para seu projeto (06):** balcão curvo de LED flexível em primeiro, seguido de tela chanfrada e túnel imersivo. Não atribuir globo/teto ao balcão.
- **Projetos especiais (07):** Slim Motion em BRACCI Casa Shopping e base com rodinhas, balcão curvo, túnel, tela chanfrada e carro. Sem telas residenciais convencionais nesse agrupamento.
- **Fabricação e estruturas (08/09):** dois frames distintos do processo real de soldagem, com operador/máscara e detalhe do trabalho. São planos próximos, sem inventar um plano geral de fábrica nem identificar o metal pela imagem. A descrição de fabricação em alumínio continua sendo a informação aprovada no briefing.
- **Instalação (10):** mesma fotografia aprovada; SHA-256 `357b51a93dd83afa8ec01e3f59bb81dae9353219d5ab1de30271717bcd1c54ee`.
- **Configuração (11):** frame do notebook em uso. É um registro real; a filmagem tem pouca profundidade de campo e o software não fica legível.
- **Acabamentos (12):** revestimento em ACM aplicado no card; carrossel adicional com borda aparente (Robust), sem borda aparente (Slim identificado na fonte) e revestimento ACM (Widmen identificado na fonte).
- **Portfólio (15/16):** Natuzzi e Museu preservados. Acrescentados Mastercasa 2025/Espaço Rodolfo, Mastercasa/Espaço Patrick Siqueira, DW! 2025/Casa Shopping e Casa Cor/Sophia Abraham. Nenhum ano foi atribuído à Casa Cor sem identificação na fonte.
- **Evolução:** registro de feira ISLE na China, sem ano nem identificação de pessoas não comprovados.
- **Uma solução completa (14):** estrutura, ordem e textos mantidos conforme aprovação anterior.

## O que ainda falta

1. **Teto curvo, Sistema Lift e guarda-corpo de LED:** não localizados com identificação suficiente no acervo examinado. Globo de LED também não foi localizado; era uma sugestão visual do item 06, não deve ser inventado.
2. **Novos eventos do portfólio:** registros identificados de Morar Mais, Black Home Sul, DW! 2026, Drift Rio 2025 e Expo Franchising ABF 2024/2025/2026. Os nomes continuam no índice do briefing; não foram acompanhados de imagens de outros eventos.
3. **Qualidade opcional de Configuração:** uma foto mais aberta e clara de técnico + software + tela melhoraria o registro atual, mas a imagem real disponível já foi aplicada.
4. **Envio de orçamento por e-mail (17):** integração direta com FormSubmit preparada posteriormente. O usuário pediu para não enviar teste nem ativação nesta etapa; faltam confirmação da caixa e teste real de recebimento. Estado atual em [envio do formulário](form-delivery-2026-12-10.md).
5. **Revisão futura dos textos (14):** somente quando a cliente enviar a redação revisada, como prevê o PDF.

## Verificação

Build com integridade dos originais, testes de formulário, sintaxe JS e revisão no navegador. Carrossel comercial e de acabamentos navegados; produtos verticais inteiros; portfólio em duas colunas no desktop e uma no mobile; sem overflow horizontal em 390px e 360px. Backup remoto conferido separadamente antes da publicação. A verificação pós-publicação compara todos os arquivos do build com as respostas do GitHub Pages.
