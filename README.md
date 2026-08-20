# Física Visual — reconstrução arquitetural

> **Estado: EM CONSTRUÇÃO · PRAZO INDEFINIDO · RESULTADO ???**

Segunda geração do Física Visual. Este repositório não é a demonstração pública original: é o laboratório onde a ideia está sendo reconstruída com modelos físicos independentes da interface, estado explícito e componentes reutilizáveis.

O protótipo original permanece em [`fisica-visual`](https://github.com/marcosvdepaulo/fisica-visual).

## Estado verificável

A primeira vertical slice implementa uma experiência sobre continuidade em hidráulica:

```text
entrada da interface
        ↓
estado local
        ↓
modelo físico puro
        ↓
resultado derivado
        ↓
interface / renderização
```

Atualmente existem:

- modelo de continuidade e conversões de unidades;
- estado separado da Física;
- controles e renderização em módulos próprios;
- configuração local da experiência;
- tokens e estilos compartilhados;
- quatro testes automatizados para o modelo de continuidade;
- documentação de arquitetura, design system e decisões técnicas.

## Rodar os testes

Requer Node.js 20 ou superior.

```bash
npm test
```

## Abrir a experiência

Sirva o diretório com um servidor HTTP:

```bash
python -m http.server 8000
```

Abra:

```text
http://localhost:8000/pages/hydraulics/continuity/
```

ES Modules não funcionam corretamente quando o HTML é aberto diretamente por `file://`.

## Arquitetura pretendida

- `physics/` e `js/physics/`: modelos e unidades sem dependência do DOM;
- `js/core/`: estado, simulação, canvas e utilidades;
- `js/components/`: controles reutilizáveis;
- `pages/`: experiências navegáveis;
- `styles/`: tokens, base, layout, componentes e responsividade;
- `tests/`: validação dos modelos físicos;
- `docs/`: decisões e documentação do sistema.

## Limites atuais

- apenas a vertical slice de continuidade está integrada de ponta a ponta;
- os demais modelos em `physics/hydraulics/` ainda não representam experiências completas;
- a raiz do site ainda não funciona como produto navegável;
- não há promessa de precisão para uso profissional, acadêmico ou de engenharia;
- acessibilidade, validação científica e cobertura de testes ainda precisam crescer.

## Questão de pesquisa

> Como transformar uma equação em algo que possa ser manipulado, observado e investigado sem confundir visualização didática com prova física?

Veja também [`README-SLICE.md`](README-SLICE.md) e [`docs/Arquitetura.md`](docs/Arquitetura.md).
