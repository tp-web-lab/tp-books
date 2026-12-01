---
figureNumbering:
  enabled: true
  prefix: "1."
tableNumbering:
  enabled: true
codeNumbering:
  enabled: true
---
# Automatic numbering

![A tree](./sicp/docs/img_original/ch1-Z-G-1.svg)
[A tree illustration]

| Expression | Value |
| --- | ---: |
| `(+ 1 2)` | 3 |
[Scheme evaluation]

:::: figure
```scheme
(define (square x)
  (* x x))
```
::: figcaption
A procedure definition
:::
::::

Change `label` to `"Fig."` or `""`, or change `start` and `prefix` in the YAML settings, to compare the generated captions.
