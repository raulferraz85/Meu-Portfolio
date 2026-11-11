export const graphProjectDetails = {
  title: 'Projeto Grafos · Aeroportos do Brasil e músicas do Spotify',
  video: '/video_grafos.mp4',
  github: 'https://github.com/raulferraz85/projeto-grafos',
  introduction: [
    'Desenvolvi esta aplicação interativa na disciplina de Teoria dos Grafos da CESAR School. O primeiro desafio, proposto pela professora, foi representar a malha aérea brasileira e encontrar rotas entre aeroportos. Para a segunda parte, escolhi músicas do Spotify para investigar uma pergunta diferente: até que ponto faixas de gêneros distintos se aproximam quando comparamos suas características de áudio?',
    'Implementei quatro algoritmos em Python, sem bibliotecas externas de grafos: **BFS, DFS, Dijkstra e Bellman-Ford**. Na aplicação, o visitante escolhe uma das redes, explora suas conexões e acompanha os resultados dos algoritmos em gráficos, tabelas e percursos visuais.',
  ],
  sections: [
    {
      title: 'Parte 1 · Rede de aeroportos do Brasil',
      paragraphs: [
        'A rede reúne **128 aeroportos e 426 conexões** nas cinco regiões do país. Cada ponto representa um aeroporto, e cada ligação recebe um peso em minutos, estimado a partir da distância geográfica, de uma velocidade de 800 km/h e de um acréscimo de 30 minutos por trecho.',
        'No grafo interativo, é possível escolher origem e destino, calcular o caminho de menor duração estimada e vê-lo destacado na rede. As cores identificam as regiões e os tipos de conexão. Ao clicar em um aeroporto, o visitante pode inspecionar suas características. A aba de rotas também apresenta cinco percursos pré-calculados com Dijkstra. No modelo, Recife–Porto Alegre leva **4h12 em um trecho**, enquanto o caminho entre Teresina e Vitória passa por Porto Seguro e Belo Horizonte. A busca por cidade ou código de aeroporto atualiza os gráficos de duração e quantidade de trechos.',
        'Os painéis permitem comparar regiões e alternar entre três rankings: aeroportos com mais conexões diretas, com maior densidade local e com maior ego-rede, formada pelo aeroporto e seus vizinhos imediatos. Belém lidera em conexões diretas, com **43**. Já o filtro de grau mínimo permite fazer outra pergunta: entre os aeroportos com pelo menos 19 conexões, qual tem a vizinhança mais interligada? Nesse recorte, Santos Dumont aparece em primeiro, com **44,7% de densidade local**. Na lista completa, é possível combinar filtros de cidade, região e grau, ordenar as métricas e selecionar um aeroporto para conhecer seus vizinhos.',
      ],
    },
    {
      title: 'Parte 2 · Rede de similaridade musical do Spotify',
      paragraphs: [
        'Modelei **3.000 músicas e 150.000 conexões direcionadas** a partir de um conjunto de dados do Spotify disponível no Kaggle. Cada faixa aponta para as 50 mais próximas segundo seis características de áudio: energia, dançabilidade, caráter acústico, instrumentalidade, valência e andamento. Normalizei esses valores para calcular a distância entre as músicas. Quanto menor a distância, mais parecidas são as faixas segundo esses critérios. No conjunto analisado, **96% das conexões ligam músicas classificadas em gêneros diferentes**.',
        'O visitante pode explorar uma amostra interativa de **200 músicas e 672 conexões**. Ao clicar em uma faixa, seus vizinhos diretos ganham destaque. Ao selecionar um gênero na legenda, é possível isolar suas conexões e localizar sua participação no gráfico da amostra. Para o conjunto completo, o painel apresenta a distribuição por gênero, um histograma das distâncias entre faixas e um ranking das dez músicas mais conectadas. Embora cada música aponte para 50 vizinhas, algumas aparecem com mais frequência entre as vizinhas das demais. O ranking considera tanto as ligações que saem de cada faixa quanto as que chegam a ela.',
      ],
    },
    {
      title: 'Como os algoritmos percorrem a rede musical',
      paragraphs: [
        'A comparação entre **BFS** e **DFS** parte de três músicas com perfis diferentes de conectividade. O visitante pode observar quantas faixas a BFS descobre a cada camada e como a DFS avança em profundidade, identificando arestas de retorno que indicam ciclos. Nos três pontos de partida testados, ambas alcançaram 2.998 das 3.000 músicas.',
        'Na **Jornada Musical**, o Dijkstra encontra sequências de faixas que ligam uma música a outra com a menor soma de distâncias de áudio. A interface mostra as músicas intermediárias, o número de saltos e o custo do percurso. O Bellman-Ford aparece em dois experimentos próprios: um grafo musical com pesos calculados pela diferença entre valência e energia, que admite valores negativos, e um pequeno grafo sintético no qual o algoritmo identifica um ciclo de custo negativo.',
        'A área de desempenho apresenta os tempos medidos em Python nos cenários testados e os coloca ao lado da complexidade teórica de tempo e memória de cada algoritmo. A visualização interativa roda em TypeScript no navegador sobre a amostra de 200 músicas, permitindo explorar as conexões enquanto os resultados dos experimentos ficam disponíveis para consulta.',
      ],
    },
  ],
} as const
