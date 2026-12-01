---
sectionNumbering:
  enabled: true
  maxLevel: 1
  start: [3]
math: latexmath
---

# Modularity, Objects, and State {#3-modularity%2C-objects%2C-and-state}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 221](original/sicp.pdf#page=221)

> Μεταβάλλον ἀναπαύεται
> (Even while it changes, it stands still.):tp-ref:{href="!sicp-index-80f3054e81cbbcf9" silent id="index-occ-1522"}
> — Heraclitus

> Plus ça change, plus c'est la même chose.:tp-ref:{href="!sicp-index-3773b2b6e0c4b3e2" silent id="index-occ-1523"}
> — Alphonse Karr

The preceding chapters introduced the basic elements from which programs are made. We saw how primitive procedures and primitive data are combined to construct compound entities, and we learned that abstraction is vital in helping us to cope with the complexity of large systems. But these tools are not sufficient for designing programs. Effective program synthesis also requires organizational principles that can guide us in formulating the overall design of a program. In particular, we need strategies to help us structure large systems so that they will be:tp-ref:{href="!sicp-index-5ac6f57eb5fb50e5" silent id="index-occ-1524"} *modular*, that is, so that they can be divided "naturally" into coherent parts that can be separately developed and maintained.

One powerful design strategy, which is particularly appropriate to the construction of programs for:tp-ref:{href="!sicp-index-1b073c43000c334b" silent id="index-occ-1525"} modeling physical systems, is to base the structure of our programs on the structure of the system being modeled. For each object in the system, we construct a corresponding computational object. For each system action, we define a symbolic operation in our computational model. Our hope in using this strategy is that extending the model to accommodate new objects or new actions will require no strategic changes to the program, only the addition of the new symbolic analogs of those objects or actions. If we have been successful in our system organization, then to add a new feature or debug an old one we will have to work on only a localized part of the system.

To a large extent, then, the way we organize a large program is dictated by our perception of the system to be modeled. In this chapter we will investigate two prominent organizational strategies arising from two rather different "world views" of the structure of systems. The first organizational strategy concentrates on:tp-ref:{href="!sicp-index-051d6fc61895332d" silent id="index-occ-1526"} *objects*, viewing a large system as a collection of distinct objects whose behaviors may change over time. An alternative organizational strategy concentrates on the:tp-ref:{href="!sicp-index-8f3315739ff12574" silent id="index-occ-1527"} *streams* of information that flow in the system, much as an electrical engineer views a signal-processing system.

Both the object-based approach and the stream-processing approach raise significant linguistic issues in programming. With objects, we must be concerned with how a computational object can change and yet maintain its identity. This will force us to abandon our old substitution model of computation (section 1.1.5) in favor of a more mechanistic but less theoretically tractable:tp-ref:{href="!sicp-index-c247a98a15b673fc" silent id="index-occ-1528"} *environment model* of computation. The difficulties of dealing with objects, change, and identity are a fundamental consequence of the need to grapple with time in our computational models. These difficulties become even greater when we allow the possibility of concurrent execution of programs. The stream approach can be most fully exploited when we decouple simulated time in our model from the order of the events that take place in the computer during evaluation. We will accomplish this using a technique known as:tp-ref:{href="!sicp-index-70cf4ac0abb7abaf" silent id="index-occ-1529"} *delayed evaluation*.



::: tp-index {ref="sicp-index-80f3054e81cbbcf9" title="Heraclitus" sort-key="Heraclitus"}
:::

::: tp-index {ref="sicp-index-3773b2b6e0c4b3e2" title="Karr, Alphonse" sort-key="Karr, Alphonse"}
:::

::: tp-index {ref="sicp-index-5ac6f57eb5fb50e5" title="modularity" sort-key="modularity"}
:::

::: tp-index {ref="sicp-index-1b073c43000c334b" title="as a design strategy" sort-key="as a design strategy" parent="sicp-index-041e5c4f88a9264c"}
:::

::: tp-index {ref="sicp-index-041e5c4f88a9264c" title="modeling" sort-key="modeling"}
:::

::: tp-index {ref="sicp-index-051d6fc61895332d" title="object(s)" sort-key="object(s)"}
:::

::: tp-index {ref="sicp-index-8f3315739ff12574" title="stream(s)" sort-key="stream(s)"}
:::

::: tp-index {ref="sicp-index-c247a98a15b673fc" title="environment model of evaluation" sort-key="environment model of evaluation"}
:::

::: tp-index {ref="sicp-index-70cf4ac0abb7abaf" title="delayed evaluation" sort-key="delayed evaluation"}
:::
