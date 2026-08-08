# ARCHITECTURE.md

# Física Visual — Arquitetura Técnica

> **Status:** Fundação — Sprint 1
> **Versão:** 0.1
> **Escopo inicial:** Hidráulica
> **Nome do projeto:** provisório

---

## 1. Objetivo

Este documento define a arquitetura técnica inicial da nova versão do projeto Física Visual.

O projeto anterior deve ser considerado um **protótipo e prova de conceito**. Ele validou a proposta de transformar conceitos e equações de Física em experiências visuais e interativas.

A nova versão parte dessa validação para construir uma base:

* modular;
* reutilizável;
* testável;
* pedagogicamente estruturada;
* visualmente consistente;
* preparada para expansão;
* preparada para experiências investigativas;
* preparada para um futuro Laboratório Virtual (Lab).

O objetivo desta arquitetura não é antecipar todas as necessidades futuras.

O objetivo é criar uma fundação suficientemente sólida para aprofundar Hidráulica sem repetir a arquitetura isolada de cada simulador do protótipo.

---

# 2. Visão do produto

O projeto não deve ser entendido apenas como uma coleção de calculadoras ou simuladores.

Sua evolução pretendida é:

```text
CONTEÚDO
   ↓
VISUALIZAÇÃO
   ↓
EXPLORAÇÃO
   ↓
INVESTIGAÇÃO
   ↓
EXPERIMENTAÇÃO
```

A fórmula matemática continua sendo parte fundamental da experiência, mas deixa de ser necessariamente seu ponto de partida.

A arquitetura deve permitir que o estudante:

1. encontre um conceito;
2. compreenda seu contexto físico;
3. manipule variáveis;
4. observe consequências;
5. formule previsões;
6. realize experimentos;
7. registre medições;
8. compare resultados;
9. visualize relações matemáticas;
10. compreenda o modelo físico que explica o fenômeno.

---

# 3. Princípios arquiteturais

## 3.1 Física independente da interface

As equações e modelos físicos não devem depender de:

* DOM;
* Canvas;
* sliders;
* componentes;
* animações;
* HTML.

Uma função física deve receber parâmetros e retornar resultados.

Exemplo conceitual:

```js
const result = reynolds({
    density,
    velocity,
    diameter,
    dynamicViscosity
});
```

A mesma função deve poder ser utilizada por:

* uma página de conteúdo;
* uma simulação;
* um gráfico;
* um teste automatizado;
* um experimento do Lab;
* uma futura API.

---

## 3.2 Estado independente da renderização

O estado representa o que está acontecendo na experiência.

Exemplo:

```js
{
    velocity: 2,
    diameter: 0.1,
    density: 998,
    viscosity: 0.001,
    running: true
}
```

A renderização decide como representar esse estado.

Isso permite que um mesmo estado possa alimentar:

* Canvas;
* SVG;
* gráfico;
* painel numérico;
* equação;
* tabela de medições.

---

## 3.3 Animação não é modelo físico

Movimentar uma partícula na tela não deve ser confundido com calcular a física do fenômeno.

A arquitetura deve separar:

```text
MODELO FÍSICO
     ↓
   ESTADO
     ↓
REPRESENTAÇÃO
     ↓
  ANIMAÇÃO
```

Quando uma animação for apenas ilustrativa, isso deve permanecer conceitualmente separado do modelo científico.

Quando a animação representar diretamente uma grandeza física, a relação entre ambas deve ser explícita.

---

## 3.4 Componentes devem representar significado

O Design System não deve conter apenas componentes genéricos como:

```text
Card
Button
Panel
```

Também deverá evoluir para componentes semanticamente relacionados ao aprendizado:

```text
VariableControl
EquationPanel
ResultPanel
ObservationPanel
PredictionPanel
MeasurementTable
ExperimentPanel
ExplanationPanel
ChallengePanel
```

---

## 3.5 Generalizar somente depois de observar repetição

Não devemos criar abstrações para necessidades hipotéticas.

Hidráulica será o primeiro domínio completo e servirá para descobrir os padrões reais da plataforma.

Uma abstração compartilhada deverá surgir quando pelo menos duas ou mais experiências demonstrarem a mesma necessidade.

---

# 4. Escopo inicial

A primeira área desenvolvida na nova arquitetura será:

```text
HIDRÁULICA
```

As quatro experiências existentes no protótipo servirão como casos iniciais:

```text
Bernoulli
Reynolds
Perda de Carga
Torricelli
```

Elas serão reconstruídas progressivamente.

Não será feita uma simples cópia do código antigo.

O protótipo será utilizado como:

* referência visual;
* referência funcional;
* prova de conceito;
* fonte de decisões já validadas.

---

# 5. Arquitetura em camadas

A aplicação será organizada conceitualmente em cinco camadas.

```text
┌─────────────────────────────────┐
│             CONTENT             │
│ textos, conceitos, atividades   │
├─────────────────────────────────┤
│               UI                │
│ componentes e interação         │
├─────────────────────────────────┤
│          SIMULATION CORE        │
│ estado, tempo, medições         │
├─────────────────────────────────┤
│          PHYSICS MODELS         │
│ equações e modelos físicos      │
├─────────────────────────────────┤
│          INFRASTRUCTURE         │
│ canvas, unidades, utilidades    │
└─────────────────────────────────┘
```

Cada camada deve possuir responsabilidades claras.

---

# 6. Estrutura inicial do projeto

Estrutura proposta para a Sprint 1:

```text
/
├── index.html
│
├── assets/
│   ├── icons/
│   └── images/
│
├── styles/
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
│
├── js/
│   │
│   ├── core/
│   │   ├── state.js
│   │   ├── simulation.js
│   │   ├── animation.js
│   │   ├── canvas.js
│   │   └── utils.js
│   │
│   ├── components/
│   │   ├── header.js
│   │   ├── slider.js
│   │   ├── equation.js
│   │   ├── result.js
│   │   └── panel.js
│   │
│   └── physics/
│       └── hydraulics/
│           ├── units.js
│           ├── continuity.js
│           ├── bernoulli.js
│           ├── reynolds.js
│           ├── darcy-weisbach.js
│           └── torricelli.js
│
├── pages/
│   └── hydraulics/
│       ├── index.html
│       ├── bernoulli/
│       ├── reynolds/
│       ├── head-loss/
│       └── torricelli/
│
├── tests/
│   └── physics/
│       └── hydraulics/
│
├── docs/
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT_PROCESS.md
│
└── README.md
```

Os nomes definitivos dos diretórios poderão ser ajustados durante a implementação, desde que as fronteiras arquiteturais sejam preservadas.

---

# 7. Physics Layer

Local:

```text
/js/physics/
```

Responsabilidade:

> representar matematicamente os fenômenos físicos.

Exemplos:

```text
continuity.js
bernoulli.js
reynolds.js
darcy-weisbach.js
torricelli.js
```

Esses módulos não devem acessar diretamente:

```text
document
window
canvas
HTMLElement
requestAnimationFrame
```

Exemplo:

```js
export function reynolds({
    density,
    velocity,
    diameter,
    dynamicViscosity
}) {
    const value =
        density * velocity * diameter /
        dynamicViscosity;

    return {
        value,
        regime: classifyReynolds(value)
    };
}
```

Isso torna o modelo:

* reutilizável;
* previsível;
* testável.

---

# 8. Unidades

O sistema deverá trabalhar preferencialmente com unidades SI internamente.

Exemplos:

```text
comprimento     → m
tempo           → s
massa           → kg
velocidade      → m/s
pressão         → Pa
densidade       → kg/m³
viscosidade     → Pa·s
```

Conversões devem ficar centralizadas.

Não devemos espalhar conversões como:

```js
value / 1000
value * 100000
```

pela aplicação.

O módulo de unidades deverá fornecer funções explícitas.

Exemplo:

```js
toMeters(value, unit);
toPascals(value, unit);
```

---

# 9. Simulation Core

Local:

```text
/js/core/
```

O Simulation Core será responsável pela infraestrutura compartilhada entre experiências.

Ele não deverá conhecer Bernoulli, Reynolds ou qualquer fenômeno específico.

---

## 9.1 Estado

`state.js`

Responsável por armazenar e comunicar alterações no estado da experiência.

Conceitualmente:

```text
INPUT
  ↓
STATE
  ↓
PHYSICS
  ↓
DERIVED STATE
  ↓
UI / RENDERER
```

O sistema deve permanecer pequeno.

Não será adotada uma biblioteca externa de gerenciamento de estado nesta fase.

---

## 9.2 Simulation

`simulation.js`

Define o ciclo de vida básico de uma experiência.

Possíveis operações:

```text
initialize
start
pause
update
reset
measure
destroy
```

O contrato deve ser simples e evoluir conforme necessidades reais surgirem.

---

## 9.3 Animation

`animation.js`

Responsável por:

* `requestAnimationFrame`;
* cálculo de `deltaTime`;
* pause/resume;
* ciclo de animação.

O loop visual não deve obrigar o modelo físico a ser recalculado a cada frame quando isso não for necessário.

---

# 10. Canvas

`canvas.js`

O Canvas deverá possuir infraestrutura compartilhada para:

* resize;
* `devicePixelRatio`;
* HiDPI;
* transformação de coordenadas;
* limpeza;
* dimensões;
* ciclo de renderização.

Devemos evitar trabalhar exclusivamente com coordenadas arbitrárias de pixels quando a representação possuir significado físico.

Sempre que aplicável:

```text
coordenada física
       ↓
transformação
       ↓
coordenada visual
```

---

# 11. Renderização específica

Não será criado inicialmente um renderer universal.

Cada experiência poderá possuir sua própria renderização.

Exemplo:

```text
pages/
└── hydraulics/
    └── bernoulli/
        ├── index.html
        ├── experience.js
        └── renderer.js
```

Quando padrões reais surgirem, poderão ser extraídos.

Exemplos futuros:

```text
ParticleSystem
PipeRenderer
VectorRenderer
GaugeRenderer
FlowRenderer
```

Essas abstrações só serão criadas quando justificadas por reutilização real.

---

# 12. Design System

A interface deverá possuir uma linguagem visual compartilhada.

Os tokens ficarão centralizados em:

```text
/styles/tokens.css
```

Categorias iniciais:

```text
Brand
Background
Surface
Text
Border
Physics
Status
Typography
Spacing
Radius
Shadow
Motion
```

---

# 13. Semântica visual da Física

As cores não serão apenas decorativas.

Determinados conceitos físicos deverão manter identidade consistente.

Exemplo inicial:

```text
pressure
velocity
flow
height
energy
loss
density
viscosity
```

A associação final entre conceitos e cores será definida durante a Sprint de Design System.

O princípio, porém, já é arquitetural:

> uma mesma grandeza deve manter a mesma linguagem visual entre diferentes experiências sempre que isso favorecer a compreensão.

---

# 14. Componentes

Local:

```text
/js/components/
```

A primeira geração poderá conter componentes básicos.

Exemplos:

```text
Slider
Panel
Equation
Result
Header
```

Com a evolução pedagógica, serão introduzidos componentes mais específicos:

```text
VariableControl
PredictionPanel
ObservationPanel
MeasurementTable
ExperimentPanel
ExplanationPanel
ChallengePanel
```

---

# 15. Estrutura pedagógica

Uma experiência não deverá ser definida apenas por:

```text
controles + fórmula + resultado
```

A arquitetura deverá permitir progressivamente:

```text
Contexto
   ↓
Pergunta
   ↓
Exploração
   ↓
Previsão
   ↓
Experimento
   ↓
Observação
   ↓
Medição
   ↓
Modelo matemático
   ↓
Explicação
   ↓
Aplicação
```

Nem toda página precisará utilizar todas essas etapas.

A infraestrutura, entretanto, não deverá impedir essa evolução.

---

# 16. Modos de experiência

A arquitetura será preparada conceitualmente para três níveis futuros.

## Explorar

Manipulação livre.

```text
alterar → observar
```

## Investigar

Atividade guiada.

```text
pergunta
→ hipótese
→ experimento
→ observação
→ explicação
```

## Lab

Experimentação aberta.

```text
definir condições
→ executar
→ medir
→ registrar
→ representar
→ analisar
```

Todos deverão reutilizar, sempre que possível, o mesmo modelo físico.

```text
             PHYSICS MODEL
                   │
          ┌────────┼────────┐
          ▼        ▼        ▼
       EXPLORE  INVESTIGATE LAB
```

O Lab não será implementado na Sprint 1.

Esta arquitetura apenas evitará decisões que inviabilizem sua implementação futura.

---

# 17. Medições

O estado de uma experiência deverá poder futuramente armazenar medições.

Exemplo conceitual:

```js
measurements = [
    {
        time: 0,
        velocity: 1,
        reynolds: 5000
    },
    {
        time: 1,
        velocity: 2,
        reynolds: 10000
    }
];
```

Isso permitirá futuramente:

* tabelas;
* gráficos;
* comparação de ensaios;
* exportação;
* atividades investigativas.

Não é necessário construir todo esse sistema na Sprint 1.

---

# 18. Testabilidade

Os modelos físicos deverão possuir testes independentes da interface.

Estrutura prevista:

```text
tests/
└── physics/
    └── hydraulics/
        ├── continuity.test.js
        ├── bernoulli.test.js
        ├── reynolds.test.js
        ├── darcy-weisbach.test.js
        └── torricelli.test.js
```

Devem ser testados:

* resultados conhecidos;
* relações físicas;
* limites;
* entradas inválidas;
* classificação de regimes;
* consistência dimensional quando aplicável.

---

# 19. Dependências entre conceitos

A nova Hidráulica não deverá ser tratada como uma coleção de páginas independentes.

Exemplo:

```text
Propriedades dos fluidos
          ↓
        Vazão
          ↓
     Continuidade
          ↓
      Bernoulli
          │
          ├─────────┐
          ▼         ▼
      Torricelli  Venturi

Viscosidade
    ↓
Reynolds
    ↓
Fator de atrito
    ↓
Perda de carga
```

Essa relação deverá futuramente aparecer tanto na organização do conteúdo quanto na navegação.

---

# 20. Arquitetura de conteúdo

Hidráulica deverá evoluir para uma área estruturada de conhecimento.

Estrutura conceitual inicial:

```text
HIDRÁULICA

01. Propriedades dos fluidos

02. Hidrostática

03. Cinemática dos fluidos

04. Conservação de massa

05. Energia

06. Regimes de escoamento

07. Perdas

08. Máquinas hidráulicas

09. Sistemas hidráulicos
```

Os quatro conceitos provenientes do protótipo serão posicionados nessa estrutura conforme o conteúdo for aprofundado.

---

# 21. Tecnologia

A fundação continuará inicialmente utilizando tecnologias web nativas:

```text
HTML
CSS
JavaScript ES Modules
Canvas API
```

Não será adotado React, Vue, Angular ou outro framework na Sprint 1.

Essa decisão deverá ser reavaliada somente caso apareçam necessidades concretas que justifiquem a complexidade adicional.

---

# 22. Dependências externas

A política inicial será:

> adicionar dependências somente quando elas resolverem um problema concreto melhor do que uma implementação interna simples.

O projeto não deve recriar bibliotecas complexas desnecessariamente.

Ao mesmo tempo, também não deve adicionar dependências para funcionalidades triviais.

---

# 23. Responsividade

Responsividade faz parte da arquitetura, não será um ajuste posterior.

As experiências deverão considerar pelo menos:

```text
desktop
tablet
mobile
```

Controles, simulação e resultados deverão reorganizar-se conforme o espaço disponível.

O Canvas não deverá depender de dimensões fixas.

---

# 24. Acessibilidade

A nova arquitetura deverá progressivamente permitir:

* navegação por teclado;
* labels explícitos;
* contraste adequado;
* estados de foco;
* alternativas textuais;
* controles acessíveis;
* redução de movimento;
* conteúdo compreensível sem depender exclusivamente de cor.

A semântica visual da Física nunca deverá utilizar apenas cor para comunicar uma informação essencial.

---

# 25. Performance

O loop de animação deve ser utilizado somente para elementos que realmente precisam ser atualizados continuamente.

Exemplo:

```text
slider alterado
      ↓
recalcular modelo físico
      ↓
atualizar resultados
```

enquanto:

```text
animation frame
      ↓
atualizar partículas
      ↓
renderizar
```

Não devemos recalcular desnecessariamente todo o modelo físico a aproximadamente 60 FPS.

---

# 26. Erros físicos e entradas inválidas

O sistema deverá distinguir:

```text
erro de software
erro de entrada
condição fisicamente inválida
aproximação do modelo
```

Modelos físicos deverão documentar suas hipóteses.

Exemplo:

```text
Bernoulli ideal

- escoamento incompressível;
- regime permanente;
- ao longo de uma linha de corrente;
- ausência de perdas quando não explicitamente modeladas.
```

A interface deverá comunicar essas limitações quando pedagogicamente relevante.

---

# 27. Documentação dos modelos

Cada modelo físico deverá documentar:

```text
equação
variáveis
unidades
hipóteses
domínio de validade
referências quando necessário
```

Isso será particularmente importante quando forem introduzidos modelos empíricos como:

* Blasius;
* Colebrook-White;
* Haaland;
* Swamee-Jain;
* correlações de escoamento.

---

# 28. Migração do protótipo

O protótipo existente permanecerá publicado separadamente.

Ele não será transformado diretamente na nova aplicação.

A nova aplicação será desenvolvida em um repositório independente.

Isso permite:

* preservar a prova de conceito;
* comparar evolução;
* evitar regressões no protótipo;
* construir a nova fundação sem compatibilidade artificial com decisões antigas.

A migração será conceitual, não uma simples transferência de arquivos.

---

# 29. Ordem inicial de reconstrução

Após a fundação:

```text
1. Bernoulli
2. Reynolds
3. Perda de Carga
4. Torricelli
```

Bernoulli será utilizado para validar a primeira experiência completa.

Reynolds validará reutilização.

Perda de Carga validará integração entre conceitos.

Torricelli validará comportamento dinâmico e animação.

---

# 30. Fora do escopo da Sprint 1

Não fazem parte da Sprint 1:

```text
Lab completo
backend
autenticação
contas
progresso do aluno
banco de dados
gamificação
SPA
framework de frontend
aplicativo mobile nativo
CMS
gráficos científicos completos
expansão para outras áreas da Física
```

Esses recursos poderão ser avaliados posteriormente.

---

# 31. Definition of Done — Sprint 1

A fundação arquitetural será considerada pronta quando:

### Estrutura

Uma nova experiência puder ser criada sem copiar a implementação completa de outra experiência.

### Física

Os modelos matemáticos estiverem separados da interface.

### Estado

As experiências possuírem uma forma consistente de representar estado.

### Canvas

Resize, HiDPI e ciclo básico estiverem centralizados.

### UI

Existirem fundações compartilhadas para componentes.

### Design

Tokens globais estiverem definidos.

### Unidades

Conversões básicas estiverem centralizadas.

### Testabilidade

Os modelos físicos puderem ser executados sem navegador ou DOM.

### Evolução

A arquitetura puder acomodar medições e experimentação futura sem reestruturação fundamental.

---

# 32. Regra de decisão arquitetural

Quando surgir uma dúvida durante o desenvolvimento, utilizar a seguinte ordem:

```text
1. Isso representa Física?
   → physics/

2. Isso representa estado ou ciclo de simulação?
   → core/

3. Isso é infraestrutura visual reutilizável?
   → core/ ou components/

4. Isso pertence somente a uma experiência?
   → página da experiência

5. Isso já se repetiu em mais de uma experiência?
   → considerar abstração

6. Estamos abstraindo algo que ainda não existe?
   → não abstrair ainda
```

---

# 33. Princípio central

A arquitetura deve sustentar a seguinte transformação:

```text
CALCULADORA VISUAL

controle
   ↓
equação
   ↓
resultado
```

para:

```text
EXPERIÊNCIA DE APRENDIZAGEM

pergunta
   ↓
hipótese
   ↓
manipulação
   ↓
observação
   ↓
medição
   ↓
modelo
   ↓
explicação
   ↓
compreensão
```

O software existe para tornar essa experiência possível.

A arquitetura não é o produto final.

Ela é a fundação que permitirá que Física, visualização, conteúdo e experimentação evoluam sem se tornarem sistemas independentes e incompatíveis.

---

## Decisões registradas — v0.1

* Novo desenvolvimento ocorrerá em repositório separado.
* O projeto atual permanecerá disponível como protótipo.
* Hidráulica continuará sendo o primeiro domínio.
* A implementação inicial continuará em HTML, CSS e JavaScript.
* Física será separada da UI.
* Animação será separada do modelo físico.
* Será criado um Design System compartilhado.
* O Canvas terá infraestrutura compartilhada.
* O sistema será preparado para medições.
* O Lab é uma evolução planejada, mas não pertence à Sprint 1.
* Abstrações serão extraídas de necessidades reais, não antecipadas.
* O nome definitivo do novo projeto permanece em aberto.
