# Development Process

# Processo de Desenvolvimento — Física Visual

> **Status:** Ativo
> **Versão:** 0.1
> **Metodologia:** desenvolvimento iterativo inspirado em Scrum
> **Escopo inicial:** Hidráulica
> **Nome do produto:** provisório

---

## 1. Objetivo

Este documento define como o projeto será planejado, desenvolvido, revisado e evoluído.

O processo utiliza princípios de Scrum, desenvolvimento ágil e engenharia de software, mas não pretende reproduzir integralmente um framework organizacional criado para equipes maiores.

A prioridade é manter:

* direção clara;
* ciclos pequenos;
* entregas verificáveis;
* decisões registradas;
* qualidade técnica;
* qualidade física;
* qualidade pedagógica;
* espaço para experimentação.

A metodologia deve servir ao projeto.

O projeto não deve servir à metodologia.

---

# 2. Princípio de trabalho

Cada ciclo de desenvolvimento deverá responder a quatro perguntas:

```text
O que queremos melhorar?
        ↓
O que vamos construir?
        ↓
Como saberemos que funciona?
        ↓
O que aprendemos?
```

Uma Sprint não deve ser apenas um período em que código é produzido.

Ela deve produzir uma mudança verificável no produto.

---

# 3. Unidade de trabalho: Sprint

O desenvolvimento será organizado em Sprints.

Uma Sprint possui:

```text
OBJETIVO
   ↓
BACKLOG
   ↓
IMPLEMENTAÇÃO
   ↓
VALIDAÇÃO
   ↓
REVIEW
   ↓
RETROSPECTIVA
```

A duração poderá variar conforme o escopo.

Não existe obrigação de utilizar Sprints rigidamente semanais ou quinzenais.

Para este projeto, a unidade mais importante é o **objetivo da Sprint**, e não sua duração cronológica.

---

# 4. Sprint Goal

Toda Sprint deve possuir um único objetivo principal.

Exemplo:

> Criar a fundação arquitetural que permita construir experiências de Hidráulica sem duplicar física, componentes e infraestrutura.

O Sprint Goal funciona como filtro.

Quando surgir uma ideia durante a implementação, devemos perguntar:

> Isso contribui diretamente para o objetivo atual?

Se não contribuir, a ideia vai para o Backlog.

---

# 5. Backlog

O Backlog contém tudo que poderá ser desenvolvido futuramente.

Ele pode conter:

* funcionalidades;
* conceitos físicos;
* experiências;
* melhorias visuais;
* bugs;
* dívida técnica;
* documentação;
* testes;
* acessibilidade;
* ideias para o Lab;
* pesquisas;
* refatorações.

O Backlog não é uma lista de compromissos.

É uma lista priorizada de possibilidades.

---

# 6. Sprint Backlog

Ao iniciar uma Sprint, selecionamos somente os itens necessários para cumprir seu objetivo.

Exemplo para a Sprint 1:

```text
SPRINT 1 — FUNDAÇÃO

[ ] Definir arquitetura
[ ] Criar estrutura inicial de diretórios
[ ] Criar tokens globais
[ ] Criar state core
[ ] Criar animation core
[ ] Criar canvas core
[ ] Criar estrutura de modelos físicos
[ ] Centralizar unidades
[ ] Preparar testes
[ ] Documentar decisões
```

Itens adicionais não devem ser incluídos apenas porque parecem simples.

Escopo pequeno e concluído é preferível a escopo grande e parcialmente implementado.

---

# 7. Tipos de item

O Backlog utilizará algumas categorias simples.

## Feature

Nova capacidade do produto.

```text
FEATURE
```

Exemplo:

> Permitir registrar uma medição em uma experiência.

---

## Content

Novo conteúdo científico ou pedagógico.

```text
CONTENT
```

Exemplo:

> Introduzir viscosidade cinemática na experiência de Reynolds.

---

## Experiment

Nova atividade ou experiência investigativa.

```text
EXPERIMENT
```

Exemplo:

> Investigar a relação entre diâmetro e velocidade pela continuidade.

---

## Bug

Comportamento incorreto.

```text
BUG
```

Exemplo:

> Canvas perde proporção após redimensionar em determinado breakpoint.

---

## Physics

Correção ou melhoria do modelo físico.

```text
PHYSICS
```

Exemplo:

> Separar viscosidade dinâmica de viscosidade cinemática.

---

## UX/UI

Mudança de experiência ou interface.

```text
UX
```

Exemplo:

> Padronizar os controles de variáveis físicas.

---

## Refactor

Mudança interna sem alteração intencional de comportamento.

```text
REFACTOR
```

Exemplo:

> Extrair o cálculo de Bernoulli do script da página.

---

## Documentation

Documentação.

```text
DOCS
```

Exemplo:

> Documentar as hipóteses utilizadas no modelo de Bernoulli.

---

## Research / Spike

Investigação técnica ou científica antes de uma implementação.

```text
SPIKE
```

Exemplo:

> Comparar Colebrook-White, Haaland e Swamee-Jain para decidir o modelo utilizado na experiência de perda de carga.

---

# 8. Prioridade

Utilizaremos inicialmente quatro níveis:

```text
P0 — bloqueador / crítico
P1 — importante para a Sprint atual
P2 — importante, mas pode aguardar
P3 — ideia / melhoria futura
```

A prioridade representa impacto e urgência, não dificuldade.

---

# 9. Planning

A Sprint começa com uma sessão de Planning.

O Planning deve definir:

### Objetivo

O que deverá estar diferente ao final da Sprint?

### Escopo

Quais itens são necessários para atingir esse objetivo?

### Restrições

O que explicitamente não será feito?

### Critério de sucesso

Como saberemos que a Sprint terminou?

---

# 10. Definition of Ready

Um item pode entrar na Sprint quando estiver suficientemente compreendido para ser iniciado.

Isso não significa possuir todas as respostas antecipadamente.

Um item está Ready quando sabemos:

```text
O problema
O objetivo
O resultado esperado
As principais restrições
```

Quando uma incerteza for parte do próprio trabalho, o item pode ser tratado como `SPIKE`.

---

# 11. Execução

Durante a Sprint, cada tarefa segue aproximadamente:

```text
ENTENDER
   ↓
IMPLEMENTAR
   ↓
VERIFICAR
   ↓
REVISAR
   ↓
DOCUMENTAR
```

Quando apropriado:

```text
TESTAR
```

entra antes da conclusão.

---

# 12. Checkpoint

Não faremos uma Daily Scrum formal obrigatória.

Em vez disso, utilizaremos checkpoints quando necessário.

Um checkpoint responde:

```text
O que foi concluído?

O que está sendo feito?

Existe algum bloqueio?

O objetivo da Sprint continua correto?

Surgiu alguma decisão que precisa ser registrada?
```

Em trabalho individual, isso pode ser feito diretamente no acompanhamento da Sprint.

---

# 13. Review

A Sprint termina com uma Sprint Review.

A Review responde:

> O produto realmente mudou conforme planejado?

Não é suficiente verificar que arquivos foram criados.

A entrega precisa ser observável.

Exemplo:

Para a Sprint 1, uma Review aceitável poderia demonstrar:

```text
nova estrutura
+
modelo físico independente da interface
+
componente reutilizável
+
canvas compartilhado
+
uma pequena prova funcional
```

---

# 14. Retrospectiva

Após a Review, fazemos uma retrospectiva curta.

Três perguntas são suficientes:

```text
O que funcionou bem?

O que atrapalhou?

O que mudaremos na próxima Sprint?
```

Também podemos registrar:

```text
O que descobrimos que não sabíamos?
```

Isso é especialmente relevante durante a criação da arquitetura e do Lab.

---

# 15. Definition of Done

Nenhum item deve ser marcado como concluído apenas porque “funciona na minha máquina”.

A Definition of Done varia conforme o tipo de item, mas a base será:

### Código

* comportamento implementado;
* sem erros conhecidos relevantes;
* responsabilidades arquiteturais respeitadas;
* nomes compreensíveis;
* código morto removido;
* ausência de duplicação injustificada.

### Interface

* desktop verificado;
* mobile verificado;
* estados de interação verificados;
* labels e unidades corretos;
* comportamento sem depender exclusivamente de cor.

### Física

* fórmula conferida;
* unidades conferidas;
* hipóteses conhecidas;
* domínio de validade compreendido;
* casos de referência testados.

### Conteúdo

* texto conceitualmente correto;
* afirmações não simplificam indevidamente o fenômeno;
* símbolos e unidades consistentes;
* relação entre observação e modelo explicitada.

### Documentação

* mudanças arquiteturais relevantes registradas;
* decisões importantes registradas;
* README/documentação atualizados quando necessário.

---

# 16. Três revisões diferentes

Uma experiência de Física precisa passar por três lentes.

## Code Review

Pergunta:

> A implementação é sólida?

Verificar:

* arquitetura;
* legibilidade;
* performance;
* reutilização;
* erros;
* testes.

---

## Physics Review

Pergunta:

> A representação física está correta?

Verificar:

* equações;
* unidades;
* hipóteses;
* condições de validade;
* aproximações;
* interpretação.

---

## Learning Review

Pergunta:

> A experiência ajuda alguém a compreender o fenômeno?

Verificar:

* excesso de informação;
* ordem da explicação;
* papel da fórmula;
* relação causa/efeito;
* qualidade da visualização;
* possibilidade de exploração;
* perguntas e feedback.

Uma experiência pode passar no Code Review e falhar completamente no Learning Review.

---

# 17. Critério científico

Representações visuais deverão distinguir entre:

```text
REPRESENTAÇÃO FÍSICA

e

REPRESENTAÇÃO ILUSTRATIVA
```

Exemplo:

Se partículas possuem trajetórias arbitrárias apenas para sugerir movimento do fluido, isso não deve ser tratado como solução das equações de Navier-Stokes.

Quando a visualização representar um perfil físico real, a relação deverá ser documentada.

---

# 18. Dívida técnica

Dívida técnica conhecida não deve ficar apenas na memória.

Ela entra no Backlog como:

```text
TECH DEBT
```

Cada item deve explicar:

```text
problema
impacto
possível solução
```

Isso permite decidir conscientemente quando pagar a dívida.

---

# 19. Decisões arquiteturais

Decisões importantes não devem desaparecer em mensagens ou commits.

Utilizaremos registros de decisão arquitetural.

Estrutura futura:

```text
docs/
└── decisions/
    ├── ADR-001-vanilla-js.md
    ├── ADR-002-physics-layer.md
    └── ADR-003-canvas-rendering.md
```

Formato simples:

```text
Contexto
Decisão
Motivo
Consequências
Alternativas consideradas
```

Nem toda decisão precisa de um ADR.

Usamos ADR quando uma decisão:

* afeta várias partes do projeto;
* será difícil de desfazer;
* possui trade-offs relevantes;
* provavelmente será questionada no futuro.

---

# 20. Commits

Commits devem ser pequenos o suficiente para explicar uma mudança coerente.

Convenção sugerida:

```text
feat:
fix:
refactor:
docs:
test:
style:
perf:
chore:
```

Exemplos:

```text
feat(hydraulics): add reynolds physics model

refactor(canvas): centralize HiDPI resizing

docs(architecture): define simulation lifecycle

fix(bernoulli): correct pressure calculation units
```

Emojis podem ser utilizados se fizerem sentido para o projeto, mas não são necessários para transmitir significado.

---

# 21. Branches

Modelo inicial simples:

```text
main
  │
  ├── feat/...
  ├── fix/...
  ├── refactor/...
  └── docs/...
```

`main` deve representar uma versão funcional do projeto.

Exemplos:

```text
feat/design-tokens
feat/bernoulli-experience
refactor/simulation-core
fix/canvas-resize
```

---

# 22. Pull Requests

Mesmo em desenvolvimento individual, Pull Requests podem ser utilizados em mudanças maiores como ferramenta de revisão.

Uma PR deve explicar:

```text
O que mudou?

Por que mudou?

Como testar?

Existe impacto físico?

Existe impacto pedagógico?

Existem decisões arquiteturais?
```

Não é obrigatório abrir PR para cada alteração pequena.

---

# 23. Bugs físicos possuem prioridade especial

Um erro cosmético e um erro de Física não possuem o mesmo impacto.

Exemplo:

```text
cor incorreta
```

e:

```text
equação incorreta
```

devem possuir níveis de severidade diferentes.

Qualquer erro que possa ensinar uma relação física incorreta deve ser tratado como prioridade alta.

---

# 24. Backlog pedagógico

Além do backlog técnico, manteremos questões pedagógicas.

Exemplos:

```text
Como explicar Bernoulli sem induzir
"velocidade alta sempre significa pressão baixa"?

Quando introduzir continuidade?

Quando apresentar a equação?

O estudante deveria prever o resultado antes?

Qual variável deve ficar fixa?

A animação comunica ou distrai?
```

Essas perguntas são parte do desenvolvimento do produto.

---

# 25. Experimentos do Lab

Quando o Lab começar a ser desenvolvido, cada atividade deverá ter uma definição mínima.

```text
Pergunta investigativa

Variável independente

Variável dependente

Variáveis controladas

Hipótese possível

Procedimento

Medições

Representação dos dados

Explicação física
```

Isso diferencia uma experiência científica de uma simples coleção de sliders.

---

# 26. Um experimento não precisa possuir resposta única

O Lab deverá privilegiar investigação.

Portanto, algumas atividades poderão permitir múltiplos caminhos.

Exemplo:

> Encontre diferentes combinações de diâmetro e velocidade que produzam o mesmo Reynolds.

Nesse caso, o objetivo é explorar relações, não encontrar uma única resposta previamente definida.

---

# 27. Roadmap não é Sprint Backlog

O Roadmap responde:

> Para onde o produto está indo?

A Sprint responde:

> O que estamos fazendo agora?

Não devemos transformar todo o Roadmap em tarefas da Sprint atual.

Visão atual:

```text
FUNDAÇÃO
   ↓
DESIGN SYSTEM
   ↓
BERNOULLI
   ↓
REYNOLDS
   ↓
PERDA DE CARGA
   ↓
TORRICELLI
   ↓
EXPANSÃO DE HIDRÁULICA
   ↓
LAB
```

Essa ordem pode mudar com novos aprendizados.

---

# 28. Processo de uma nova experiência

Quando uma nova experiência for criada, o fluxo recomendado será:

```text
1. Definir o conceito físico

2. Definir o objetivo de aprendizagem

3. Definir a pergunta central

4. Identificar variáveis

5. Definir o modelo físico

6. Definir hipóteses e limitações

7. Projetar a representação visual

8. Projetar a interação

9. Implementar o modelo

10. Testar o modelo

11. Implementar a experiência

12. Revisar Física

13. Revisar aprendizado

14. Revisar UX

15. Publicar
```

A ordem poderá iterar.

---

# 29. Cerimônias adotadas

Utilizaremos estas cerimônias:

### Sprint Planning

Define objetivo e escopo.

### Checkpoint

Acompanha progresso e bloqueios.

### Sprint Review

Avalia a entrega funcionando.

### Retrospectiva

Melhora o processo.

### Backlog Refinement

Organiza e esclarece trabalho futuro quando necessário.

Não utilizaremos cerimônias apenas para “seguir Scrum”.

---

# 30. Artefatos adotados

Teremos:

```text
Product Backlog
Sprint Backlog
Sprint Goal
Definition of Done
Architecture Documentation
ADRs
Physics Documentation
```

Quando começarmos o Lab:

```text
Experiment Specifications
```

também passam a fazer parte do processo.

---

# 31. Métrica principal

Não utilizaremos inicialmente métricas como Story Points ou Velocity como meta.

A pergunta mais importante será:

> Estamos conseguindo entregar incrementos pequenos, corretos e reutilizáveis sem acumular dívida estrutural?

Story Points poderão ser introduzidos futuramente se ajudarem no planejamento.

Não serão utilizados por obrigação metodológica.

---

# 32. Qualidade acima de velocidade aparente

Uma Sprint com menos funcionalidades, mas com:

```text
boa arquitetura
+
física correta
+
experiência compreensível
```

é superior a uma Sprint com muitas funcionalidades frágeis.

O objetivo não é maximizar quantidade de páginas.

É construir uma plataforma que possa crescer.

---

# 33. Regra para mudanças de escopo

Durante uma Sprint, novas ideias devem ir para o Backlog, exceto quando:

```text
bloqueiam o Sprint Goal
```

ou:

```text
corrigem uma premissa fundamentalmente errada
```

Isso protege o foco.

---

# 34. Regra para abstrações

Antes de criar uma abstração compartilhada:

> Onde essa necessidade já apareceu?

Se a resposta for apenas:

> “Provavelmente aparecerá no futuro”

a abstração deve esperar.

---

# 35. Regra para conteúdo

Antes de adicionar uma nova fórmula:

> Que fenômeno ela ajuda o estudante a compreender?

Antes de adicionar um novo controle:

> Que pergunta ele permite investigar?

Antes de adicionar uma nova animação:

> Que informação física ela comunica?

Essas perguntas ajudam a manter o projeto distante do modelo de “calculadora bonita”.

---

# 36. Retrospectiva da Sprint — Template

Ao concluir cada Sprint, registrar:

```markdown
# Retrospectiva — Sprint X

## Objetivo

...

## Entregue

...

## O que funcionou

...

## O que não funcionou

...

## Dívidas criadas

...

## Decisões importantes

...

## Aprendizados

...

## Mudanças para a próxima Sprint

...
```

---

# 37. Sprint Review — Template

```markdown
# Review — Sprint X

## Sprint Goal

...

## Demonstração

...

## Critérios atendidos

- [ ]
- [ ]
- [ ]

## Problemas conhecidos

...

## Itens que retornam ao Backlog

...

## Próximo incremento recomendado

...
```

---

# 38. Planning — Template

```markdown
# Planning — Sprint X

## Sprint Goal

...

## Motivação

...

## Sprint Backlog

- [ ]
- [ ]
- [ ]

## Fora do escopo

- ...
- ...

## Riscos

...

## Definition of Done específica

...
```

---

# 39. Filosofia do processo

O projeto combina três disciplinas:

```text
ENGENHARIA DE SOFTWARE
        +
      FÍSICA
        +
     EDUCAÇÃO
```

Nenhuma delas deve ser tratada como detalhe das outras.

Código correto que ensina Física errada é uma falha.

Física correta apresentada de forma incompreensível também é uma falha.

Uma experiência excelente precisa equilibrar as três.

---

# 40. Regra final

Quando houver conflito entre:

```text
adicionar mais coisas
```

e:

```text
entender melhor o que estamos construindo
```

preferimos entender.

O crescimento do projeto será consequência de uma fundação sólida, não substituto para ela.
