---
sectionNumbering:
  enabled: true
  maxLevel: 1
  start: [2]
math: latexmath
---

# Building Abstractions with Data {#2-building-abstractions-with-data}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 99](original/sicp.pdf#page=99)

> We now come to the decisive step of mathematical abstraction: we forget about what the symbols stand for. … [The mathematician] need not be idle; there are many operations which he may carry out with these symbols, without ever having to look at the things they stand for.:tp-ref:{href="!sicp-index-664c8c5cac02b972" silent id="index-occ-0678"}
> — Hermann Weyl, *The Mathematical Way of Thinking*:tp-ref:{href="!sicp-index-4b6d4958e4cfa06b" silent id="index-occ-0679" data-index-range="start"}:tp-ref:{href="!sicp-index-6efe3ae28e14f956" silent id="index-occ-0680" data-index-range="start"}

We concentrated in chapter 1 on computational processes and on the role of procedures in program design. We saw how to use primitive data (numbers) and primitive operations (arithmetic operations), how to combine procedures to form compound procedures through composition, conditionals, and the use of parameters, and how to abstract procedures by using `define`. We saw that a procedure can be regarded as a pattern for the local evolution of a process, and we classified, reasoned about, and performed simple algorithmic analyses of some common patterns for processes as embodied in procedures. We also saw that higher-order procedures enhance the power of our language by enabling us to manipulate, and thereby to reason in terms of, general methods of computation. This is much of the essence of programming.

In this chapter we are going to look at more complex data. All the procedures in chapter 1 operate on simple numerical data, and simple data are not sufficient for many of the problems we wish to address using computation. Programs are typically designed to model complex phenomena, and more often than not one must construct computational objects that have several parts in order to model real-world phenomena that have several aspects. Thus, whereas our focus in chapter 1 was on building abstractions by combining procedures to form compound procedures, we turn in this chapter to another key aspect of any programming language: the means it provides for building abstractions by combining data objects to form *compound data*.

Why do we want compound data in a programming language? For the same reasons that we want compound procedures: to elevate the conceptual level at which we can design our programs, to increase the modularity of our designs, and to enhance the expressive power of our language. Just as the ability to define procedures enables us to deal with processes at a higher conceptual level than that of the primitive operations of the language, the ability to construct compound data objects enables us to deal with data at a higher conceptual level than that of the primitive data objects of the language.

Consider the task of designing a system to perform:tp-ref:{href="!sicp-index-73044ed704905bed" silent id="index-occ-0681"} arithmetic with rational numbers. We could imagine an operation `add-rat` that takes two rational numbers and produces their sum. In terms of simple data, a rational number can be thought of as two integers: a numerator and a denominator. Thus, we could design a program in which each rational number would be represented by two integers (a numerator and a denominator) and where `add-rat` would be implemented by two procedures (one producing the numerator of the sum and one producing the denominator). But this would be awkward, because we would then need to explicitly keep track of which numerators corresponded to which denominators. In a system intended to perform many operations on many rational numbers, such bookkeeping details would clutter the programs substantially, to say nothing of what they would do to our minds. It would be much better if we could "glue together" a numerator and denominator to form a pair—a *compound data object*—that our programs could manipulate in a way that would be consistent with regarding a rational number as a single conceptual unit.

The use of compound data also enables us to increase the modularity of our programs. If we can manipulate rational numbers directly as objects in their own right, then we can separate the part of our program that deals with rational numbers per se from the details of how rational numbers may be represented as pairs of integers. The general technique of isolating the parts of a program that deal with how data objects are represented from the parts of a program that deal with how data objects are used is a powerful design methodology called:tp-ref:{href="!sicp-index-4a40eeae7f71e681" silent id="index-occ-0682"} *data abstraction*. We will see how data abstraction makes programs much easier to design, maintain, and modify.

The use of compound data leads to a real increase in the expressive power of our programming language. Consider the idea of forming a "linear combination":latexmath:`ax+by`. We might like to write a procedure that would accept :latexmath:`a`, :latexmath:`b`, :latexmath:`x`, and :latexmath:`y` as arguments and return the value of :latexmath:`ax+by`. This presents no difficulty if the arguments are to be numbers, because we can readily define the procedure

```scheme
(define (linear-combination a b x y) 
  (+ (* a x) (* b y)))
```

But suppose we are not concerned only with numbers. Suppose we would like to express, in procedural terms, the idea that one can form linear combinations whenever addition and multiplication are defined—for rational numbers, complex numbers, polynomials, or whatever. We could express this as a procedure of the form

```scheme
(define (linear-combination a b x y)
  (add (mul a x) (mul b y)))
```

where `add` and `mul` are not the primitive procedures`+` and `*` but rather more complex things that will perform the appropriate operations for whatever kinds of data we pass in as the arguments `a`, `b`, `x`, and `y`. The key point is that the only thing `linear-combination` should need to know about `a`, `b`, `x`, and `y` is that the procedures`add` and `mul` will perform the appropriate manipulations. From the perspective of the procedure`linear-combination`, it is irrelevant what `a`, `b`, `x`, and `y` are and even more irrelevant how they might happen to be represented in terms of more primitive data. This same example shows why it is important that our programming language provide the ability to manipulate compound objects directly: Without this, there is no way for a procedure such as `linear-combination` to pass its arguments along to `add` and `mul` without having to know their detailed structure.:tp-ref:{href="^2-1"}:tp-ref:{href="!sicp-index-4b6d4958e4cfa06b" silent id="index-occ-0683" data-index-range="end"}:tp-ref:{href="!sicp-index-6efe3ae28e14f956" silent id="index-occ-0684" data-index-range="end"}

We begin this chapter by implementing the rational-number arithmetic system mentioned above. This will form the background for our discussion of compound data and data abstraction. As with compound procedures, the main issue to be addressed is that of abstraction as a technique for coping with complexity, and we will see how data abstraction enables us to erect suitable:tp-ref:{href="!sicp-index-1e27f94fb61852de" silent id="index-occ-0685"} *abstraction barriers* between different parts of a program.

We will see that the key to forming compound data is that a programming language should provide some kind of "glue" so that data objects can be combined to form more complex data objects. There are many possible kinds of glue. Indeed, we will discover how to form compound data using no special "data" operations at all, only procedures. This will further blur the distinction between "procedure" and "data," which was already becoming tenuous toward the end of chapter 1. We will also explore some conventional techniques for representing sequences and trees. One key idea in dealing with compound data is the notion of:tp-ref:{href="!sicp-index-4e6268a117bcd988" silent id="index-occ-0686"} *closure*—that the glue we use for combining data objects should allow us to combine not only primitive data objects, but compound data objects as well. Another key idea is that compound data objects can serve as:tp-ref:{href="!sicp-index-f60901d5a8035b68" silent id="index-occ-0687"} *conventional interfaces* for combining program modules in mix-and-match ways. We illustrate some of these ideas by presenting a simple graphics language that exploits closure.

We will then augment the representational power of our language by introducing:tp-ref:{href="!sicp-index-386b22cb91335b6d" silent id="index-occ-0688"}:tp-ref:{href="!sicp-index-27b550729cd597c4" silent id="index-occ-0689"} *symbolic expressions*—data whose elementary parts can be arbitrary symbols rather than only numbers. We explore various alternatives for representing sets of objects. We will find that, just as a given numerical function can be computed by many different computational processes, there are many ways in which a given data structure can be represented in terms of simpler objects, and the choice of representation can have significant impact on the time and space requirements of processes that manipulate the data. We will investigate these ideas in the context of symbolic differentiation, the representation of sets, and the encoding of information.

Next we will take up the problem of working with data that may be represented differently by different parts of a program. This leads to the need to implement:tp-ref:{href="!sicp-index-903169903295143c" silent id="index-occ-0690"}:tp-ref:{href="!sicp-index-ae88012a7c35c976" silent id="index-occ-0691"} *generic operations*, which must handle many different types of data. Maintaining modularity in the presence of generic operations requires more powerful abstraction barriers than can be erected with simple data abstraction alone. In particular, we introduce *data-directed programming* as a technique that allows individual data representations to be designed in isolation and then combined:tp-ref:{href="!sicp-index-ba7f034337517619" silent id="index-occ-0692"} *additively* (i.e., without modification). To illustrate the power of this approach to system design, we close the chapter by applying what we have learned to the implementation of a package for performing symbolic arithmetic on polynomials, in which the coefficients of the polynomials can be integers, rational numbers, complex numbers, and even other polynomials.

::::: tp-note {ref="2-1" number="1" id="note-2-1"}
The ability to directly manipulate procedures provides an analogous increase in the expressive power of a programming language. For example, in section 1.3.1 we introduced the `sum`procedure, which takes a procedure`term` as an argument and computes the sum of the values of `term` over some specified interval. In order to define `sum`, it is crucial that we be able to speak of a procedure such as `term` as an entity in its own right, without regard for how `term` might be expressed with more primitive operations. Indeed, if we did not have the notion of "a procedure," it is doubtful that we would ever even think of the possibility of defining an operation such as `sum`. Moreover, insofar as performing the summation is concerned, the details of how `term` may be constructed from more primitive operations are irrelevant.
:::::



::: tp-index {ref="sicp-index-664c8c5cac02b972" title="Weyl, Hermann" sort-key="Weyl, Hermann"}
:::

::: tp-index {ref="sicp-index-4b6d4958e4cfa06b" title="compound data, need for" sort-key="compound data, need for"}
:::

::: tp-index {ref="sicp-index-6efe3ae28e14f956" title="compound" sort-key="compound" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-73044ed704905bed" title="need for compound data" sort-key="need for compound data" parent="sicp-index-0dacf3d609584dbb"}
:::

::: tp-index {ref="sicp-index-0dacf3d609584dbb" title="rational-number arithmetic" sort-key="rational number arithmetic"}
:::

::: tp-index {ref="sicp-index-4a40eeae7f71e681" title="data abstraction" sort-key="data abstraction" see-also='[{"ref":"sicp-index-73f9e01b1595c1e7","label":"metacircular evaluator"}]'}
:::

::: tp-index {ref="sicp-index-1e27f94fb61852de" title="abstraction barriers" sort-key="abstraction barriers"}
:::

::: tp-index {ref="sicp-index-4e6268a117bcd988" title="closure" sort-key="closure"}
:::

::: tp-index {ref="sicp-index-f60901d5a8035b68" title="conventional interface" sort-key="conventional interface"}
:::

::: tp-index {ref="sicp-index-386b22cb91335b6d" title="symbolic expression" sort-key="symbolic expression" see-also='[{"ref":"sicp-index-2c36f339a167bbd4","label":"string(s)"},{"ref":"sicp-index-c46a7ab6da73fc5b","label":"symbol(s)"}]'}
:::

::: tp-index {ref="sicp-index-27b550729cd597c4" title="symbolic" sort-key="symbolic" parent="sicp-index-557a1a72e73767f6" see-also='[{"ref":"sicp-index-2c36f339a167bbd4","label":"string(s)"},{"ref":"sicp-index-c46a7ab6da73fc5b","label":"symbol(s)"}]'}
:::

::: tp-index {ref="sicp-index-557a1a72e73767f6" title="expression" sort-key="expression" see-also='[{"ref":"sicp-index-887c5f6149441de8","label":"compound expression"},{"ref":"sicp-index-06ff093518314c5f","label":"primitive expression"}]'}
:::

::: tp-index {ref="sicp-index-903169903295143c" title="generic operation" sort-key="generic operation"}
:::

::: tp-index {ref="sicp-index-ae88012a7c35c976" title="generic" sort-key="generic" parent="sicp-index-8b5af50e6be2454c"}
:::

::: tp-index {ref="sicp-index-8b5af50e6be2454c" title="operation" sort-key="operation"}
:::

::: tp-index {ref="sicp-index-ba7f034337517619" title="additivity" sort-key="additivity"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::
