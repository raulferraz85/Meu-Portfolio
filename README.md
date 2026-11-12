# Raul Ferraz — Portfólio

Home em React, TypeScript, Vite, Tailwind CSS e React Router. Requer Node.js 22.12+ (validado com Node.js 24).

```sh
npm install
npm run dev
npm run build
npm run lint
```

No PowerShell com execução de scripts restrita, usar `npm.cmd` no lugar de `npm`.

## Escopo atual

- Home em `/`, sem barra de navegação, com Hero responsivo e botões glass.
- Avatar identificado por uma legenda discreta “Interativo / animado no Blender” e uma pequena seta, sem interceptar a interação com o modelo.
- Apresentação atualizada, acesso a projetos e, abaixo, links discretos “WhatsApp” e “Ver currículo”, ambos em nova aba. Os links menores podem quebrar linha em telas estreitas.
- Tipografia local: Space Grotesk, Inter e JetBrains Mono.
- `/projetos` apresenta cinco seções: abertura, Projeto Grafos, Projeto Banco de Dados, Câmera Contadora e encerramento. Os três projetos têm arte, descrição e “Ver mais” com conteúdo completo e screencast. Um único drone 3D acompanha a rolagem nativa com percurso medido a partir do conteúdo.
- Conteúdo confirmado centralizado em `src/data/profile.ts`.
- Avatar GLB com cabeça acompanhando o cursor, piscadas a cada 5 ± 0,8 segundos e respiração com boca fechada ao clicar, tocar ou usar Enter/Espaço. O retrato aprovado permanece como fallback. Ver `docs/avatar.md` para controles e limitações do modelo.
- Toque direciona o olhar enquanto o dedo está sobre o avatar, sem bloquear rolagem vertical. Preferência por movimento reduzido e pausa quando oculto/fora da tela.
- As seções pessoais completas pertencem à Etapa 4. Animações de interface com Motion permanecem na Etapa 3.

## Avatar 3D

Implementação em `src/components/home/Avatar3D.tsx` e `AvatarScene.tsx`, interação em `src/hooks/useAvatarInteraction.ts`, cálculo de movimento em `src/lib/avatarMotion.ts` e aplicação ao rig em `src/lib/avatarRig.ts`.

O modelo ativo é `public/models/sem_globo-web.glb` (13,58 MB), selecionado em `src/lib/avatarConfig.ts`. A versão web remove somente a cópia estática `Face_HD` que a aplicação já excluía da cena, preservando os dados de geometria, materiais e animação usados na renderização. O anterior, `public/models/raul-avatar.glb` (7,37 MB), permanece intacto. Para voltar ao anterior, basta trocar `modelUrl` na configuração; `mouthAnimation: false` mantém a boca fechada em ambos.

A piscada dura 140 ms e a respiração acionada dura 3,2 s, com `boca_sopro` e `bochechas` bloqueadas em zero. Cliques repetidos durante o ciclo são ignorados. O arquivo novo não tem olhos independentes; o olhar é conduzido pela cabeça/pescoço. O original de 138,17 MB foi preservado localmente em `.push-repair-20261111.local/original-models/sem_globo.glb`, fora de `public/` e do versionamento. O script `scripts/optimize-avatar.mjs` permite gerar novamente a versão web a partir desse original.

Build, lint e 22 testes passaram após esta troca, incluindo leitura do novo GLB e bloqueio da boca nas duas malhas. A aparência e o desempenho ainda precisam de avaliação no navegador pelo usuário.

Os testes de movimento podem ser executados com:

```sh
npm test
```

## Documentação

A experiência de projetos está em `src/pages/Projects.tsx` e `projects.css`; o drone procedural em `src/components/projects/`, seu percurso em `useDroneFlight.ts`/`droneFlight.ts` e o texto fornecido em `src/data/projects.ts`. Ver `docs/projetos.md` para composição, acessibilidade e limites da validação.

As especificações existentes estão em `docs/AGENTS.md`, `docs/desing.md`, `docs/avatar.md`, `docs/portifolio.md` e `docs/roadmap.md`. As grafias originais dos arquivos foram preservadas.

## Validação

Em 11/11/2026, build, lint e 13 testes passaram. Os testes cobrem intervalos e duração das piscadas, fases da respiração, limites seguros, direções do olhar, toque, movimento reduzido, deltas inválidos, consistência em 30/60/120 fps e carregamento do GLB real com aplicação nas duas malhas e preservação das rotações de repouso. O servidor local respondeu HTTP 200 e entregou o GLB de 7.368.516 bytes. O build mantém o aviso de tamanho do módulo 3D, carregado separadamente (~274 kB gzip).

A conferência visual desta versão ficou pendente: o acesso às abas estava indisponível e o Computer Use interrompeu o controle do Edge por não conseguir determinar a URL atual com segurança. A verificação anterior de layout não valida visualmente o modelo novo. Naturalidade das expressões e desempenho/toque em celular físico ainda precisam de conferência no navegador.

Para testar manualmente, abrir `npm run dev`, mover o cursor pela página, aguardar as piscadas e clicar diretamente no personagem ou focá-lo com Tab e usar Enter/Espaço. No celular, tocar para respirar e arrastar suavemente sobre o avatar para direcionar o olhar, conferindo também a rolagem. Verificar a preferência de movimento reduzido do sistema.

Para hospedagem futura, configurar fallback das rotas da SPA para `index.html`.
