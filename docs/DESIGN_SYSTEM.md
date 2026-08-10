# Design System v1 e Experience Shell

> **Status:** proposta para aprovação
> **Etapa:** Sprint 1 — investigação
> **Escopo:** fundação visual e estrutural das experiências
> **Implementação:** ainda não iniciada

## 1. Objetivo

Definir uma primeira linguagem visual compartilhada e uma estrutura conceitual para páginas de experiência, sem criar um framework de simuladores nem antecipar necessidades de Bernoulli, Reynolds, Perda de Carga, Torricelli ou Lab.

A proposta segue os princípios já aceitos:

- HTML/CSS para conteúdo, controles e painéis;
- Canvas ou SVG apenas quando adequados à representação;
- estado local por experiência;
- modelos físicos puros e independentes da interface;
- configuração local, sem schema universal ou CMS;
- abstrações promovidas somente após evidência de repetição.

Esta proposta complementa `Arquitetura.md` e os ADRs existentes; ela não substitui essas decisões.

## 2. Evidência observada

### 2.1 Estado atual

- `styles/tokens.css` já possui cores de marca, superfícies, texto, semântica da Física, status, tipografia, espaçamento, raios, sombra, movimento e largura máxima.
- `styles/base.css` já fornece reset mínimo, fundo, tipografia, foco visível, container, superfície, eyebrow e utilitários pequenos.
- `styles/layout.css`, `styles/components.css` e `styles/responsive.css` ainda são placeholders.
- Continuidade concentra layout, painéis, controles, resultados, fórmula, canvas e breakpoint em CSS inline.
- `bindSlider` e `createResponsiveCanvas` são as duas infraestruturas de interface com uso funcional comprovado.
- Existe somente uma página completa. Não há evidência suficiente para um renderer, ciclo de vida ou schema universal de experiência.

### 2.2 Material do protótipo anterior

O repositório não contém uma interface utilizável do protótipo anterior. A árvore `physics/hydraulics/` e outros diretórios de reserva contêm arquivos vazios. Portanto, eles não devem orientar a linguagem visual nem ser copiados para a nova fundação.

## 3. Design System v1

### 3.1 Escopo proposto

O Design System v1 deve ser uma camada pequena de CSS e contratos de interação nativos, composta por:

1. tokens globais;
2. estilos-base e estados de interação;
3. primitivas de layout;
4. componentes visuais recorrentes;
5. regras responsivas e de movimento reduzido.

Ele não deve decidir o modelo físico, o estado, a ordem pedagógica, o renderer ou quais variáveis uma experiência apresenta.

### 3.2 Organização CSS proposta

```text
styles/
├── tokens.css       # valores globais e semânticos
├── base.css         # reset, elementos e acessibilidade global
├── layout.css       # container e composição da shell
├── components.css   # controles, painéis e resultados
└── responsive.css   # adaptações compartilhadas e preferências
```

`base.css` pode continuar como ponto de entrada e importar os demais na ordem acima. CSS específico da experiência permanece junto da página; não deve ser movido para o Design System apenas para eliminar todo CSS local.

### 3.3 Camadas de tokens

Manter nomes semânticos e evitar tokens ligados a uma página específica. A primeira versão deve distinguir:

- **primitivos limitados:** escala de espaçamento, tipografia, raios e duração;
- **papéis de interface:** background, surface, border, text, focus e status;
- **semântica da Física:** pressure, velocity, flow, height, energy, loss, density e viscosity.

As cores da Física não devem substituir labels, símbolos ou unidades. Elas reforçam significado, mas não podem ser o único canal de comunicação.

Os tokens `pressure`, `velocity`, `flow`, `height`, `energy`, `loss`, `density` e `viscosity` formam um vocabulário inicial, mas somente `velocity` e `flow` foram exercitados pela experiência atual. Os demais tokens físicos são **provisórios**: nome, cor e papel devem ser validados por experiências reais antes de serem tratados como convenção estável.

### 3.4 Design System e Physics Visual Vocabulary

O **Design System** organiza a linguagem de interface: superfícies, tipografia, espaçamento, foco, estados de controles, layout e padrões de apresentação. Ele responde a perguntas como "qual é a hierarquia deste painel?" e "como este controle se comporta?".

O **Physics Visual Vocabulary** organiza a linguagem visual usada para comunicar conceitos físicos: cores semânticas, símbolos, convenções gráficas, vetores, escalas e distinção entre representações quantitativas, qualitativas e ilustrativas. Ele responde a perguntas como "o comprimento desta seta codifica velocidade?" e "esta partícula representa uma trajetória física ou apenas sugere movimento?".

Os dois vocabulários se relacionam, mas não são intercambiáveis. Um token de cor pode pertencer ao Design System como variável técnica e ao Physics Visual Vocabulary como hipótese semântica. A estabilização dessa semântica exige evidência científica e pedagógica em mais de uma experiência.

## 4. Lacunas atuais dos tokens

Antes de consolidar os componentes, há evidência para revisar:

- cor e espessura de foco como tokens explícitos;
- estados de controle: hover, active, disabled e invalid;
- superfície e borda do palco de visualização;
- mais de um nível de elevação, somente se painéis aninhados o exigirem;
- largura de leitura para texto pedagógico, separada da largura total do conteúdo;
- tamanhos tipográficos intermediários e line-height nomeado para corpo e dados;
- espaçamento fluido nas margens da shell;
- altura mínima de alvo interativo;
- cores de texto sobre cores semânticas, se badges ou indicadores preenchidos forem usados;
- tokens de movimento que tenham alternativa efetiva em `prefers-reduced-motion`;
- esquema claro apenas quando houver requisito real; o Design System v1 pode continuar dark-first.

Não é necessário criar escalas extensas de z-index, breakpoints em JavaScript, temas múltiplos ou tokens para todo valor numérico existente.

## 5. Experience Shell conceitual

### 5.1 Definição

A Experience Shell é a estrutura semântica e responsiva da página, não um objeto JavaScript que instancia simuladores. Seu primeiro contrato deve ser expresso principalmente por HTML e classes CSS.

```text
Experience page
├── cabeçalho da experiência
│   ├── contexto/domínio
│   ├── título
│   └── introdução ou pergunta central
├── workspace
│   ├── palco de visualização
│   └── painel de exploração
│       ├── controles
│       ├── resultados
│       └── modelo/equação, quando oportuno
└── conteúdo pedagógico complementar, quando existir
```

A shell deve permitir omitir ou reordenar regiões. Ela não deve exigir que toda experiência tenha canvas, dois painéis, uma equação ou o mesmo número de controles.

### 5.2 Responsabilidades da shell

- largura, margens e espaçamento geral;
- hierarquia visual e semântica do cabeçalho;
- composição entre palco e painel lateral;
- comportamento de uma ou duas colunas;
- superfícies, padding e gaps compartilhados;
- ordem de leitura previsível no DOM;
- regiões que acomodem controles, resultados e explicações;
- limites para largura de texto e densidade da interface.

### 5.3 O que não pertence à shell

- criação ou posse do estado;
- chamada de modelos físicos;
- derivação de resultados;
- ciclo de animação;
- renderer Canvas/SVG;
- schema das variáveis;
- formatação científica específica;
- texto pedagógico obrigatório;
- navegação entre etapas investigativas;
- registro de medições ou funcionalidades de Lab.

## 6. Responsabilidades específicas de cada experiência

Cada diretório de experiência deve continuar responsável por:

- objetivo de aprendizagem e pergunta central;
- conteúdo, hipóteses e limitações do modelo;
- `config.js` local com variáveis, limites, unidades e valores iniciais;
- estado local e fluxo de derivação;
- escolha entre Canvas, SVG ou HTML;
- renderer e mapeamento entre grandezas físicas e representação visual;
- distinção entre elementos físicos e ilustrativos;
- formatação dos resultados quando o componente genérico não for suficiente;
- comportamento de animação e interações específicas;
- CSS que represente geometria ou narrativa exclusiva.

## 7. Classificação do compartilhamento

O compartilhamento deve usar o mecanismo menos complexo que resolva o problema. HTML semântico e CSS são preferíveis quando não existe comportamento reutilizável que justifique JavaScript.

### 7.1 Primitivas CSS

| Primitiva | Evidência | Limite do compartilhamento |
| --- | --- | --- |
| Container | Já existe em `base.css` e é estrutural | Apenas largura e margem global |
| Surface/Panel | Continuidade usa repetidamente a mesma linguagem de superfície | Aparência e padding; sem semântica pedagógica obrigatória |
| Workspace responsivo | O layout palco + painel é uma necessidade concreta | Composição flexível, não template fixo |
| Visualization stage | Canvas precisa de moldura e texto alternativo contextual | Apenas contêiner visual; renderer continua específico |

### 7.2 Padrões de UI em HTML/CSS

| Padrão | Evidência | Limite do compartilhamento |
| --- | --- | --- |
| Experience header | Eyebrow, título e introdução formam um padrão claro | Markup semântico e classes CSS; não gerar conteúdo via JS |
| Variable control | Label, valor e range já se repetem três vezes | Estrutura HTML e estilo; config e formatação permanecem locais |
| Result item/grid | Dois resultados compartilham estrutura | Estrutura HTML e estilo; derivação permanece local |
| Equation presentation | Há uma fórmula apresentada como conteúdo | Estilo tipográfico apenas; ainda não há evidência para componente comportamental |

### 7.3 Componentes JavaScript

| Componente | Evidência | Limite do compartilhamento |
| --- | --- | --- |
| Slider binding | Já existe como componente funcional | Não transformá-lo em gerador universal de controles |
| Responsive canvas | Já existe no core e resolve HiDPI/resize | Não incorporar regras do fenômeno |

Não se propõe componente JavaScript para header, panel, result, equation ou shell. No estado atual, HTML/CSS atendem essas responsabilidades com mais semântica e menor acoplamento.

### 7.4 Aguardar nova evidência

- renderer de tubos, partículas, vetores ou medidores;
- painel universal de equação;
- PredictionPanel, ObservationPanel, ChallengePanel e MeasurementTable;
- navegação guiada por etapas;
- lifecycle universal de experiência;
- geração automática de controles a partir de config;
- schema compartilhado para configuração;
- sistema global de unidades e formatação na UI além das necessidades já comprovadas.

Esses candidatos devem ser reavaliados após pelo menos uma segunda experiência real.

## 8. Estratégia responsiva

Adotar abordagem mobile-first e deixar a largura disponível, não nomes de dispositivos, determinar a composição.

### Faixa compacta

- uma coluna;
- cabeçalho e painéis com padding reduzido;
- palco antes dos controles na ordem do DOM, salvo justificativa pedagógica;
- resultados podem permanecer em duas colunas somente se labels e valores não truncarem;
- controles ocupam toda a largura;
- alvos interativos com pelo menos 44 CSS px;
- canvas usa largura fluida e altura/aspect-ratio controlados pelo contêiner.

### Faixa intermediária

- uma coluna ampla ou duas colunas equilibradas conforme o conteúdo;
- evitar painel lateral estreito apenas para preservar layout desktop;
- limitar comprimento de linha do texto pedagógico.

### Faixa ampla

- workspace em duas colunas, com palco dominante e painel lateral com largura mínima legível;
- painel pode ficar visualmente próximo do palco, mas sticky somente se testes de altura e teclado justificarem;
- largura máxima global continua controlada pelo container.

Breakpoints devem ficar no CSS. JavaScript não deve espelhar breakpoints para decidir layout. Container queries podem ser avaliadas futuramente se componentes forem realmente embutidos em contextos diferentes.

## 9. Acessibilidade básica

O v1 deve estabelecer como baseline:

- landmarks e headings em ordem lógica;
- labels visíveis e associados aos controles;
- valor atual programaticamente disponível para sliders (`output` associado ou `aria-valuetext` quando necessário);
- navegação completa por teclado;
- foco visível com contraste adequado;
- contraste de texto e controles verificado, inclusive nos estados muted e disabled;
- resultados dinâmicos anunciados apenas quando isso ajudar, evitando regiões `live` ruidosas durante o arraste;
- descrição textual da visualização e de sua natureza física ou ilustrativa;
- informação nunca dependente apenas de cor;
- unidades apresentadas junto aos valores;
- alvos de toque adequados;
- respeito a `prefers-reduced-motion` e ausência de smooth scroll forçado quando a preferência estiver ativa;
- zoom e reflow funcionais sem scroll horizontal da página.

Canvas não deve ser a única fonte de resultados. Valores e relações essenciais devem existir em HTML acessível.

## 10. Estrutura pedagógica

A estrutura abaixo é um **modelo de referência pedagógico**, não uma sequência obrigatória da Experience Shell. Cada experiência pode omitir, combinar ou reordenar etapas conforme seu objetivo de aprendizagem. A shell deve apenas permitir que essas regiões existam sem impor progressão, ordem ou estado pedagógico.

```text
Contexto
  ↓
Pergunta central
  ↓
Previsão (quando fizer sentido)
  ↓
Exploração/manipulação
  ↓
Observação e resultados
  ↓
Modelo matemático
  ↓
Explicação, hipóteses e limites
  ↓
Aplicação ou próxima pergunta
```

Para a fundação, a implementação deve priorizar regiões semânticas que possam receber esse conteúdo. Não deve criar um motor de etapas, progressão ou estado pedagógico antes de uma atividade investigativa real demonstrar essa necessidade.

## 11. Princípio de representação científica

Toda visualização deve declarar e preservar a natureza do que representa:

- **quantitativa:** geometria, posição, comprimento, cor ou movimento codificam uma grandeza segundo uma escala ou relação definida;
- **qualitativa:** a visualização comunica tendência, sentido ou comparação sem afirmar proporcionalidade exata;
- **ilustrativa:** elementos visuais ajudam a reconhecer contexto ou movimento, mas não representam uma solução ou medição física.

A representação não deve sugerir causalidade, proporcionalidade, trajetória, escala ou conservação que o modelo não sustenta. Aproximações visuais relevantes para a interpretação devem ser documentadas no código ou na especificação e comunicadas ao estudante no contexto apropriado.

## 12. Riscos de abstração prematura

| Risco | Consequência | Mitigação |
| --- | --- | --- |
| Shell como template rígido | Experiências diferentes passam a lutar contra a estrutura | Compartilhar composição CSS, não markup gerado |
| Config como schema universal | Conteúdo e interações ficam limitados ao primeiro caso | Manter `config.js` local conforme ADR-005 |
| Gerador automático de controles | Formatação, conversão e acessibilidade específicas ficam ocultas | Reutilizar binding e estilos; escrever markup semântico |
| Painéis pedagógicos genéricos cedo demais | Nomes sem comportamento ou evidência real | Aguardar segunda experiência e atividade investigativa |
| Semântica física apenas por cor | Ambiguidade e barreira de acessibilidade | Cor + label + símbolo + unidade |
| Renderer universal | Acoplamento entre fenômenos e perda de rigor representacional | Renderers permanecem locais |
| Excesso de tokens | Vocabulário difícil de manter sem uso comprovado | Adicionar tokens a partir de papéis recorrentes |
| Breakpoints por componente em JS | Divergência entre layout e comportamento | CSS como fonte de responsividade |
| Design System confundido com produto final | Polimento visual sem avanço pedagógico | Validar cada componente por sua função de aprendizagem |

## 13. Plano proposto para implementação posterior

Nenhuma etapa abaixo faz parte desta investigação sem aprovação explícita.

### Incremento A — tokens e baseline

1. auditar contraste e estados atuais;
2. preencher apenas as lacunas de tokens necessárias aos componentes aprovados;
3. organizar imports entre os arquivos de estilo;
4. adicionar preferências globais de movimento reduzido;
5. verificar desktop, viewport compacto, teclado e zoom.

### Incremento B — primitivas visuais

1. mover da Continuidade para CSS compartilhado somente os padrões aprovados;
2. consolidar panel/surface, variable control, result item e visualization stage;
3. preservar renderer, estado, física, config e regras exclusivas na experiência;
4. confirmar que a página mantém comportamento e hierarquia visual.

### Incremento C — shell estrutural

1. estabelecer classes de cabeçalho e workspace responsivo;
2. retirar o layout estrutural inline da Continuidade;
3. validar a shell com conteúdo curto, longo e controles em diferentes larguras;
4. documentar o contrato de uso sem criar API JavaScript.

### Incremento D — checkpoint antes de Bernoulli

1. revisar o diff sob as lentes de código, acessibilidade e aprendizagem;
2. registrar dívidas e componentes ainda experimentais;
3. decidir quais padrões estão prontos para serem exercitados por uma segunda experiência;
4. somente então planejar Bernoulli separadamente.

## 14. Critérios de aceitação futuros

- Continuidade preserva o comportamento físico e interativo atual.
- Nenhum modelo físico ou estado passa a depender da shell.
- O HTML mantém ordem semântica e opera por teclado.
- O layout funciona sem overflow em viewport compacto e com zoom.
- Resultados essenciais permanecem disponíveis fora do Canvas.
- Movimento reduzido é respeitado.
- CSS específico continua permitido quando representa necessidades locais.
- Não surge framework, schema universal, renderer universal ou gerador de simuladores.
- Componentes experimentais são identificados como tais e reavaliados após nova evidência.

## 15. Decisão solicitada

Aprovar, ajustar ou rejeitar:

1. o escopo pequeno do Design System v1;
2. a shell como contrato semântico/CSS, sem runtime JavaScript;
3. os componentes indicados para consolidação;
4. a ordem incremental A → B → C → D;
5. a regra de reavaliar abstrações somente com uma segunda experiência real.
