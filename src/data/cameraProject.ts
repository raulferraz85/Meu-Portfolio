// Content supplied by Raul, with paragraph boundaries and inline emphasis preserved.
export const cameraProject = {
  title: 'Câmera Contadora',
  detailTitle: 'Sistema IoT de contagem automática de ovos em ovitrampas',
  route: '/projetos/camera-contadora',
  github: 'https://github.com/IgorACNC/camera_contadora',
  image: '/images/projetos/camera_contadora.jfif',
  imageAlt: 'Ilustração de uma ESP32-CAM conectada a uma rede neural, com marcações de detecção de ovos.',
  video: '/camera_contadora.mp4',
  videoNotice: 'eu não tenho acesso a uma esp 32 fora do ambiente facultativo por tanto essa imagem usada para teste não foi capturada por mim agora e sim salvas  no dataset apenas para poder testar e visualizar',
  summary: [
    'Projeto acadêmico que integra **inteligência artificial e uma câmera conectada para contar automaticamente ovos de mosquitos em ovitrampas**, armadilhas usadas no monitoramento desses insetos.',
    'A **ESP32-CAM** captura as imagens, e um modelo **YOLO** identifica e conta os ovos. Pelo painel web, é possível solicitar fotos, programar capturas automáticas e acompanhar os resultados, com imagens que destacam cada detecção, gráficos e histórico. O sistema também gera relatórios em PDF com envio por e-mail.',
    'A solução reúne **Python, React, FastAPI e comunicação MQTT**, conectando hardware, processamento de imagens e visualização de dados em um único fluxo.',
  ],
  introduction: 'Projeto acadêmico da disciplina de Sistemas Embarcados da CESAR School que integra **captura de imagens com ESP32-CAM, detecção de objetos com inteligência artificial e monitoramento por uma aplicação web**. A solução automatiza a contagem de ovos presentes em ovitrampas e mantém um histórico das capturas e dos resultados.',
  sections: [
    {
      title: 'Arquitetura e comunicação',
      paragraphs: [
        'O sistema utiliza uma arquitetura orientada a mensagens, com comunicação **MQTT** intermediada pelo broker **Eclipse Mosquitto**. O dashboard publica uma solicitação de captura, a ESP32-CAM fotografa a amostra em JPEG e transmite a imagem para um serviço de processamento em Python.',
        'Esse serviço executa a inferência com o modelo **YOLO26s**, salva as imagens original e anotada e publica um resultado em JSON contendo a quantidade de ovos detectados, a confiança média das detecções, o tempo de inferência e os metadados da captura.',
        'Os comandos, imagens, resultados e estados do serviço circulam por tópicos específicos. O processamento das imagens utiliza uma fila para permitir que a comunicação MQTT continue funcionando durante a inferência. O serviço também implementa reassinatura dos tópicos após reconexões e sinalização de disponibilidade com mensagens retidas e **Last Will**.',
      ],
    },
    {
      title: 'Visão computacional e preparação dos dados',
      paragraphs: [
        'A detecção utiliza **Ultralytics YOLO, PyTorch, OpenCV e NumPy**. O modelo foi configurado para identificar uma classe única, denominada “ovo”, reunindo as anotações de *Aedes aegypti* e *Aedes albopictus* do dataset Roboflow “aedes eggs v6”.',
        'O pipeline de preparação organiza imagens e anotações em conjuntos de treinamento, validação e teste. Para reduzir o risco de vazamento de dados, remove do treinamento imagens cuja fotografia de origem também aparece na validação ou no teste.',
        'O script de treinamento configura imagens de **640 pixels**, até **150 épocas**, parada antecipada com `patience=30` e aumento de dados com inversão vertical. Também permite retomar treinamentos a partir de checkpoints. A predição e a avaliação utilizam `max_det=1000`, acomodando imagens com centenas de ovos.',
      ],
    },
    {
      title: 'Avaliação e rastreamento do modelo',
      paragraphs: [
        'A avaliação combina métricas de detecção — **mAP50, mAP50–95, precisão e recall** — com métricas específicas da tarefa, incluindo **erro absoluto médio de contagem (MAE)** e erro percentual médio.',
        'O limiar de confiança é selecionado no conjunto de validação, buscando o menor MAE entre valores de 0,10 e 0,60. Depois, o modelo é avaliado no conjunto de teste com esse limiar, que fica salvo para uso pelo serviço de contagem.',
        'A integração com **MLflow** registra parâmetros, métricas por época, gráficos, artefatos e versões do modelo. O serviço pode carregar os pesos por caminho local ou pelo registro de modelos, utilizando um alias como `producao`.',
      ],
    },
    {
      title: 'Backend e persistência',
      paragraphs: [
        'O backend foi desenvolvido com **Python e FastAPI**, oferecendo endpoints HTTP para solicitar capturas, consultar o histórico, alterar configurações e gerar relatórios. As atualizações são transmitidas ao navegador por **WebSocket**, incluindo as etapas de solicitação, processamento, conclusão e erro.',
        'O histórico e as configurações são persistidos em **SQLite**. Cada captura registra origem, horário, status, quantidade de ovos, confiança média, tempos de captura e inferência e referências às imagens. Capturas interrompidas por uma reinicialização do servidor são identificadas e marcadas no histórico.',
        'O backend também utiliza controle de concorrência para coordenar solicitações e um agendador assíncrono para executar capturas automáticas em intervalos configuráveis.',
      ],
    },
    {
      title: 'Dashboard e relatórios',
      paragraphs: [
        'A interface utiliza **React, Vite e Recharts**. O dashboard permite solicitar capturas manuais, configurar capturas periódicas, visualizar as imagens com as detecções destacadas e acompanhar gráficos, histórico e estados de conexão.',
        'Os relatórios são gerados em **PDF com ReportLab**, reunindo indicadores e até 5.000 registros do histórico. O envio utiliza **SMTP com STARTTLS**, destinatários previamente configurados e limite de frequência.',
      ],
    },
    {
      title: 'Execução e distribuição',
      paragraphs: [
        'A configuração com **Docker e Docker Compose** reúne broker MQTT, serviço de contagem e dashboard em contêineres, com volume compartilhado para imagens e persistência dos dados.',
        'O projeto também oferece um modo de simulação que utiliza imagens do dataset no mesmo fluxo de processamento, permitindo demonstrar a aplicação sem a câmera física. A inferência pode utilizar CPU ou GPU NVIDIA, conforme a configuração do ambiente.',
      ],
    },
    {
      title: 'Tecnologias utilizadas',
      paragraphs: [
        'ESP32-CAM · Python · YOLO26s · PyTorch · OpenCV · NumPy · MQTT · Eclipse Mosquitto · FastAPI · WebSocket · SQLite · React · Vite · Recharts · MLflow · ReportLab · Docker · Docker Compose.',
      ],
    },
  ],
} as const
