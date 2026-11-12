// Descriptions supplied by Raul; preserve paragraphs and bold emphasis.
export const databaseProject = {
  title: 'Projeto Banco de Dados',
  image: '/images/projetos/banco_de_dados.jfif',
  imageAlt: 'Blocos de dados conectados, com chaves e gráficos em tons de violeta, rosa e azul.',
  route: '/projetos/banco-de-dados',
  github: 'https://github.com/rafaferraz05/Bd-bar',
  video: '/video_banco.mp4',
  summary: [
    'Desenvolvi em grupo este projeto acadêmico focado em **bancos de dados relacionais**, passando pela criação dos modelos conceitual, lógico e físico até a integração com uma interface web para facilitar a consulta e o gerenciamento das informações.',
    'O sistema permite **gerenciar clientes, produtos e comandas**, além de acompanhar indicadores e gráficos sobre o cardápio e os atendimentos. No MySQL, implementamos regras que calculam o total das comandas, encerram contas após o registro de pagamentos e mantêm um histórico automático das alterações salariais.',
    'Utilizamos **Java 17, Spring Boot e JDBC** para conectar a aplicação ao **MySQL**, com uma interface em **HTML, CSS e JavaScript** e gráficos em **Chart.js**. O projeto aplica consultas com JOINs, views, funções, procedures e triggers para transformar dados relacionados em funcionalidades de gestão.',
  ],
  description: [
    'Projeto acadêmico desenvolvido em grupo para aplicar **modelagem relacional e integração entre banco de dados, backend e interface web**, abrangendo os modelos conceitual, lógico e físico.',
    'O banco foi implementado em **MySQL**, representando clientes, telefones, mesas, reservas, comandas, pagamentos, produtos, categorias e funcionários. A estrutura inclui especializações de funcionários em garçons, cozinheiros e bartenders, além de um relacionamento de supervisão entre funcionários. Utilizamos **chaves primárias e estrangeiras, restrições CHECK e UNIQUE e regras de exclusão referencial** para controlar a consistência dos dados.',
    'As regras de negócio também foram implementadas diretamente no banco. **Funções SQL** calculam a idade dos clientes e o total das comandas. **Stored procedures** permitem atualizar salários e aplicar reajustes por cargo com um teto definido. **Triggers** registram automaticamente o histórico de alterações salariais e encerram comandas após a inserção de um pagamento.',
    'Para consulta e análise, criamos **views de comandas abertas e produtos com preços acima da média**, além de consultas com JOINs, subconsultas, agregações, GROUP BY e HAVING. Também definimos índices para apoiar consultas por status de comanda, categoria de produto e itens associados a uma comanda.',
    'O backend utiliza **Java 17, Spring Boot e JDBC**, com organização em controllers, modelos e classes DAO. Os endpoints HTTP oferecem operações de cadastro, consulta, atualização e exclusão de clientes, produtos e comandas. O acesso ao banco utiliza consultas parametrizadas com **PreparedStatement** nas operações que recebem dados do usuário.',
    'A interface foi construída com **HTML, CSS e JavaScript**, consumindo os endpoints do backend e utilizando **Chart.js** para apresentar indicadores e gráficos. O dashboard reúne gerenciamento de cadastros, consulta de comandas abertas, cálculo de contas e visualização do histórico de alterações salariais.',
  ],
} as const
