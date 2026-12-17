# Ajustes após restauração — 17/12/2026

Base: restauração da Vercel, commit `01a16f7bd9e8d2c119ed5733256de1f31a413ce7`.

Solicitações expressas do usuário:

1. Remover a seção “Uma tela que responde ao seu toque”. Removidos o bloco HTML, os controles de paleta e a inicialização dessa cena. O vídeo da hero foi mantido.
2. Corrigir a sobreposição do 3D da engenharia. A cena fica confinada à área visual, com faixa inferior reservada às legendas; textos e legendas têm camada própria. No celular, texto e cena continuam empilhados na ordem original.

O CSS original e o chunk do renderer 3D permanecem intactos. Os overrides estão em `src/adjustments.css`. A cena da engenharia mantém a animação original e o tratamento de movimento reduzido.

Verificação local: sintaxe JavaScript válida; hashes dos 23 arquivos de produção e dos 13 recursos de fontes/licenças preservados; build igual às fontes revisadas. Conferência no navegador em 1280, 390 e 360 px: uma cena 3D, um vídeo da hero, seção removida ausente, cena separada dos textos/legendas e nenhum erro de console. Na engenharia, a menor distância medida entre a base do canvas e as legendas foi de 26 px no desktop e 33 px no celular.

O build usa versões por hash nas URLs do JS/CSS para renovar o cache. Os backups da versão clara e do acervo anterior permanecem preservados.
