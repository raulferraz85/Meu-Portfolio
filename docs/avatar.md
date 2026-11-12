
# Avatar 3D — Raul Ferraz

## 1. Objetivo

Utilizar um personagem 3D estilizado como elemento visual principal da Home.

O personagem representa Raul Ferraz e deve transmitir uma imagem moderna, simpática e profissional.

## 2. Aparência

Características principais:

- Homem jovem.
- Cabelo castanho-escuro, volumoso e ondulado.
- Olhos claros, com tonalidade esverdeada
- Sobrancelhas marcantes.
- Óculos de armação metálica fina.
- Bigode fino e natural.
- Rosto levemente oval.
- Brincos pequenos.
- Expressão tranquila e confiante.

As características devem seguir as imagens de referência aprovadas.

Não alterar significativamente o rosto entre diferentes poses.

## 3. Roupa

- Moletom ou camiseta escura.
- Preferência por preto.
- Visual minimalista, sem estampas chamativas.

## 4. Iluminação

- Iluminação principal suave.
- Luz roxa/magenta em um dos lados.
- Luz azul no lado oposto.
- Sombras cinematográficas.
- Destaque para os olhos claros.

## 5. Estilo

Personagem 3D estilizado de alta qualidade.

Equilibrar:
- Semelhança com o Raul.
- Aparência de animação 3D.
- Texturas suaves.
- Expressões naturais.
- Estética consistente com o portfólio.

## 6. Implementação

Em 06/11/2026, o usuário solicitou substituir a implementação pré-renderizada por um avatar GLB interativo com Three.js, React Three Fiber e Drei. Esta decisão substitui a restrição anterior a Three.js.

- Modelo ativo: `public/models/sem_globo-web.glb`, acessível por `/models/sem_globo-web.glb`, selecionado em `src/lib/avatarConfig.ts`.
- Modelo anterior preservado: `public/models/raul-avatar.glb`, idêntico a `src/components/home/personagem.glb`. Nenhum GLB foi modificado nesta troca.
- Retrato aprovado em `public/assets/avatar/` continua como fallback durante carregamento, erro do modelo, indisponibilidade de WebGL ou perda de contexto.
- O Canvas é transparente e conserva a área e o layout da Home.

### Teste do modelo sem globos e boca fechada

Atualização para publicação: a versão web tem 13.584.404 bytes, contra 138.172.836 bytes do export original (131,77 MiB, acima do limite do GitHub). `scripts/optimize-avatar.mjs` remove apenas a malha estática `Face_HD`, já descartada pela cena, e os buffers sem uso. Não há simplificação, quantização, alteração de texturas ou reamostragem de animações. Os dados preservados são copiados byte a byte.

O original continua em `.push-repair-20261111.local/original-models/sem_globo.glb`; o caminho original em `public/models/sem_globo.glb` foi adicionado ao `.gitignore` para evitar uma nova inclusão acidental. O original fica fora de `public/` para não entrar no build local. A branch `backup/push-glb-20261111-5914d5e` preserva os dois commits anteriores à limpeza; ela é apenas local e não deve ser enviada ao GitHub.

Foram comparados original e otimizado com o GLTFLoader real: vértices, índices, normais, UVs, pesos, deltas de morphs, materiais, transformações de repouso, enquadramento e poses animadas são idênticos na parte efetivamente renderizada. Os testes do modelo ativo agora exigem ausência da cópia HD também no download. O relato abaixo descreve o arquivo original usado durante o teste inicial.

- O usuário pediu experimentar o novo modelo e poderá solicitar a volta ao anterior. A configuração centraliza `modelUrl`, `previousModelUrl` e `mouthAnimation` para uma reversão limitada ao avatar, sem desfazer outras alterações do site.
- `sem_globo.glb` tem 138.172.836 bytes. Inclui `Face_HD` estática (1.883.322 triângulos), além de `Face` com skin e duas primitivas (pele e interior da boca). A cópia estática é removida apenas do clone utilizado na cena, antes do cálculo de limites; o arquivo original e o cache do GLTF ficam intactos.
- Os ossos `Spine`, `Neck` e `Head` e as cinco shape keys permanecem disponíveis no rosto com skin. `Eye_L` e `Eye_R` estão ausentes, portanto não há rotação independente dos olhos neste modelo; a cabeça e o pescoço continuam seguindo o ponteiro/toque.
- `mouthAnimation: false` mantém `boca_sopro` e `bochechas` em zero tanto no cálculo da animação quanto na aplicação ao rig. Piscadas, respiração corporal e narinas continuam ativas. A descrição acessível informa apenas respiração suave.
- O tamanho do download continua 138,17 MB, mesmo sem desenhar a malha HD. O teste não inclui otimização ou reexportação do arquivo fornecido.
- Build, lint e 22 testes passaram. O teste do GLTFLoader real confirmou rig, duas malhas faciais, exclusão da cópia HD e boca fechada mesmo recebendo influências de sopro não nulas. Os testes também preservam a compatibilidade do modelo anterior.
- O novo GLB no build é idêntico ao fornecido por SHA-256. Conferência visual e desempenho em celular continuam pendentes para avaliação do usuário.
- Para reverter somente a escolha do modelo, definir `modelUrl: '/models/raul-avatar.glb'` em `avatarConfig.ts`. A boca continuará fechada; a antiga animação de sopro só retorna se `mouthAnimation` também for alterado explicitamente para `true`.

### Inspeção do modelo anterior

- Em 11/11/2026, o usuário forneceu um novo GLB editado no Blender e autorizou a integração dos seus controles. Esta versão substitui as limitações do modelo anterior, que não tinha morph targets.
- GLB 2.0, 7.368.516 bytes, sem recursos externos ou compressão Draco/Meshopt.
- Hierarquia `Rig > Spine > Neck > Head > (Eye_L, Eye_R)` e `Rig > Face`. Juntas do skin: `Spine`, `Neck`, `Head`.
- `Face` é carregada pelo GLTFLoader como grupo de duas `SkinnedMesh`: pele (74.432 vértices exportados) e interior da boca (220). Os olhos são malhas independentes (2.143 vértices cada).
- Ambas as malhas faciais expõem `piscar`, `respirar`, `boca_sopro`, `bochechas` e `narinas`, inicialmente em zero. Todas recebem as mesmas influências.
- Materiais: `tripo_material_e942375a-d09c-4634-a037-d09c64b1538b`, `Boca_interior`, `Material.002`.
- Personagem de frente para +Z, +Y para cima. Pitch local positivo olha para baixo; yaw positivo olha para a direita da tela. `Eye_L` fica à esquerda da tela.
- Quaternions de repouso de cada osso e olho são capturados após clonar o GLTF. Cada frame aplica `repouso × offset local`, sem acumular rotações ou modificar o recurso em cache.

## 7. Animações e limitações do modelo anterior (referência)

- Acompanhamento procedural limitado a ±30° de yaw total e ±18° de pitch. O yaw é distribuído em Spine 10%, Neck 36%, Head 54%, evitando exigir todo o giro da nuca. Pitch/roll usam Neck 40%, Head 60%.
- Olhos independentes, com resposta mais rápida que a cabeça, limitados a ±12° horizontal e ±8° vertical, dentro dos limites seguros de ±20°/±12° informados no guia.
- Piscadas de 140 ms: fechamento em 50 ms, retenção de 20 ms e abertura em 70 ms. Intervalos aleatórios de 4,2 a 5,8 s entre inícios, sem somar a duração da piscada ao intervalo.
- Respiração acionada de 3,2 s: inspiração nasal por 1,05 s com lábios fechados, pausa até 1,23 s, expiração até 2,83 s e fechamento dos lábios até 3,2 s. Curvas smoothstep evitam transições abruptas.
- Amplitudes máximas da reação: `respirar` 0,78, `narinas` 0,4, `boca_sopro` 0,8 e `bochechas` 0,2. As duas últimas e as narinas usam amplitudes conservadoras por serem shape keys iniciais.
- Respiração de repouso discreta (`respirar` até 0,05), pequenas variações de cabeça e nenhuma escala/deslocamento artificial do busto. A piscada é independente da respiração.
- Clique diretamente na malha, toque ou Enter/Espaço quando o avatar recebe foco acionam o ciclo. Cliques repetidos durante o ciclo são ignorados.
- Se os ossos reconhecidos estiverem ausentes, a rotação de todo o busto é limitada a ±3°/±2°.

Limitações do recurso informadas pelo usuário:
- A textura pode mostrar pedaços da íris na pálpebra no meio da piscada; o fechamento rápido reduz o tempo visível, mas a correção exige repintura no Blender.
- Há um pequeno entalhe escuro na pálpebra superior do Eye_L.
- A nuca estica acima de 30°; os limites implementados não ultrapassam esse giro.
- `respirar` move também a base do busto. Não há apoio físico no layout atual; um apoio futuro exigirá fixar a base no modelo.
- `boca_sopro`, `bochechas` e `narinas` ainda podem ser refinadas manualmente no Blender.

## 8. Comportamento

Desktop:
- Personagem inicialmente em repouso.
- Olhos e cabeça acompanham o cursor pela página, com origem próxima ao rosto e interpolação exponencial baseada em delta time.
- Saída do cursor da janela ou perda de foco retorna suavemente ao repouso.
- Piscadas automáticas e respiração acionada pelas shape keys reais.

Mobile:
- Repouso com amplitude reduzida, piscadas e respiração ao toque; não depende de mouse.
- O olhar acompanha o dedo durante a interação sobre o avatar e retorna ao repouso ao soltar/cancelar/sair da área. Não utiliza sensores ou permissões do dispositivo.
- A área do Canvas permite rolagem vertical por toque.
- Pixel ratio limitado a 1 em dispositivos sem ponteiro fino; até 1,5 no desktop.

## 9. Otimização

- Carregamento do código 3D sob demanda; não aumentar o pacote inicial com Three.js.
- Preservar geometria e texturas faciais. Uma futura otimização do GLB deve manter o original.
- Iluminação simples, sem sombras dinâmicas, pós-processamento ou mapas de ambiente externos.
- Manter imagem estática como fallback e reservar espaço para evitar layout shift.
- Pausar renderização quando a página estiver oculta ou o avatar fora da tela.
- Com `prefers-reduced-motion`, exibir modelo neutro e renderizar apenas sob demanda, sem gesto ou acompanhamento.
- Não usar estado React por frame; listeners devem ser removidos ao desmontar.

### Validação da versão de 11/11/2026

- Build, lint e 13 testes concluídos com sucesso.
- O GLTFLoader real carrega o arquivo nos testes; apenas a decodificação de imagens é substituída por texturas vazias no ambiente Node. Testes verificam os morphs nas duas malhas, quaternions de repouso, ausência de acúmulo e preservação do GLTF em cache.
- Os testes de movimento cobrem piscadas em 30/60/120 fps, variação dos intervalos, inspiração/expiração, limites, retorno do olhar, toque e movimento reduzido.
- Home respondeu HTTP 200 e o servidor entregou os 7.368.516 bytes do GLB novo. O build contém cópia idêntica do modelo fornecido.
- Conferência visual pendente: acesso às abas indisponível; Computer Use encerrou o controle do Edge por não conseguir determinar a URL atual com segurança. Expressões e desempenho em celular físico precisam de verificação manual.

## 10. Privacidade

Fotos pessoais originais não devem ser publicadas automaticamente no repositório.

Utilizar somente os recursos finais aprovados para o portfólio.

## 11. Restrições

- Não utilizar avatar genérico de terceiros.
- Não substituir o personagem sem autorização.
- Não inventar ossos, controles faciais ou animações importadas.
- Não modificar o GLB original nem fabricar articulações ausentes.
