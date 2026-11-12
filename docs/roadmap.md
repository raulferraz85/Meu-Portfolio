
# Roadmap — Raul Ferraz Portfolio

## Objetivo

Desenvolver um portfólio pessoal moderno, responsivo, com identidade visual própria, personagem GLB interativo com fallback estático e galeria interativa de projetos.

## Etapa 1 — Configuração e arquitetura

Status: Em andamento

Tarefas:
- [x] Criar projeto com Vite, React e TypeScript.
- [x] Instalar dependências.
- [x] Configurar Tailwind CSS.
- [x] Configurar React Router.
- [x] Criar estrutura de pastas.
- [ ] Criar páginas iniciais.
- [ ] Configurar dados e tipagens.
- [x] Validar build e lint.

Critério de conclusão:
Aplicação executando corretamente, com navegação funcional e sem erros de build ou lint.

## Etapa 2 — Home e identidade visual

Status: Concluída — Home e avatar verificados em desktop e mobile; avatar evoluído para GLB na Etapa 3.

Tarefas:
- [x] Implementar design system.
- [x] Criar navbar flutuante.
- [x] Desenvolver Hero.
- [x] Adicionar avatar inicial estático.
- [x] Aplicar tipografia.
- [x] Implementar botões glass.
- [x] Ajustar layout responsivo.

Critério de conclusão:
Home visualmente consistente e funcional em desktop e mobile.

Registro de implementação — 06/11/2026:
- O repositório continha somente documentação e pastas vazias. Foi criada a base necessária da Etapa 1 para executar a Home.
- Foram consultados os arquivos existentes `docs/AGENTS.md`, `docs/desing.md`, `docs/avatar.md` e `docs/portifolio.md`; os nomes originais foram preservados.
- Tokens CSS, fontes locais, Hero, navegação acessível e botões glass implementados. Glass limitado à navbar e aos botões.
- Breakpoints de desktop, tablet e celular implementados; conferência posterior no Edge headless em 1440, 390 e 320 px confirmou layout sem rolagem horizontal e navegação funcional.
- Avatar aprovado pelo usuário integrado a partir de `public/assets/avatar/Retrato 3D com Luz Neon Roxa e Azul.png`, preservando a imagem original. Dimensões e texto alternativo configurados; enquadramento completo e espaço reservado em desktop e mobile, com monograma apenas como fallback de erro.
- Após integrar o avatar, build e lint passaram novamente; a imagem original foi confirmada no build por comparação de hash. Conferência visual concluída durante a evolução para GLB.
- `/projetos` contém apenas uma página provisória para manter o CTA funcional, sem antecipar a galeria da Etapa 5.
- A entrega inicial não incluiu animações. A evolução do personagem para GLB está registrada na Etapa 3; conteúdo pessoal adicional permanece na Etapa 4.
- `npm.cmd run build` e `npm.cmd run lint` concluídos com sucesso. O build exigiu execução fora do sandbox devido a bloqueio de acesso do esbuild.
- A instalação reportou sete vulnerabilidades moderadas nas dependências; revisão de dependências pendente. A auditoria offline não substitui uma auditoria online atualizada.

## Etapa 3 — Interações e animações

Status: Em andamento — avatar GLB interativo implementado; animações de interface pendentes.

Tarefas:
- [ ] Implementar animações com Motion.
- [ ] Criar transições de entrada.
- [ ] Adicionar interações em botões.
- [x] Inspecionar e integrar o GLB do avatar, substituindo as sequências de imagens por solicitação do usuário.
- [x] Implementar acompanhamento do cursor, repouso e reação ao clique usando o rig real.
- [ ] Respeitar prefers-reduced-motion.

Critério de conclusão:
Interações funcionando sem prejudicar desempenho ou usabilidade.

Evolução solicitada — 06/11/2026:
- Nova instrução do usuário autoriza Three.js, React Three Fiber e Drei, substituindo a restrição anterior a renderização em tempo real.
- Original preservado em `src/components/home/portrait 3d model (1).glb`; cópia idêntica por SHA-256 em `public/models/raul-avatar.glb`.
- GLB inspecionado: 13 juntas, uma malha com skin, 18.751 triângulos, um material, nenhum clip ou morph target. Acompanhamento e reação são procedurais sobre Head_0/Head_1; não há piscadas ou controles faciais comprovados.
- Implementação modular em `Avatar3D.tsx`, `AvatarScene.tsx`, `useAvatarInteraction.ts` e `avatarMotion.ts`, com fallback de carga/WebGL, espaço reservado e importação dinâmica do código 3D.
- Renderização pausa fora da tela e em aba oculta. Preferência por movimento reduzido já implementada no avatar; aplicar também às futuras animações de interface antes de concluir a tarefa geral.
- Build, lint e sete testes de movimento passaram. O build mantém um aviso de tamanho do módulo 3D (~1 MB sem compressão, ~273 kB gzip), carregado separadamente do pacote inicial. O GLB original tem 10,59 MB e ainda pode ser otimizado no futuro.
- Quatorze verificações no Edge headless passaram: carregamento, cursor, clique/teclado/toque, retorno, navegação/remontagem, responsividade em 320/390 px, movimento reduzido sem frames contínuos, pausa fora da tela, evento de visibilidade e fallbacks por GLB inválido, WebGL indisponível e perda de contexto. Nenhum erro JavaScript nos fluxos normais. O evento de aba oculta foi simulado; desempenho em celular físico ainda depende do hardware.
- Nenhum commit realizado nesta entrega, conforme solicitado.

Evolução do avatar solicitada — 11/11/2026:
- [x] Integrar o novo `personagem.glb` fornecido pelo usuário, com cópia idêntica em `public/models/raul-avatar.glb` (7.368.516 bytes).
- [x] Aplicar acompanhamento independente dos olhos, preservando as rotações de repouso de Spine, Neck, Head, Eye_L e Eye_R.
- [x] Implementar piscadas de 140 ms a cada 5 ± 0,8 s, nas duas malhas do rosto.
- [x] Implementar inspiração pelo nariz e expiração pela boca ao clicar/tocar/usar teclado, coordenando as cinco shape keys com transições suaves.
- [x] Suportar acompanhamento do cursor pela página e do dedo sobre o avatar, mantendo rolagem vertical e movimento reduzido.
- [x] Validar build, lint e 13 testes, incluindo leitura do GLB real e aplicação dos morphs na pele e no interior da boca. Home e modelo responderam pelo servidor local.
- [ ] Conferir visualmente o modelo novo no navegador e validar naturalidade/toque/desempenho em celular físico. O acesso às abas estava indisponível e o Computer Use interrompeu o controle do Edge por não conseguir identificar a URL atual com segurança.
- O novo guia do usuário substitui as limitações faciais do recurso de 06/11. As limitações de textura da pálpebra, movimento da base e refinamento dos morphs continuam documentadas em `docs/avatar.md`.

## Etapa 4 — Conteúdo pessoal

Ajuste da Home solicitado — 11/11/2026:
- Barra superior removida por completo, incluindo logo e links, e espaçamento inicial reduzido.
- Apresentação atualizada com o texto fornecido pelo usuário e correções de ortografia.
- “Explorar projetos” preservado. Abaixo, “Vamos conversar” à esquerda (risco vermelho) e “Baixar currículo” à direita (risco laranja), seguindo a indicação final da imagem.
- WhatsApp usa o link fornecido, com nova aba e `noopener noreferrer`. PDF original copiado sem alterações para `public/curriculo-raul-ferraz.pdf` e oferecido para download.
- Componente GlassButton reutilizado para links internos, externos e download; estilos escuros/roxos, foco visível, transições suaves e empilhamento em telas menores.
- Build, lint e 13 testes do avatar passaram; links conferidos por renderização React no servidor. Conferência visual do novo layout não realizada nesta alteração.

Ajuste posterior dos links de contato e currículo:
- “Vamos conversar” passou a “WhatsApp”; “Baixar currículo” passou a “Ver currículo”, abrindo o PDF em nova aba sem o atributo de download.
- Os dois links receberam tipografia, ícones, bordas e fundos mais discretos, com largura ajustada ao conteúdo e quebra de linha quando necessário. “Explorar projetos” mantém o destaque principal.
- Build e lint passaram após o ajuste.

Status: Pendente

Tarefas:
- [ ] Implementar Sobre mim.
- [ ] Implementar Tecnologias.
- [ ] Implementar Experiências e formação.
- [ ] Implementar Minha trajetória.
- [ ] Implementar Contato.
- [ ] Revisar informações pessoais.

Critério de conclusão:
Todas as seções funcionais e com conteúdo confirmado.

## Etapa 5 — Projetos

Status: Em andamento — experiência de cinco seções com Grafos, Banco de Dados e Câmera Contadora implementada; conferência visual pendente.

Adição da Câmera Contadora:
- Último espaço reservado preenchido após Banco de Dados, com arte e três parágrafos resumidos fornecidos pelo usuário.
- Rota `/projetos/camera-contadora` com introdução, sete seções e vídeo de 53,6 segundos. Aviso literal sobre imagens do dataset exibido abaixo do player e associado por `aria-describedby`.
- Formatador compartilhado ampliado para itálicos e código, preservando os conteúdos anteriores. Drone e encerramento mantidos, com doze âncoras reais de layout.
- Build, lint e 20 testes passaram; renderização React validou os três projetos e as respectivas rotas. Conferência visual e reprodução no navegador pendentes.

Adição do Projeto Banco de Dados:
- Primeiro espaço reservado após Grafos preenchido com a arte e os três parágrafos resumidos fornecidos pelo usuário.
- Nova rota `/projetos/banco-de-dados` com os seis parágrafos completos, negritos e o vídeo `video_banco.mp4` de 2min03s.
- Moldura, player e formatação compartilhados com Grafos. O drone acompanha as novas âncoras sem alterar a Home ou o encerramento.
- Build, lint e 20 testes passaram. Renderização React validou conteúdo e rotas; conferência visual/reprodução no navegador pendentes.

Implementação solicitada — 11/11/2026:
- Nova direção de composição substitui a galeria genérica nesta rota: abertura → Grafos → espaço vazio → espaço vazio → encerramento.
- Drone procedural único com rotores, iluminação violeta e voo reversível conforme âncoras reais de conteúdo. Responsividade, movimento reduzido, pausa em aba oculta e fallback estático implementados.
- Imagem fornecida e quatro parágrafos integrais adicionados, sem revisar o texto. Nenhum projeto adicional inventado.
- Build, lint e 17 testes passaram. Renderização React confirmou ordem, conteúdo literal, seções vazias e drone único; rota e imagem responderam no servidor local.
- Conferência visual de desktop/celular e desempenho em hardware físico pendentes: host de abas indisponível e Computer Use interrompido por não conseguir determinar a URL do Edge com segurança.
- Detalhes de manutenção e validação em `docs/projetos.md`.

Tarefas:
- [ ] Criar galeria.
- [ ] Criar componentes de projeto.
- [ ] Implementar filtros.
- [ ] Criar páginas individuais.
- [ ] Inserir imagens e demonstrações.
- [ ] Adicionar links para repositórios.
- [ ] Documentar decisões técnicas.

Critério de conclusão:
Projetos reais apresentados de forma profissional e navegável.

## Etapa 6 — Finalização

Status: Pendente

Tarefas:
- [ ] Testar responsividade.
- [ ] Verificar acessibilidade.
- [ ] Otimizar imagens.
- [ ] Melhorar SEO.
- [ ] Testar links e navegação.
- [ ] Validar build.
- [ ] Publicar o site.
- [ ] Configurar domínio, se houver.

Critério de conclusão:
Portfólio publicado, funcional e acessível.

## Regras de acompanhamento

- Não marcar tarefas como concluídas sem implementação e verificação.
- Atualizar o status ao finalizar cada etapa.
- Registrar decisões técnicas importantes.
- Não modificar etapas anteriores sem necessidade.
- Informar problemas ou pendências.
- Não realizar commits automaticamente.
