---
exerciseNumbering:
  enabled: true
  start: 56
  prefix: "4."
sectionNumbering:
  enabled: true
  maxLevel: 4
  start: [4, 4]
figureNumbering:
  enabled: true
  start: 4
  prefix: "4."
math: latexmath
---

## Logic Programming:tp-ref:{href="!sicp-index-83a1463450c94a0c" silent id="index-occ-2698" data-index-range="start"} {#4.4-logic-programming}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 420](original/sicp.pdf#page=420)

In chapter 1 we stressed that computer science deals with:tp-ref:{href="!sicp-index-84dc6644fc01365e" silent id="index-occ-2699"}:tp-ref:{href="!sicp-index-c58facca42cda62a" silent id="index-occ-2700"}:tp-ref:{href="!sicp-index-edb2556101062de6" silent id="index-occ-2701"}:tp-ref:{href="!sicp-index-c87ebc0c63fbd158" silent id="index-occ-2702"} imperative (how to) knowledge, whereas mathematics deals with declarative (what is) knowledge. Indeed, programming languages require that the programmer express knowledge in a form that indicates the step-by-step methods for solving particular problems. On the other hand, high-level languages provide, as part of the language implementation, a substantial amount of methodological knowledge that frees the user from concern with numerous details of how a specified computation will progress.

Most programming languages, including Lisp, are organized around computing the values of mathematical functions. Expression-oriented languages (such as Lisp, Fortran, Algol and JavaScript) capitalize on the "pun" that an expression that describes the value of a function may also be interpreted as a means of computing that value. Because of this, most programming languages are strongly biased toward unidirectional computations (computations with well-defined inputs and outputs). There are, however, radically different programming languages that relax this bias. We saw one such example in section 3.3.5, where the objects of computation were arithmetic constraints. In a constraint system the direction and the order of computation are not so well specified; in carrying out a computation the system must therefore provide more detailed "how to" knowledge than would be the case with an ordinary arithmetic computation. This does not mean, however, that the user is released altogether from the responsibility of providing imperative knowledge. There are many constraint networks that implement the same set of constraints, and the user must choose from the set of mathematically equivalent networks a suitable network to specify a particular computation.

The nondeterministic program evaluator of section 4.3 also moves away from the view that programming is about constructing algorithms for computing unidirectional functions. In a nondeterministic language, expressions can have more than one value, and, as a result, the computation is dealing with:tp-ref:{href="!sicp-index-f191130bada1bb9a" silent id="index-occ-2703"} relations rather than with single-valued functions. Logic programming extends this idea by combining a relational vision of programming with a powerful kind of symbolic pattern matching called *unification*.:tp-ref:{href="^4-57"}

This approach, when it works, can be a very:tp-ref:{href="!sicp-index-031433a3c91a1812" silent id="index-occ-2719" data-index-range="start"}:tp-ref:{href="!sicp-index-d72ae69282396702" silent id="index-occ-2720" data-index-range="start"} powerful way to write programs. Part of the power comes from the fact that a single "what is" fact can be used to solve a number of different problems that would have different "how to" components. As an example, consider the:tp-ref:{href="!sicp-index-dced53bb549ceafb" silent id="index-occ-2721" data-index-range="start"} `append` operation, which takes two lists as arguments and combines their elements to form a single list. In a procedural language such as Lisp, we could define `append` in terms of the basic list constructor `cons`, as we did in section 2.2.1:

```scheme
(define (append x y)
  (if (null? x)
      y
      (cons (car x) (append (cdr x) y))))
```

This procedure can be regarded as a translation into Lisp of the following two rules, the first of which covers the case where the first list is empty and the second of which handles the case of a nonempty list, which is a `cons` of two parts:
- For any list `y`, the empty list and `y``append` to form `y`.
- For any `u`, `v`, `y`, and `z`, `(cons u v)` and `y``append` to form `(cons u z)` if `v` and `y``append` to form `z`.:tp-ref:{href="^4-58"}
Using the `append`procedure, we can answer questions such as

> Find the `append` of `(a b)` and `(c d)`.

But the same two rules are also sufficient for answering the following sorts of questions, which the procedure can't answer:

> Find a list `y` that `append`s with `(a b)` to produce `(a b c d)`.

> Find all `x` and `y` that `append` to form `(a b c d)`.

In a:tp-ref:{href="!sicp-index-0b40c1c84a8d0b10" silent id="index-occ-2722"}:tp-ref:{href="!sicp-index-baf4acc7d32f1898" silent id="index-occ-2723"} logic programming language, the programmer writes an `append`"procedure" by stating the two rules about `append` given above.:tp-ref:{href="!sicp-index-dced53bb549ceafb" silent id="index-occ-2724" data-index-range="end"} "How to" knowledge is provided automatically by the interpreter to allow this single pair of rules to be used to answer all three types of questions about `append`.:tp-ref:{href="^4-59"}

Contemporary logic programming languages (including the one we implement here) have substantial deficiencies, in that their general "how to" methods can lead them into spurious infinite loops or other undesirable behavior. Logic programming is an active field of research in computer science.:tp-ref:{href="^4-60"}:tp-ref:{href="!sicp-index-031433a3c91a1812" silent id="index-occ-2730" data-index-range="end"}:tp-ref:{href="!sicp-index-d72ae69282396702" silent id="index-occ-2731" data-index-range="end"}

Earlier in this chapter we explored the technology of implementing interpreters and described the elements that are essential to an interpreter for a Lisp-like language (indeed, to an interpreter for any conventional language). Now we will apply these ideas to discuss an interpreter for a logic programming language. We call this language the:tp-ref:{href="!sicp-index-a66e04877f41d284" silent id="index-occ-2732"} *query language*, because it is very useful for retrieving information from data bases by formulating:tp-ref:{href="!sicp-index-505ff151e09e4abb" silent id="index-occ-2733"} *queries*, or questions, expressed in the language. Even though the query language is very different from Lisp, we will find it convenient to describe the language in terms of the same general framework we have been using all along: as a collection of primitive elements, together with means of combination that enable us to combine simple elements to create more complex elements and means of abstraction that enable us to regard complex elements as single conceptual units. An interpreter for a logic programming language is considerably more complex than an interpreter for a language like Lisp. Nevertheless, we will see that our:tp-ref:{href="!sicp-index-2930586f326179e4" silent id="index-occ-2734"} query-language interpreter contains many of the same elements found in the interpreter of section 4.1. In particular, there will be an "evaluate" part that classifies expressions according to type and an "apply" part that implements the language's abstraction mechanism (procedures in the case of Lisp, and *rules* in the case of logic programming). Also, a central role is played in the implementation by a frame data structure, which determines the correspondence between symbols and their associated values. One additional interesting aspect of our query-language implementation is that we make substantial use of streams, which were introduced in chapter 3.:tp-ref:{href="!sicp-index-83a1463450c94a0c" silent id="index-occ-2735" data-index-range="end"}

::::: tp-note {ref="4-57" number="57" id="note-4-57"}
Logic programming has grown out of a long:tp-ref:{href="!sicp-index-efcdca6fd47d7881" silent id="index-occ-2704"}  history of research in:tp-ref:{href="!sicp-index-f40f1aa7a7dc9779" silent id="index-occ-2705"}  automatic theorem proving. Early theorem-proving programs could accomplish very little, because they exhaustively searched the space of possible proofs. The major breakthrough that made such a search plausible was the discovery in the early 1960s of the:tp-ref:{href="!sicp-index-a895bc6d1cd0852f" silent id="index-occ-2706"} *unification algorithm* and the:tp-ref:{href="!sicp-index-2462a4fb6f03578d" silent id="index-occ-2707"} *resolution principle* (:tp-ref:{href="@ROB65" label="Robinson 1965"}). Resolution was used, for example, by:tp-ref:{href="!sicp-index-ad0ed82f73276cd6" silent id="index-occ-2708"}:tp-ref:{href="!sicp-index-b4dc329c5a6cb578" silent id="index-occ-2709"}  :tp-ref:{href="@SICP-BIB-37" label="Green and Raphael (1968)"} (see also :tp-ref:{href="@GRE69" label="Green 1969"}) as the basis for a deductive question-answering system. During most of this period, researchers concentrated on algorithms that are guaranteed to find a proof if one exists. Such algorithms were difficult to control and to direct toward a proof.:tp-ref:{href="!sicp-index-2145e9518377869b" silent id="index-occ-2710"}  :tp-ref:{href="@SICP-BIB-49" label="Hewitt (1969)"} recognized the possibility of merging the control structure of a programming language with the operations of a logic-manipulation system, leading to the work in automatic search mentioned in section 4.3.1 (footnote 47). At the same time that this was being done,:tp-ref:{href="!sicp-index-da40b8941fa16960" silent id="index-occ-2711"}  Colmerauer, in Marseille, was developing rule-based systems for manipulating natural language (see :tp-ref:{href="@COL73" label="Colmerauer et al. 1973"}). He invented a programming language called:tp-ref:{href="!sicp-index-6c117a239f138992" silent id="index-occ-2712"}  Prolog for representing those rules.:tp-ref:{href="!sicp-index-cb29a69ef0be66e4" silent id="index-occ-2713"}  Kowalski (:tp-ref:{href="@KOW73" label="1973"}; :tp-ref:{href="@KOW79" label="1979"}) in Edinburgh, recognized that execution of a Prolog program could be interpreted as proving theorems (using a proof technique called linear:tp-ref:{href="!sicp-index-948f547b3b805577" silent id="index-occ-2714"}  Horn-clause resolution). The merging of the last two strands led to the logic-programming movement. Thus, in assigning credit for the development of logic programming, the French can point to Prolog's genesis at the:tp-ref:{href="!sicp-index-06c4b13dedba7138" silent id="index-occ-2715"}  University of Marseille, while the British can highlight the work at the:tp-ref:{href="!sicp-index-d16d789969d04543" silent id="index-occ-2716"}  University of Edinburgh. According to people at:tp-ref:{href="!sicp-index-24843607822ab72d" silent id="index-occ-2717"}  MIT, logic programming was developed by these groups in an attempt to figure out what Hewitt was talking about in his brilliant but impenetrable Ph.D. thesis. For a history of logic programming, see:tp-ref:{href="!sicp-index-93bcf564c2804f89" silent id="index-occ-2718"} :tp-ref:{href="@ROB83" label="Robinson 1983"}.
:::::

::::: tp-note {ref="4-58" number="58" id="note-4-58"}
To see the correspondence between the rules and the procedure, let `x` in the procedure (where `x` is nonempty) correspond to `(cons u v)` in the rule. Then `z` in the rule corresponds to the `append` of `(cdr x)` and `y`.
:::::

::::: tp-note {ref="4-59" number="59" id="note-4-59"}
This certainly does not relieve the user of the entire problem of how to compute the answer. There are many different mathematically equivalent sets of rules for formulating the `append` relation, only some of which can be turned into effective devices for computing in any direction. In addition, sometimes "what is" information gives no clue "how to" compute an answer. For example, consider the problem of computing the :latexmath:`y` such that :latexmath:`y^2 = x`.
:::::

::::: tp-note {ref="4-60" number="60" id="note-4-60"}
Interest in logic programming peaked:tp-ref:{href="!sicp-index-efcdca6fd47d7881" silent id="index-occ-2725"}:tp-ref:{href="!sicp-index-2684a0407d993546" silent id="index-occ-2726"}:tp-ref:{href="!sicp-index-32ef5998fe97f9e1" silent id="index-occ-2727"}  during the early 1980s when the Japanese government began an ambitious project aimed at building superfast computers optimized to run logic programming languages. The speed of such computers was to be measured in LIPS (Logical Inferences Per Second) rather than the usual FLOPS (FLoating-point Operations Per Second). Although the project succeeded in developing hardware and software as originally planned, the international computer industry moved in a different direction. See:tp-ref:{href="!sicp-index-d0a15e26880dd548" silent id="index-occ-2728"}:tp-ref:{href="!sicp-index-04f2970af45ad2b0" silent id="index-occ-2729"} :tp-ref:{href="@FEI93" label="Feigenbaum and Shrobe 1993"} for an overview evaluation of the Japanese project. The logic programming community has also moved on to consider relational programming based on techniques other than simple pattern matching, such as the ability to deal with numerical constraints such as the ones illustrated in the constraint-propagation system of section 3.3.5.
:::::

### Deductive Information Retrieval:tp-ref:{href="!sicp-index-a66e04877f41d284" silent id="index-occ-2736" data-index-range="start"} {#4.4.1-deductive-information-retrieval}

Logic programming excels in providing interfaces to:tp-ref:{href="!sicp-index-2b7d8cd8372559f1" silent id="index-occ-2737"} data bases for information retrieval. The query language we shall implement in this chapter is designed to be used in this way.

In order to illustrate what the query system does, we will show how it can be used to manage the data base of personnel records for:tp-ref:{href="!sicp-index-35a0f221df9ffb53" silent id="index-occ-2738"} Gargle, a thriving high-technology company in the Boston area. The language provides pattern-directed access to personnel information and can also take advantage of general rules in order to make logical deductions.

#### A sample data base:tp-ref:{href="!sicp-index-e1d99313282dee17" silent id="index-occ-2739" data-index-range="start"}:tp-ref:{href="!sicp-index-85015bf783887ebc" silent id="index-occ-2740" data-index-range="start"} {.unnumbered}

The personnel data base for Gargle contains:tp-ref:{href="!sicp-index-0505777384dceec6" silent id="index-occ-2741"} *assertions* about company personnel. Here is the information about Ben Bitdiddle, the resident computer wizard:

```scheme
(address (Bitdiddle Ben) (Slumerville (Ridge Road) 10))
(job (Bitdiddle Ben) (computer wizard))
(salary (Bitdiddle Ben) 60000)
```

Each assertion is a list (in this case a triple) whose elements can themselves be lists.

As resident wizard, Ben is in charge of the company's computer division, and he supervises two programmers and one technician. Here is the information about them:

```scheme
(address (Hacker Alyssa P) (Cambridge (Mass Ave) 78))
(job (Hacker Alyssa P) (computer programmer))
(salary (Hacker Alyssa P) 40000)
(supervisor (Hacker Alyssa P) (Bitdiddle Ben))

(address (Fect Cy D) (Cambridge (Ames Street) 3))
(job (Fect Cy D) (computer programmer))
(salary (Fect Cy D) 35000)
(supervisor (Fect Cy D) (Bitdiddle Ben))

(address (Tweakit Lem E) (Boston (Bay State Road) 22))
(job (Tweakit Lem E) (computer technician))
(salary (Tweakit Lem E) 25000)
(supervisor (Tweakit Lem E) (Bitdiddle Ben))
```

There is also a programmer trainee, who is supervised by Alyssa:

```scheme
(address (Reasoner Louis) (Slumerville (Pine Tree Road) 80))
(job (Reasoner Louis) (computer programmer trainee))
(salary (Reasoner Louis) 30000)
(supervisor (Reasoner Louis) (Hacker Alyssa P))
```

All these people are in the computer division, as indicated by the word `computer` as the first item in their job descriptions.

Ben is a high-level employee. His supervisor is the company's big wheel himself:

```scheme
(supervisor (Bitdiddle Ben) (Warbucks Oliver))

(address (Warbucks Oliver) (Swellesley (Top Heap Road)))
(job (Warbucks Oliver) (administration big wheel))
(salary (Warbucks Oliver) 150000)
```

Besides the computer division supervised by Ben, the company has an accounting division, consisting of a chief accountant and his assistant:

```scheme
(address (Scrooge Eben) (Weston (Shady Lane) 10))
(job (Scrooge Eben) (accounting chief accountant))
(salary (Scrooge Eben) 75000)
(supervisor (Scrooge Eben) (Warbucks Oliver))

(address (Cratchet Robert) (Allston (N Harvard Street) 16))
(job (Cratchet Robert) (accounting scrivener))
(salary (Cratchet Robert) 18000)
(supervisor (Cratchet Robert) (Scrooge Eben))
```

There is also a secretary for the big wheel:

```scheme
(address (Aull DeWitt) (Slumerville (Onion Square) 5))
(job (Aull DeWitt) (administration secretary))
(salary (Aull DeWitt) 25000)
(supervisor (Aull DeWitt) (Warbucks Oliver))
```

The data base also contains assertions about which kinds of jobs can be done by people holding other kinds of jobs. For instance, a computer wizard can do the jobs of both a computer programmer and a computer technician:

```scheme
(can-do-job (computer wizard) (computer programmer))
(can-do-job (computer wizard) (computer technician))
```

A computer programmer could fill in for a trainee:



:tp-ref:{href="!sicp-index-b8f67e21df937d8d" silent id="index-occ-2742"}

```scheme
(can-do-job (computer programmer)
            (computer programmer trainee))
```

Also, as is well known,



:tp-ref:{href="!sicp-index-85015bf783887ebc" silent id="index-occ-2743" data-index-range="end"}:tp-ref:{href="!sicp-index-e1d99313282dee17" silent id="index-occ-2744" data-index-range="end"}

```scheme
(can-do-job (administration secretary)
            (administration big wheel))
```

#### Simple queries:tp-ref:{href="!sicp-index-bbad33fa3ea4290b" silent id="index-occ-2745" data-index-range="start"} {.unnumbered}

The query language allows users to retrieve information from the data base by posing queries in response to the system's prompt. For example, to find all computer programmers one can say

```scheme
(job ?x (computer programmer))
```

The system will respond with the following items:

```text
;;; Query results:
(job (Hacker Alyssa P) (computer programmer))
(job (Fect Cy D) (computer programmer))
```

The input query specifies that we are looking for entries in the data base that match a certain:tp-ref:{href="!sicp-index-ebbee8ee5a4eb30d" silent id="index-occ-2746" data-index-range="start"} *pattern*. In this example, the pattern specifies entries consisting of three items, of which the first is the literal symbol `job`, the second can be anything, and the third is the literal list `(computer programmer)`. The "anything" that can be the second item in the matching list is specified by a:tp-ref:{href="!sicp-index-f40208a0afe8f016" silent id="index-occ-2747"} *pattern variable*, `?x`. The general form of a pattern variable is a symbol, taken to be the name of the variable, preceded by a question mark. We will see below why it is useful to specify names for pattern variables rather than just putting `?` into patterns to represent "anything." The system responds to a simple query by showing all entries in the data base that match the specified pattern.

A pattern can have more than one variable. For example, the query

```scheme
(address ?x ?y)
```

will list all the employees' addresses.

A pattern can have no variables, in which case the query simply determines whether that pattern is an entry in the data base. If so, there will be one match; if not, there will be no matches.

The same pattern variable can appear more than once in a query, specifying that the same "anything" must appear in each position. This is why variables have names. For example,

```scheme
(supervisor ?x ?x)
```

finds all people who supervise themselves (though there are no such assertions in our sample data base).

The query

```scheme
(job ?x (computer ?type))
```

matches all job entries whose third item is a two-element list whose first item is `computer`:

```scheme
(job (Bitdiddle Ben) (computer wizard))
(job (Hacker Alyssa P) (computer programmer))
(job (Fect Cy D) (computer programmer))
(job (Tweakit Lem E) (computer technician))
```

This same pattern does *not* match

```scheme
(job (Reasoner Louis) (computer programmer trainee))
```

because the third item in the entry is a list of three elements, and the pattern's third item specifies that there should be two elements. If we wanted to change the pattern so that the third item could be any:tp-ref:{href="!sicp-index-75286aa3bea2c5c2" silent id="index-occ-2748"} list beginning with `computer`, we could specify:tp-ref:{href="^4-61"}

```scheme
(job ?x (computer . ?type))
```

For example,

```scheme
(computer . ?type)
```

matches the data

```scheme
(computer programmer trainee)
```

with `?type` as the list `(programmer trainee)`. It also matches the data

```scheme
(computer programmer)
```

with `?type` as the list `(programmer)`, and matches the data

```scheme
(computer)
```

with `?type` as the empty list `()`.:tp-ref:{href="!sicp-index-ebbee8ee5a4eb30d" silent id="index-occ-2749" data-index-range="end"}

We can describe the query language's processing of simple queries as follows:
- The system finds all assignments to variables in the query pattern that:tp-ref:{href="!sicp-index-e307c30a88037bd6" silent id="index-occ-2750"} *satisfy* the pattern—that is, all sets of values for the variables such that if the pattern variables are:tp-ref:{href="!sicp-index-1b49a561e5a4bcfa" silent id="index-occ-2751"} *instantiated with* (replaced by) the values, the result is in the data base.
- The system responds to the query by listing all instantiations of the query pattern with the variable assignments that satisfy it.
Note that if the pattern has no variables, the query reduces to a determination of whether that pattern is in the data base. If so, the empty assignment, which assigns no values to variables, satisfies that pattern for that data base.

::: tp-scheme-playground-question {id="sicp-exercise-4-56" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-56.md"}
:::

:tp-ref:{href="!sicp-index-bbad33fa3ea4290b" silent id="index-occ-2752" data-index-range="end"}

#### Compound queries:tp-ref:{href="!sicp-index-ea7b130f068509b2" silent id="index-occ-2753" data-index-range="start"} {.unnumbered}

Simple queries form the primitive operations of the query language. In order to form compound operations, the query language provides means of combination. One thing that makes the query language a logic programming language is that the means of combination mirror the means of combination used in forming logical expressions: `and`, `or`, and `not`. (Here `and`, `or`, and `not` are not the Lisp primitives, but rather operations built into the query language.)

We can use:tp-ref:{href="!sicp-index-5a3a851cbe4d6b6b" silent id="index-occ-2754"} `and` as follows to find the addresses of all the computer programmers:

```scheme
(and (job ?person (computer programmer))
     (address ?person ?where))
```

The resulting output is

```scheme
(and (job (Hacker Alyssa P) (computer programmer))
     (address (Hacker Alyssa P) (Cambridge (Mass Ave) 78)))

(and (job (Fect Cy D) (computer programmer))
     (address (Fect Cy D) (Cambridge (Ames Street) 3)))
```

In general,

(and :latexmath:`\langle \textit{query}_{1}\rangle` :latexmath:`\langle \textit{query}_{2} \rangle` :latexmath:`\ldots` :latexmath:`\langle \textit{query}_{n} \rangle`)

is:tp-ref:{href="!sicp-index-edd1110e147c9a4a" silent id="index-occ-2755" data-index-range="start"} satisfied by all sets of values for the pattern variables that simultaneously satisfy :latexmath:`\langle\textit{query}_{1}\rangle\ldots \langle\textit{query}_{n}\rangle`.

As for simple queries, the system processes a compound query by finding all assignments to the pattern variables that satisfy the query, then displaying instantiations of the query with those values.

Another means of constructing compound queries is through:tp-ref:{href="!sicp-index-3e4d32ce32753dbb" silent id="index-occ-2756"} `or`. For example,

```scheme
(or (supervisor ?x (Bitdiddle Ben))
    (supervisor ?x (Hacker Alyssa P)))
```

will find all employees supervised by Ben Bitdiddle or Alyssa P. Hacker:

```scheme
(or (supervisor (Hacker Alyssa P) (Bitdiddle Ben))
    (supervisor (Hacker Alyssa P) (Hacker Alyssa P)))

(or (supervisor (Fect Cy D) (Bitdiddle Ben))
    (supervisor (Fect Cy D) (Hacker Alyssa P)))

(or (supervisor (Tweakit Lem E) (Bitdiddle Ben))
    (supervisor (Tweakit Lem E) (Hacker Alyssa P)))

(or (supervisor (Reasoner Louis) (Bitdiddle Ben))
    (supervisor (Reasoner Louis) (Hacker Alyssa P)))
```

In general,

(or :latexmath:`\langle \textit{query}_{1}\rangle` :latexmath:`\langle \textit{query}_{2}\rangle` :latexmath:`\ldots` :latexmath:`\langle \textit{query}_{n}\rangle`)

is satisfied by all sets of values for the pattern variables that satisfy at least one of :latexmath:`\langle \textit{query}_{1}\rangle \ldots \langle \textit{query}_{n}\rangle`.

Compound queries can also be formed with:tp-ref:{href="!sicp-index-407bbcd42dc73168" silent id="index-occ-2757"} `not`. For example,

```scheme
(and (supervisor ?x (Bitdiddle Ben))
     (not (job ?x (computer programmer))))
```

finds all people supervised by Ben Bitdiddle who are not computer programmers. In general,

(not :latexmath:`\langle \textit{query}_{1}\rangle`)

is satisfied by all assignments to the pattern variables that do not satisfy :latexmath:`\langle \textit{query}_{1} \rangle`.:tp-ref:{href="^4-62"}

The final combining form is called:tp-ref:{href="!sicp-index-7dbbd625b8b038f1" silent id="index-occ-2758"} `lisp-value`. When `lisp-value` is the first element of a pattern, it specifies that the next element is a Lisp predicate to be applied to the rest of the (instantiated) elements as arguments. In general,

(lisp-value :latexmath:`\langle \textit{predicate}\rangle` :latexmath:`\langle \textit{arg}_{1}\rangle` :latexmath:`\ldots` :latexmath:`\langle \textit{arg}_{n} \rangle`)

will be satisfied by assignments to the pattern variables for which the :latexmath:`\langle \textit{predicate} \rangle` applied to the instantiated :latexmath:`\langle \textit{arg}_{1} \rangle, \ldots, \langle \textit{arg}_{n}\rangle` is true. For example, to find all people whose salary is greater than \$30,000 we could write:tp-ref:{href="^4-63"}



:tp-ref:{href="!sicp-index-edd1110e147c9a4a" silent id="index-occ-2760" data-index-range="end"}

```scheme
(and (salary ?person ?amount)
     (lisp-value > ?amount 30000))
```

::: tp-scheme-playground-question {id="sicp-exercise-4-57" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-57.md"}
:::

:tp-ref:{href="!sicp-index-ea7b130f068509b2" silent id="index-occ-2761" data-index-range="end"}

#### Rules:tp-ref:{href="!sicp-index-a1b9c9cc5e182ce8" silent id="index-occ-2762" data-index-range="start"} {.unnumbered}

In addition to primitive queries and compound queries, the query language provides means for:tp-ref:{href="!sicp-index-055582e469dc513b" silent id="index-occ-2763"} abstracting queries. These are given by *rules*. The rule:tp-ref:{href="!sicp-index-14e49020aaf0de16" silent id="index-occ-2764"}

```scheme
(rule (lives-near ?person-1 ?person-2)
      (and (address ?person-1 (?town . ?rest-1))
           (address ?person-2 (?town . ?rest-2))
           (not (same ?person-1 ?person-2))))
```

specifies that two people live near each other if they live in the same town. The final `not` clause prevents the rule from saying that all people live near themselves. The `same` relation is defined by a very simple rule::tp-ref:{href="^4-64"}:tp-ref:{href="!sicp-index-d0ec96b630919c32" silent id="index-occ-2765"}

```scheme
(rule (same ?x ?x))
```

The following rule declares that a person is a "wheel" in an organization if he supervises someone who is in turn a supervisor::tp-ref:{href="!sicp-index-06c34e3648a7859c" silent id="index-occ-2766"}

```scheme
(rule (wheel ?person)
      (and (supervisor ?middle-manager ?person)
           (supervisor ?x ?middle-manager)))
```

The general form of a rule is

(rule :latexmath:`\langle \textit{conclusion} \rangle` :latexmath:`\langle \textit{body} \rangle`)

where :latexmath:`\langle \textit{conclusion}\rangle` is a pattern and :latexmath:`\langle \textit{body} \rangle` is any query.:tp-ref:{href="^4-65"} We can think of a rule as representing a large (even infinite) set of assertions, namely all instantiations of the rule conclusion with variable assignments that satisfy the rule body. When we described simple queries (patterns), we said that an assignment to variables satisfies a pattern if the instantiated pattern is in the data base. But the pattern needn't be explicitly in the data base as an assertion. It can be an:tp-ref:{href="!sicp-index-94c98892d749cd93" silent id="index-occ-2768"} implicit assertion implied by a rule. For example, the query

```scheme
(lives-near ?x (Bitdiddle Ben))
```

results in

```scheme
(lives-near (Reasoner Louis) (Bitdiddle Ben))
(lives-near (Aull DeWitt) (Bitdiddle Ben))
```

To find all computer programmers who live near Ben Bitdiddle, we can ask

```scheme
(and (job ?x (computer programmer))
     (lives-near ?x (Bitdiddle Ben)))
```

As in the case of compound procedures, rules can be used as parts of other rules (as we saw with the `lives-near` rule above) or even be defined:tp-ref:{href="!sicp-index-6b0e276e436fc747" silent id="index-occ-2769"} recursively. For instance, the rule:tp-ref:{href="!sicp-index-d9072a7e44282d40" silent id="index-occ-2770"}

```scheme
(rule (outranked-by ?staff-person ?boss)
      (or (supervisor ?staff-person ?boss)
          (and (supervisor ?staff-person ?middle-manager)
               (outranked-by ?middle-manager ?boss))))
```

says that a staff person is outranked by a boss in the organization if the boss is the person's supervisor or (recursively) if the person's supervisor is outranked by the boss.

::: tp-scheme-playground-question {id="sicp-exercise-4-58" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-58.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-59" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-59.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-60" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-60.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-61" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-61.md"}
:::



#### Logic as programs:tp-ref:{href="!sicp-index-662647261bbf5824" silent id="index-occ-2772" data-index-range="start"} {.unnumbered}

We can regard a rule as a kind of logical implication: *If* an assignment of values to pattern variables satisfies the body, * then* it satisfies the conclusion. Consequently, we can regard the query language as having the ability to perform *logical deductions* based upon the rules. As an example, consider the `append` operation described at the beginning of section 4.4. As we said, `append` can be characterized by the following two rules:
- For any list `y`, the empty list and `y``append` to form `y`.
- For any `u`, `v`, `y`, and `z`, `(cons u v)` and `y``append` to form `(cons u z)` if `v` and `y``append` to form `z`.

To express this in our query language, we define two rules for a relation

```scheme
(append-to-form x y z)
```

which we can interpret to mean "`x` and `y``append` to form `z`"::tp-ref:{href="!sicp-index-d49c6343d2ffa849" silent id="index-occ-2773"}

```scheme
(rule (append-to-form () ?y ?y))

(rule (append-to-form (?u . ?v) ?y (?u . ?z))
      (append-to-form ?v ?y ?z))
```

The first rule has:tp-ref:{href="!sicp-index-64e92491b95b4eb1" silent id="index-occ-2774"} no body, which means that the conclusion holds for any value of `?y`. Note how the second rule makes use of:tp-ref:{href="!sicp-index-02151417696c7f5d" silent id="index-occ-2775"} dotted-tail notation to name the `car` and `cdr` of a list.

Given these two rules, we can formulate queries that compute the `append` of two lists:

```scheme
;;; Query input:
```

::: tp-scheme {mode="simple" id="example-108" title="Example 108" filename="example-108.scm" src="examples/example-108.scm" query="(query-run '(append-to-form (a b) (c d) ?z))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Query results:
(append-to-form (a b) (c d) (a b c d))
```

</details>

What is more striking, we can use the same rules to ask the question " Which list, when `append`ed to `(a b)`, yields `(a b c d)`?" This is done as follows:

```scheme
;;; Query input:
```

::: tp-scheme {mode="simple" id="example-109" title="Example 109" filename="example-109.scm" src="examples/example-109.scm" query="(query-run '(append-to-form (a b) ?y (a b c d)))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Query results:
      (append-to-form (a b) (c d) (a b c d))
```

</details>

We can also ask for all pairs of lists that `append` to form `(a b c d)`:

```scheme
;;; Query input:
```

::: tp-scheme {mode="simple" id="example-110" title="Example 110" filename="example-110.scm" src="examples/example-110.scm" query="(query-run '(append-to-form ?x ?y (a b c d)))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Query results:
(append-to-form () (a b c d) (a b c d))
(append-to-form (a) (b c d) (a b c d))
(append-to-form (a b) (c d) (a b c d))
(append-to-form (a b c) (d) (a b c d))
(append-to-form (a b c d) () (a b c d))
```

</details>

The query system may seem to exhibit quite a bit of intelligence in using the rules to deduce the answers to the queries above. Actually, as we will see in the next section, the system is following a well-determined algorithm in unraveling the rules. Unfortunately, although the system works impressively in the `append` case, the general methods may break down in more complex cases, as we will see in section 4.4.3.


:strong:` `{id="sicp-exercise-4-62" data-sicp-exercise data-numbering="exercise"} The following rules implement a `next-to` relation that finds adjacent elements of a list::tp-ref:{href="!sicp-index-e163687de22a2ed2" silent id="index-occ-2776"}

```scheme
(rule (?x next-to ?y in (?x ?y . ?u)))

(rule (?x next-to ?y in (?v . ?z))
      (?x next-to ?y in ?z))
```

What will the response be to the following queries?

```scheme
(?x next-to ?y in (1 (2 3) 4))

(?x next-to 1 in (2 1 3 1))
```


::: tp-scheme-playground-question {id="sicp-exercise-4-63" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-63.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-64" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-64.md"}
:::

:tp-ref:{href="!sicp-index-a1b9c9cc5e182ce8" silent id="index-occ-2780" data-index-range="end"}:tp-ref:{href="!sicp-index-662647261bbf5824" silent id="index-occ-2781" data-index-range="end"}:tp-ref:{href="!sicp-index-a66e04877f41d284" silent id="index-occ-2782" data-index-range="end"}

::::: tp-note {ref="4-61" number="61" id="note-4-61"}
This uses the dotted-tail notation introduced in exercise 2.20.
:::::

::::: tp-note {ref="4-62" number="62" id="note-4-62"}
Actually, this description of `not` is valid only for simple cases. The real behavior of `not` is more complex. We will examine `not`'s peculiarities in sections 4.4.2 and 4.4.3.
:::::

::::: tp-note {ref="4-63" number="63" id="note-4-63"}
Lisp-value should be used only to perform an operation not provided in the query language. In particular, it should not be used to:tp-ref:{href="!sicp-index-0bd18e2212140abf" silent id="index-occ-2759"}  test equality (since that is what the matching in the query language is designed to do) or inequality (since that can be done with the `same` rule shown below).
:::::

::::: tp-note {ref="4-64" number="64" id="note-4-64"}
Notice that we do not need `same` in order to make two things be the same: We just use the same pattern variable for each—in effect, we have one thing instead of two things in the first place. For example, see `?town` in the `lives-near` rule and `?middle-manager` in the `wheel` rule below. `Same` is useful when we want to force two things to be different, such as `?person-1` and `?person-2` in the `lives-near` rule. Although using the same pattern variable in two parts of a query forces the same value to appear in both places, using different pattern variables does not force different values to appear. (The values assigned to different pattern variables may be the same or different.)
:::::

::::: tp-note {ref="4-65" number="65" id="note-4-65"}
We will also allow:tp-ref:{href="!sicp-index-64e92491b95b4eb1" silent id="index-occ-2767"}  rules without bodies, as in `same`, and we will interpret such a rule to mean that the rule conclusion is satisfied by any values of the variables.
:::::

### How the Query System Works:tp-ref:{href="!sicp-index-44bef354258bbb04" silent id="index-occ-2783" data-index-range="start"} {#4.4.2-how-the-query-system-works}

In section 4.4.4 we will present an implementation of the query interpreter as a collection of procedures. In this section we give an overview that explains the general structure of the system independent of low-level implementation details. After describing the implementation of the interpreter, we will be in a position to understand some of its limitations and some of the subtle ways in which the query language's logical operations differ from the operations of mathematical logic.

It should be apparent that the query evaluator must perform some kind of search in order to match queries against facts and rules in the data base. One way to do this would be to implement the query system as a nondeterministic program, using the `amb` evaluator of section 4.3 (see exercise 4.79). Another possibility is to manage the search with the aid of streams. Our implementation follows this second approach.

The query system is organized around two central operations, called *pattern matching* and *unification*. We first describe pattern matching and explain how this operation, together with the organization of information in terms of streams of frames, enables us to implement both simple and compound queries. We next discuss unification, a generalization of pattern matching needed to implement rules. Finally, we show how the entire query interpreter fits together through a procedure that classifies expressions in a manner analogous to the way `eval` classifies expressions for the interpreter described in section 4.1.

#### Pattern matching:tp-ref:{href="!sicp-index-d24888beb3683379" silent id="index-occ-2784" data-index-range="start"}:tp-ref:{href="!sicp-index-64271c1cd19b4460" silent id="index-occ-2785" data-index-range="start"} {.unnumbered}

A *pattern matcher* is a program that tests whether some datum fits a specified pattern. For example, the data list `((a b) c (a b))` matches the pattern `(?x c ?x)` with the pattern variable `?x` bound to `(a b)`. The same data list matches the pattern `(?x ?y ?z)` with `?x` and `?z` both bound to `(a b)` and `?y` bound to `c`. It also matches the pattern `((?x ?y) c (?x ?y))` with `?x` bound to `a` and `?y` bound to `b`. However, it does not match the pattern `(?x a ?y)`, since that pattern specifies a list whose second element is the symbol `a`.

The pattern matcher used by the query system takes as inputs a pattern, a datum, and a:tp-ref:{href="!sicp-index-d8ccbda11d74de6f" silent id="index-occ-2786"}:tp-ref:{href="!sicp-index-6c749fcfe7fc314f" silent id="index-occ-2787"} *frame* that specifies bindings for various pattern variables. It checks whether the datum matches the pattern in a way that is consistent with the bindings already in the frame. If so, it returns the given frame augmented by any bindings that may have been determined by the match. Otherwise, it indicates that the match has failed.

For example, using the pattern `(?x ?y ?x)` to match `(a b a)` given an empty frame will return a frame specifying that `?x` is bound to `a` and `?y` is bound to `b`. Trying the match with the same pattern, the same datum, and a frame specifying that `?y` is bound to `a` will fail. Trying the match with the same pattern, the same datum, and a frame in which `?y` is bound to `b` and `?x` is unbound will return the given frame augmented by a binding of `?x` to `a`.

The pattern matcher is all the mechanism that is needed to process:tp-ref:{href="!sicp-index-00476cced73d0af6" silent id="index-occ-2788"} simple queries that don't involve rules. For instance, to process the query

```scheme
(job ?x (computer programmer))
```

we scan through all assertions in the data base and select those that match the pattern with respect to an initially empty frame. For each match we find, we use the frame returned by the match to instantiate the pattern with a value for `?x`.:tp-ref:{href="!sicp-index-d24888beb3683379" silent id="index-occ-2789" data-index-range="end"}:tp-ref:{href="!sicp-index-64271c1cd19b4460" silent id="index-occ-2790" data-index-range="end"}

#### Streams of frames {.unnumbered}

The testing of patterns against frames is organized through the use of:tp-ref:{href="!sicp-index-588a44226e2528b3" silent id="index-occ-2791"}:tp-ref:{href="!sicp-index-34e68f4ab3782c07" silent id="index-occ-2792"} streams. Given a single frame, the matching process runs through the data-base entries one by one. For each data-base entry, the matcher generates either a special symbol indicating that the match has failed or an extension to the frame. The results for all the data-base entries are collected into a stream, which is passed through a filter to weed out the failures. The result is a stream of all the frames that extend the given frame via a match to some assertion in the data base.:tp-ref:{href="^4-66"}

In our system, a query takes an input stream of frames and performs the above matching operation for every frame in the stream, as indicated in figure 4.4. That is, for each frame in the input stream, the query generates a new stream consisting of all extensions to that frame by matches to assertions in the data base. All these streams are then combined to form one huge stream, which contains all possible extensions of every frame in the input stream. This stream is the output of the query.



:::::::: figure {id="sicp-figure-4-4" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig4.4a.std.svg)

::::::: figcaption
A query processes a stream of frames.
:::::::
::::::::



To answer a:tp-ref:{href="!sicp-index-00476cced73d0af6" silent id="index-occ-2796"} simple query, we use the query with an input stream consisting of a single empty frame. The resulting output stream contains all extensions to the empty frame (that is, all answers to our query). This stream of frames is then used to generate a stream of copies of the original query pattern with the variables instantiated by the values in each frame, and this is the stream that is finally printed.

#### Compound queries:tp-ref:{href="!sicp-index-dd1073c04eeb6892" silent id="index-occ-2797" data-index-range="start"} {.unnumbered}

The real elegance of the stream-of-frames implementation is evident when we deal with compound queries. The processing of compound queries makes use of the ability of our matcher to demand that a match be consistent with a specified frame. For example, to handle the:tp-ref:{href="!sicp-index-e1431125da42ee69" silent id="index-occ-2798"} `and` of two queries, such as

```scheme
(and (can-do-job ?x (computer programmer trainee))
     (job ?person ?x))
```

(informally, "Find all people who can do the job of a computer programmer trainee"), we first find all entries that match the pattern

```scheme
(can-do-job ?x (computer programmer trainee))
```

This produces a stream of frames, each of which contains a binding for `?x`. Then for each frame in the stream we find all entries that match

```scheme
(job ?person ?x)
```

in a way that is consistent with the given binding for `?x`. Each such match will produce a frame containing bindings for `?x` and `?person`. The `and` of two queries can be viewed as a series combination of the two component queries, as shown in figure 4.5. The frames that pass through the first query filter are filtered and further extended by the second query.



:::::::: figure {id="sicp-figure-4-5" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig4.5a.std.svg)

::::::: figcaption
The `and` combination of two queries is produced by operating on the stream of frames in series.
:::::::
::::::::



Figure 4.6 shows the analogous method for computing the:tp-ref:{href="!sicp-index-024e2a4a7b22efbe" silent id="index-occ-2799"} `or` of two queries as a parallel combination of the two component queries. The input stream of frames is extended separately by each query. The two resulting streams are then merged to produce the final output stream.



:::::::: figure {id="sicp-figure-4-6" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig4.6a.std.svg)

::::::: figcaption
The `or` combination of two queries is produced by operating on the stream of frames in parallel and merging the results.
:::::::
::::::::



Even from this high-level description, it is apparent that the processing of compound queries can be slow.:tp-ref:{href="!sicp-index-36c12abe9148505f" silent id="index-occ-2800"} For example, since a query may produce more than one output frame for each input frame, and each query in an `and` gets its input frames from the previous query, an `and` query could, in the worst case, have to perform a number of matches that is exponential in the number of queries (see exercise 4.77).:tp-ref:{href="^4-67"} Though systems for handling only simple queries are quite practical, dealing with complex queries is extremely difficult.:tp-ref:{href="^4-68"}

From the stream-of-frames viewpoint, the:tp-ref:{href="!sicp-index-93ea628096dbcd7e" silent id="index-occ-2801"} `not` of some query acts as a filter that removes all frames for which the query can be satisfied. For instance, given the pattern

```scheme
(not (job ?x (computer programmer)))
```

we attempt, for each frame in the input stream, to produce extension frames that satisfy `(job ?x (computer programmer))`. We remove from the input stream all frames for which such extensions exist. The result is a stream consisting of only those frames in which the binding for `?x` does not satisfy `(job ?x (computer programmer))`. For example, in processing the query

```scheme
(and (supervisor ?x ?y)
     (not (job ?x (computer programmer))))
```

the first clause will generate frames with bindings for `?x` and `?y`. The `not` clause will then filter these by removing all frames in which the binding for `?x` satisfies the restriction that `?x` is a computer programmer.:tp-ref:{href="^4-69"}

The:tp-ref:{href="!sicp-index-7a08f98abbc7e8ec" silent id="index-occ-2802"} `lisp-value` special form is implemented as a similar filter on frame streams. We use each frame in the stream to instantiate any variables in the pattern, then apply the Lisp predicate. We remove from the input stream all frames for which the predicate fails.:tp-ref:{href="!sicp-index-dd1073c04eeb6892" silent id="index-occ-2803" data-index-range="end"}

#### Unification:tp-ref:{href="!sicp-index-8ebd14dde88aaa7c" silent id="index-occ-2804" data-index-range="start"}:tp-ref:{href="!sicp-index-26123842df664652" silent id="index-occ-2805" data-index-range="start"} {.unnumbered}

In order to handle rules in the query language, we must be able to find the rules whose conclusions match a given query pattern. Rule conclusions are like assertions except that they can contain variables, so we will need a generalization of pattern matching—called *unification*—in which both the "pattern" and the "datum" may contain variables.

A unifier takes two patterns, each containing constants and variables, and determines whether it is possible to assign values to the variables that will make the two patterns equal. If so, it returns a frame containing these bindings. For example, unifying `(?x a ?y)` and `(?y ?z a)` will specify a frame in which `?x`,`?y`, and `?z` must all be bound to `a`. On the other hand, unifying `(?x ?y a)` and `(?x b ?y)` will fail, because there is no value for `?y` that can make the two patterns equal. (For the second elements of the patterns to be equal, `?y` would have to be `b`; however, for the third elements to be equal, `?y` would have to be `a`.) The unifier used in the query system, like the pattern matcher, takes a frame as input and performs unifications that are consistent with this frame.

The unification algorithm is the most technically difficult part of the query system. With complex patterns, performing unification may seem to require deduction. To unify `(?x ?x)` and `((a ?y c) (a b ?z))`, for example, the algorithm must infer that `?x` should be `(a b c)`,`?y` should be `b`, and `?z` should be `c`. We may think of this process as solving a set of equations among the pattern components. In general, these are simultaneous equations, which may require substantial manipulation to solve.:tp-ref:{href="^4-70"} For example, unifying `(?x ?x)` and `((a ?y c) (a b ?z))` may be thought of as specifying the simultaneous equations



```latexmath
\begin{array}{lll}
\texttt{?x} & = & \texttt{(a ?y c)} \\
\texttt{?x} & = & \texttt{(a b ?z)}
\end{array}
```



These equations imply that



```latexmath
(a ?y c) = (a b ?z)
```



which in turn implies that



```latexmath
\texttt{a} = \texttt{a},\
\texttt{?y} = \texttt{b},\
\texttt{c} = \texttt{?z}
```



and hence that



```latexmath
\begin{array}{lll}
\texttt{?x} & = & \texttt{(a b c)}
\end{array}
```



In a successful pattern match, all pattern variables become bound, and the values to which they are bound contain only constants. This is also true of all the examples of unification we have seen so far.:tp-ref:{href="!sicp-index-948997786fc3b224" silent id="index-occ-2806"}:tp-ref:{href="!sicp-index-d8ff0aa663be7596" silent id="index-occ-2807"} In general, however, a successful unification may not completely determine the variable values; some variables may remain unbound and others may be bound to values that contain variables.

Consider the unification of `(?x a)` and `((b ?y) ?z)`. We can deduce that `?x`:latexmath:`=``(b ?y)` and `a`:latexmath:`=``?z`, but we cannot further solve for `?x` or `?y`. The unification doesn't fail, since it is certainly possible to make the two patterns equal by assigning values to `?x` and `?y`. Since this match in no way restricts the values `?y` can take on, no binding for `?y` is put into the result frame. The match does, however, restrict the value of `?x`. Whatever value `?y` has, `?x` must be `(b ?y)`. A binding of `?x` to the pattern `(b ?y)` is thus put into the frame. If a value for `?y` is later determined and added to the frame (by a pattern match or unification that is required to be consistent with this frame), the previously bound `?x` will refer to this value.:tp-ref:{href="^4-71"}:tp-ref:{href="!sicp-index-8ebd14dde88aaa7c" silent id="index-occ-2808" data-index-range="end"}:tp-ref:{href="!sicp-index-26123842df664652" silent id="index-occ-2809" data-index-range="end"}

#### Applying rules:tp-ref:{href="!sicp-index-7e9764ba06718a9e" silent id="index-occ-2810" data-index-range="start"} {.unnumbered}

Unification is the key to the component of the query system that makes inferences from rules. To see how this is accomplished, consider processing a query that involves applying a rule, such as

```scheme
(lives-near ?x (Hacker Alyssa P))
```

To process this query, we first use the ordinary pattern-match procedure described above to see if there are any assertions in the data base that match this pattern. (There will not be any in this case, since our data base includes no direct assertions about who lives near whom.) The next step is to attempt to unify the query pattern with the conclusion of each rule. We find that the pattern unifies with the conclusion of the rule

```scheme
(rule (lives-near ?person-1 ?person-2)
      (and (address ?person-1 (?town . ?rest-1))
           (address ?person-2 (?town . ?rest-2))
           (not (same ?person-1 ?person-2))))
```

resulting in a frame specifying that `?person-2` is bound to `(Hacker Alyssa P)` and that `?x` should be bound to (have the same value as) `?person-1`. Now, relative to this frame, we evaluate the compound query given by the body of the rule. Successful matches will extend this frame by providing a binding for `?person-1`, and consequently a value for `?x`, which we can use to instantiate the original query pattern.

In general, the query evaluator uses the following method to apply a rule when trying to establish a query pattern in a frame that specifies bindings for some of the pattern variables:
- Unify the query with the conclusion of the rule to form, if successful, an extension of the original frame.
- Relative to the extended frame, evaluate the query formed by the body of the rule.

Notice how similar this is to the method for applying a procedure in the:tp-ref:{href="!sicp-index-a995f9b54991bfe1" silent id="index-occ-2811"} `eval/apply` evaluator for Lisp:
- Bind the procedure's parameters to its arguments to form a frame that extends the original procedure environment.
- Relative to the extended environment, evaluate the expression formed by the body of the procedure.
The similarity between the two evaluators should come as no surprise. Just as procedure definitions are the means of abstraction in Lisp, rule definitions are the means of abstraction in the query language. In each case, we unwind the abstraction by creating appropriate bindings and evaluating the rule or procedure body relative to these.:tp-ref:{href="!sicp-index-7e9764ba06718a9e" silent id="index-occ-2812" data-index-range="end"}

#### Simple queries:tp-ref:{href="!sicp-index-00476cced73d0af6" silent id="index-occ-2813" data-index-range="start"} {.unnumbered}

We saw earlier in this section how to evaluate simple queries in the absence of rules. Now that we have seen how to apply rules, we can describe how to evaluate simple queries by using both rules and assertions.

Given the query pattern and a stream of frames, we produce, for each frame in the input stream, two streams:
- a stream of extended frames obtained by matching the pattern against all assertions in the data base (using the pattern matcher), and
- a stream of extended frames obtained by applying all possible rules (using the unifier).:tp-ref:{href="^4-72"}
Appending these two streams produces a stream that consists of all the ways that the given pattern can be satisfied consistent with the original frame. These streams (one for each frame in the input stream) are now all combined to form one large stream, which therefore consists of all the ways that any of the frames in the original input stream can be extended to produce a match with the given pattern.:tp-ref:{href="!sicp-index-00476cced73d0af6" silent id="index-occ-2816" data-index-range="end"}

#### The query evaluator and the driver loop {.unnumbered}

Despite the complexity of the underlying matching operations, the system is organized much like an:tp-ref:{href="!sicp-index-8860dd506cf78168" silent id="index-occ-2817"}:tp-ref:{href="!sicp-index-a995f9b54991bfe1" silent id="index-occ-2818"} evaluator for any language. The procedure that coordinates the matching operations is called:tp-ref:{href="!sicp-index-21306702ede99227" silent id="index-occ-2819"} `qeval`, and it plays a role analogous to that of the `eval`procedure for Lisp.`Qeval` takes as inputs a query and a stream of frames. Its output is a stream of frames, corresponding to successful matches to the query pattern, that extend some frame in the input stream, as indicated in figure 4.4. Like `eval`,`qeval` classifies the different types of expressions (queries) and dispatches to an appropriate procedure for each. There is a procedure for each special form (`and`, `or`, `not`, and `lisp-value`) and one for simple queries.

The:tp-ref:{href="!sicp-index-0b6cbd2c14261652" silent id="index-occ-2820"}:tp-ref:{href="!sicp-index-f3a583bb7196be96" silent id="index-occ-2821"} driver loop, which is analogous to the `driver-loop`procedure for the other evaluators in this chapter, reads queries from the terminal. For each query, it calls `qeval` with the query and a stream that consists of a single empty frame. This will produce the stream of all possible matches (all possible extensions to the empty frame). For each frame in the resulting stream, it instantiates the original query using the values of the variables found in the frame. This stream of instantiated queries is then printed.:tp-ref:{href="^4-73"}

The driver also checks for the special command:tp-ref:{href="!sicp-index-7aa198b632f4bd40" silent id="index-occ-2824"}:tp-ref:{href="!sicp-index-1b3e9d87affe5246" silent id="index-occ-2825"} `assert!`, which signals that the input is not a query but rather an assertion or rule to be added to the data base. For instance,:tp-ref:{href="!sicp-index-44bef354258bbb04" silent id="index-occ-2826" data-index-range="end"}

```scheme
(assert! (job (Bitdiddle Ben) (computer wizard)))

(assert! (rule (wheel ?person)
         (and (supervisor ?middle-manager ?person)
              (supervisor ?x ?middle-manager))))
```

::::: tp-note {ref="4-66" number="66" id="note-4-66"}
Because matching is generally very:tp-ref:{href="!sicp-index-7239d794af7896b7" silent id="index-occ-2793"}  expensive, we would like to avoid applying the full matcher to every element of the data base. This is usually arranged by breaking up the process into a fast, coarse match and the final match. The coarse match filters the data base to produce a small set of candidates for the final match. With care, we can arrange our data base so that some of the work of coarse matching can be done when the data base is constructed rather then when we want to select the candidates. This is called:tp-ref:{href="!sicp-index-8e0dcf14ea1e1d9d" silent id="index-occ-2794"}:tp-ref:{href="!sicp-index-e837a5806e7880ac" silent id="index-occ-2795"} *indexing* the data base. There is a vast technology built around data-base-indexing schemes. Our implementation, described in section 4.4.4, contains a simpleminded form of such an optimization.
:::::

::::: tp-note {ref="4-67" number="67" id="note-4-67"}
But this kind of exponential explosion is not common in `and` queries because the added conditions tend to reduce rather than expand the number of frames produced.
:::::

::::: tp-note {ref="4-68" number="68" id="note-4-68"}
There is a large literature on data-base-management systems that is concerned with how to handle complex queries efficiently.
:::::

::::: tp-note {ref="4-69" number="69" id="note-4-69"}
There is a subtle difference between this filter implementation of `not` and the usual meaning of `not` in mathematical logic. See section 4.4.3.
:::::

::::: tp-note {ref="4-70" number="70" id="note-4-70"}
In one-sided pattern matching, all the equations that contain pattern variables are explicit and already solved for the unknown (the pattern variable).
:::::

::::: tp-note {ref="4-71" number="71" id="note-4-71"}
Another way to think of unification is that it generates the most general pattern that is a specialization of the two input patterns.  That is, the unification of `(?x a)` and `((b ?y) ?z)` is `((b ?y) a)`, and  the unification of `(?x a ?y)` and `(?y ?z a)`, discussed above, is `(a a a)`. For our implementation, it is more convenient to think of the result of unification as a frame rather than a pattern.
:::::

::::: tp-note {ref="4-72" number="72" id="note-4-72"}
Since unification is a:tp-ref:{href="!sicp-index-948997786fc3b224" silent id="index-occ-2814"}:tp-ref:{href="!sicp-index-d8ff0aa663be7596" silent id="index-occ-2815"}  generalization of matching, we could simplify the system by using the unifier to produce both streams. Treating the easy case with the simple matcher, however, illustrates how matching (as opposed to full-blown unification) can be useful in its own right.
:::::

::::: tp-note {ref="4-73" number="73" id="note-4-73"}
The reason we use:tp-ref:{href="!sicp-index-34e68f4ab3782c07" silent id="index-occ-2822"}:tp-ref:{href="!sicp-index-588a44226e2528b3" silent id="index-occ-2823"}  streams (rather than lists) of frames is that the recursive application of rules can generate infinite numbers of values that satisfy a query. The delayed evaluation embodied in streams is crucial here: The system will print responses one by one as they are generated, regardless of whether there are a finite or infinite number of responses.
:::::

### Is Logic Programming Mathematical Logic?:tp-ref:{href="!sicp-index-4a8c7f0ef87b3261" silent id="index-occ-2827" data-index-range="start"}:tp-ref:{href="!sicp-index-ef4db7f3bdcd9016" silent id="index-occ-2828" data-index-range="start"} {#4.4.3-is-logic-programming-mathematical-logic%3F}

The means of combination used in the query language may at first seem identical to the operations `and`, `or`, and `not` of mathematical logic, and the application of query-language rules is in fact accomplished through a legitimate method of:tp-ref:{href="!sicp-index-e27c2b80cec9b2f5" silent id="index-occ-2829"} inference.:tp-ref:{href="^4-74"} This identification of the query language with mathematical logic is not really valid, though, because the query language provides a:tp-ref:{href="!sicp-index-c93b1991da01d4ae" silent id="index-occ-2831"} *control structure* that interprets the logical statements procedurally. We can often take advantage of this control structure. For example, to find all of the supervisors of programmers we could formulate a query in either of two logically equivalent forms:

```scheme
(and (job ?x (computer programmer))
     (supervisor ?x ?y))
```

or

```scheme
(and (supervisor ?x ?y)
     (job ?x (computer programmer)))
```

If a company has:tp-ref:{href="!sicp-index-bab6e936b6735329" silent id="index-occ-2832"} many more supervisors than programmers, it is better to use the first form rather than the second, because the data base must be scanned for each intermediate result (frame) produced by the first clause of the `and`.

The aim of logic programming is to provide the programmer with techniques for decomposing a computational problem into two separate problems::tp-ref:{href="!sicp-index-031433a3c91a1812" silent id="index-occ-2833"}:tp-ref:{href="!sicp-index-d72ae69282396702" silent id="index-occ-2834"} "what" is to be computed, and "how" this should be computed. This is accomplished by selecting a subset of the statements of mathematical logic that is powerful enough to be able to describe anything one might want to compute, yet weak enough to have a controllable procedural interpretation. The intention here is that, on the one hand, a program specified in a logic programming language should be an effective program that can be carried out by a computer. Control ("how" to compute) is effected by using the order of evaluation of the language. We should be able to arrange the order of clauses and the order of subgoals within each clause so that the computation is done in an order deemed to be effective and efficient. At the same time, we should be able to view the result of the computation ("what" to compute) as a simple consequence of the laws of logic.

Our query language can be regarded as just such a procedurally interpretable subset of mathematical logic. An assertion represents a simple fact (an atomic proposition). A rule represents the implication that the rule conclusion holds for those cases where the rule body holds. A rule has a natural procedural interpretation: To establish the conclusion of the rule, establish the body of the rule. Rules, therefore, specify computations. However, because rules can also be regarded as statements of mathematical logic, we can justify any "inference" accomplished by a logic program by asserting that the same result could be obtained by working entirely within mathematical logic.:tp-ref:{href="^4-75"}

#### Infinite loops:tp-ref:{href="!sicp-index-d2d3b59cc6883470" silent id="index-occ-2835" data-index-range="start"} {.unnumbered}

A consequence of the procedural interpretation of logic programs is that it is possible to construct hopelessly inefficient programs for solving certain problems. An extreme case of inefficiency occurs when the system falls into infinite loops in making deductions. As a simple example, suppose we are setting up a data base of famous marriages, including:tp-ref:{href="!sicp-index-5b0f557063b80028" silent id="index-occ-2836"}

```scheme
(assert! (married Minnie Mickey))
```

If we now ask

```scheme
(married Mickey ?who)
```

we will get no response, because the system doesn't know that if :latexmath:`A` is married to :latexmath:`B`, then :latexmath:`B` is married to :latexmath:`A`. So we assert the rule

```scheme
(assert! (rule (married ?x ?y)
         (married ?y ?x)))
```

and again query

```scheme
(married Mickey ?who)
```

Unfortunately, this will drive the system into an infinite loop, as follows:
- The system finds that the `married` rule is applicable; that is, the rule conclusion `(married ?x ?y)` successfully unifies with the query pattern `(married Mickey ?who)` to produce a frame in which `?x` is bound to `Mickey` and `?y` is bound to `?who`. So the interpreter proceeds to evaluate the rule body `(married ?y ?x)` in this frame—in effect, to process the query `(married ?who Mickey)`.
- One answer appears directly as an assertion in the data base: `(married Minnie Mickey)`.
- The `married` rule is also applicable, so the interpreter again evaluates the rule body, which this time is equivalent to `(married Mickey ?who)`.
The system is now in an infinite loop. Indeed, whether the system will find the simple answer `(married Minnie Mickey)` before it goes into the loop depends on implementation details concerning the order in which the system checks the items in the data base. This is a very simple example of the kinds of loops that can occur. Collections of interrelated rules can lead to loops that are much harder to anticipate, and the appearance of a loop can depend on the order of clauses in an `and` (see exercise 4.65) or on low-level details concerning the order in which the system processes queries.:tp-ref:{href="^4-76"}:tp-ref:{href="!sicp-index-d2d3b59cc6883470" silent id="index-occ-2838" data-index-range="end"}

#### Problems with `not`:tp-ref:{href="!sicp-index-34f2d4dceffaa712" silent id="index-occ-2839" data-index-range="start"} {.unnumbered}

Another quirk in the query system concerns:tp-ref:{href="!sicp-index-407bbcd42dc73168" silent id="index-occ-2840"} `not`. Given the data base of section 4.4.1, consider the following two queries:

```scheme
(and (supervisor ?x ?y)
     (not (job ?x (computer programmer))))

(and (not (job ?x (computer programmer)))
     (supervisor ?x ?y))
```

These two queries do not produce the same result. The first query begins by finding all entries in the data base that match `(supervisor ?x ?y)`, and then filters the resulting frames by removing the ones in which the value of `?x` satisfies `(job ?x (computer programmer))`. The second query begins by filtering the incoming frames to remove those that can satisfy `(job ?x (computer programmer))`. Since the only incoming frame is empty, it checks the data base to see if there are any patterns that satisfy `(job ?x (computer programmer))`. Since there generally are entries of this form, the `not` clause filters out the empty frame and returns an empty stream of frames. Consequently, the entire compound query returns an empty stream.

The trouble is that our implementation of `not` really is meant to serve as a filter on values for the variables. If a `not` clause is processed with a frame in which some of the variables remain unbound (as does `?x` in the example above), the system will produce unexpected results. Similar problems occur with the use of:tp-ref:{href="!sicp-index-6c363a984bdc41d1" silent id="index-occ-2841"} `lisp-value`—the Lisp predicate can't work if some of its arguments are unbound. See exercise 4.78.

There is also a much more serious way in which the `not` of the query language differs from the `not` of mathematical logic. In logic, we interpret the statement "not :latexmath:`P`" to mean that :latexmath:`P` is not true. In the query system, however, "not :latexmath:`P`" means that :latexmath:`P` is not deducible from the knowledge in the data base. For example, given the personnel data base of section 4.4.1, the system would happily deduce all sorts of `not` statements, such as that Ben Bitdiddle is not a baseball fan, that it is not raining outside, and that :latexmath:`2 + 2` is not 4.:tp-ref:{href="^4-77"} In other words, the `not` of logic programming languages reflects the so-called:tp-ref:{href="!sicp-index-2bd225815c9d0073" silent id="index-occ-2842"} *closed world assumption* that all relevant information has been included in the data base.:tp-ref:{href="^4-78"}:tp-ref:{href="!sicp-index-34f2d4dceffaa712" silent id="index-occ-2845" data-index-range="end"}


:strong:` `{id="sicp-exercise-4-65" data-sicp-exercise data-numbering="exercise"} Louis Reasoner mistakenly deletes the:tp-ref:{href="!sicp-index-d9072a7e44282d40" silent id="index-occ-2846"} `outranked-by` rule (section 4.4.1) from the data base. When he realizes this, he quickly reinstalls it. Unfortunately, he makes a slight change in the rule, and types it in as

```scheme
(rule (outranked-by ?staff-person ?boss)
      (or (supervisor ?staff-person ?boss)
          (and (outranked-by ?middle-manager ?boss)
               (supervisor ?staff-person ?middle-manager))))
```

Just after Louis types this information into the system, DeWitt Aull comes by to find out who outranks Ben Bitdiddle. He issues the query

```scheme
(outranked-by (Bitdiddle Ben) ?who)
```

After answering, the system goes into an infinite loop. Explain why.



:strong:` `{id="sicp-exercise-4-66" data-sicp-exercise data-numbering="exercise"} Cy D. Fect, looking forward to the day when he will rise in the organization, gives a query to find all the wheels (using the:tp-ref:{href="!sicp-index-06c34e3648a7859c" silent id="index-occ-2847"} `wheel` rule of section 4.4.1):

```scheme
(wheel ?who)
```

To his surprise, the system responds

```text
;;; Query results:
(wheel (Warbucks Oliver))
(wheel (Bitdiddle Ben))
(wheel (Warbucks Oliver))
(wheel (Warbucks Oliver))
(wheel (Warbucks Oliver))
```

Why is Oliver Warbucks listed four times?


::: tp-scheme-playground-question {id="sicp-exercise-4-67" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-67.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-68" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-68.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-69" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-69.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-70" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-70.md"}
:::

:tp-ref:{href="!sicp-index-4a8c7f0ef87b3261" silent id="index-occ-2852" data-index-range="end"}:tp-ref:{href="!sicp-index-ef4db7f3bdcd9016" silent id="index-occ-2853" data-index-range="end"}

::::: tp-note {ref="4-74" number="74" id="note-4-74"}
That a particular method of inference is legitimate is not a trivial assertion. One must prove that if one starts with true premises, only true conclusions can be derived. The method of inference represented by rule applications is:tp-ref:{href="!sicp-index-0a364db34745abc1" silent id="index-occ-2830"} *modus ponens*, the familiar method of inference that says that if *A* is true and *A implies B* is true, then we may conclude that *B* is true.
:::::

::::: tp-note {ref="4-75" number="75" id="note-4-75"}
We must qualify this statement by agreeing that, in speaking of the "inference" accomplished by a logic program, we assume that the computation terminates. Unfortunately, even this qualified statement is false for our implementation of the query language (and also false for programs in Prolog and most other current logic programming languages) because of our use of `not` and `lisp-value`.  As we will describe below, the `not` implemented in the query language is not always consistent with the `not` of mathematical logic, and `lisp-value` introduces additional complications. We could implement a language consistent with mathematical logic by simply removing `not` and `lisp-value` from the language and agreeing to write programs using only simple queries, `and`, and `or`. However, this would greatly restrict the expressive power of the language. One of the major concerns of research in logic programming was to find ways to achieve more consistency with mathematical logic without unduly sacrificing expressive power.
:::::

::::: tp-note {ref="4-76" number="76" id="note-4-76"}
This is not a problem of the logic but one of the procedural interpretation of the logic provided by our interpreter. We could write an interpreter that would not fall into a loop here. For example, we could enumerate all the proofs derivable from our assertions and our rules in a breadth-first rather than a depth-first order. However, such a system makes it more difficult to take advantage of the order of deductions in our programs. One attempt to build sophisticated control into such a program is described in:tp-ref:{href="!sicp-index-aa593785248d4d7c" silent id="index-occ-2837"} :tp-ref:{href="@DE77" label="de Kleer et al. 1977"}. Another technique, which does not lead to such serious control problems, is to put in special knowledge, such as detectors for particular kinds of loops (exercise 4.68). However, there can be no general scheme for reliably preventing a system from going down infinite paths in performing deductions. Imagine a diabolical rule of the form "To show :latexmath:`P(x)` is true, show that :latexmath:`P(f(x))` is true," for some suitably chosen function :latexmath:`f`.
:::::

::::: tp-note {ref="4-77" number="77" id="note-4-77"}
Consider the query `(not (baseball-fan (Bitdiddle Ben)))`.  The system finds that `(baseball-fan (Bitdiddle Ben))` is not in the data base, so the empty frame does not satisfy the pattern and is not filtered out of the initial stream of frames. The result of the query is thus the empty frame, which is used to instantiate the input query to produce `(not (baseball-fan (Bitdiddle Ben)))`.
:::::

::::: tp-note {ref="4-78" number="78" id="note-4-78"}
A discussion and justification of this treatment of `not` can be found in the article:tp-ref:{href="!sicp-index-525c743ace21629c" silent id="index-occ-2843"} "Negation as Failure" by:tp-ref:{href="!sicp-index-d2d30f3442e7e6cd" silent id="index-occ-2844"}  :tp-ref:{href="@SICP-BIB-12" label="Clark (1978)"}.
:::::

### Implementing the Query System {#4.4.4-implementing-the-query-system}

Section 4.4.2 described how the query system works. Now we fill in the details by presenting a complete implementation of the system.

#### The Driver Loop and Instantiation {#4.4.4.1-the-driver-loop-and-instantiation}

The:tp-ref:{href="!sicp-index-0b6cbd2c14261652" silent id="index-occ-2854"}:tp-ref:{href="!sicp-index-f3a583bb7196be96" silent id="index-occ-2855" data-index-range="start"} driver loop for the query system repeatedly reads input expressions. If the expression is a rule or assertion to be added to the data base, then the information is added. Otherwise the expression is assumed to be a query. The driver passes this query to the evaluator `qeval` together with an initial frame stream consisting of a single empty frame. The result of the evaluation is a stream of frames generated by satisfying the query with variable values found in the data base. These frames are used to form a new stream consisting of copies of the original query in which the variables are instantiated with values supplied by the stream of frames, and this final stream is printed at the terminal::tp-ref:{href="!sicp-index-2e73977a08bc1451" silent id="index-occ-2856"}:tp-ref:{href="!sicp-index-afce1a254e94300a" silent id="index-occ-2857"}

```scheme
(define input-prompt ";;; Query input:")
(define output-prompt ";;; Query results:")

(define (query-driver-loop)
  (prompt-for-input input-prompt)
  (let ((q (query-syntax-process (read))))
    (cond ((assertion-to-be-added? q)
           (add-rule-or-assertion! (add-assertion-body q))
           (newline)
           (display "Assertion added to data base.")
           (query-driver-loop))
          (else
           (newline)
           (display output-prompt)
           (display-stream
            (stream-map
             (lambda (frame)
              (instantiate q
               frame
               (lambda (v f)
                 (contract-question-mark v))))
             (qeval q (singleton-stream '()))))
  (query-driver-loop)))))
```

Here, as in the other evaluators in this chapter, we use an:tp-ref:{href="!sicp-index-aa934e509e3b2846" silent id="index-occ-2858"} abstract syntax for expressions of the query language. The implementation of the expression syntax, including the predicate `assertion-to-be-added?` and the selector `add-assertion-body`, is given in section 4.4.4.7. `Add-rule-or-assertion!` is defined in section 4.4.4.5.

Before doing any processing on an input expression, the driver loop transforms it syntactically into a form that makes the processing more efficient. This involves changing the:tp-ref:{href="!sicp-index-1e60c37b0893f6cf" silent id="index-occ-2859"}:tp-ref:{href="!sicp-index-d08b4f3d20d4c36c" silent id="index-occ-2860"} representation of pattern variables. When the query is instantiated, any variables that remain unbound are transformed back to the input representation before being printed. These transformations are performed by the two procedures `query-syntax-process` and `contract-question-mark` (section 4.4.4.7).

To:tp-ref:{href="!sicp-index-1530de609239e2d5" silent id="index-occ-2861" data-index-range="start"} instantiate an expression, we copy it, replacing any variables in the expression by their values in a given frame. The values are themselves instantiated, since they could contain variables (for example, if `?x` in `exp` is bound to `?y` as the result of unification and `?y` is in turn bound to 5). The action to take if a variable cannot be instantiated is given by a procedural argument to `instantiate`.

```scheme
(define (instantiate exp frame unbound-var-handler)
(define (copy exp)
  (cond ((var? exp)
         (let ((binding (binding-in-frame exp frame)))
           (if binding
               (copy (binding-value binding))
               (unbound-var-handler exp frame))))
        ((pair? exp)
         (cons (copy (car exp)) (copy (cdr exp))))
        (else exp)))
  (copy exp))
```

The procedures that manipulate bindings are defined in section 4.4.4.8.:tp-ref:{href="!sicp-index-1530de609239e2d5" silent id="index-occ-2862" data-index-range="end"}:tp-ref:{href="!sicp-index-f3a583bb7196be96" silent id="index-occ-2863" data-index-range="end"}

#### The Evaluator {#4.4.4.2-the-evaluator}

The:tp-ref:{href="!sicp-index-8860dd506cf78168" silent id="index-occ-2864" data-index-range="start"} `qeval`procedure, called by the `query-driver-loop`, is the basic evaluator of the query system. It takes as inputs a query and a stream of frames, and it returns a stream of extended frames. It identifies special forms by a:tp-ref:{href="!sicp-index-5236264f4cfbc9d5" silent id="index-occ-2865"} data-directed dispatch using `get` and `put`, just as we did in implementing generic operations in chapter 2. Any query that is not identified as a special form is assumed to be a simple query, to be processed by `simple-query`.:tp-ref:{href="!sicp-index-21306702ede99227" silent id="index-occ-2866"}

```scheme
(define (qeval query frame-stream)
  (let ((qproc (get (type query) 'qeval)))
    (if qproc
        (qproc (contents query) frame-stream)
        (simple-query query frame-stream))))
```

`Type` and `contents`, defined in section 4.4.4.7, implement the abstract syntax of the special forms.

#### Simple queries:tp-ref:{href="!sicp-index-00476cced73d0af6" silent id="index-occ-2867" data-index-range="start"} {.unnumbered}

The `simple-query`procedure handles simple queries. It takes as arguments a simple query (a pattern) together with a stream of frames, and it returns the stream formed by extending each frame by all data-base matches of the query.:tp-ref:{href="!sicp-index-ad99ce10e46f633b" silent id="index-occ-2868"}

```scheme
(define (simple-query query-pattern frame-stream)
  (stream-flatmap
   (lambda (frame)
     (stream-append-delayed
      (find-assertions query-pattern frame)
      (delay (apply-rules query-pattern frame))))
   frame-stream))
```

For each frame in the input stream, we use `find-assertions` (section 4.4.4.3) to match the pattern against all assertions in the data base, producing a stream of extended frames, and we use `apply-rules` (section 4.4.4.4) to apply all possible rules, producing another stream of extended frames. These two streams are combined (using `stream-append-delayed`, section 4.4.4.6) to make a stream of all the ways that the given pattern can be satisfied consistent with the original frame (see exercise 4.72). The streams for the individual input frames are combined using `stream-flatmap` (section 4.4.4.6) to form one large stream of all the ways that any of the frames in the original input stream can be extended to produce a match with the given pattern.:tp-ref:{href="!sicp-index-00476cced73d0af6" silent id="index-occ-2869" data-index-range="end"}

#### Compound queries:tp-ref:{href="!sicp-index-dd1073c04eeb6892" silent id="index-occ-2870" data-index-range="start"} {.unnumbered}

`And`:tp-ref:{href="!sicp-index-e1431125da42ee69" silent id="index-occ-2871"} queries are handled as illustrated in figure 4.5 by the `conjoin`procedure. `Conjoin` takes as inputs the conjuncts and the frame stream and returns the stream of extended frames. First, `conjoin` processes the stream of frames to find the stream of all possible frame extensions that satisfy the first query in the conjunction. Then, using this as the new frame stream, it recursively applies `conjoin` to the rest of the queries.:tp-ref:{href="!sicp-index-764a1bde3d785270" silent id="index-occ-2872"}

```scheme
(define (conjoin conjuncts frame-stream)
  (if (empty-conjunction? conjuncts)
      frame-stream
      (conjoin (rest-conjuncts conjuncts)
               (qeval (first-conjunct conjuncts)
                      frame-stream))))
```

The expression

```scheme
(put 'and 'qeval conjoin)
```

sets up `qeval` to dispatch to `conjoin` when an `and`form is encountered.

`Or`:tp-ref:{href="!sicp-index-024e2a4a7b22efbe" silent id="index-occ-2873"} queries are handled similarly, as shown in figure 4.6. The output streams for the various disjuncts of the `or` are computed separately and merged using the `interleave-delayed`procedure from section 4.4.4.6. (See exercises 4.72 and 4.73.):tp-ref:{href="!sicp-index-3f212390fa87a893" silent id="index-occ-2874"}

```scheme
(define (disjoin disjuncts frame-stream)
  (if (empty-disjunction? disjuncts)
      the-empty-stream
      (interleave-delayed
       (qeval (first-disjunct disjuncts) frame-stream)
       (delay (disjoin (rest-disjuncts disjuncts)
                       frame-stream)))))

(put 'or 'qeval disjoin)
```

The predicates and selectors for the syntax of conjuncts and disjuncts are given in section 4.4.4.7.

#### Filters {.unnumbered}

`Not`:tp-ref:{href="!sicp-index-93ea628096dbcd7e" silent id="index-occ-2875"} is handled by the method outlined in section 4.4.2. We attempt to extend each frame in the input stream to satisfy the query being negated, and we include a given frame in the output stream only if it cannot be extended.:tp-ref:{href="!sicp-index-55acd17612024f0e" silent id="index-occ-2876"}



:tp-ref:{href="!sicp-index-f7b254d01e97958d" silent id="index-occ-2877"}

```scheme
(define (negate operands frame-stream)
  (stream-flatmap
   (lambda (frame)
     (if (stream-null? (qeval (negated-query operands)
                              (singleton-stream frame)))
         (singleton-stream frame)
         the-empty-stream))
   frame-stream))

(put 'not 'qeval negate)
```

`Lisp-value` is a filter similar to `not`. Each frame in the stream is used to instantiate the variables in the pattern, the indicated predicate is applied, and the frames for which the predicate returns false are filtered out of the input stream. An error results if there are unbound pattern variables.:tp-ref:{href="!sicp-index-4bb43e7c9bffc058" silent id="index-occ-2878"}

```scheme
(define (lisp-value call frame-stream)
  (stream-flatmap
   (lambda (frame)
     (if (execute
          (instantiate
           call
           frame
           (lambda (v f)
             (error "Unknown pat var - - LISP-VALUE" v))))
              (singleton-stream frame)
              the-empty-stream))
        frame-stream))

        (put 'lisp-value 'qeval lisp-value)
```

`Execute`, which applies the predicate to the arguments, must `eval` the predicate expression to get the procedure to apply. However, it must not evaluate the arguments, since they are already the actual arguments, not expressions whose evaluation (in Lisp) will produce the arguments. Note that `execute` is implemented using:tp-ref:{href="!sicp-index-8692df5b4db19343" silent id="index-occ-2879"} `eval` and `apply` from the underlying Lisp system.

```scheme
(define (execute exp)
  (apply (eval (predicate exp) user-initial-environment)
         (args exp)))
```

The `always-true` special form provides for a query that is always satisfied. It ignores its contents (normally empty) and simply passes through all the frames in the input stream. `Always-true` is used by the `rule-body` selector (section 4.4.4.7):tp-ref:{href="!sicp-index-64e92491b95b4eb1" silent id="index-occ-2880"} to provide bodies for rules that were defined without bodies (that is, rules whose bodies are always satisfied).:tp-ref:{href="!sicp-index-dd5ec1006866e834" silent id="index-occ-2881"}

```scheme
(define (always-true ignore frame-stream) frame-stream)

(put 'always-true 'qeval always-true)
```

The selectors that define the syntax of `not` and `lisp-value` are given in section 4.4.4.7.:tp-ref:{href="!sicp-index-dd1073c04eeb6892" silent id="index-occ-2882" data-index-range="end"}:tp-ref:{href="!sicp-index-8860dd506cf78168" silent id="index-occ-2883" data-index-range="end"}

#### Finding Assertions by Pattern Matching {#4.4.4.3-finding-assertions-by-pattern-matching}

`Find-assertions`,:tp-ref:{href="!sicp-index-d24888beb3683379" silent id="index-occ-2884" data-index-range="start"}:tp-ref:{href="!sicp-index-f39c45383b32f1f6" silent id="index-occ-2885" data-index-range="start"} called by `simple-query` (section 4.4.4.2), takes as input a pattern and a frame. It returns a stream of frames, each extending the given one by a data-base match of the given pattern. It uses `fetch-assertions` (section 4.4.4.5) to get a stream of all the assertions in the data base that should be checked for a match against the pattern and the frame. The reason for `fetch-assertions` here is that we can often apply simple tests that will eliminate many of the entries in the data base from the pool of candidates for a successful match. The system would still work if we eliminated `fetch-assertions` and simply checked a stream of all assertions in the data base, but the computation would be less efficient because we would need to make many more calls to the matcher.:tp-ref:{href="!sicp-index-c48e01b2cfdc5aab" silent id="index-occ-2886"}

```scheme
(define (find-assertions pattern frame)
  (stream-flatmap (lambda (datum)
                    (check-an-assertion datum pattern frame))
                  (fetch-assertions pattern frame)))
```

`Check-an-assertion` takes as arguments a data object (assertion), a pattern, and a frame and returns either a one-element stream containing the extended frame or `the-empty-stream` if the match fails.:tp-ref:{href="!sicp-index-15f9f45d6a86a145" silent id="index-occ-2887"}

```scheme
(define (check-an-assertion assertion query-pat query-frame)
  (let ((match-result
         (pattern-match query-pat assertion query-frame)))
    (if (eq? match-result 'failed)
        the-empty-stream
        (singleton-stream match-result))))
```

The basic pattern matcher returns either the symbol `failed` or an extension of the given frame. The basic idea of the matcher is to check the pattern against the data, element by element, accumulating bindings for the pattern variables. If the pattern and the data object are the same, the match succeeds and we return the frame of bindings accumulated so far. Otherwise, if the pattern is a variable we extend the current frame by binding the variable to the data, so long as this is consistent with the bindings already in the frame. If the pattern and the data are both pairs, we (recursively) match the `car` of the pattern against the `car` of the data to produce a frame; in this frame we then match the `cdr` of the pattern against the `cdr` of the data. If none of these cases are applicable, the match fails and we return the symbol `failed`.:tp-ref:{href="!sicp-index-65826f28c2d399ca" silent id="index-occ-2888"}

```scheme
(define (pattern-match pat dat frame)
  (cond ((eq? frame 'failed) 'failed)
        ((equal? pat dat) frame)
        ((var? pat) (extend-if-consistent pat dat frame))
        ((and (pair? pat) (pair? dat))
         (pattern-match (cdr pat)
                        (cdr dat)
                        (pattern-match (car pat)
                                       (car dat)
                                       frame)))
        (else 'failed)))
```

Here is the procedure that extends a frame by adding a new binding, if this is consistent with the bindings already in the frame::tp-ref:{href="!sicp-index-c1e6a1e560c6a922" silent id="index-occ-2889"}

```scheme
(define (extend-if-consistent var dat frame)
  (let ((binding (binding-in-frame var frame)))
    (if binding
        (pattern-match (binding-value binding) dat frame)
        (extend var dat frame))))
```

If there is no binding for the variable in the frame, we simply add the binding of the variable to the data. Otherwise we match, in the frame, the data against the value of the variable in the frame. If the stored value contains only constants, as it must if it was stored during pattern matching by `extend-if-consistent`, then the match simply tests whether the stored and new values are the same. If so, it returns the unmodified frame; if not, it returns a failure indication. The stored value may, however, contain pattern variables if it was stored during unification (see section 4.4.4.4). The recursive match of the stored pattern against the new data will add or check bindings for the variables in this pattern. For example, suppose we have a frame in which `?x` is bound to `(f ?y)` and `?y` is unbound, and we wish to augment this frame by a binding of `?x` to `(f b)`. We look up `?x` and find that it is bound to `(f ?y)`. This leads us to match `(f ?y)` against the proposed new value `(f b)` in the same frame. Eventually this match extends the frame by adding a binding of `?y` to `b`.`?X` remains bound to `(f ?y)`. We never modify a stored binding and we never store more than one binding for a given variable.

The procedures used by `extend-if-consistent` to manipulate bindings are defined in section 4.4.4.8.

#### Patterns with dotted tails {.unnumbered}

If a pattern contains a dot followed by a pattern variable, the pattern variable matches the rest of the data list (rather than the next element of the data list), just as one would expect with the:tp-ref:{href="!sicp-index-75286aa3bea2c5c2" silent id="index-occ-2890"} dotted-tail notation described in exercise 2.20. Although the pattern matcher we have just implemented doesn't look for dots, it does behave as we want. This is because the Lisp `read` primitive, which is used by `query-driver-loop` to read the query and represent it as a list structure, treats dots in a special way.

When `read` sees a:tp-ref:{href="!sicp-index-dc4a607dea689580" silent id="index-occ-2891"}:tp-ref:{href="!sicp-index-5bdcd624c830b0b4" silent id="index-occ-2892"} dot, instead of making the next item be the next element of a list (the `car` of a `cons` whose `cdr` will be the rest of the list) it makes the next item be the `cdr` of the list structure. For example, the list structure produced by `read` for the pattern `(computer ?type)` could be constructed by evaluating the expression `(cons 'computer (cons '?type '()))`, and that for `(computer ?type)` could be constructed by evaluating the expression `(cons 'computer '?type)`.

Thus, as `pattern-match` recursively compares `car`s and `cdr`s of a data list and a pattern that had a dot, it eventually matches the variable after the dot (which is a `cdr` of the pattern) against a sublist of the data list, binding the variable to that list. For example, matching the pattern `(computer ?type)` against `(computer programmer trainee)` will match `?type` against the list `(programmer trainee)`.:tp-ref:{href="!sicp-index-d24888beb3683379" silent id="index-occ-2893" data-index-range="end"}:tp-ref:{href="!sicp-index-f39c45383b32f1f6" silent id="index-occ-2894" data-index-range="end"}

#### Rules and Unification:tp-ref:{href="!sicp-index-7e9764ba06718a9e" silent id="index-occ-2895" data-index-range="start"} {#4.4.4.4-rules-and-unification}

`Apply-rules` is the rule analog of `find-assertions` (section 4.4.4.3). It takes as input a pattern and a frame, and it forms a stream of extension frames by applying rules from the data base. `Stream-flatmap` maps `apply-a-rule` down the stream of possibly applicable rules (selected by `fetch-rules`, section 4.4.4.5) and combines the resulting streams of frames.:tp-ref:{href="!sicp-index-2574e14f5b7994f6" silent id="index-occ-2896"}

```scheme
(define (apply-rules pattern frame)
  (stream-flatmap (lambda (rule)
                    (apply-a-rule rule pattern frame))
                  (fetch-rules pattern frame)))
```

`Apply-a-rule` applies rules using the method outlined in section 4.4.2. It first augments its argument frame by unifying the rule conclusion with the pattern in the given frame. If this succeeds, it evaluates the rule body in this new frame.

Before any of this happens, however, the program renames all the variables in the rule with unique new names. The reason for this is to prevent the variables for different rule applications from becoming confused with each other. For instance, if two rules both use a variable named `?x`, then each one may add a binding for `?x` to the frame when it is applied. These two `?x`'s have nothing to do with each other, and we should not be fooled into thinking that the two bindings must be consistent. Rather than rename variables, we could devise a more clever environment structure; however, the renaming approach we have chosen here is the most straightforward, even if not the most efficient. (See exercise 4.80.) Here is the `apply-a-rule`procedure::tp-ref:{href="!sicp-index-259daf8fc1c1352b" silent id="index-occ-2897"}

```scheme
(define (apply-a-rule rule query-pattern query-frame)
 (let ((clean-rule (rename-variables-in rule)))
       (let ((unify-result
             (unify-match query-pattern
                          (conclusion clean-rule)
                          query-frame)))
   (if (eq? unify-result 'failed)
       the-empty-stream
       (qeval (rule-body clean-rule)
              (singleton-stream unify-result))))))
```

The selectors `rule-body` and `conclusion` that extract parts of a rule are defined in section 4.4.4.7.

We generate unique variable names by associating a unique identifier (such as a number) with each rule application and combining this identifier with the original variable names. For example, if the rule-application identifier is 7, we might change each `?x` in the rule to `?x-7` and each `?y` in the rule to `?y-7`.(`Make-new-variable` and `new-rule-application-id` are included with the syntax procedures in section 4.4.4.7.):tp-ref:{href="!sicp-index-d8207f29bb775924" silent id="index-occ-2898"}



:tp-ref:{href="!sicp-index-7e9764ba06718a9e" silent id="index-occ-2899" data-index-range="end"}

```scheme
(define (rename-variables-in rule)
  (let ((rule-application-id (new-rule-application-id)))
    (define (tree-walk exp)
      (cond ((var? exp)
             (make-new-variable exp rule-application-id))
            ((pair? exp)
             (cons (tree-walk (car exp))
                   (tree-walk (cdr exp))))
            (else exp)))
    (tree-walk rule)))
```

The:tp-ref:{href="!sicp-index-8ebd14dde88aaa7c" silent id="index-occ-2900" data-index-range="start"}:tp-ref:{href="!sicp-index-e806ab1deb973625" silent id="index-occ-2901" data-index-range="start"} unification algorithm is implemented as a procedure that takes as inputs two patterns and a frame and returns either the extended frame or the symbol `failed`. The unifier is like the pattern matcher except that it is symmetrical—variables are allowed on both sides of the match. `Unify-match` is basically the same as `pattern-match`, except that there is extra code (marked "***" below) to handle the case where the object on the right side of the match is a variable.:tp-ref:{href="!sicp-index-909ee24cdf0cd022" silent id="index-occ-2902"}

```scheme
(define (unify-match p1 p2 frame)
  (cond ((eq? frame 'failed) 'failed)
        ((equal? p1 p2) frame)
        ((var? p1) (extend-if-possible p1 p2 frame))
        ((var? p2) (extend-if-possible p2 p1 frame))  ; ***
        ((and (pair? p1) (pair? p2))
         (unify-match (cdr p1)
                      (cdr p2)
                      (unify-match (car p1)
                                   (car p2)
                                   frame)))
        (else 'failed)))
```

In unification, as in one-sided pattern matching, we want to accept a proposed extension of the frame only if it is consistent with existing bindings. The procedure`extend-if-possible` used in unification is the same as the `extend-if-consistent` used in pattern matching except for two special checks, marked "***" in the program below. In the first case, if the variable we are trying to match is not bound, but the value we are trying to match it with is itself a (different) variable, it is necessary to check to see if the value is bound, and if so, to match its value. If both parties to the match are unbound, we may bind either to the other.

The second check deals with attempts to bind a variable to a pattern that includes that variable. Such a situation can occur whenever a variable is repeated in both patterns. Consider, for example, unifying the two patterns `(?x ?x)` and `(?y `:latexmath:`\langle expression` :latexmath:`involving``?y`:latexmath:`\rangle``)` in a frame where both `?x` and `?y` are unbound. First `?x` is matched against `?y`, making a binding of `?x` to `?y`. Next, the same `?x` is matched against the given expression involving `?y`. Since `?x` is already bound to `?y`, this results in matching `?y` against the expression. If we think of the unifier as finding a set of values for the pattern variables that make the patterns the same, then these patterns imply instructions to find a `?y` such that `?y` is equal to the expression involving `?y`. There is no general method for solving such equations, so we reject such bindings; these cases are recognized by the predicate `depends-on?`.:tp-ref:{href="^4-79"} On the other hand, we do not want to reject attempts to bind a variable to itself. For example, consider unifying `(?x ?x)` and `(?y ?y)`. The second attempt to bind `?x` to `?y` matches `?y`(the stored value of `?x`) against `?y`(the new value of `?x`).). This is taken care of by the `equal?` clause of `unify-match`.:tp-ref:{href="!sicp-index-b37b5f98412aa79d" silent id="index-occ-2905"}

```scheme
(define (extend-if-possible var val frame)
  (let ((binding (binding-in-frame var frame)))
    (cond (binding
           (unify-match
            (binding-value binding) val frame))
          ((var? val)                      ; ***
           (let ((binding (binding-in-frame val frame)))
             (if binding
                 (unify-match
                  var (binding-value binding) frame)
                 (extend var val frame))))
          ((depends-on? val var frame)     ; ***
           'failed)
          (else (extend var val frame)))))
```

`Depends-on?` is a predicate that tests whether an expression proposed to be the value of a pattern variable depends on the variable. This must be done relative to the current frame because the expression may contain occurrences of a variable that already has a value that depends on our test variable. The structure of `depends-on?` is a simple recursive tree walk in which we substitute for the values of variables whenever necessary.:tp-ref:{href="!sicp-index-13229b1833f020da" silent id="index-occ-2906"}



:tp-ref:{href="!sicp-index-8ebd14dde88aaa7c" silent id="index-occ-2907" data-index-range="end"}:tp-ref:{href="!sicp-index-e806ab1deb973625" silent id="index-occ-2908" data-index-range="end"}

```scheme
(define (depends-on? exp var frame)
  (define (tree-walk e)
    (cond ((var? e)
           (if (equal? var e)
                true
                (let ((b (binding-in-frame e frame)))
                  (if b
                      (tree-walk (binding-value b))
                      false))))
          ((pair? e)
           (or (tree-walk (car e))
               (tree-walk (cdr e))))
          (else false)))
        (tree-walk exp))
```

#### Maintaining the Data Base {#4.4.4.5-maintaining-the-data-base}

One important problem in designing logic programming languages is that of arranging things so that as few irrelevant:tp-ref:{href="!sicp-index-920fc59f84ff9f42" silent id="index-occ-2909" data-index-range="start"}:tp-ref:{href="!sicp-index-8e0dcf14ea1e1d9d" silent id="index-occ-2910"}:tp-ref:{href="!sicp-index-e837a5806e7880ac" silent id="index-occ-2911"} data-base entries as possible will be examined in checking a given pattern. For this purpose, we will represent an assertion as a list whose head is a string that represents the kind of information of the assertion. Then, in addition to storing all assertions in one big stream, we store all assertions whose `car`s are constant symbols in separate streams, in a table indexed by the symbol. To fetch an assertion that may match a pattern, we first check to see if the `car` of the pattern is a constant symbol. If so, we return (to be tested using the matcher) all the stored assertions that have the same `car`. If the pattern's `car` is not a constant symbol, we return all the stored assertions. Cleverer methods could also take advantage of information in the frame, or try also to optimize the case where the `car` of the pattern is not a constant symbol. We avoid building our criteria for indexing (using the `car`, handling only the case of constant symbols) into the program; instead we call on predicates and selectors that embody our criteria.:tp-ref:{href="!sicp-index-c82aafbd3b1a86c3" silent id="index-occ-2912"}

```scheme
(define THE-ASSERTIONS the-empty-stream)

(define (fetch-assertions pattern frame)
  (if (use-index? pattern)
      (get-indexed-assertions pattern)
      (get-all-assertions)))

(define (get-all-assertions) THE-ASSERTIONS)

(define (get-indexed-assertions pattern)
  (get-stream (index-key-of pattern) 'assertion-stream))
```

`Get-stream` looks up a stream in the table and returns an empty stream if nothing is stored there.

```scheme
(define (get-stream key1 key2)
  (let ((s (get key1 key2)))
    (if s s the-empty-stream)))
```

Rules are stored similarly, using the `car` of the rule conclusion. Rule conclusions are arbitrary patterns, however, so they differ from assertions in that they can contain variables. A pattern whose `car` is a constant symbol can match rules whose conclusions start with a variable as well as rules whose conclusions have the same `car`. Thus, when fetching rules that might match a pattern whose `car` is a constant symbol we fetch all rules whose conclusions start with a variable as well as those whose conclusions have the same `car` as the pattern. For this purpose we store all rules whose conclusions start with a variable in a separate stream in our table, indexed by the symbol `?`.:tp-ref:{href="!sicp-index-6d0b84081c36d398" silent id="index-occ-2913"}

```scheme
(define THE-RULES the-empty-stream)

(define (fetch-rules pattern frame)
  (if (use-index? pattern)
      (get-indexed-rules pattern)
      (get-all-rules)))

(define (get-all-rules) THE-RULES)

(define (get-indexed-rules pattern)
  (stream-append
   (get-stream (index-key-of pattern) 'rule-stream)
   (get-stream '? 'rule-stream)))
```

`Add-rule-or-assertion!` is used by `query-driver-loop` to add assertions and rules to the data base. Each item is stored in the index.:tp-ref:{href="!sicp-index-456f5462a6938027" silent id="index-occ-2914"}

```scheme
(define (add-rule-or-assertion! assertion)
  (if (rule? assertion)
      (add-rule! assertion)
      (add-assertion! assertion)))

(define (add-assertion! assertion)
  (store-assertion-in-index assertion)
  (let ((old-assertions THE-ASSERTIONS))
    (set! THE-ASSERTIONS
          (cons-stream assertion old-assertions))
          'ok))

(define (add-rule! rule)
  (store-rule-in-index rule)
  (let ((old-rules THE-RULES))
    (set! THE-RULES (cons-stream rule old-rules))
    'ok))
```

To actually store an assertion or a rule, we store it in the appropriate stream.

```scheme
(define (store-assertion-in-index assertion)
  (if (indexable? assertion)
      (let ((key (index-key-of assertion)))
        (let ((current-assertion-stream
          (get-stream key 'assertion-stream)))
      (put key
           'assertion-stream
           (cons-stream assertion
                        current-assertion-stream))))))

(define (store-rule-in-index rule)
  (let ((pattern (conclusion rule)))
    (if (indexable? pattern)
        (let ((key (index-key-of pattern)))
          (let ((current-rule-stream
            (get-stream key 'rule-stream)))
        (put key
             'rule-stream
             (cons-stream rule
                          current-rule-stream)))))))
```

The following procedures define how the data-base index is used. A pattern (an assertion or a rule conclusion) will be stored in the table if it starts with a variable or a constant symbol.

```scheme
(define (indexable? pat)
	      (or (constant-symbol? (car pat))
	      (var? (car pat))))
```

The key under which a pattern is stored in the table is either `?` (if it starts with a variable) or the constant symbol with which it starts.

```scheme
(define (index-key-of pat)
  (let ((key (car pat)))
    (if (var? key) '? key)))
```

The index will be used to retrieve items that might match a pattern if the pattern starts with a constant symbol.

```scheme
(define (use-index? pat)
  (constant-symbol? (car pat)))
```


:strong:` `{id="sicp-exercise-4-71" data-sicp-exercise data-numbering="exercise"} What is the purpose of the `let` bindings in the procedures `add-assertion!` and `add-rule!`? What would be wrong with the following implementation of `add-assertion!`? Hint: Recall the definition of the infinite stream of ones in section 3.5.2: `(define ones (cons-stream 1 ones))`.:tp-ref:{href="!sicp-index-f5f639c4cb0d8027" silent id="index-occ-2915"}

```scheme
(define (add-assertion! assertion)
  (store-assertion-in-index assertion)
  (set! THE-ASSERTIONS
        (cons-stream assertion THE-ASSERTIONS))
  'ok)
```
:tp-ref:{href="!sicp-index-920fc59f84ff9f42" silent id="index-occ-2916" data-index-range="end"}

#### Stream Operations:tp-ref:{href="!sicp-index-c0fafe13d57e356d" silent id="index-occ-2917" data-index-range="start"} {#4.4.4.6-stream-operations}

The query system uses a few stream operations that were not presented in chapter 3.

`Stream-append-delayed` and `interleave-delayed` are just like `stream-append` and `interleave` (section 3.5.3), except that they take a delayed argument (like the `integral`procedure in section 3.5.4). This postpones looping in some cases (see exercise 4.72).:tp-ref:{href="!sicp-index-9131e6d73c255d91" silent id="index-occ-2918"}:tp-ref:{href="!sicp-index-8e1b54c7cfd5c6cc" silent id="index-occ-2919"}

```scheme
(define (stream-append-delayed s1 delayed-s2)
  (if (stream-null? s1)
      (force delayed-s2)
      (cons-stream
       (stream-car s1)
       (stream-append-delayed (stream-cdr s1) delayed-s2))))

(define (interleave-delayed s1 delayed-s2)
  (if (stream-null? s1)
      (force delayed-s2)
      (cons-stream
       (stream-car s1)
       (interleave-delayed (force delayed-s2)
                           (delay (stream-cdr s1))))))
```

`Stream-flatmap`, which is used throughout the query evaluator to map a procedure over a stream of frames and combine the resulting streams of frames, is the stream analog of the `flatmap`procedure introduced for ordinary lists in section 2.2.3. Unlike ordinary `flatmap`, however, we accumulate the streams with an interleaving process, rather than simply appending them (see exercises 4.73 and 4.74).:tp-ref:{href="!sicp-index-f24fe22d89aed803" silent id="index-occ-2920"}:tp-ref:{href="!sicp-index-d136668d4e2889ee" silent id="index-occ-2921"}

```scheme
(define (stream-flatmap proc s)
  (flatten-stream (stream-map proc s)))

(define (flatten-stream stream)
  (if (stream-null? stream)
      the-empty-stream
      (interleave-delayed
       (stream-car stream)
       (delay (flatten-stream (stream-cdr stream))))))
```

The evaluator also uses the following simple procedure to generate a stream consisting of a single element::tp-ref:{href="!sicp-index-32c2094af60c29ed" silent id="index-occ-2922"}



:tp-ref:{href="!sicp-index-c0fafe13d57e356d" silent id="index-occ-2923" data-index-range="end"}

```scheme
(define (singleton-stream x)
  (cons-stream x the-empty-stream))
```

#### Query Syntax Procedures:tp-ref:{href="!sicp-index-0aeb1a8eaed4cfeb" silent id="index-occ-2924" data-index-range="start"}:tp-ref:{href="!sicp-index-cbeb73ec19586a3e" silent id="index-occ-2925" data-index-range="start"}:tp-ref:{href="!sicp-index-0aeb1a8eaed4cfeb" silent id="index-occ-2926" data-index-range="end"}:tp-ref:{href="!sicp-index-cbeb73ec19586a3e" silent id="index-occ-2927" data-index-range="end"} {#4.4.4.7-query-syntax-procedures}

`Type` and `contents`, used by `qeval` (section 4.4.4.2), specify that a special form is identified by the symbol in its `car`. They are the same as the `type-tag` and `contents` procedures in section 2.4.2, except for the error message.

```scheme
(define (type exp)
  (if (pair? exp)
      (car exp)
      (error "Unknown expression TYPE" exp)))

(define (contents exp)
  (if (pair? exp)
      (cdr exp)
      (error "Unknown expression CONTENTS" exp)))
```

The following procedures, used by `query-driver-loop` (in section 4.4.4.1), specify that rules and assertions are added to the data base by expressions of the form `(assert! rule-or-assertion)`:

```scheme
(define (assertion-to-be-added? exp)
  (eq? (type exp) 'assert!))

(define (add-assertion-body exp)
  (car (contents exp)))
```

Here are the syntax definitions for the `and`, `or`, `not`, and `lisp-value` special forms (section 4.4.4.2):

```scheme
(define (empty-conjunction? exps) (null? exps))
(define (first-conjunct exps) (car exps))
(define (rest-conjuncts exps) (cdr exps))

(define (empty-disjunction? exps) (null? exps))
(define (first-disjunct exps) (car exps))
(define (rest-disjuncts exps) (cdr exps))

(define (negated-query exps) (car exps))

(define (predicate exps) (car exps))
(define (args exps) (cdr exps))
```

The following three procedures define the syntax of rules:

```scheme
(define (rule? statement)
  (tagged-list? statement 'rule))

(define (conclusion rule) (cadr rule))

(define (rule-body rule)
  (if (null? (cddr rule))
      '(always-true)
      (caddr rule)))
```

`Query-driver-loop` (section 4.4.4.1) calls `query-syntax-process` to transform pattern variables in the expression, which have the form `?symbol`, into the internal format `(? symbol)`. That is to say, a pattern such as `(job ?x ?y)` is actually represented internally by the system as `(job (? x) (? y))`. This increases the efficiency of query processing, since it means that the system can check to see if an expression is a pattern variable by checking whether the `car` of the expression is the symbol `?`, rather than having to extract characters from the symbol. The syntax transformation is accomplished by the following procedure::tp-ref:{href="^4-80"}:tp-ref:{href="!sicp-index-07a39cb565149d06" silent id="index-occ-2933"}

```scheme
(define (query-syntax-process exp)
  (map-over-symbols expand-question-mark exp))

(define (map-over-symbols proc exp)
  (cond ((pair? exp)
         (cons (map-over-symbols proc (car exp))
               (map-over-symbols proc (cdr exp))))
        ((symbol? exp) (proc exp))
        (else exp)))

(define (expand-question-mark symbol)
  (let ((chars (symbol->string symbol)))
    (if (string=? (substring chars 0 1) "?")
        (list '?
              (string->symbol
               (substring chars 1 (string-length chars))))
        symbol)))
```

Once the variables are transformed in this way, the variables in a pattern are lists starting with `?`, and the constant symbols (which need to be recognized for data-base indexing, section 4.4.4.5) are just the symbols.

```scheme
(define (var? exp)
	      (tagged-list? exp '?))

	      (define (constant-symbol? exp) (symbol? exp))
```

Unique variables are constructed during rule application (in section 4.4.4.4) by means of the following procedures. The unique identifier for a rule application is a number, which is incremented each time a rule is applied.

```scheme
(define rule-counter 0)

	      (define (new-rule-application-id)
	      (set! rule-counter (+ 1 rule-counter))
	      rule-counter)

	      (define (make-new-variable var rule-application-id)
	      (cons '? (cons rule-application-id (cdr var))))
```

When `query-driver-loop` instantiates the query to print the answer, it converts any unbound pattern variables back to the right form for printing, using

```scheme
(define (contract-question-mark variable)
  (string->symbol
   (string-append "?" 
     (if (number? (cadr variable))
         (string-append (symbol->string (caddr variable))
                                     "-"
                                     (number->string (cadr variable)))
         (symbol->string (cadr variable))))))
```

#### Frames and Bindings:tp-ref:{href="!sicp-index-d8ccbda11d74de6f" silent id="index-occ-2934" data-index-range="start"}:tp-ref:{href="!sicp-index-5ca806b20c968aef" silent id="index-occ-2935"} {#4.4.4.8-frames-and-bindings}

Frames are represented as lists of bindings, which are variable-value pairs::tp-ref:{href="!sicp-index-0cead485b315ca12" silent id="index-occ-2936"}:tp-ref:{href="!sicp-index-6f20f322e2f4fc5a" silent id="index-occ-2937"}:tp-ref:{href="!sicp-index-bba21400a6ce00a0" silent id="index-occ-2938"}:tp-ref:{href="!sicp-index-9b3c5bfed48a9f6c" silent id="index-occ-2939"}:tp-ref:{href="!sicp-index-8802c3b59c9341a5" silent id="index-occ-2940"}



:tp-ref:{href="!sicp-index-d8ccbda11d74de6f" silent id="index-occ-2941" data-index-range="end"}

```scheme
(define (make-binding variable value)
  (cons variable value))

(define (binding-variable binding)
  (car binding))

(define (binding-value binding)
  (cdr binding))

(define (binding-in-frame variable frame)
  (assoc variable frame))

(define (extend variable value frame)
  (cons (make-binding variable value) frame))
```


:strong:` `{id="sicp-exercise-4-72" data-sicp-exercise data-numbering="exercise"} Louis Reasoner wonders why the `simple-query` and `disjoin`procedures (section 4.4.4.2) are implemented using explicit `delay` operations, rather than being defined as follows::tp-ref:{href="!sicp-index-7d09eaf3631d4759" silent id="index-occ-2942"}:tp-ref:{href="!sicp-index-db33f30355c741f4" silent id="index-occ-2943"}

```scheme
(define (simple-query query-pattern frame-stream)
  (stream-flatmap
   (lambda (frame)
     (stream-append (find-assertions query-pattern frame)
                    (apply-rules query-pattern frame)))
   frame-stream))

(define (disjoin disjuncts frame-stream)
  (if (empty-disjunction? disjuncts)
      the-empty-stream
      (interleave
       (qeval (first-disjunct disjuncts) frame-stream)
       (disjoin (rest-disjuncts disjuncts) frame-stream))))
```

Can you give examples of queries where these simpler definitions would lead to undesirable behavior?



:strong:` `{id="sicp-exercise-4-73" data-sicp-exercise data-numbering="exercise"} Why do `disjoin` and `stream-flatmap` interleave the streams rather than simply append them? Give examples that illustrate why interleaving works better. (Hint: Why did we use `interleave` in section 3.5.3?)



:strong:` `{id="sicp-exercise-4-74" data-sicp-exercise data-numbering="exercise"} Why does `flatten-stream` use `delay` explicitly? What would be wrong with defining it as follows:

```scheme
(define (flatten-stream stream)
  (if (stream-null? stream)
      the-empty-stream
      (interleave
       (stream-car stream)
       (flatten-stream (stream-cdr stream)))))
```


::: tp-scheme-playground-question {id="sicp-exercise-4-75" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-75.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-76" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-76.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-77" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-77.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-78" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-78.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-79" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-79.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-80" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-80.md"}
:::



::::: tp-note {ref="4-79" number="79" id="note-4-79"}
In general, unifying `?y` with an expression involving `?y` would require our being able to find a:tp-ref:{href="!sicp-index-665610cdec6c57e1" silent id="index-occ-2903"}  fixed point of the equation `?y`:latexmath:`= \textit{expression involving}``?y`.  It is sometimes possible to syntactically form an expression that appears to be the solution. For example, `?y`:latexmath:`=``(f ?y)` seems to have the fixed point `(f (f (f `…`)))`,  which we can produce by beginning with the expression `(f ?y)` and repeatedly substituting `(f ?y)` for `?y`. Unfortunately, not every such equation has a meaningful fixed point. The issues that arise here are similar to the issues of manipulating:tp-ref:{href="!sicp-index-97d5eac690adc8a1" silent id="index-occ-2904"}  infinite series in mathematics. For example, we know that 2 is the solution to the equation :latexmath:`y = 1 + y/2`. Beginning with the expression :latexmath:`1 + y/2` and repeatedly substituting :latexmath:`1 + y/2` for :latexmath:`y` gives 



```latexmath
2 \ = \ y \ = \ 1 + y/2 \ = \ 1 + (1+y/2)/2 \ = \ 1 + 1/2 + y/4 \ = \ \cdots,
```



 which leads to 



```latexmath
2 \ = \  1 + 1/2 + 1/4 + 1/8 +\cdots.
```



 However, if we try the same manipulation beginning with the observation that :latexmath:`-1` is the solution to the equation :latexmath:`y \ = \ 1 + 2y`, we obtain 



```latexmath
-1 \ = \  y \ = \  1 + 2y \ = \  1 + 2(1 + 2y) \ = \  1 + 2 + 4y \ = \  \cdots,
```



 which leads to 



```latexmath
-1 \ = \  1 + 2 + 4 + 8 +\cdots.
```



 Although the formal manipulations used in deriving these two equations are identical, the first result is a valid assertion about infinite series but the second is not. Similarly, for our unification results, reasoning with an arbitrary syntactically constructed expression may lead to errors.
:::::

::::: tp-note {ref="4-80" number="80" id="note-4-80"}
Most Lisp systems give the user the ability to modify the ordinary `read` procedure to perform such transformations by defining:tp-ref:{href="!sicp-index-4ce37513c2efaa70" silent id="index-occ-2928"}:tp-ref:{href="!sicp-index-6b8721c8cb69eeca" silent id="index-occ-2929"}:tp-ref:{href="!sicp-index-5ece01592187503e" silent id="index-occ-2930"}:tp-ref:{href="!sicp-index-ea148e36eb881bd0" silent id="index-occ-2931"} *reader macro characters*. Quoted expressions are already handled in this way: The reader automatically translates `'expression` into `(quote expression)` before the evaluator sees it. We could arrange for `?expression` to be transformed into `(? expression)` in the same way; however, for the sake of clarity we have included the transformation procedure here explicitly.:tp-ref:{href="!sicp-index-4ada22517c462f3e" silent id="index-occ-2932"} 



`Expand-question-mark` and `contract-question-mark` use several procedures with `string` in their names. These are Scheme primitives.
:::::



::: tp-index {ref="sicp-index-83a1463450c94a0c" title="logic programming" sort-key="logic programming" see-also='[{"ref":"sicp-index-2930586f326179e4","label":"query interpreter"},{"ref":"sicp-index-a66e04877f41d284","label":"query language"}]'}
:::

::: tp-index {ref="sicp-index-84dc6644fc01365e" title="declarative vs. imperative knowledge" sort-key="declarative vs. imperative knowledge"}
:::

::: tp-index {ref="sicp-index-c58facca42cda62a" title="imperative vs. declarative knowledge" sort-key="imperative vs. declarative knowledge"}
:::

::: tp-index {ref="sicp-index-edb2556101062de6" title="computer science vs." sort-key="computer science vs." parent="sicp-index-ecdf6bed97b19a2f"}
:::

::: tp-index {ref="sicp-index-ecdf6bed97b19a2f" title="mathematics" sort-key="mathematics"}
:::

::: tp-index {ref="sicp-index-c87ebc0c63fbd158" title="mathematics vs." sort-key="mathematics vs." parent="sicp-index-41810f9932183807"}
:::

::: tp-index {ref="sicp-index-41810f9932183807" title="computer science" sort-key="computer science"}
:::

::: tp-index {ref="sicp-index-f191130bada1bb9a" title="relations, computing in terms of" sort-key="relations, computing in terms of"}
:::

::: tp-index {ref="sicp-index-efcdca6fd47d7881" title="history of" sort-key="history of" parent="sicp-index-83a1463450c94a0c"}
:::

::: tp-index {ref="sicp-index-f40f1aa7a7dc9779" title="theorem proving (automatic)" sort-key="theorem proving (automatic)"}
:::

::: tp-index {ref="sicp-index-a895bc6d1cd0852f" title="discovery of algorithm" sort-key="discovery of algorithm" parent="sicp-index-26123842df664652"}
:::

::: tp-index {ref="sicp-index-26123842df664652" title="unification" sort-key="unification"}
:::

::: tp-index {ref="sicp-index-2462a4fb6f03578d" title="resolution principle" sort-key="resolution principle"}
:::

::: tp-index {ref="sicp-index-ad0ed82f73276cd6" title="Green, Cordell" sort-key="Green, Cordell"}
:::

::: tp-index {ref="sicp-index-b4dc329c5a6cb578" title="Raphael, Bertram" sort-key="Raphael, Bertram"}
:::

::: tp-index {ref="sicp-index-2145e9518377869b" title="Hewitt, Carl Eddie" sort-key="Hewitt, Carl Eddie"}
:::

::: tp-index {ref="sicp-index-da40b8941fa16960" title="Colmerauer, Alain" sort-key="Colmerauer, Alain"}
:::

::: tp-index {ref="sicp-index-6c117a239f138992" title="Prolog" sort-key="Prolog"}
:::

::: tp-index {ref="sicp-index-cb29a69ef0be66e4" title="Kowalski, Robert" sort-key="Kowalski, Robert"}
:::

::: tp-index {ref="sicp-index-948f547b3b805577" title="resolution, Horn-clause" sort-key="resolution, Horn clause"}
:::

::: tp-index {ref="sicp-index-06c4b13dedba7138" title="University of Marseille" sort-key="University of Marseille"}
:::

::: tp-index {ref="sicp-index-d16d789969d04543" title="University of Edinburgh" sort-key="University of Edinburgh"}
:::

::: tp-index {ref="sicp-index-24843607822ab72d" title="MIT" sort-key="MIT"}
:::

::: tp-index {ref="sicp-index-93bcf564c2804f89" title="Robinson, J. A." sort-key="Robinson, J. A."}
:::

::: tp-index {ref="sicp-index-031433a3c91a1812" title="logic programming and" sort-key="logic programming and" parent="sicp-index-84dc6644fc01365e"}
:::

::: tp-index {ref="sicp-index-d72ae69282396702" title="logic programming and" sort-key="logic programming and" parent="sicp-index-c58facca42cda62a"}
:::

::: tp-index {ref="sicp-index-dced53bb549ceafb" title="what is (rules) vs. how to (procedure)" sort-key="what" parent="sicp-index-bb4736ae3e84d59e"}
:::

::: tp-index {ref="sicp-index-bb4736ae3e84d59e" title="append" sort-key="append"}
:::

::: tp-index {ref="sicp-index-0b40c1c84a8d0b10" title="logic programming languages" sort-key="logic programming languages" parent="sicp-index-83a1463450c94a0c"}
:::

::: tp-index {ref="sicp-index-baf4acc7d32f1898" title="logic" sort-key="logic" parent="sicp-index-414540259de3151b"}
:::

::: tp-index {ref="sicp-index-414540259de3151b" title="programming language" sort-key="programming language"}
:::

::: tp-index {ref="sicp-index-2684a0407d993546" title="in Japan" sort-key="in Japan" parent="sicp-index-83a1463450c94a0c"}
:::

::: tp-index {ref="sicp-index-32ef5998fe97f9e1" title="computers for" sort-key="computers for" parent="sicp-index-83a1463450c94a0c"}
:::

::: tp-index {ref="sicp-index-d0a15e26880dd548" title="Feigenbaum, Edward" sort-key="Feigenbaum, Edward"}
:::

::: tp-index {ref="sicp-index-04f2970af45ad2b0" title="Shrobe, Howard E." sort-key="Shrobe, Howard E."}
:::

::: tp-index {ref="sicp-index-a66e04877f41d284" title="query language" sort-key="query language"}
:::

::: tp-index {ref="sicp-index-505ff151e09e4abb" title="query" sort-key="query" see-also='[{"ref":"sicp-index-ea7b130f068509b2","label":"compound query"},{"ref":"sicp-index-bbad33fa3ea4290b","label":"simple query"}]'}
:::

::: tp-index {ref="sicp-index-2930586f326179e4" title="query interpreter" sort-key="query interpreter"}
:::

::: tp-index {ref="sicp-index-2b7d8cd8372559f1" title="logic programming and" sort-key="logic programming and" parent="sicp-index-7a876ccf238c295c"}
:::

::: tp-index {ref="sicp-index-7a876ccf238c295c" title="data base" sort-key="data base"}
:::

::: tp-index {ref="sicp-index-35a0f221df9ffb53" title="Gargle" sort-key="Gargle"}
:::

::: tp-index {ref="sicp-index-e1d99313282dee17" title="data base" sort-key="data base" parent="sicp-index-a66e04877f41d284"}
:::

::: tp-index {ref="sicp-index-85015bf783887ebc" title="Gargle personnel" sort-key="Gargle personnel" parent="sicp-index-7a876ccf238c295c"}
:::

::: tp-index {ref="sicp-index-0505777384dceec6" title="assertion" sort-key="assertion"}
:::

::: tp-index {ref="sicp-index-b8f67e21df937d8d" title="secretary, importance of" sort-key="secretary, importance of"}
:::

::: tp-index {ref="sicp-index-bbad33fa3ea4290b" title="simple query" sort-key="simple query"}
:::

::: tp-index {ref="sicp-index-ebbee8ee5a4eb30d" title="pattern" sort-key="pattern"}
:::

::: tp-index {ref="sicp-index-f40208a0afe8f016" title="pattern variable" sort-key="pattern variable"}
:::

::: tp-index {ref="sicp-index-75286aa3bea2c5c2" title="in query pattern" sort-key="query" parent="sicp-index-ce0040c07c2574a4"}
:::

::: tp-index {ref="sicp-index-ce0040c07c2574a4" title="dotted-tail notation" sort-key="dotted tail notation"}
:::

::: tp-index {ref="sicp-index-e307c30a88037bd6" title="satisfy a pattern (simple query)" sort-key="satisfy a pattern (simple query)"}
:::

::: tp-index {ref="sicp-index-1b49a561e5a4bcfa" title="instantiate a pattern" sort-key="instantiate a pattern"}
:::

::: tp-index {ref="sicp-index-ea7b130f068509b2" title="compound query" sort-key="compound query"}
:::

::: tp-index {ref="sicp-index-5a3a851cbe4d6b6b" title="and (query language)" sort-key="and"}
:::

::: tp-index {ref="sicp-index-edd1110e147c9a4a" title="satisfy a compound query" sort-key="satisfy a compound query"}
:::

::: tp-index {ref="sicp-index-3e4d32ce32753dbb" title="or (query language)" sort-key="or"}
:::

::: tp-index {ref="sicp-index-407bbcd42dc73168" title="not (query language)" sort-key="not"}
:::

::: tp-index {ref="sicp-index-7dbbd625b8b038f1" title="lisp-value (query language)" sort-key="lisp-value"}
:::

::: tp-index {ref="sicp-index-0bd18e2212140abf" title="equality testing in" sort-key="equality testing in" parent="sicp-index-a66e04877f41d284"}
:::

::: tp-index {ref="sicp-index-a1b9c9cc5e182ce8" title="rule (query language)" sort-key="rule (query language)"}
:::

::: tp-index {ref="sicp-index-055582e469dc513b" title="abstraction in" sort-key="abstraction in" parent="sicp-index-a66e04877f41d284"}
:::

::: tp-index {ref="sicp-index-14e49020aaf0de16" title="lives_near (rule)" sort-key="lives near"}
:::

::: tp-index {ref="sicp-index-d0ec96b630919c32" title="same (rule)" sort-key="same"}
:::

::: tp-index {ref="sicp-index-06c34e3648a7859c" title="wheel (rule)" sort-key="wheel"}
:::

::: tp-index {ref="sicp-index-64e92491b95b4eb1" title="without body" sort-key="without body" parent="sicp-index-a1b9c9cc5e182ce8"}
:::

::: tp-index {ref="sicp-index-94c98892d749cd93" title="implicit" sort-key="implicit" parent="sicp-index-0505777384dceec6"}
:::

::: tp-index {ref="sicp-index-6b0e276e436fc747" title="in rules" sort-key="rules" parent="sicp-index-f93dd6866133454d"}
:::

::: tp-index {ref="sicp-index-f93dd6866133454d" title="recursion" sort-key="recursion"}
:::

::: tp-index {ref="sicp-index-d9072a7e44282d40" title="outranked_by (rule)" sort-key="outranked by"}
:::

::: tp-index {ref="sicp-index-662647261bbf5824" title="logical deductions" sort-key="logical deductions" parent="sicp-index-a66e04877f41d284"}
:::

::: tp-index {ref="sicp-index-d49c6343d2ffa849" title="append_to_form (rules)" sort-key="append to form"}
:::

::: tp-index {ref="sicp-index-02151417696c7f5d" title="in query-language rule" sort-key="query" parent="sicp-index-ce0040c07c2574a4"}
:::

::: tp-index {ref="sicp-index-e163687de22a2ed2" title="next_to_in (rules)" sort-key="next to in"}
:::

::: tp-index {ref="sicp-index-4cd48d1c1a592b5a" title="rules" sort-key="rules" parent="sicp-index-bd0063589815069c"}
:::

::: tp-index {ref="sicp-index-bd0063589815069c" title="last_pair" sort-key="last pair"}
:::

::: tp-index {ref="sicp-index-ef51432249b44155" title="Ada" sort-key="Ada"}
:::

::: tp-index {ref="sicp-index-fd64731c387d7e22" title="Genesis" sort-key="Genesis"}
:::

::: tp-index {ref="sicp-index-44bef354258bbb04" title="overview" sort-key="overview" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-d24888beb3683379" title="pattern matching" sort-key="pattern matching" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-64271c1cd19b4460" title="pattern matching" sort-key="pattern matching"}
:::

::: tp-index {ref="sicp-index-d8ccbda11d74de6f" title="frame" sort-key="frame" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-6c749fcfe7fc314f" title="frame (query interpreter)" sort-key="frame (query interpreter)" see-also='[{"ref":"sicp-index-64271c1cd19b4460","label":"pattern matching"},{"ref":"sicp-index-26123842df664652","label":"unification"}]'}
:::

::: tp-index {ref="sicp-index-00476cced73d0af6" title="processing" sort-key="processing" parent="sicp-index-bbad33fa3ea4290b"}
:::

::: tp-index {ref="sicp-index-588a44226e2528b3" title="streams of frames" sort-key="streams of frames" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-34e68f4ab3782c07" title="used in query interpreter" sort-key="used in query interpreter" parent="sicp-index-8f3315739ff12574"}
:::

::: tp-index {ref="sicp-index-8f3315739ff12574" title="stream(s)" sort-key="stream(s)"}
:::

::: tp-index {ref="sicp-index-7239d794af7896b7" title="of data-base access" sort-key="data" parent="sicp-index-2815eedcf11e2237"}
:::

::: tp-index {ref="sicp-index-2815eedcf11e2237" title="efficiency" sort-key="efficiency" see-also='[{"ref":"sicp-index-5cd78eed86fb1159","label":"order of growth"}]'}
:::

::: tp-index {ref="sicp-index-8e0dcf14ea1e1d9d" title="indexing" sort-key="indexing" parent="sicp-index-7a876ccf238c295c"}
:::

::: tp-index {ref="sicp-index-e837a5806e7880ac" title="indexing a data base" sort-key="indexing a data base"}
:::

::: tp-index {ref="sicp-index-dd1073c04eeb6892" title="processing" sort-key="processing" parent="sicp-index-ea7b130f068509b2"}
:::

::: tp-index {ref="sicp-index-e1431125da42ee69" title="evaluation of" sort-key="evaluation of" parent="sicp-index-5a3a851cbe4d6b6b"}
:::

::: tp-index {ref="sicp-index-024e2a4a7b22efbe" title="evaluation of" sort-key="evaluation of" parent="sicp-index-3e4d32ce32753dbb"}
:::

::: tp-index {ref="sicp-index-36c12abe9148505f" title="of query processing" sort-key="query" parent="sicp-index-2815eedcf11e2237"}
:::

::: tp-index {ref="sicp-index-93ea628096dbcd7e" title="evaluation of" sort-key="evaluation of" parent="sicp-index-407bbcd42dc73168"}
:::

::: tp-index {ref="sicp-index-7a08f98abbc7e8ec" title="evaluation of" sort-key="evaluation of" parent="sicp-index-6c363a984bdc41d1"}
:::

::: tp-index {ref="sicp-index-6c363a984bdc41d1" title="javascript_predicate (query language)" sort-key="javascript predicate"}
:::

::: tp-index {ref="sicp-index-8ebd14dde88aaa7c" title="unification" sort-key="unification" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-948997786fc3b224" title="unification vs." sort-key="unification vs." parent="sicp-index-64271c1cd19b4460"}
:::

::: tp-index {ref="sicp-index-d8ff0aa663be7596" title="pattern matching vs." sort-key="pattern matching vs." parent="sicp-index-26123842df664652"}
:::

::: tp-index {ref="sicp-index-7e9764ba06718a9e" title="applying" sort-key="applying" parent="sicp-index-a1b9c9cc5e182ce8"}
:::

::: tp-index {ref="sicp-index-a995f9b54991bfe1" title="Lisp interpreter vs." sort-key="Lisp interpreter vs." parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-8860dd506cf78168" title="query evaluator" sort-key="query evaluator" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-21306702ede99227" title="evaluate_query" sort-key="evaluate query"}
:::

::: tp-index {ref="sicp-index-0b6cbd2c14261652" title="in query interpreter" sort-key="query" parent="sicp-index-c290f7d49c1903d6"}
:::

::: tp-index {ref="sicp-index-c290f7d49c1903d6" title="driver loop" sort-key="driver loop"}
:::

::: tp-index {ref="sicp-index-f3a583bb7196be96" title="driver loop" sort-key="driver loop" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-7aa198b632f4bd40" title="assert (query interpreter)" sort-key="assert"}
:::

::: tp-index {ref="sicp-index-1b3e9d87affe5246" title="adding rule or assertion" sort-key="adding rule or assertion" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-4a8c7f0ef87b3261" title="mathematical logic vs." sort-key="mathematical logic vs." parent="sicp-index-a66e04877f41d284"}
:::

::: tp-index {ref="sicp-index-ef4db7f3bdcd9016" title="mathematical logic vs." sort-key="mathematical logic vs." parent="sicp-index-83a1463450c94a0c"}
:::

::: tp-index {ref="sicp-index-e27c2b80cec9b2f5" title="inference, method of" sort-key="inference, method of"}
:::

::: tp-index {ref="sicp-index-0a364db34745abc1" title="modus ponens" sort-key="modus"}
:::

::: tp-index {ref="sicp-index-c93b1991da01d4ae" title="control structure" sort-key="control structure"}
:::

::: tp-index {ref="sicp-index-bab6e936b6735329" title="bureaucracy" sort-key="bureaucracy"}
:::

::: tp-index {ref="sicp-index-d2d3b59cc6883470" title="infinite loops" sort-key="infinite loops" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-5b0f557063b80028" title="Mouse, Minnie and Mickey" sort-key="Mouse, Minnie and Mickey"}
:::

::: tp-index {ref="sicp-index-aa593785248d4d7c" title="de Kleer, Johan" sort-key="de Kleer, Johan"}
:::

::: tp-index {ref="sicp-index-34f2d4dceffaa712" title="problems with not and javascript_predicate" sort-key="problems with not and javascript_predicate" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-2bd225815c9d0073" title="closed world assumption" sort-key="closed world assumption"}
:::

::: tp-index {ref="sicp-index-525c743ace21629c" title="negation as failure" sort-key="negation as failure"}
:::

::: tp-index {ref="sicp-index-d2d30f3442e7e6cd" title="Clark, Keith L." sort-key="Clark, Keith L."}
:::

::: tp-index {ref="sicp-index-5d4668c4222ca1eb" title="extensions to" sort-key="extensions to" parent="sicp-index-a66e04877f41d284"}
:::

::: tp-index {ref="sicp-index-ef6b98b094bd24e5" title="improvements to" sort-key="improvements to" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-e0354754fd401ad1" title="rules" sort-key="rules" parent="sicp-index-3fdc43d137745a9d"}
:::

::: tp-index {ref="sicp-index-3fdc43d137745a9d" title="reverse" sort-key="reverse"}
:::

::: tp-index {ref="sicp-index-2e73977a08bc1451" title="query interpreter" sort-key="query interpreter" parent="sicp-index-e088af5cbafcb6bc"}
:::

::: tp-index {ref="sicp-index-e088af5cbafcb6bc" title="prompts" sort-key="prompts"}
:::

::: tp-index {ref="sicp-index-afce1a254e94300a" title="query_driver_loop" sort-key="query driver loop"}
:::

::: tp-index {ref="sicp-index-aa934e509e3b2846" title="in query interpreter" sort-key="in query interpreter" parent="sicp-index-8d0ffe13077dd2d8"}
:::

::: tp-index {ref="sicp-index-8d0ffe13077dd2d8" title="abstract syntax" sort-key="abstract syntax"}
:::

::: tp-index {ref="sicp-index-1e60c37b0893f6cf" title="representation of" sort-key="representation of" parent="sicp-index-f40208a0afe8f016"}
:::

::: tp-index {ref="sicp-index-d08b4f3d20d4c36c" title="pattern-variable representation" sort-key="pattern variable representation" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-1530de609239e2d5" title="instantiation" sort-key="instantiation" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-5236264f4cfbc9d5" title="in query interpreter" sort-key="in query interpreter" parent="sicp-index-9f456fff09104e1e"}
:::

::: tp-index {ref="sicp-index-9f456fff09104e1e" title="data-directed programming" sort-key="data directed programming"}
:::

::: tp-index {ref="sicp-index-ad99ce10e46f633b" title="simple_query" sort-key="simple query"}
:::

::: tp-index {ref="sicp-index-764a1bde3d785270" title="conjoin" sort-key="conjoin"}
:::

::: tp-index {ref="sicp-index-3f212390fa87a893" title="disjoin" sort-key="disjoin"}
:::

::: tp-index {ref="sicp-index-55acd17612024f0e" title="negate" sort-key="negate"}
:::

::: tp-index {ref="sicp-index-f7b254d01e97958d" title="evaluation of" sort-key="evaluation of" parent="sicp-index-7dbbd625b8b038f1"}
:::

::: tp-index {ref="sicp-index-4bb43e7c9bffc058" title="javascript_predicate (query interpreter)" sort-key="javascript predicate"}
:::

::: tp-index {ref="sicp-index-8692df5b4db19343" title="used in query interpreter" sort-key="used in query interpreter" parent="sicp-index-bfe306e7fd4aca50"}
:::

::: tp-index {ref="sicp-index-bfe306e7fd4aca50" title="eval" sort-key="eval"}
:::

::: tp-index {ref="sicp-index-dd5ec1006866e834" title="always_true" sort-key="always true"}
:::

::: tp-index {ref="sicp-index-f39c45383b32f1f6" title="implementation" sort-key="implementation" parent="sicp-index-64271c1cd19b4460"}
:::

::: tp-index {ref="sicp-index-c48e01b2cfdc5aab" title="find_assertions" sort-key="find assertions"}
:::

::: tp-index {ref="sicp-index-15f9f45d6a86a145" title="check_an_assertion" sort-key="check an assertion"}
:::

::: tp-index {ref="sicp-index-65826f28c2d399ca" title="pattern_match" sort-key="pattern match"}
:::

::: tp-index {ref="sicp-index-c1e6a1e560c6a922" title="extend_if_consistent" sort-key="extend if consistent"}
:::

::: tp-index {ref="sicp-index-dc4a607dea689580" title="dotted-tail notation handling by" sort-key="dotted tail notation handling by" parent="sicp-index-8a2d0b87e8c712cc"}
:::

::: tp-index {ref="sicp-index-8a2d0b87e8c712cc" title="read" sort-key="read"}
:::

::: tp-index {ref="sicp-index-5bdcd624c830b0b4" title="read and" sort-key="read" parent="sicp-index-ce0040c07c2574a4"}
:::

::: tp-index {ref="sicp-index-2574e14f5b7994f6" title="apply_rules" sort-key="apply rules"}
:::

::: tp-index {ref="sicp-index-259daf8fc1c1352b" title="apply_a_rule" sort-key="apply a rule"}
:::

::: tp-index {ref="sicp-index-d8207f29bb775924" title="rename_variables_in" sort-key="rename variables in"}
:::

::: tp-index {ref="sicp-index-e806ab1deb973625" title="implementation" sort-key="implementation" parent="sicp-index-26123842df664652"}
:::

::: tp-index {ref="sicp-index-909ee24cdf0cd022" title="unify_match" sort-key="unify match"}
:::

::: tp-index {ref="sicp-index-665610cdec6c57e1" title="unification and" sort-key="unification and" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-f25635b64e7920e6" title="fixed point" sort-key="fixed point"}
:::

::: tp-index {ref="sicp-index-97d5eac690adc8a1" title="infinite series" sort-key="infinite series"}
:::

::: tp-index {ref="sicp-index-b37b5f98412aa79d" title="extend_if_possible" sort-key="extend if possible"}
:::

::: tp-index {ref="sicp-index-13229b1833f020da" title="depends_on" sort-key="depends on"}
:::

::: tp-index {ref="sicp-index-920fc59f84ff9f42" title="data base" sort-key="data base" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-c82aafbd3b1a86c3" title="fetch_assertions" sort-key="fetch assertions"}
:::

::: tp-index {ref="sicp-index-6d0b84081c36d398" title="fetch_rules" sort-key="fetch rules"}
:::

::: tp-index {ref="sicp-index-456f5462a6938027" title="add_rule_or_assertion" sort-key="add rule or assertion"}
:::

::: tp-index {ref="sicp-index-f5f639c4cb0d8027" title="add_assertion" sort-key="add assertion"}
:::

::: tp-index {ref="sicp-index-c0fafe13d57e356d" title="stream operations" sort-key="stream operations" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-9131e6d73c255d91" title="stream_append_delayed" sort-key="stream append delayed"}
:::

::: tp-index {ref="sicp-index-8e1b54c7cfd5c6cc" title="interleave_delayed" sort-key="interleave delayed"}
:::

::: tp-index {ref="sicp-index-f24fe22d89aed803" title="stream_flatmap" sort-key="stream flatmap"}
:::

::: tp-index {ref="sicp-index-d136668d4e2889ee" title="flatten_stream" sort-key="flatten stream"}
:::

::: tp-index {ref="sicp-index-32c2094af60c29ed" title="singleton_stream" sort-key="singleton stream"}
:::

::: tp-index {ref="sicp-index-0aeb1a8eaed4cfeb" title="syntax of query language" sort-key="syntax of query language" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-cbeb73ec19586a3e" title="query-language-specific representation" sort-key="query language specific representation"}
:::

::: tp-index {ref="sicp-index-4ce37513c2efaa70" title="reader macro character" sort-key="reader macro character"}
:::

::: tp-index {ref="sicp-index-6b8721c8cb69eeca" title="macro characters" sort-key="macro characters" parent="sicp-index-8a2d0b87e8c712cc"}
:::

::: tp-index {ref="sicp-index-5ece01592187503e" title="read and" sort-key="read" parent="sicp-index-40780c83d021ff5d"}
:::

::: tp-index {ref="sicp-index-40780c83d021ff5d" title="' (single quote)" sort-key="'"}
:::

::: tp-index {ref="sicp-index-ea148e36eb881bd0" title="read and" sort-key="read" parent="sicp-index-5c34694efb134bae"}
:::

::: tp-index {ref="sicp-index-5c34694efb134bae" title="quote" sort-key="quote"}
:::

::: tp-index {ref="sicp-index-4ada22517c462f3e" title="primitive procedures for" sort-key="primitive procedures for" parent="sicp-index-8fb74a008efda934"}
:::

::: tp-index {ref="sicp-index-8fb74a008efda934" title="character strings" sort-key="character strings"}
:::

::: tp-index {ref="sicp-index-07a39cb565149d06" title="map-over-symbols" sort-key="map-over-symbols"}
:::

::: tp-index {ref="sicp-index-5ca806b20c968aef" title="representation" sort-key="representation" parent="sicp-index-6c749fcfe7fc314f"}
:::

::: tp-index {ref="sicp-index-0cead485b315ca12" title="make_binding" sort-key="make binding"}
:::

::: tp-index {ref="sicp-index-6f20f322e2f4fc5a" title="binding_variable" sort-key="binding variable"}
:::

::: tp-index {ref="sicp-index-bba21400a6ce00a0" title="binding_value" sort-key="binding value"}
:::

::: tp-index {ref="sicp-index-9b3c5bfed48a9f6c" title="binding_in_frame" sort-key="binding in frame"}
:::

::: tp-index {ref="sicp-index-8802c3b59c9341a5" title="extend" sort-key="extend"}
:::

::: tp-index {ref="sicp-index-7d09eaf3631d4759" title="without delayed expression" sort-key="without delayed expression" parent="sicp-index-ad99ce10e46f633b"}
:::

::: tp-index {ref="sicp-index-db33f30355c741f4" title="without delayed expression" sort-key="without delayed expression" parent="sicp-index-3f212390fa87a893"}
:::

::: tp-index {ref="sicp-index-287ad31db7c187ca" title="unique (query language)" sort-key="unique"}
:::

::: tp-index {ref="sicp-index-6d2ac89ca99bf67f" title="as nondeterministic program" sort-key="nondeterministic" parent="sicp-index-2930586f326179e4"}
:::

::: tp-index {ref="sicp-index-4b1f951aa29b12b9" title="renaming vs." sort-key="renaming vs." parent="sicp-index-79e277f7ff25d2fd"}
:::

::: tp-index {ref="sicp-index-79e277f7ff25d2fd" title="environment" sort-key="environment"}
:::

::: tp-index {ref="sicp-index-4d2765fce16c51d5" title="in query language" sort-key="query" parent="sicp-index-3ff8a7acf61a77f3"}
:::

::: tp-index {ref="sicp-index-3ff8a7acf61a77f3" title="block structure" sort-key="block structure"}
:::

::: tp-index {ref="sicp-index-f14ebcbde18083f6" title="in query interpreter" sort-key="query" parent="sicp-index-79e277f7ff25d2fd"}
:::

::: tp-index {ref="sicp-index-c71326d4c7d6bd07" title="environment structure in" sort-key="environment structure in" parent="sicp-index-2930586f326179e4"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="ROB65" label="Robinson 1965" id="bib-rob65"}
Robinson, J. A. 1965. A machine-oriented logic based on the resolution principle. *Journal of the ACM* 12(1):23.
:::

::: tp-biblio {ref="SICP-BIB-37" label="Green 1968" id="bib-sicp-bib-37"}
Green, Cordell, and Bertram Raphael. 1968. The use of theorem-proving techniques in question-answering systems. In *Proceedings of the ACM National Conference,* pp. 169–181.
:::

::: tp-biblio {ref="GRE69" label="Green 1969" id="bib-gre69"}
Green, Cordell. 1969. Application of theorem proving to problem solving. In *Proceedings of the International Joint Conference on Artificial Intelligence,* pp. 219–240.
:::

::: tp-biblio {ref="SICP-BIB-49" label="Hewitt 1969" id="bib-sicp-bib-49"}
Hewitt, Carl E. 1969. PLANNER: A language for proving theorems in robots. In *Proceedings of the International Joint Conference on Artificial Intelligence,* pp. 295–301.
:::

::: tp-biblio {ref="COL73" label="Colmerauer A. 1973" id="bib-col73"}
Colmerauer A., H. Kanoui, R. Pasero, and P. Roussel. 1973. Un système de communication homme-machine en français. Technical report, Groupe d'Intelligence Artificielle, Université d'Aix-Marseille II, Luminy.
:::

::: tp-biblio {ref="KOW73" label="Kowalski 1973" id="bib-kow73"}
Kowalski, Robert. 1973. Predicate logic as a programming language. Technical report 70, Department of Computational Logic, School of Artificial Intelligence, University of Edinburgh.
:::

::: tp-biblio {ref="KOW79" label="Kowalski 1979" id="bib-kow79"}
Kowalski, Robert. 1979. *Logic for Problem Solving.* New York: North-Holland.
:::

::: tp-biblio {ref="ROB83" label="Robinson 1983" id="bib-rob83"}
Robinson, J. A. 1983. Logic programming—Past, present, and future. *New Generation Computing* 1:107–124.
:::

::: tp-biblio {ref="FEI93" label="Feigenbaum 1993" id="bib-fei93"}
Feigenbaum, Edward, and Howard Shrobe. 1993. The Japanese National Fifth Generation Project: Introduction, survey, and evaluation. In *Future Generation Computer Systems,* vol. 9, pp. 105–117.
:::

::: tp-biblio {ref="DE77" label="de Kleer 1977" id="bib-de77"}
de Kleer, Johan, Jon Doyle, Guy Steele, and Gerald J. Sussman. 1977. AMORD: Explicit control of reasoning. In *Proceedings of the ACM Symposium on Artificial Intelligence and Programming Languages,* pp. 116–125.
:::

::: tp-biblio {ref="SICP-BIB-12" label="Clark 1978" id="bib-sicp-bib-12"}
Clark, Keith L. 1978. Negation as failure. In *Logic and Data Bases.* New York: Plenum Press, pp. 293–322.
:::

::: tp-listof {selector="tp-biblio"}
:::

<!-- tp-local-lists:start -->

## Figures on this page {.unnumbered}

<tp-listof selector='figure[data-sicp-figure]'></tp-listof>

## Examples on this page {.unnumbered}

<tp-listof selector='tp-scheme[id^="example-"]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
