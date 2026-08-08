# Sprint 1 — Vertical Slice: Continuidade

Primeiro incremento técnico da nova arquitetura.

## Objetivo

Validar o fluxo:

`UI -> state -> physics -> derived result -> UI/renderer`

sem acoplamento do modelo físico ao DOM.

## Rodar testes

Requer Node.js 20+:

```bash
npm test
```

## Rodar a página

Sirva o diretório do projeto com qualquer servidor HTTP local, por exemplo:

```bash
python -m http.server 8000
```

Depois abra:

`/pages/hydraulics/continuity/`

> ES Modules não devem ser testados abrindo o HTML diretamente via `file://`.

## Critérios arquiteturais validados

- `continuity.js` não acessa DOM, Canvas ou browser APIs.
- `state.js` não conhece Física.
- A página coordena entradas, estado e renderização.
- O cálculo ocorre quando o estado muda; não existe loop de 60 FPS desnecessário.
- Há teste automatizado para o modelo físico.
