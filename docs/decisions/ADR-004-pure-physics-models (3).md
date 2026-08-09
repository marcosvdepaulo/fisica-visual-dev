# ADR-004 — Contrato dos modelos físicos

## Status
Aceito.

## Decisão
Modelos físicos são funções puras sempre que possível: recebem dados, operam sobre números em unidades internas documentadas e retornam dados.

Eles não acessam DOM, não formatam strings, não desenham, não controlam animação e não leem sliders.
