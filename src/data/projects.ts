// Text supplied by Raul: keep wording, punctuation and paragraph boundaries.
export const graphProject = {
  title: 'Projeto Grafos',
  image: '/images/projetos/Gemini_Generated_Image_k5x75jk5x75jk5x7.jfif',
  paragraphs: [
    'desenvolvi este projeto acadêmico em duas partes para explorar conexões de forma interativa, uma delas escolhida pela professora e outra por mim,',
    'Rede de aeroportos do Brasil. O visitante pode explorar 128 aeroportos e 426 conexões, calcular rotas e comparar o número de ligações diretas de cada aeroporto, a concentração de conexões entre seus vizinhos e a densidade da malha por região. Ao ajustar o grau mínimo, escolhe quantas conexões diretas um aeroporto precisa ter para entrar na análise. Os rankings, gráficos e indicadores mudam em tempo real.',
    'Rede musical do Spotify. Para a segunda parte, escolhi um conjunto de 3.000 músicas. Normalizei características como andamento em batidas por minuto (BPM), ritmo, tempo de duração, volume da voz e instrumentos e mais alguns ,fiz uma normalização  para compará-las em uma mesma escala. Quanto mais semelhantes os perfis de duas faixas, menor a distância calculada entre elas. Cada música se conecta às 50 mais próximas, formando uma rede de 150.000 conexões que permite descobrir semelhanças até entre gêneros diferentes.',
    'Implementei os algoritmos de grafos BFS, DFS, Dijkstra e Bellman-Ford em Python, sem bibliotecas externas de grafos, e usei TypeScript para criar a visualização interativa no navegador.',
  ],
} as const

export const projectsClosing = 'Tanto esse site quanto esses projetos que eu mostrei são apenas alguns dos meus trabalhos como programador. Espero que tenha gostado!'
