# Formulário simplificado — 22/12/2026

Solicitação posterior do usuário, substituindo os campos do briefing anterior:

- Mantidos nome, telefone/WhatsApp, bairro e cidade da instalação, com validação obrigatória.
- Removidos e-mail, altura e largura. Esses dados também não aparecem na mensagem do WhatsApp nem no payload de e-mail, mesmo que uma entrada antiga os contenha.
- Rótulo da seleção alterado para “Onde a tela será aplicada?”, preservando as opções existentes e a seleção obrigatória.
- Mantida a mensagem opcional “Conte um pouco sobre a sua ideia”.
- E-mail de destino mantido em `vendas@almorael.com.br`; assunto exato `Novo pedido de orçamento // LP Almo Rael`, definido em uma constante compartilhada pelo transporte AJAX e pelo campo oculto do formulário.
- WhatsApp mantido como opção separada, conforme esclarecimento expresso do usuário: abre a mensagem com os seis campos preenchidos para o visitante revisar e enviar. A opção não dispara e-mail junto.

Como o formulário não coleta e-mail, não há endereço do visitante para Reply-To. O retorno deve usar o telefone/WhatsApp fornecido. Não é fabricado endereço para substituir o campo removido.

## Validação

23 testes de transporte simulado passaram, incluindo assunto exato, campos atuais, bloqueio de dados legados, codificação da mensagem e falhas/ativação/timeout/honeypot. Revisão no navegador em 1280px e 390px: seis campos, opções de aplicação funcionais, obrigatórios validados, sem overflow nem erro de console. CSS, mídias e demais seções permanecem iguais.

A integração de e-mail permanece preparada com FormSubmit. Ativação da caixa e recebimento real continuam pendentes. Nenhuma submissão real, mensagem de WhatsApp ou ativação foi enviada durante esta alteração, preservando a instrução anterior do usuário.
