# Envio direto do formulário — 10/12/2026

## Integração

O botão de orçamento faz POST JSON para `https://formsubmit.co/ajax/vendas@almorael.com.br`. O visitante permanece na página; não precisa abrir aplicativo de e-mail. Todos os campos de contato e instalação são enviados. A opção de WhatsApp mantém a mensagem completa para revisão e envio pelo visitante.

O envio indica progresso, bloqueia cliques repetidos, usa timeout de 15 segundos e só aceita resposta JSON com sucesso explícito. Erros HTTP, falhas de rede, respostas inválidas ou de ativação não geram confirmação de sucesso e preservam os dados. Não há retentativa automática. Nenhuma chave privada é colocada no frontend ou no repositório.

Honeypot local e do serviço incluído. O CAPTCHA do serviço não foi desativado. Não há resposta automática ao visitante nem cópia a terceiros. A interface informa o processamento pelo FormSubmit e fornece link para sua política.

## Ativação e teste real

**Estado: integração preparada; ativação da caixa destinatária e recebimento real ainda não verificados. O usuário pediu expressamente para não enviar teste nem ativação nesta etapa. Nenhuma submissão real foi feita.**

A primeira submissão pode disparar o pedido de confirmação para `vendas@almorael.com.br`. O responsável precisa abrir a mensagem do FormSubmit e confirmar o formulário. A documentação informa que solicitações aguardam a confirmação e ficam retidas por até 30 dias. Uma resposta HTTP 200, isoladamente, não comprova entrega na caixa de e-mail.

O disparo de ativação/teste deve ser expressamente autorizado pelo usuário e identificado como teste técnico, sem pedido comercial e sem dados pessoais de clientes. Após a confirmação pelo responsável, o recebimento de uma solicitação real de teste precisa ser conferido na caixa destinatária. Não pedir senhas de e-mail nem publicar links de ativação ou chaves.

## Referências oficiais

- [Envio AJAX](https://formsubmit.co/ajax-documentation)
- [Campos, antispam e retenção](https://formsubmit.co/documentation)
- [Confirmação do formulário e mensagens retidas](https://formsubmit.co/help)
- [Política do serviço](https://formsubmit.co/privacy.pdf)

## Verificação

Os 21 testes com transporte simulado cobrem campos e medidas, caractere especial, Reply-To por campo `email`, sucesso booleano/string, rejeição, ativação, HTTP 429, JSON inválido, falha de rede, abort/timeout e honeypot. Esses testes não enviam mensagens nem comprovam recebimento real. A consulta OPTIONS sem dados confirmou HTTP 200 e permissões CORS de POST para o endpoint; não é uma submissão e não ativa o formulário. Campos obrigatórios e validação de telefone também foram conferidos no navegador, sem enviar dados.

Também foi atendido o pedido posterior de quebra da descrição da Hero: cada frase ocupa uma linha no desktop a partir de 1101 px. Abaixo desse tamanho, as frases mantêm quebra natural para preservar a legibilidade. Conferidos desktop de 1280 px, limite de layout próximo de 1101 px e celular de 390 px, sem overflow ou sobreposição com a imagem.
