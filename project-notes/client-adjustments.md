# Ajustes da cliente — primeira rodada

**Estado atual das fotos:** consulte o [relatório de aplicação do acervo](drive-photo-update-2026-12-10.md). Este documento preserva o histórico da primeira rodada.

Base: PDF “AJUSTES SITE ALMO RAEL - VISUAL MOBILE”, referência visual e orientações do usuário. O usuário adiou todas as trocas de fotos e vídeo. Nenhuma imagem de banco, imagem gerada ou fotografia genérica foi apresentada como projeto da Almo Rael.

| Item | Implementação | Material pendente |
| --- | --- | --- |
| Abertura | Estrutura e fontes originais, fundo claro, azul/ciano, reflexos e degradês suaves. Fabricação no RJ, instalação e atendimento nacional explícitos. | Novo vídeo ou outdoor residencial principal. Vídeo atual preservado. |
| Demonstração 3D do topo | Removida, como solicitado no PDF. As demais animações de entrada, rolagem, hover e FAQ foram preservadas. | — |
| Mobile | Menos espaços vazios, melhor contraste, textos de apoio maiores, campos de 16px e controles acessíveis. | — |
| Casa, negócio e projeto | Carrosséis horizontais com gesto, setas, posição, teclado e limite de navegação. Textos residenciais preservados. | Novas fotos e ordenação definitiva: piscina, Robust/Slim, poste, balcão/globo e teto curvo. As primeiras imagens atuais foram mantidas. |
| Projetos especiais | Removidos home cinema, outdoor convencional e totem deste agrupamento. Mantidos túnel, tela chanfrada e carro. Incluídos Lift, Slim Motion, guarda-corpo, tela chanfrada de shopping e formatos especiais no texto. | Fotos reais dos novos exemplos. |
| Fabricação própria | Título “O que você vê começa onde você não vê.”; texto sobre LEDs, sistema, placas, fontes e componentes. | Nova fotografia de produção. |
| Estruturas | Título “Estruturas em alumínio” e fabricação própria, leveza, resistência e acabamento conforme projeto. | Nova fotografia de soldagem/fabricação. |
| Instalação | Imagem e texto atuais mantidos, conforme aprovação. | — |
| Configuração | Título corrigido e explicação da entrega configurada, pronta para uso. | Nova fotografia real. |
| Acabamentos | Borda aparente, sem borda e ACM na cor do projeto; integração à arquitetura e identidade visual. | Fotografias correspondentes. |
| Engenharia | Cena 3D original preservada; canvas contido na própria coluna e separado do texto no mobile. | — |
| Solução completa | Quatro etapas e organização aprovadas mantidas. | Revisão posterior dos textos, se enviada. |
| Portfólio | Natuzzi e Museu do Amanhã mantidos. Índice de Mastercasa, Morar Mais, Black Home Sul, DW!, Casa Cor, Drift Rio e Expo Franchising ABF incluído conforme briefing. | Registros reais identificados dos novos projetos/edições. |
| Orçamento | Formulário único: nome, telefone, e-mail, bairro, cidade e aplicação obrigatórios; dimensões e descrição opcionais. Ações e-mail e WhatsApp. | Integração de envio automático por servidor. A prévia usa mailto explícito e WhatsApp para revisão antes do envio. |
| Evolução contínua | Seção final sobre viagens, feiras internacionais, pesquisa, aprendizado e fabricação brasileira. | Fotografias opcionais dessa seção. |

## Validação

- Build confere SHA-256 dos 23 arquivos públicos originais.
- Testes automatizados validam telefones brasileiros e preservação/codificação dos campos nos destinos de e-mail e WhatsApp.
- Navegador: desktop 1280 px, mobile 390 px e 360 px, sem overflow horizontal; imagens carregadas, fontes originais, carrossel, menu, FAQ e campos obrigatórios conferidos. Cena WebGL original carregada e contida sem sobrepor texto.
- Nenhuma solicitação real de orçamento foi enviada durante os testes.

Auditoria posterior item a item, incluindo a correção do corte no título e o estado real do envio por e-mail: [audit-2026-12-10.md](audit-2026-12-10.md).
