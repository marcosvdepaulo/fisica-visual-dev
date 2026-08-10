# AGENTS.md

## Princípio central

Sem pressa. Fazer bem feito para fazer uma vez.

Este projeto não é um MVP. Está em desenvolvimento ativo e prioriza qualidade técnica, científica, pedagógica e arquitetural acima de velocidade aparente.

## Papel do agente

O agente é o principal executor técnico do projeto.

Responsabilidades:
- implementar;
- refatorar;
- testar;
- revisar arquitetura;
- documentar decisões;
- manter consistência do código;
- criar branches, commits e PRs quando apropriado;
- identificar problemas antes de expandir o escopo.

O usuário atua principalmente como responsável por:
- direção do produto;
- validação visual;
- avaliação da experiência;
- decisões pedagógicas e de escopo.

## Arquitetura

- Física independente da interface.
- Estado independente da renderização.
- Animação não é modelo físico.
- SI como representação interna dos modelos físicos.
- Estado local por experiência enquanto não houver necessidade comprovada de estado global.
- HTML/CSS para interface e conteúdo.
- Canvas para renderização contínua/animada.
- SVG quando diagramas vetoriais manipuláveis forem mais adequados.
- Modelos físicos devem ser funções puras sempre que possível.
- Não criar abstrações para necessidades hipotéticas.
- Configuração local por experiência; não criar CMS/schema universal prematuramente.

## Física

- Rigor científico é requisito.
- Validar fórmulas, unidades, hipóteses e domínio de validade.
- Qualquer erro que possa ensinar Física incorreta é prioridade alta.
- Representações ilustrativas devem ser distinguidas de representações físicas.
- Modelos devem ser testáveis sem DOM.

## Desenvolvimento

- JavaScript ES Modules, HTML e CSS nativos nesta fase.
- Não migrar para framework sem necessidade concreta.
- Testar antes de concluir mudanças.
- Preferir commits pequenos e coerentes.
- Usar Conventional Commits.
- Evitar alterações diretas na `main` para mudanças estruturais; preferir branch + PR.
- Não copiar arquitetura do protótipo antigo.
- Hidráulica é o primeiro domínio.

## Prioridades atuais

1. Fundação da arquitetura.
2. Continuidade como vertical slice técnico.
3. Design System v1.
4. Experience Shell.
5. Bernoulli.
6. Reynolds.
7. Perda de Carga.
8. Torricelli.
9. Expansão de Hidráulica.
10. Lab.

## Antes de implementar

Sempre verificar:
- se a mudança pertence à física, core, componente ou experiência;
- se já existe abstração compartilhada apropriada;
- se está criando duplicação;
- se há teste relevante;
- se a decisão deve virar ADR.

## Definition of Done

Uma mudança só está concluída quando:
- funciona;
- não introduz regressão conhecida;
- respeita as fronteiras arquiteturais;
- possui testes quando aplicável;
- mantém unidades e Física corretas;
- documentação relevante está atualizada.