# ADR-002 — Estado local por experiência

## Status
Aceito.

## Decisão
Cada experiência terá seu próprio estado. `core/state.js` fornece apenas a infraestrutura mínima de armazenamento e assinatura de mudanças.

Não será introduzido store global nem biblioteca externa nesta fase.
