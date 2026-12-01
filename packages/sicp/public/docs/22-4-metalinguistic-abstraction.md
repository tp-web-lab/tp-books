---
sectionNumbering:
  enabled: true
  maxLevel: 1
  start: [4]
math: latexmath
---

# Metalinguistic Abstraction {#4-metalinguistic-abstraction}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 349](original/sicp.pdf#page=349)

> …It's in words that the magic is—Abracadabra, Open Sesame, and the rest—but the magic words in one story aren't magical in the next. The real magic is to understand which words work, and when, and for what; the trick is to learn the trick.
>
>
>
> …And those words are made from the letters of our alphabet: a couple-dozen squiggles we can draw with the pen. This is the key! And the treasure, too, if we can only get our hands on it! It's as if—as if the key to the treasure *is* the treasure!:tp-ref:{href="!sicp-index-3f40c54d90cf71e4" silent id="index-occ-2272"}
> — John Barth, *Chimera*

In our study of program design, we have seen that expert programmers control the complexity of their designs with the same general techniques used by designers of all complex systems. They combine primitive elements to form compound objects, they abstract compound objects to form higher-level building blocks, and they preserve modularity by adopting appropriate large-scale views of system structure. In illustrating these techniques, we have used Lisp as a language for describing processes and for constructing computational data objects and processes to model complex phenomena in the real world. However, as we confront increasingly complex problems, we will find that Lisp, or indeed any fixed programming language, is not sufficient for our needs. We must constantly turn to new languages in order to express our ideas more effectively. Establishing new languages is a powerful strategy for controlling complexity in engineering design; we can often enhance our ability to deal with a complex problem by adopting a new language that enables us to describe (and hence to think about) the problem in a different way, using primitives, means of combination, and means of abstraction that are particularly well suited to the problem at hand.:tp-ref:{href="^4-1"}

Programming is endowed with a multitude of languages. There are physical languages, such as the:tp-ref:{href="!sicp-index-f2a4f841cdf8c7c1" silent id="index-occ-2273"}:tp-ref:{href="!sicp-index-9cbe8b9b51909a1c" silent id="index-occ-2274"} machine languages for particular computers. These languages are concerned with the representation of data and control in terms of individual bits of storage and primitive machine instructions. The machine-language programmer is concerned with using the given hardware to erect systems and utilities for the efficient implementation of resource-limited computations. High-level languages, erected on a machine-language substrate, hide concerns about the representation of data as collections of bits and the representation of programs as sequences of primitive instructions. These languages have means of combination and abstraction, such as procedure definition, that are appropriate to the larger-scale organization of systems.

*Metalinguistic abstraction*—establishing:tp-ref:{href="!sicp-index-cf6a1e265cf1aa41" silent id="index-occ-2275"}:tp-ref:{href="!sicp-index-d8328d09ff1f5f96" silent id="index-occ-2276"} new languages—plays an important role in all branches of engineering design. It is particularly important to computer programming, because in programming not only can we formulate new languages but we can also implement these languages by constructing evaluators. An:tp-ref:{href="!sicp-index-2b2f7345c598c4b9" silent id="index-occ-2277"} *evaluator* (or *interpreter*) for a programming language is a procedure that, when applied to an expression of the language, performs the actions required to evaluate that expression. It is no exaggeration to regard this as the most fundamental idea in programming:

> The evaluator, which determines the meaning of expressions in a programming language, is just another program.

To appreciate this point is to change our images of ourselves as programmers. We come to see ourselves as designers of languages, rather than only users of languages designed by others.

In fact, we can regard almost any program as the evaluator for some language. For instance, the polynomial manipulation system of section 2.5.3 embodies the rules of polynomial arithmetic and implements them in terms of operations on list-structured data. If we augment this system with procedures to read and print polynomial expressions, we have the core of a special-purpose language for dealing with problems in symbolic mathematics. The digital-logic simulator of section 3.3.4 and the constraint propagator of section 3.3.5 are legitimate languages in their own right, each with its own primitives, means of combination, and means of abstraction. Seen from this perspective, the technology for coping with large-scale computer systems merges with the technology for building new computer languages, and:tp-ref:{href="!sicp-index-41810f9932183807" silent id="index-occ-2278"} computer science itself becomes no more (and no less) than the discipline of constructing appropriate descriptive languages.

We now embark on a tour of the technology by which languages are established in terms of other languages. In this chapter we shall use Lisp as a base, implementing evaluators as Lisp procedures.:tp-ref:{href="!sicp-index-77c889cb0faf6758" silent id="index-occ-2279"} Lisp is particularly well suited to this task, because of its ability to represent and manipulate symbolic expressions. We will take the first step in understanding how languages are implemented by building an evaluator for Lisp itself. The language implemented by our evaluator will be a subset of the Scheme dialect of Lisp that we use in this book. Although the evaluator described in this chapter is written for a particular dialect of Lisp, it contains the essential structure of an evaluator for any expression-oriented language designed for writing programs for a sequential machine. (In fact, most language processors contain, deep within them, a little "Lisp" evaluator.) The evaluator has been simplified for the purposes of illustration and discussion, and some features have been left out that would be important to include in a production-quality Lisp system. Nevertheless, this simple evaluator is adequate to execute most of the programs in this book.:tp-ref:{href="^4-2"}

An important advantage of making the evaluator accessible as a Lisp program is that we can implement alternative evaluation rules by describing these as modifications to the evaluator program. One place where we can use this power to good effect is to gain extra control over the ways in which computational models embody the notion of time, which was so central to the discussion in chapter 3. There, we mitigated some of the complexities of state and assignment by using streams to decouple the representation of time in the world from time in the computer. Our stream programs, however, were sometimes cumbersome, because they were constrained by the applicative-order evaluation of Scheme. In section 4.2, we'll change the underlying language to provide for a more elegant approach, by modifying the evaluator to provide for *normal-order evaluation*.

Section 4.3 implements a more ambitious linguistic change, whereby statements and expressions have many values, rather than just a single value. In this language of *nondeterministic computing*, it is natural to express processes that generate all possible values for statements and expressions and then search for those values that satisfy certain constraints. In terms of models of computation and time, this is like having time branch into a set of "possible futures" and then searching for appropriate time lines. With our nondeterministic evaluator, keeping track of multiple values and performing searches are handled automatically by the underlying mechanism of the language.

In section 4.4 we implement a *logic-programming* language in which knowledge is expressed in terms of relations, rather than in terms of computations with inputs and outputs. Even though this makes the language drastically different from Lisp, or indeed from any conventional language, we will see that the logic-programming evaluator shares the essential structure of the Lisp evaluator.

::::: tp-note {ref="4-1" number="1" id="note-4-1"}
The same idea is pervasive throughout all of engineering. For example, electrical engineers use many different languages for describing circuits. Two of these are the language of electrical *networks* and the language of electrical *systems*. The network language emphasizes the physical modeling of devices in terms of discrete electrical elements. The primitive objects of the network language are primitive electrical components such as resistors, capacitors, inductors, and transistors, which are characterized in terms of physical variables called voltage and current. When describing circuits in the network language, the engineer is concerned with the physical characteristics of a design. In contrast, the primitive objects of the system language are signal-processing modules such as filters and amplifiers. Only the functional behavior of the modules is relevant, and signals are manipulated without concern for their physical realization as voltages and currents. The system language is erected on the network language, in the sense that the elements of signal-processing systems are constructed from electrical networks. Here, however, the concerns are with the large-scale organization of electrical devices to solve a given application problem; the physical feasibility of the parts is assumed. This layered collection of languages is another example of the stratified design technique illustrated by the picture language of section 2.2.4.
:::::

::::: tp-note {ref="4-2" number="2" id="note-4-2"}
The most important features that our evaluator leaves out are mechanisms for handling errors and supporting debugging. For a more extensive discussion of evaluators, see:tp-ref:{href="!sicp-index-2ccf96ce2ffcf702" silent id="index-occ-2280"}:tp-ref:{href="!sicp-index-0e40f14e03524d12" silent id="index-occ-2281"}:tp-ref:{href="!sicp-index-7c0004b50d555d66" silent id="index-occ-2282"}  :tp-ref:{href="@SICP-BIB-31" label="Friedman, Wand, and Haynes 1992"}, which gives an exposition of programming languages that proceeds via a sequence of evaluators written in:tp-ref:{href="!sicp-index-42b13a39bad70551" silent id="index-occ-2283"} Scheme.
:::::



::: tp-index {ref="sicp-index-3f40c54d90cf71e4" title="Barth, John" sort-key="Barth, John"}
:::

::: tp-index {ref="sicp-index-f2a4f841cdf8c7c1" title="high-level language, machine language vs." sort-key="high level language, machine language vs."}
:::

::: tp-index {ref="sicp-index-9cbe8b9b51909a1c" title="high-level language vs." sort-key="high level language vs." parent="sicp-index-8c10fecab3606e53"}
:::

::: tp-index {ref="sicp-index-8c10fecab3606e53" title="machine language" sort-key="machine language"}
:::

::: tp-index {ref="sicp-index-cf6a1e265cf1aa41" title="metalinguistic abstraction" sort-key="metalinguistic abstraction"}
:::

::: tp-index {ref="sicp-index-d8328d09ff1f5f96" title="metalinguistic" sort-key="metalinguistic" parent="sicp-index-eb8122c38b11ff0d"}
:::

::: tp-index {ref="sicp-index-eb8122c38b11ff0d" title="abstraction" sort-key="abstraction" see-also='[{"ref":"sicp-index-4a40eeae7f71e681","label":"data abstraction"},{"ref":"sicp-index-fd19fdd469d78def","label":"higher-order functions"},{"ref":"sicp-index-b94aef7f49d4b31b","label":"means of abstraction"}]'}
:::

::: tp-index {ref="sicp-index-2b2f7345c598c4b9" title="evaluator" sort-key="evaluator" see-also='[{"ref":"sicp-index-9111d820b0d345b5","label":"interpreter"}]'}
:::

::: tp-index {ref="sicp-index-41810f9932183807" title="computer science" sort-key="computer science"}
:::

::: tp-index {ref="sicp-index-77c889cb0faf6758" title="suitability for writing evaluators" sort-key="suitability for writing evaluators" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-189978f242316d45" title="Lisp" sort-key="Lisp" see-also='[{"ref":"sicp-index-23d392b91288cef9","label":"Scheme"}]'}
:::

::: tp-index {ref="sicp-index-2ccf96ce2ffcf702" title="Friedman, Daniel P." sort-key="Friedman, Daniel P."}
:::

::: tp-index {ref="sicp-index-0e40f14e03524d12" title="Wand, Mitchell" sort-key="Wand, Mitchell"}
:::

::: tp-index {ref="sicp-index-7c0004b50d555d66" title="Haynes, Christopher T." sort-key="Haynes, Christopher T."}
:::

::: tp-index {ref="sicp-index-42b13a39bad70551" title="evaluators written in" sort-key="evaluators written in" parent="sicp-index-23d392b91288cef9"}
:::

::: tp-index {ref="sicp-index-23d392b91288cef9" title="Scheme" sort-key="Scheme"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="SICP-BIB-31" label="Friedman 1992" id="bib-sicp-bib-31"}
Friedman, Daniel P., Mitchell Wand, and Christopher T. Haynes. 1992. *Essentials of Programming Languages.* Cambridge, MA: MIT Press/McGraw-Hill.
:::

::: tp-listof {selector="tp-biblio"}
:::
