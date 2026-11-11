# Experiência de projetos

Solicitação de 11/11/2026, implementada na aplicação React/TypeScript existente, sem dependências novas.

## Composição

`/projetos` mantém cinco seções na ordem solicitada: abertura com título, Projeto Grafos, dois espaços vazios de tela inteira e encerramento. A segunda seção cresce conforme o conteúdo; as demais usam `100svh`, com fallback `100vh`.

A descrição está em `src/data/projects.ts`, com os quatro parágrafos exatamente como fornecidos, incluindo pontuação e espaços duplos. O CSS preserva esses espaços. Os títulos das redes recebem negrito sem alterar o texto. A frase final também é literal.

A imagem disponível era `public/imagem_grafos.jfif`. Uma cópia idêntica foi colocada no caminho pedido: `public/images/projetos/Gemini_Generated_Image_k5x75jk5x75jk5x7.jfif`. O original foi preservado. A arte é exibida inteira, com dimensões reservadas e texto alternativo.

O contêiner e o rodapé da Home continuam iguais; somente a rota de projetos usa composição de largura total e omite o rodapé para terminar na frase solicitada. O botão da Home continua navegando para `/projetos`.

## Drone e percurso

- Um único `ProjectDrone` permanece montado ao atravessar as cinco seções.
- `DroneScene.tsx` usa React Three Fiber e Three.js já instalados: corpo grafite, quatro braços, rotores com anéis de proteção, lente frontal violeta e iluminação branca/azul/violeta. Não requer GLB ou imagens externas.
- Uma pequena camada fixa contém o Canvas. Sua posição é aplicada por frame sem atualizações React. `pointer-events: none` mantém cliques, seleção de texto e rolagem nativa disponíveis.
- Oito marcadores de layout posicionam o voo: abertura, capa, aeroportos, músicas, algoritmos, espaços vazios e encerramento. `ResizeObserver`, resize e conclusão do carregamento de fontes recalculam as âncoras.
- A curva depende da posição atual do scroll, de forma reversível. Interpolação exponencial amortece o movimento; a inclinação acompanha a velocidade. Rotores e flutuação continuam em repouso.
- No celular o drone mede 92 px e usa uma faixa lateral reservada no conteúdo do projeto. Imagem e texto ficam empilhados. Os espaços futuros não têm mensagens, números, cards ou imagens.
- Com movimento reduzido, o drone fica estático em cada ponto de referência, sem rotores, flutuação, inclinação ou interpolação de voo. O Canvas renderiza sob demanda. Aba oculta pausa os loops; listeners e observadores são removidos ao desmontar.
- O código 3D é carregado sob demanda e compartilha dependências com o avatar. Erro de carregamento/WebGL ou perda de contexto utiliza uma silhueta SVG estática; o conteúdo segue acessível.

## Validação

### Página completa do Projeto Grafos

- A capa ganhou uma moldura escura com borda violeta sutil, cantos arredondados e sombra, sem recorte da arte.
- Ao final da explicação, “Ver mais” abre `/projetos/grafos`, com retorno para projetos, descrição completa fornecida pelo usuário, seções e negritos preservados e link para o repositório real.
- O screencast usa `public/video_grafos.mp4`, preservado sem alterações (3min55s, 32.003.063 bytes). A apresentação tem título pequeno, moldura responsiva e proporção 16:9 com `object-fit: contain`, sem cortar o vídeo.
- Player com controles, reprodução inline no celular, sem autoplay e `preload="none"`; a capa aparece como poster. Conferência visual e reprodução no navegador permanecem pendentes devido à indisponibilidade do controle de navegador desta sessão.

- Build, lint e 17 testes passaram, incluindo os 13 testes anteriores do avatar e quatro de percurso: âncoras, continuidade/reversão, crescimento do conteúdo e movimento reduzido.
- Uma renderização React no servidor confirmou cinco seções, dois espaços sem texto, quatro parágrafos idênticos ao anexo, frase final exata, um drone persistente e oito âncoras.
- A rota e a imagem responderam HTTP 200; a imagem servida tem 897.451 bytes. A cópia foi comparada ao original.
- Conferência visual de desktop e celular pendente: o host de abas estava indisponível e Computer Use interrompeu o acesso ao Edge por não conseguir determinar a URL atual com segurança. A renderização no servidor e os testes matemáticos não substituem essa conferência.

Para conferir manualmente, abrir `/projetos` pelo botão da Home, rolar até o encerramento e retornar. Conferir a passagem do drone pela arte, aeroportos e músicas em desktop e celular, rolagem/seleção sem bloqueios e a preferência de movimento reduzido. Desempenho em celular físico também precisa de conferência.
