# ADR-001 — Sistema Internacional como representação interna

## Status
Aceito.

## Decisão
Os modelos físicos trabalharão internamente com unidades coerentes do SI.

- comprimento: m
- área: m²
- volume: m³
- tempo: s
- velocidade: m/s
- aceleração: m/s²
- massa: kg
- massa específica: kg/m³
- pressão: Pa
- viscosidade dinâmica: Pa·s
- viscosidade cinemática: m²/s

Conversões acontecem nas fronteiras da aplicação: entrada, apresentação e importação/exportação.

Exemplo: a interface pode mostrar `50 mm`, mas o modelo recebe `0.05` m.

## Consequências
Equações e testes ficam mais simples e previsíveis; a UI assume a responsabilidade explícita de conversão e formatação.
