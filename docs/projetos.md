# Experiência de projetos

Solicitação de 11/11/2026, implementada na aplicação React/TypeScript existente, sem dependências novas.

## Substituição de Grafos por MorumBIS 3D (04/12/2026)

- A seção de Grafos foi substituída por **MorumBIS 3D — Experiência interativa de compra de ingressos**, com a mesma estrutura (capa, três detalhes, "Ver mais") e as mesmas quatro âncoras do drone. Dados em `src/data/morumbisProject.ts`.
- `/projetos/morumbis` substitui `/projetos/grafos`; a rota antiga redireciona para a nova. A âncora de retorno é `#projeto-morumbis`.
- Imagem: `public/images/projetos/MorumBis.png` (957 × 670). Vídeo: `public/video_morumbis.mp4`, recomprimido em H.264 a partir de `public/images/projetos/captura correta .mp4` (3min22s), que fica fora do git por ter 183 MB.
- Textos conferidos no código do projeto: 59.221 cadeiras (`js/dados.js`), três anéis, vistas de cima/lado/arquibancada, Dia/Noite, compras em `localStorage` por evento, partida roteirizada em `js/partida/`. Não há repositório público nem demonstração publicada, então a página não tem botões externos.

## Composição

`/projetos` mantém cinco seções: abertura com título, Projeto Grafos, Projeto Banco de Dados, Câmera Contadora e encerramento. Os três projetos crescem conforme o conteúdo; as seções de tela inteira usam `100svh`, com fallback `100vh`.

A descrição está em `src/data/projects.ts`, com os quatro parágrafos exatamente como fornecidos, incluindo pontuação e espaços duplos. O CSS preserva esses espaços. Os títulos das redes recebem negrito sem alterar o texto. O encerramento foi atualizado posteriormente pelo usuário, com correções de ortografia e botão de retorno à Home.

A imagem disponível era `public/imagem_grafos.jfif`. Uma cópia idêntica foi colocada no caminho pedido: `public/images/projetos/Gemini_Generated_Image_k5x75jk5x75jk5x7.jfif`. O original foi preservado. A arte é exibida inteira, com dimensões reservadas e texto alternativo.

O contêiner e o rodapé da Home continuam iguais; somente a rota de projetos usa composição de largura total e omite o rodapé para terminar na frase solicitada. O botão da Home continua navegando para `/projetos`.

## Drone e percurso

- Um único `ProjectDrone` permanece montado ao atravessar as cinco seções.
- `DroneScene.tsx` usa React Three Fiber e Three.js já instalados: corpo grafite, quatro braços, rotores com anéis de proteção, lente frontal violeta e iluminação branca/azul/violeta. Não requer GLB ou imagens externas.
- Uma pequena camada fixa contém o Canvas. Sua posição é aplicada por frame sem atualizações React. `pointer-events: none` mantém cliques, seleção de texto e rolagem nativa disponíveis.
- Doze marcadores de layout posicionam o voo: abertura, capa/aeroportos/músicas/algoritmos de Grafos, três pontos do Banco de Dados, três pontos da Câmera Contadora e encerramento. `ResizeObserver`, resize e conclusão do carregamento de fontes recalculam as âncoras.
- A curva depende da posição atual do scroll, de forma reversível. Interpolação exponencial amortece o movimento; a inclinação acompanha a velocidade. Rotores e flutuação continuam em repouso.
- No celular o drone mede 92 px e alterna entre faixas laterais reservadas de 82 px. Imagem e texto ficam empilhados. Pontos de entrada e saída mantêm o drone ao lado do bloco durante a leitura; as travessias ficam nos intervalos ampliados entre os blocos, sem mudar a composição de desktop.
- Com movimento reduzido, o drone fica estático em cada ponto de referência, sem rotores, flutuação, inclinação ou interpolação de voo. O Canvas renderiza sob demanda. Aba oculta pausa os loops; listeners e observadores são removidos ao desmontar.
- O código 3D é carregado sob demanda e compartilha dependências com o avatar. Erro de carregamento/WebGL ou perda de contexto utiliza uma silhueta SVG estática; o conteúdo segue acessível.

## Validação

### Ajustes de celular

- As setas dos botões da Home, de “Ver mais”, de “Ver projeto no GitHub” e do retorno ao início usam `ArrowUpRight.tsx`, com SVG de tamanho fixo, traço violeta e sem encolhimento no flex. Isso elimina diferenças de fonte/emoji entre celular e computador e preserva os destinos e rótulos dos links.
- O CSS móvel deixou de colocar todos os marcadores na direita. Blocos com `.flight-left` reservam a faixa à esquerda e os demais à direita. `mobileBlockAnchors` usa os limites reais dos blocos para definir onde cada travessia pode acontecer.
- A trajetória móvel segue a curva do scroll sem o atraso adicional de interpolação horizontal, evitando que o drone ainda esteja cruzando quando o próximo texto chegar. O amortecimento do desktop permanece igual, assim como o respeito a movimento reduzido e a comemoração final.
- As travessias móveis foram desaceleradas ampliando o intervalo entre os blocos para `clamp(288px, 60vw, 360px)`. Para a mesma velocidade de rolagem, o teste mede redução de pelo menos 35% no pico do deslocamento horizontal em relação ao intervalo anterior de 224 px, sem introduzir atraso sobre o texto.
- Após essa revisão, build, lint e 24 testes passaram. A renderização React também confere as setas SVG e a navegação dos três projetos; a limitação da conferência visual registrada abaixo continua válida.
- Build, lint e 23 testes passaram. O novo teste verifica zigue-zague, limites de tela e ausência de sobreposição nas áreas de leitura modeladas em 320, 360, 390, 414, 640 e 700 px, com duas alturas de viewport e parágrafos longos.
- Conferência visual em navegador/celular real pendente: o inventário do Computer Use informou novamente que o host de acesso às abas está indisponível. Os testes matemáticos não substituem a avaliação visual no aparelho.

### Retorno ao projeto e repositórios

- Cada “Ver mais” captura a posição atual da rolagem e o identificador do projeto no estado da navegação. Os detalhes têm “Voltar aos projetos” no topo e após o conteúdo completo, com GitHub ao lado do retorno inferior.
- O retorno usa uma âncora própria de Grafos, Banco de Dados ou Câmera Contadora. Quando existe uma posição salva válida para aquele projeto, a página restaura esse ponto exato; em acesso direto aos detalhes, posiciona o visitante no início do projeto correspondente. O foco acompanha a seção restaurada.
- `ProjectMoreLink.tsx` preserva o comportamento nativo de abrir em nova aba com teclas modificadoras. `projectNavigation.ts` rejeita posições inválidas e estados pertencentes a outro projeto.
- Repositórios adicionados conforme fornecidos pelo usuário: `https://github.com/IgorACNC/camera_contadora` e `https://github.com/rafaferraz05/Bd-bar`. Links externos abrem em nova aba com `noopener noreferrer`.
- Build, lint e os 20 testes existentes passaram. Renderização React conferiu os dois retornos em cada página, as âncoras e os links GitHub; validação do estado conferiu posições salvas e entradas inválidas. A interação de rolagem e a aparência no navegador ainda precisam de conferência visual.

### Câmera Contadora

- O último espaço reservado, após Banco de Dados, recebeu a Câmera Contadora com `public/images/projetos/camera_contadora.jfif` e os três parágrafos resumidos fornecidos pelo usuário.
- “Ver mais” abre `/projetos/camera-contadora`, com o título “Sistema IoT de contagem automática de ovos em ovitrampas”, introdução e sete seções, totalizando dezoito parágrafos completos. O formatador compartilhado preserva negritos, itálicos nos nomes científicos e código nos parâmetros de treinamento.
- O vídeo usa `public/camera_contadora.mp4` (53,6 segundos, 3.984.236 bytes), com moldura, controles nativos, reprodução inline e sem autoplay. O aviso fornecido sobre o uso de imagens do dataset é exibido literalmente abaixo do player, com título visível e associação acessível via `aria-describedby`.
- O aviso integra a página; o arquivo MP4 original permanece sem alterações. Os projetos anteriores reutilizam o mesmo player sem esse aviso opcional.
- Build, lint e 20 testes passaram. Renderização React no servidor validou a ordem dos três projetos, cinco seções, doze âncoras, os dezoito parágrafos completos e a associação do aviso ao vídeo. As descrições e os vídeos de Grafos e Banco de Dados também foram conferidos nessa renderização.
- A conferência visual e a reprodução no navegador continuam pendentes, conforme a limitação registrada nesta sessão.

### Projeto Banco de Dados

- O primeiro espaço reservado após Grafos recebeu o projeto acadêmico em grupo, com a imagem `public/images/projetos/banco_de_dados.jfif`, sem recorte, e os três parágrafos resumidos fornecidos pelo usuário, preservando os negritos.
- “Ver mais” abre `/projetos/banco-de-dados`, com os seis parágrafos completos e o vídeo `public/video_banco.mp4` (2min03s, 7.030.123 bytes), sem alterações nos arquivos fornecidos.
- Os dois projetos compartilham `ProjectCaseStudy` para título, retorno, moldura e player, além de `ProjectText` para negritos. A página de Grafos mantém seu texto, vídeo e GitHub; nenhum endereço de repositório foi inventado para Banco de Dados.
- O vídeo tem controles nativos, reprodução inline, poster da nova arte e `preload="none"`, sem autoplay. A descrição mantém a largura de leitura e os estilos existentes.
- Build, lint e 20 testes passaram. Renderização React no servidor validou ordem, cinco seções, dez âncoras, ambos os destinos de “Ver mais”, textos integrais com negritos e os players de cada projeto. Os arquivos no build são idênticos aos originais por SHA-256.
- Conferência visual e reprodução no navegador continuam pendentes, conforme a limitação já registrada nesta sessão.

### Comemoração no encerramento

- A mensagem agora menciona o site e os projetos como exemplos dos trabalhos de Raul como programador. O botão “Voltar ao início” aparece logo abaixo e navega para `/`.
- Três foguetes luminosos partem do centro e explodem em posições diferentes, com faíscas radiais, brilho e rastros. Confetes separados também partem do centro. A paleta usa violeta, azul e tons claros, sem som ou flash de tela. A sequência dura 3,8 segundos, com menos partículas no celular e camada sem interceptação de cliques.
- O efeito é disparado quando o scroll chega à última âncora e o drone permanece a menos de 2 px do destino por 180 ms. Sair mais de 48 px da zona final rearma a comemoração para a próxima chegada, evitando disparos repetidos por pequenas oscilações. Uma nova chegada reinicia a sequência mesmo se a anterior ainda estiver ativa.
- Movimento reduzido desativa a comemoração; ocultar a aba, redimensionar a janela ou sair da rota cancela o efeito e seus listeners/frames.
- A última âncora é limitada ao scroll máximo real para permanecer alcançável quando a barra do navegador móvel altera a altura visível.
- Testes cobrem chegada, estabilização, disparo único, retorno da rolagem e bloqueio por movimento reduzido/aba oculta. A conferência visual continua pendente.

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
