// Text supplied by Raul and checked against the MorumBIS project code
// (59.221 seats in js/dados.js, scripted match in js/partida/, purchases in js/compras.js).
export const morumbisProject = {
  title: 'MorumBIS 3D — Experiência interativa de compra de ingressos',
  route: '/projetos/morumbis',
  image: '/images/projetos/MorumBis.png',
  imageAlt: 'Modelo 3D do Estádio MorumBIS visto de cima, com arquibancadas de cadeiras vermelhas, pista ao redor do gramado, faixas nas cores do São Paulo e refletores acesos.',
  video: '/video_morumbis.mp4',
  videoCaption: '3 minutos e 22 segundos de demonstração do projeto',
  summary: [
    'Desenvolvi uma aplicação que simula a compra de ingressos para partidas de futebol, permitindo que o visitante explore uma representação tridimensional do Estádio MorumBIS, escolha seu lugar e visualize como seria assistir a uma partida daquela posição.',
    'O visitante pode explorar o estádio em diferentes ângulos, conhecer os setores, comparar preços e selecionar individualmente os assentos disponíveis. Antes de finalizar a compra, é possível visualizar o gramado da perspectiva do lugar escolhido, tornando a experiência de seleção mais interativa.',
    'Para tornar a experiência mais imersiva, adicionei uma simulação automatizada de futebol, com jogadores em movimento, troca de passes, finalizações, placar atualizado em tempo real e torcedores que comemoram os gols. Conforme os ingressos são adquiridos, novos torcedores ocupam os lugares selecionados.',
    'Utilizei JavaScript e Three.js para construir a representação tridimensional do estádio, com dados geográficos do OpenStreetMap e técnicas de otimização para renderizar milhares de assentos diretamente no navegador.',
  ],
  introduction: [
    'Desenvolvi este projeto para explorar como a visualização tridimensional pode transformar a experiência de compra de ingressos para eventos esportivos.',
    'Em vez de escolher um assento apenas por meio de um mapa bidimensional, a aplicação permite explorar o estádio, conhecer seus setores e observar o campo da perspectiva do lugar selecionado.',
    'Escolhi o MorumBIS como referência e busquei reproduzir suas principais características arquitetônicas, incluindo o formato oval, os diferentes níveis de arquibancadas, a pista ao redor do gramado e os elementos decorativos nas cores do São Paulo.',
  ],
  sections: [
    {
      title: 'Modelagem tridimensional do estádio',
      paragraphs: [
        'A representação do estádio foi construída utilizando **Three.js**, com dados geográficos do **OpenStreetMap** como referência para sua geometria.',
        'O modelo possui três níveis de arquibancadas e cadeiras, diferentes setores, corredores de acesso, gramado com marcações de futebol e **59.221 assentos individuais**.',
        'O visitante pode rotacionar o estádio, aproximar a câmera e alternar entre perspectivas superiores, laterais e internas. Também pode alternar entre iluminação diurna e noturna.',
        'A quantidade de filas, a distribuição dos assentos e alguns detalhes arquitetônicos são estimativas utilizadas para fins demonstrativos, não constituindo uma planta oficial do estádio.',
      ],
    },
    {
      title: 'Sistema de compra de ingressos',
      paragraphs: [
        'A aplicação permite selecionar diferentes partidas de demonstração, explorar os setores disponíveis, consultar os preços e escolher individualmente os lugares desejados.',
        'Uma das principais funcionalidades é a possibilidade de **visualizar o campo a partir da posição do assento** antes de confirmar a compra.',
        'Ao finalizar uma compra simulada, os assentos são ocupados por personagens tridimensionais, permitindo acompanhar visualmente o preenchimento do estádio.',
        'As compras são armazenadas no navegador utilizando **localStorage** e separadas por evento, permitindo que os lugares permaneçam ocupados após atualizar a página.',
        'O sistema funciona como uma demonstração de compra de ingressos, sem realizar transações financeiras reais.',
      ],
    },
    {
      title: 'Simulação de uma partida de futebol',
      paragraphs: [
        'Para complementar a experiência, desenvolvi uma simulação automatizada de futebol dentro do estádio.',
        'Os jogadores realizam movimentações, passes, ataques e finalizações. Os goleiros possuem animações de tentativa de defesa, enquanto o placar é atualizado conforme os gols acontecem.',
        'Os dois jogos de demonstração representam confrontos do São Paulo contra Palmeiras e Corinthians, com uniformes distintos para cada equipe.',
        'A partida segue um roteiro de etapas predefinidas, como saída de bola, jogadas, gols, defesas, intervalo e fim de jogo, permitindo simular o comportamento dos jogadores sem a necessidade de desenvolver uma inteligência artificial complexa de futebol.',
        'Quando o time da casa marca um gol, os torcedores presentes nas arquibancadas comemoram, integrando a simulação esportiva ao sistema de ocupação dos assentos.',
      ],
    },
    {
      title: 'Desempenho e decisões técnicas',
      paragraphs: [
        'Um dos principais desafios do projeto foi representar milhares de cadeiras e personagens tridimensionais sem comprometer excessivamente o desempenho da aplicação.',
        'Para isso, utilizei técnicas de renderização otimizada, como o **InstancedMesh** do Three.js, que permite representar múltiplos objetos semelhantes de forma eficiente.',
        'A aplicação foi desenvolvida para funcionar diretamente no navegador, utilizando módulos JavaScript e sem exigir uma etapa de build para o projeto do estádio.',
        'A implementação também considera diferentes dispositivos, buscando equilibrar qualidade visual e desempenho em computadores e celulares.',
      ],
    },
  ],
  technologies: ['JavaScript', 'Three.js', 'WebGL', 'HTML', 'CSS', 'OpenStreetMap', 'LocalStorage', 'InstancedMesh'],
} as const
