---
exerciseNumbering:
  enabled: true
  start: 36
  prefix: "4."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [4, 3]
math: latexmath
---

## Variations on a Scheme: Nondeterministic Computing:tp-ref:{href="!sicp-index-289af5658c12fda6" silent id="index-occ-2574" data-index-range="start"} {#4.3-variations-on-a-scheme%3A-nondeterministic-computing}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 397](original/sicp.pdf#page=397)

In this section, we extend the Scheme evaluator to support a programming paradigm called *nondeterministic computing* by building into the evaluator a facility to support:tp-ref:{href="!sicp-index-634b37b0c37daefd" silent id="index-occ-2575"} automatic search. This is a much more profound change to the language than the introduction of lazy evaluation in section 4.2.

Nondeterministic computing, like stream processing, is useful for:tp-ref:{href="!sicp-index-f50c8d9f1c1d5fbd" silent id="index-occ-2576"} "generate and test" applications. Consider the task of starting with two lists of positive integers and finding a pair of integers—one from the first list and one from the second list—whose sum is prime. We saw how to handle this with finite sequence operations in section 2.2.3 and with infinite streams in section 3.5.3. Our approach was to generate the sequence of all possible pairs and filter these to select the pairs whose sum is prime. Whether we actually generate the entire sequence of pairs first as in chapter 2, or interleave the generating and filtering as in chapter 3, is immaterial to the essential image of how the computation is organized.

The nondeterministic approach evokes a different image. Imagine simply that we choose (in some way) a number from the first list and a number from the second list and require (using some mechanism) that their:tp-ref:{href="!sicp-index-7b3813fbe962992b" silent id="index-occ-2577"} sum be prime. This is expressed by the following procedure::tp-ref:{href="!sicp-index-cd018ffe4e86dd04" silent id="index-occ-2578"}

```scheme
(define (prime-sum-pair list1 list2)
  (let ((a (an-element-of list1))
        (b (an-element-of list2)))
    (require (prime? (+ a b)))
    (list a b)))
```

It might seem as if this procedure merely restates the problem, rather than specifying a way to solve it. Nevertheless, this is a legitimate nondeterministic program.:tp-ref:{href="^4-42"}

The key idea here is that expressions in a nondeterministic language can have more than one possible value. For instance, `an-element-of` might return any element of the given list. Our nondeterministic program evaluator will work by automatically choosing a possible value and keeping track of the choice. If a subsequent requirement is not met, the evaluator will try a different choice, and it will keep trying new choices until the evaluation succeeds, or until we run out of choices. Just as the lazy evaluator freed the programmer from the details of how values are delayed and forced, the nondeterministic program evaluator will free the programmer from the details of how choices are made.

It is instructive to contrast the different images of:tp-ref:{href="!sicp-index-f2d2e445e70d5b07" silent id="index-occ-2581"} time evoked by nondeterministic evaluation and stream processing. Stream processing uses lazy evaluation to decouple the time when the stream of possible answers is assembled from the time when the actual stream elements are produced. The evaluator supports the illusion that all the possible answers are laid out before us in a timeless sequence. With nondeterministic evaluation, an expression represents the exploration of a set of possible worlds, each determined by a set of choices. Some of the possible worlds lead to dead ends, while others have useful values. The nondeterministic program evaluator supports the illusion that time branches, and that our programs have different possible execution histories. When we reach a dead end, we can revisit a previous choice point and proceed along a different branch.

The nondeterministic program evaluator implemented below is called the `amb` evaluator because it is based on a new special form called `amb`. We can type the above definition of `prime-sum-pair` at the `amb` evaluator driver loop (along with definitions of `prime?`,`an-element-of`, and `require`) and run the procedure as follows:

```scheme
;;; Amb-Eval input:
```

::: tp-scheme {mode="simple" id="example-100" title="Example 100" filename="example-100.scm" src="examples/example-100.scm" query="(amb-run '(prime-sum-pair '(1 3 5 8) '(20 35 110)) #t)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Starting a new problem
;;; Amb-Eval value:
(3 20)
```

</details>

The value returned was obtained after the evaluator repeatedly chose elements from each of the lists, until a successful choice was made.

Section 4.3.1 introduces `amb` and explains how it supports nondeterminism through the evaluator's automatic search mechanism. Section 4.3.2 presents examples of nondeterministic programs, and section 4.3.3 gives the details of how to implement the `amb` evaluator by modifying the ordinary Scheme evaluator.

::::: tp-note {ref="4-42" number="42" id="note-4-42"}
We assume that we have previously defined a procedure`prime?` that tests whether numbers are prime. Even with `prime?` defined, the `prime-sum-pair`procedure may look suspiciously like the unhelpful "pseudo-Lisp" attempt to define the square-root function, which we described at the beginning of section 1.1.7. In fact, a square-root procedure along those lines can actually be formulated as a nondeterministic program. By incorporating a search mechanism into the evaluator, we are eroding the:tp-ref:{href="!sicp-index-41097f2656b72a2c" silent id="index-occ-2579"}:tp-ref:{href="!sicp-index-c65b15d8e2d64663" silent id="index-occ-2580"}  distinction between purely declarative descriptions and imperative specifications of how to compute answers. We'll go even farther in this direction in section 4.4.
:::::

### Amb and Search {#4.3.1-amb-and-search}

To extend Scheme to support nondeterminism, we introduce a new special form:tp-ref:{href="!sicp-index-d63fa277ca1c487b" silent id="index-occ-2582"} called `amb`.:tp-ref:{href="^4-43"} The expression `(amb `:latexmath:`e_1\ e_2\ldots e_n``)` returns the value of one of the :latexmath:`n` expressions :latexmath:`e_i`"ambiguously." For example, the expression

```scheme
(list (amb 1 2 3) (amb 'a 'b))
```

can have six possible values:

```scheme
(1 a) (1 b) (2 a) (2 b) (3 a) (3 b)
```

`Amb` with a single choice produces an ordinary (single) value.

`Amb` with no choices—the expression `(amb)`—is:tp-ref:{href="!sicp-index-2e2123d3c58f2835" silent id="index-occ-2584"} an expression with no acceptable values. Operationally, we can think of `(amb)` as an expression that when evaluated causes the computation to "fail": The computation aborts and no value is produced. Using this idea, we can express the requirement that a particular predicate expression `p` must be true as follows::tp-ref:{href="!sicp-index-2cb6e399bca4d969" silent id="index-occ-2585"}

```scheme
(define (require p)
  (if (not p) (amb)))
```

With `amb` and `require`, we can implement the `an-element-of` procedure used above::tp-ref:{href="!sicp-index-fe41d5b8c2ab2b11" silent id="index-occ-2586"}

```scheme
(define (an-element-of items)
  (require (not (null? items)))
  (amb (car items) (an-element-of (cdr items))))
```

`An-element-of` fails if the list is empty. Otherwise it ambiguously returns either the first element of the list or an element chosen from the rest of the list.

We can also express infinite ranges of choices. The following procedure potentially returns any integer greater than or equal to some given :latexmath:`n`::tp-ref:{href="!sicp-index-fb1cd232d00045a8" silent id="index-occ-2587"}

```scheme
(define (an-integer-starting-from n)
  (amb n (an-integer-starting-from (+ n 1))))
```

This is like the stream procedure `integers-starting-from` described in section 3.5.2, but with an important difference: The stream procedure returns an object that represents the sequence of all integers beginning with :latexmath:`n`, whereas the `amb`procedure returns a single integer.:tp-ref:{href="^4-44"}

Abstractly, we can imagine that evaluating an `amb` expression causes:tp-ref:{href="!sicp-index-f2d2e445e70d5b07" silent id="index-occ-2588"} time to split into branches, where the computation continues on each branch with one of the possible values of the expression. We say that `amb` represents a:tp-ref:{href="!sicp-index-052091dd7dfe20d2" silent id="index-occ-2589"} *nondeterministic choice point*. If we had a machine with a sufficient number of processors that could be dynamically allocated, we could implement the search in a straightforward way. Execution would proceed as in a sequential machine, until an `amb` expression is encountered. At this point, more processors would be allocated and initialized to continue all of the parallel executions implied by the choice. Each processor would proceed sequentially as if it were the only choice, until it either terminates by encountering a failure, or it further subdivides, or it finishes.:tp-ref:{href="^4-45"}

On the other hand, if we have a machine that can execute only one process (or a few concurrent processes), we must consider the alternatives:tp-ref:{href="!sicp-index-52e4e644ec35f491" silent id="index-occ-2591"} sequentially. One could imagine modifying an evaluator to pick at random a branch to follow whenever it encounters a choice point. Random choice, however, can easily lead to failing values. We might try running the evaluator over and over, making random choices and hoping to find a non-failing value, but it is better to:tp-ref:{href="!sicp-index-9f80e9253a9e77e1" silent id="index-occ-2592"}:tp-ref:{href="!sicp-index-29cc6c8df880aa27" silent id="index-occ-2593"} *systematically search* all possible execution paths. The `amb` evaluator that we will develop and work with in this section implements a systematic search as follows: When the evaluator encounters an application of `amb`, it initially selects the first alternative. This selection may itself lead to a further choice. The evaluator will always initially choose the first alternative at each choice point. If a choice results in a failure, then the evaluator:tp-ref:{href="!sicp-index-3c111504c30b27e8" silent id="index-occ-2594"} automagically:tp-ref:{href="^4-46"}:tp-ref:{href="!sicp-index-465a6e525be0c547" silent id="index-occ-2597"}*backtracks* to the most recent choice point and tries the next alternative. If it runs out of alternatives at any choice point, the evaluator will back up to the previous choice point and resume from there. This process leads to a search strategy known as:tp-ref:{href="!sicp-index-6a6e69ee0c07ee41" silent id="index-occ-2598"}:tp-ref:{href="!sicp-index-de048283b82e9fbf" silent id="index-occ-2599"} *depth-first search* or:tp-ref:{href="!sicp-index-e418c06cd79252c4" silent id="index-occ-2600"} *chronological backtracking*.:tp-ref:{href="^4-47"}

#### Driver loop {.unnumbered}

The:tp-ref:{href="!sicp-index-8a0599f590585d76" silent id="index-occ-2626"} driver loop for the `amb` evaluator has some unusual properties. It reads an expression and prints the value of the first non-failing execution, as in the `prime-sum-pair` example shown above. If we want to see the value of the next successful execution, we can ask the interpreter to backtrack and attempt to generate a second non-failing execution. This is signaled by typing the symbol:tp-ref:{href="!sicp-index-6751ee38ad138593" silent id="index-occ-2627"} `try-again`. If any expression except `try-again` is given, the interpreter will start a new problem, discarding the unexplored alternatives in the previous problem. Here is a sample interaction:

```scheme
;;; Amb-Eval input:
```

::: tp-scheme {mode="simple" id="example-101" title="Example 101" filename="example-101.scm" src="examples/example-101.scm" query="(amb-run '(prime-sum-pair '(1 3 5 8) '(20 35 110)) #t)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Starting a new problem
;;; Amb-Eval value:
(3 20)
```

</details>

```scheme
;;; Amb-Eval input:
```

::: tp-scheme {mode="simple" id="example-102" title="Example 102" filename="example-102.scm" src="examples/example-102.scm" query="(amb-next #f)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Amb-Eval value:
(3 110)
```

</details>

```scheme
;;; Amb-Eval input:
```

::: tp-scheme {mode="simple" id="example-103" title="Example 103" filename="example-103.scm" src="examples/example-103.scm" query="(begin (amb-next #f) (amb-next #t))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Amb-Eval value:
(8 35)

;;; Amb-Eval input:
;;; There are no more values of
(prime-sum-pair (quote (1 3 5 8)) (quote (20 35 110)))
```

</details>

```scheme
;;; Amb-Eval input:
```

::: tp-scheme {mode="simple" id="example-104" title="Example 104" filename="example-104.scm" src="examples/example-104.scm" query="(amb-run '(prime-sum-pair '(19 27 30) '(11 36 58)) #t)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Starting a new problem
;;; Amb-Eval value:
(30 11)
```

</details>

::: tp-scheme-playground-question {id="sicp-exercise-4-36" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-36.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-37" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-37.md"}
:::




:strong:` `{id="sicp-exercise-4-38" data-sicp-exercise data-numbering="exercise"} Ben Bitdiddle claims that the following method for generating:tp-ref:{href="!sicp-index-1dec7d66eaf200bf" silent id="index-occ-2632"}:tp-ref:{href="!sicp-index-690a67547ca38082" silent id="index-occ-2633"} Pythagorean triples is more efficient than the one in exercise 4.36. Is he correct? (Hint: Consider the number of possibilities that must be explored.)

```scheme
(define (a-pythagorean-triple-between low high)
  (let ((i (an-integer-between low high))
        (hsq (* high high)))
    (let ((j (an-integer-between i high)))
      (let ((ksq (+ (* i i) (* j j))))
        (require (>= hsq ksq))
        (let ((k (sqrt ksq)))
          (require (integer? k))
          (list i j k))))))
```


::::: tp-note {ref="4-43" number="43" id="note-4-43"}
The idea of `amb` for nondeterministic programming was first described in 1961 by:tp-ref:{href="!sicp-index-e281e606e2069346" silent id="index-occ-2583"}  John McCarthy (see :tp-ref:{href="@MCC67" label="McCarthy 1967"}).
:::::

::::: tp-note {ref="4-44" number="44" id="note-4-44"}
In actuality, the distinction between nondeterministically returning a single choice and returning all choices depends somewhat on our point of view. From the perspective of the code that uses the value, the nondeterministic choice returns a single value. From the perspective of the programmer designing the code, the nondeterministic choice potentially returns all possible values, and the computation branches so that each value is investigated separately.
:::::

::::: tp-note {ref="4-45" number="45" id="note-4-45"}
One might object that this is a hopelessly inefficient mechanism. It might require millions of processors to solve some easily stated problem this way, and most of the time most of those processors would be idle. This objection should be taken in the context of history. Memory used to be considered just such an expensive commodity.:tp-ref:{href="!sicp-index-039f4f6667a0caa6" silent id="index-occ-2590"}  In 1965 a megabyte of RAM cost about \$400,000. Now every personal computer has many gigabytes of RAM, and most of the time most of that RAM is unused. It is hard to underestimate the cost of mass-produced electronics.
:::::

::::: tp-note {ref="4-46" number="46" id="note-4-46"}
Automagically: "Automatically, but in a way which, for some reason (typically because it is too complicated, or too ugly, or perhaps even too trivial), the speaker doesn't feel like explaining.":tp-ref:{href="!sicp-index-351ac48a9bf3b1fa" silent id="index-occ-2595"} (:tp-ref:{href="@STE83" label="Steele 1983"},:tp-ref:{href="!sicp-index-6516a3b33670b0f4" silent id="index-occ-2596"} :tp-ref:{href="@RAY96" label="Raymond 1996"})
:::::

::::: tp-note {ref="4-47" number="47" id="note-4-47"}
The integration of:tp-ref:{href="!sicp-index-e0128ef214ef6f02" silent id="index-occ-2601"}  automatic search strategies into programming languages has had a long and checkered history. The first suggestions that nondeterministic algorithms might be elegantly encoded in a programming language with search and automatic backtracking came from:tp-ref:{href="!sicp-index-17cf8705646e6dce" silent id="index-occ-2602"}  Robert :tp-ref:{href="@SICP-BIB-28" label="Floyd (1967)"}.:tp-ref:{href="!sicp-index-2145e9518377869b" silent id="index-occ-2603"}  Carl :tp-ref:{href="@SICP-BIB-49" label="Hewitt (1969)"} invented a programming language called:tp-ref:{href="!sicp-index-9f960d90696bf546" silent id="index-occ-2604"}  Planner that explicitly supported automatic chronological backtracking, providing for a built-in depth-first search strategy.:tp-ref:{href="!sicp-index-98c603ba5521f171" silent id="index-occ-2605"}:tp-ref:{href="!sicp-index-faafcdf519dcdf0b" silent id="index-occ-2606"}:tp-ref:{href="!sicp-index-60ac45835ebc01b4" silent id="index-occ-2607"}  :tp-ref:{href="@SICP-BIB-100" label="Sussman, Winograd, and Charniak (1971)"} implemented a subset of this language, called:tp-ref:{href="!sicp-index-f552c0177ac3d4bc" silent id="index-occ-2608"}  MicroPlanner, which was used to support work in problem solving and robot planning. Similar ideas, arising from logic and theorem proving, led to the genesis in Edinburgh and Marseille of the elegant language:tp-ref:{href="!sicp-index-6c117a239f138992" silent id="index-occ-2609"}  Prolog (which we will discuss in section 4.4). After sufficient frustration with automatic search,:tp-ref:{href="!sicp-index-000d1ea536dc7d1f" silent id="index-occ-2610"}:tp-ref:{href="!sicp-index-98c603ba5521f171" silent id="index-occ-2611"}  :tp-ref:{href="@SICP-BIB-75" label="McDermott and Sussman (1972)"} developed a language called:tp-ref:{href="!sicp-index-a21f79fa90ff065b" silent id="index-occ-2612"}  Conniver, which included mechanisms for placing the search strategy under programmer control. This proved unwieldy, however, and:tp-ref:{href="!sicp-index-98c603ba5521f171" silent id="index-occ-2613"}:tp-ref:{href="!sicp-index-c1d9679e62e59022" silent id="index-occ-2614"}  :tp-ref:{href="@SUS75" label="Sussman and Stallman (1975)"} found a more tractable approach while investigating methods of symbolic analysis for electrical circuits. They developed a nonchronological backtracking scheme that was based on tracing out the logical dependencies connecting facts, a technique that has come to be known as:tp-ref:{href="!sicp-index-25837f4aae281725" silent id="index-occ-2615"} *dependency-directed backtracking*. Although their method was complex, it produced reasonably efficient programs because it did little redundant search.:tp-ref:{href="!sicp-index-5dc014e5b5bfeb1b" silent id="index-occ-2616"} :tp-ref:{href="@DOY79" label="Doyle (1979)"} and:tp-ref:{href="!sicp-index-6a19fcf847ac8954" silent id="index-occ-2617"}  McAllester (:tp-ref:{href="@MCA78" label="1978"}, :tp-ref:{href="@MCA80" label="1980"}) generalized and clarified the methods of Stallman and Sussman, developing a new paradigm for formulating search that is now called:tp-ref:{href="!sicp-index-65686a04a80d4d6e" silent id="index-occ-2618"} *truth maintenance*.  Modern problem-solving systems all  use some form of truth-maintenance system as a substrate. See:tp-ref:{href="!sicp-index-0534018910ea2655" silent id="index-occ-2619"}:tp-ref:{href="!sicp-index-aa593785248d4d7c" silent id="index-occ-2620"} :tp-ref:{href="@FOR93" label="Forbus and de Kleer 1993"} for a discussion of elegant ways to build truth-maintenance systems and applications using truth maintenance.:tp-ref:{href="!sicp-index-dff2c50126a67d15" silent id="index-occ-2621"}:tp-ref:{href="!sicp-index-6a19fcf847ac8954" silent id="index-occ-2622"}:tp-ref:{href="!sicp-index-6511147517faecc2" silent id="index-occ-2623"} :tp-ref:{href="@ZAB87" label="Zabih, McAllester, and Chapman 1987"} describes a:tp-ref:{href="!sicp-index-d6b90c5bf86f0633" silent id="index-occ-2624"}  nondeterministic extension to Scheme that is based on `amb`; it is similar to the interpreter described in this section, but more sophisticated, because it uses dependency-directed backtracking rather than chronological backtracking.:tp-ref:{href="!sicp-index-767bcaa4f9b2f095" silent id="index-occ-2625"} :tp-ref:{href="@WIN92" label="Winston 1992"} gives an introduction to both kinds of backtracking.
:::::

### Examples of Nondeterministic Programs {#4.3.2-examples-of-nondeterministic-programs}

Section 4.3.3 describes the implementation of the `amb` evaluator. First, however, we give some examples of how it can be used. The advantage of nondeterministic programming is that we can suppress the details of how search is carried out, thereby expressing our programs at a higher level of:tp-ref:{href="!sicp-index-980f0cfe2a9e61f9" silent id="index-occ-2634"} abstraction.

#### Logic Puzzles:tp-ref:{href="!sicp-index-55a168ac193750be" silent id="index-occ-2635" data-index-range="start"}:tp-ref:{href="!sicp-index-7cca785f87d96d99" silent id="index-occ-2636" data-index-range="start"}:tp-ref:{href="!sicp-index-75415d8e55fe2c01" silent id="index-occ-2637" data-index-range="start"} {.unnumbered}

The following puzzle (adapted from:tp-ref:{href="!sicp-index-9550d7606536ce12" silent id="index-occ-2638"} :tp-ref:{href="@DIN68" label="Dinesman 1968"}) is typical of a large class of simple logic puzzles:

> The software company:tp-ref:{href="!sicp-index-35a0f221df9ffb53" silent id="index-occ-2639"} Gargle is expanding, and Alyssa, Ben, Cy, Lem, and Louis are moving into a row of five private offices in a new building. Alyssa does not move into the last office. Ben does not move into the first office. Cy takes neither the first nor the last office. Lem moves into an office after Ben's. Louis's office is not next to Cy's. Cy's office is not next to Ben's. Who moves into which office?

We can determine who moves into which office in a straightforward way by enumerating all the possibilities and imposing the given restrictions::tp-ref:{href="^4-48"}:tp-ref:{href="!sicp-index-ed677c508f93533e" silent id="index-occ-2642"}

```scheme
(define (multiple-dwelling)
  (let ((baker (amb 1 2 3 4 5))
        (cooper (amb 1 2 3 4 5))
        (fletcher (amb 1 2 3 4 5))
        (miller (amb 1 2 3 4 5))
        (smith (amb 1 2 3 4 5)))
    (require
     (distinct? (list baker cooper fletcher miller smith)))
    (require (not (= baker 5)))
    (require (not (= cooper 1)))
    (require (not (= fletcher 5)))
    (require (not (= fletcher 1)))
    (require (> miller cooper))
    (require (not (= (abs (- smith fletcher)) 1)))
    (require (not (= (abs (- fletcher cooper)) 1)))
    (list (list 'baker baker)
          (list 'cooper cooper)
          (list 'fletcher fletcher)
          (list 'miller miller)
          (list 'smith smith))))
```

Evaluating the expression `(multiple-dwelling)` produces the result

```scheme
((baker 3) (cooper 2) (fletcher 4) (miller 5) (smith 1))
```

Although this simple procedure works, it is very slow. Exercises 4.40 and 4.41 discuss some possible improvements.

::: tp-scheme-playground-question {id="sicp-exercise-4-39" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-39.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-40" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-40.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-41" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-41.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-42" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-42.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-43" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-43.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-44" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-44.md"}
:::

:tp-ref:{href="!sicp-index-55a168ac193750be" silent id="index-occ-2646" data-index-range="end"}:tp-ref:{href="!sicp-index-7cca785f87d96d99" silent id="index-occ-2647" data-index-range="end"}:tp-ref:{href="!sicp-index-75415d8e55fe2c01" silent id="index-occ-2648" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-4-45" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-45.md"}
:::



#### Parsing natural language:tp-ref:{href="!sicp-index-5583bf27dcd6945f" silent id="index-occ-2653" data-index-range="start"}:tp-ref:{href="!sicp-index-f8895460306b73db" silent id="index-occ-2654" data-index-range="start"} {.unnumbered}

Programs designed to accept natural language as input usually start by attempting to *parse* the input, that is, to match the input against some grammatical structure. For example, we might try to recognize simple sentences consisting of an article followed by a noun followed by a verb, such as "The cat eats." To accomplish such an analysis, we must be able to identify the parts of speech of individual words. We could start with some lists that classify various words::tp-ref:{href="^4-49"}:tp-ref:{href="!sicp-index-f745d13e04d600ee" silent id="index-occ-2655"}:tp-ref:{href="!sicp-index-74fe8706cb579424" silent id="index-occ-2656"}:tp-ref:{href="!sicp-index-23e5460e892762dd" silent id="index-occ-2657"}

```scheme
(define nouns '(noun student professor cat class))

(define verbs '(verb studies lectures eats sleeps))

(define articles '(article the a))
```

We also need a:tp-ref:{href="!sicp-index-60af48eb004c0cf8" silent id="index-occ-2658"} *grammar*, that is, a set of rules describing how grammatical elements are composed from simpler elements. A very simple grammar might stipulate that a sentence always consists of two pieces—a noun phrase followed by a verb—and that a noun phrase consists of an article followed by a noun. With this grammar, the sentence "The cat eats" is parsed as follows:



:tp-ref:{href="!sicp-index-0770dfcc5f9311ae" silent id="index-occ-2659" data-index-range="start"}

```scheme
(sentence (noun-phrase (article the) (noun cat))
          (verb eats))
```

We can generate such a parse with a simple program that has separate procedures for each of the grammatical rules. To parse a sentence, we identify its two constituent pieces and return a list of these two elements, tagged with the symbol `sentence`:

```scheme
(define (parse-sentence)
  (list 'sentence
        (parse-noun-phrase)
        (parse-word verbs)))
```

A noun phrase, similarly, is parsed by finding an article followed by a noun:

```scheme
(define (parse-noun-phrase)
  (list 'noun-phrase
        (parse-word articles)
        (parse-word nouns)))
```

At the lowest level, parsing boils down to repeatedly checking that the next unparsed word is a member of the list of words for the required part of speech. To implement this, we maintain a global variable `*unparsed*`, which is the input that has not yet been parsed. Each time we check a word, we require that `*unparsed*` must be nonempty and that it should begin with a word from the designated list. If so, we remove that word from `*unparsed*` and return the word together with its part of speech (which is found at the head of the list)::tp-ref:{href="^4-50"}

```scheme
(define (parse-word word-list)
  (require (not (null? *unparsed*)))
  (require (memq (car *unparsed*) (cdr word-list)))
  (let ((found-word (car *unparsed*)))
    (set! *unparsed* (cdr *unparsed*))
    (list (car word-list) found-word)))
```

To start the parsing, all we need to do is set `*unparsed*` to be the entire input, try to parse a sentence, and check that nothing is left over:

```scheme
(define *unparsed* '())
```

```scheme
(define (parse input)
  (set! *unparsed* input)
  (let ((sent (parse-sentence)))
    (require (null? *unparsed*))
    sent))
```

We can now try the parser and verify that it works for our simple test sentence:

```scheme
;;; Amb-Eval input:
```

::: tp-scheme {mode="simple" id="example-105" title="Example 105" filename="example-105.scm" src="examples/example-105.scm" query="(amb-run '(parse '(the cat eats)) #t)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; Starting a new problem
;;; Amb-Eval value:
(sentence (noun-phrase (article the) (noun cat)) (verb eats))
```

</details>

The `amb` evaluator is useful here because it is convenient to express the parsing constraints with the aid of `require`. Automatic search and backtracking really pay off, however, when we consider more complex grammars where there are choices for how the units can be decomposed.

Let's add to our grammar a list of prepositions::tp-ref:{href="!sicp-index-a23517ffcfa75df0" silent id="index-occ-2660"}

```scheme
(define prepositions '(prep for to in by with))
```

and define a prepositional phrase (e.g., "for the cat") to be a preposition followed by a noun phrase:

```scheme
(define (parse-prepositional-phrase)
  (list 'prep-phrase
        (parse-word prepositions)
        (parse-noun-phrase)))
```

Now we can define a sentence to be a noun phrase followed by a verb phrase, where a verb phrase can be either a verb or a verb phrase extended by a prepositional phrase::tp-ref:{href="^4-51"}

```scheme
(define (parse-sentence)
  (list 'sentence
        (parse-noun-phrase)
        (parse-verb-phrase)))

(define (parse-verb-phrase)
  (define (maybe-extend verb-phrase)
    (amb verb-phrase
         (maybe-extend (list 'verb-phrase
                             verb-phrase
                             (parse-prepositional-phrase)))))
  (maybe-extend (parse-word verbs)))
```

While we're at it, we can also elaborate the definition of noun phrases to permit such things as "a cat in the class." What we used to call a noun phrase, we'll now call a simple noun phrase, and a noun phrase will now be either a simple noun phrase or a noun phrase extended by a prepositional phrase:



:tp-ref:{href="!sicp-index-0770dfcc5f9311ae" silent id="index-occ-2661" data-index-range="end"}

```scheme
(define (parse-simple-noun-phrase)
  (list 'simple-noun-phrase
        (parse-word articles)
        (parse-word nouns)))

(define (parse-noun-phrase)
  (define (maybe-extend noun-phrase)
    (amb noun-phrase
         (maybe-extend (list 'noun-phrase
                             noun-phrase
                             (parse-prepositional-phrase)))))
  (maybe-extend (parse-simple-noun-phrase)))
```

Our new grammar lets us parse more complex sentences. For example

```scheme
(parse '(the student with the cat sleeps in the class))
```

produces

```scheme
(sentence
 (noun-phrase
  (simple-noun-phrase (article the) (noun student))
  (prep-phrase (prep with)
   (simple-noun-phrase
    (article the) (noun cat))))
 (verb-phrase
  (verb sleeps)
  (prep-phrase (prep in)
   (simple-noun-phrase
    (article the) (noun class)))))
```

Observe that a given input may have more than one legal parse. In the sentence "The professor lectures to the student with the cat," it may be that the professor is lecturing with the cat, or that the student has the cat. Our nondeterministic program finds both possibilities:

```scheme
(parse '(the professor lectures to the student with the cat))
```

produces

```scheme
(sentence
 (simple-noun-phrase (article the) (noun professor))
 (verb-phrase
  (verb-phrase
   (verb lectures)
   (prep-phrase (prep to)
    (simple-noun-phrase
     (article the) (noun student))))
  (prep-phrase (prep with)
   (simple-noun-phrase
    (article the) (noun cat)))))
```

Asking the evaluator to retry yields



:tp-ref:{href="!sicp-index-f8895460306b73db" silent id="index-occ-2662" data-index-range="end"}

```scheme
(sentence
 (simple-noun-phrase (article the) (noun professor))
 (verb-phrase
  (verb lectures)
  (prep-phrase (prep to)
   (noun-phrase
    (simple-noun-phrase
     (article the) (noun student))
    (prep-phrase (prep with)
     (simple-noun-phrase
      (article the) (noun cat)))))))
```


:strong:` `{id="sicp-exercise-4-46" data-sicp-exercise data-numbering="exercise"} With the grammar given above, the following sentence can be parsed in five different ways: "The professor lectures to the student in the class with the cat." Give the five parses and explain the differences in shades of meaning among them.



:strong:` `{id="sicp-exercise-4-47" data-sicp-exercise data-numbering="exercise"} The:tp-ref:{href="!sicp-index-7aa9b325994f6716" silent id="index-occ-2663"} evaluators in sections 4.1 and 4.2 do not determine what order operands are evaluated in. We will see that the `amb` evaluator evaluates them from left to right. Explain why our parsing program wouldn't work if the operands were evaluated in some other order.



:strong:` `{id="sicp-exercise-4-48" data-sicp-exercise data-numbering="exercise"} Louis Reasoner suggests that, since a verb phrase is either a verb or a verb phrase followed by a prepositional phrase, it would be much more straightforward to define the procedure`parse-verb-phrase` as follows (and similarly for noun phrases):

```scheme
(define (parse-verb-phrase)
  (amb (parse-word verbs)
       (list 'verb-phrase
             (parse-verb-phrase)
             (parse-prepositional-phrase))))
```

Does this work? Does the program's behavior change if we interchange the order of expressions in the `amb`?


::: tp-scheme-playground-question {id="sicp-exercise-4-49" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-49.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-50" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-50.md"}
:::

:tp-ref:{href="!sicp-index-5583bf27dcd6945f" silent id="index-occ-2667" data-index-range="end"}:tp-ref:{href="!sicp-index-289af5658c12fda6" silent id="index-occ-2668" data-index-range="end"}

::::: tp-note {ref="4-48" number="48" id="note-4-48"}
Our program uses the following procedure to determine if the elements of a list are distinct::tp-ref:{href="!sicp-index-e05859bc27fa5d4a" silent id="index-occ-2640"} 

```scheme
(define (distinct? items)
  (cond ((null? items) true)
        ((null? (cdr items)) true)
        ((member (car items) (cdr items)) false)
        (else (distinct? (cdr items)))))
```

`Member`:tp-ref:{href="!sicp-index-66da55b831bbebc1" silent id="index-occ-2641"} is like `memq` except that it uses `equal?` instead of `eq?` to test for equality.
:::::

::::: tp-note {ref="4-49" number="49" id="note-4-49"}
Here we use the convention that the first element of each list designates the part of speech for the rest of the words in the list.
:::::

::::: tp-note {ref="4-50" number="50" id="note-4-50"}
Notice that `parse-word` uses `set!` to modify the unparsed input list. For this to work, our `amb` evaluator must undo the effects of `set!` operations when it backtracks.
:::::

::::: tp-note {ref="4-51" number="51" id="note-4-51"}
Observe that this definition is recursive—a verb may be followed by any number of prepositional phrases.
:::::

::::: tp-note {ref="4-52" number="52" id="note-4-52"}
This kind of grammar can become arbitrarily complex, but it is only a:tp-ref:{href="!sicp-index-0399dd592c51136d" silent id="index-occ-2664"}  toy as far as real language understanding is concerned. Real natural-language understanding by computer requires an elaborate mixture of syntactic analysis and interpretation of meaning. On the other hand, even toy parsers can be useful in supporting flexible command languages for programs such as information-retrieval systems.:tp-ref:{href="!sicp-index-767bcaa4f9b2f095" silent id="index-occ-2665"} :tp-ref:{href="@WIN92" label="Winston 1992"} discusses computational approaches to real language understanding and also the applications of simple grammars to command languages.
:::::

::::: tp-note {ref="4-53" number="53" id="note-4-53"}
Although Alyssa's idea works just fine (and is surprisingly simple), the sentences that it generates are a bit boring—they don't sample the possible sentences of this language in a very interesting way. In fact, the grammar is highly recursive in many places, and Alyssa's technique "falls into" one of these recursions and gets stuck. See exercise 4.51 for a way to deal with this.
:::::

### Implementing the `Amb` Evaluator:tp-ref:{href="!sicp-index-c512ca73a11d62b4" silent id="index-occ-2669" data-index-range="start"} {#4.3.3-implementing-the-amb-evaluator}

The evaluation of an ordinary Scheme expression may return a value, may never terminate, or may signal an error. In nondeterministic Scheme the evaluation of an expression may in addition result in the discovery of a dead end, in which case evaluation must backtrack to a previous choice point. The interpretation of nondeterministic Scheme is complicated by this extra case.

We will construct the `amb` evaluator for nondeterministic Scheme by modifying the:tp-ref:{href="!sicp-index-af2dfa8099430755" silent id="index-occ-2670"} analyzing evaluator of section 4.1.7.:tp-ref:{href="^4-54"} As in the analyzing evaluator, evaluation of an expression is accomplished by calling an:tp-ref:{href="!sicp-index-ad2cac7f426f188c" silent id="index-occ-2671"} execution procedure produced by analysis of that expression. The difference between the interpretation of ordinary Scheme and the interpretation of nondeterministic Scheme will be entirely in the execution procedures.

#### Execution procedures and continuations:tp-ref:{href="!sicp-index-ea77235691625130" silent id="index-occ-2672" data-index-range="start"} {.unnumbered}

Recall that the:tp-ref:{href="!sicp-index-50b1a10d6cc63823" silent id="index-occ-2673"} execution procedures for the ordinary evaluator take one argument: the environment of execution. In contrast, the execution procedures in the `amb` evaluator take three arguments: the environment, and two procedures called *continuation procedures*. The evaluation of an expression will finish by calling one of these two continuations: If the evaluation results in a value, the:tp-ref:{href="!sicp-index-7141a5e96e7ec32f" silent id="index-occ-2674"} *success continuation* is called with that value; if the evaluation results in the discovery of a dead end, the:tp-ref:{href="!sicp-index-e548356edd97b633" silent id="index-occ-2675"} *failure continuation* is called. Constructing and calling appropriate continuations is the mechanism by which the nondeterministic evaluator implements backtracking.

It is the job of the success continuation to receive a value and proceed with the computation. Along with that value, the success continuation is passed another failure continuation, which is to be called subsequently if the use of that value leads to a dead end.

It is the job of the failure continuation to try another branch of the nondeterministic process. The essence of the nondeterministic language is in the fact that expressions may represent choices among alternatives. The evaluation of such an expression must proceed with one of the indicated alternative choices, even though it is not known in advance which choices will lead to acceptable results. To deal with this, the evaluator picks one of the alternatives and passes this value to the success continuation. Together with this value, the evaluator constructs and passes along a failure continuation that can be called later to choose a different alternative.

A failure is triggered during evaluation (that is, a failure continuation is called) when a user program explicitly rejects the current line of attack (for example, a call to `require` may result in execution of `(amb)`, an expression that always fails—see section 4.3.1). The failure continuation in hand at that point will cause the most recent choice point to choose another alternative. If there are no more alternatives to be considered at that choice point, a failure at an earlier choice point is triggered, and so on. Failure continuations are also invoked by the driver loop in response to a `try-again` request, to find another value of the expression.

In addition, if a side-effect operation (such as assignment to a variable) occurs on a branch of the process resulting from a choice, it may be necessary, when the process finds a dead end, to undo the side effect before making a new choice. This is accomplished by having the side-effect operation produce a failure continuation that undoes the side effect and propagates the failure.

In summary, failure continuations are constructed by
- `amb` expressions—to provide a mechanism to make alternative choices if the current choice made by the `amb` expression leads to a dead end;
- the top-level driver—to provide a mechanism to report failure when the choices are exhausted;
- assignments—to intercept failures and undo assignments during backtracking.

Failures are initiated only when a dead end is encountered. This occurs
- if the user program executes `(amb)`;
- if the user types `try-again` at the top-level driver.

Failure continuations are also called during processing of a failure:
- When the failure continuation created by an assignment finishes undoing a side effect, it calls the failure continuation it intercepted, in order to propagate the failure back to the choice point that led to this assignment or to the top level.
- When the failure continuation for an `amb` runs out of choices, it calls the failure continuation that was originally given to the `amb`, in order to propagate the failure back to the previous choice point or to the top level.:tp-ref:{href="!sicp-index-ea77235691625130" silent id="index-occ-2676" data-index-range="end"}

#### Structure of the evaluator {.unnumbered}

The syntax- and data-representation procedures for the `amb` evaluator, and also the basic:tp-ref:{href="!sicp-index-88c595ed55c46d40" silent id="index-occ-2677"} `analyze`procedure, are identical to those in the evaluator of section 4.1.7, except for the fact that we need additional syntax procedures to recognize the `amb` special form::tp-ref:{href="^4-55"}:tp-ref:{href="!sicp-index-24f4b5b46e30edab" silent id="index-occ-2678"}

```scheme
(define (amb? exp) (tagged-list? exp 'amb))

(define (amb-choices exp) (cdr exp))
```

We must also add to the dispatch in `analyze` a clause that will recognize this special form and generate an appropriate execution procedure:

```scheme
((amb? exp) (analyze-amb exp))
```

The top-level procedure`ambeval` (similar to the version of `eval` given in section 4.1.7) analyzes the given expression and applies the resulting execution procedure to the given environment, together with two given continuations::tp-ref:{href="!sicp-index-e50c97a53680cb6d" silent id="index-occ-2679"}

```scheme
(define (ambeval exp env succeed fail)
  ((analyze exp) env succeed fail))
```

A success:tp-ref:{href="!sicp-index-7141a5e96e7ec32f" silent id="index-occ-2680"}:tp-ref:{href="!sicp-index-ea77235691625130" silent id="index-occ-2681"} continuation is a procedure of two arguments: the value just obtained and another failure continuation to be used if that value leads to a subsequent failure. A:tp-ref:{href="!sicp-index-e548356edd97b633" silent id="index-occ-2682"} failure continuation is a procedure of no arguments. So the general form of an:tp-ref:{href="!sicp-index-50b1a10d6cc63823" silent id="index-occ-2683"} execution procedure is

(lambda (env succeed fail) ;; succeed is (lambda (value fail) :latexmath:`\ldots`) ;; fail is (lambda () :latexmath:`\ldots`) :latexmath:`\ldots`)

For example, executing

```scheme
(ambeval exp
         the-global-environment
         (lambda (value fail) value)
         (lambda () 'failed))
```

will attempt to evaluate the given expression and will return either the expression's value (if the evaluation succeeds) or the symbol `failed` (if the evaluation fails). The call to `ambeval` in the driver loop shown below uses much more complicated continuation procedures, which continue the loop and support the `try-again` request.

Most of the complexity of the `amb` evaluator results from the mechanics of passing the continuations around as the execution procedures call each other. In going through the following code, you should compare each of the execution procedures with the corresponding procedure for the ordinary evaluator given in section 4.1.7.

#### Simple expressions:tp-ref:{href="!sicp-index-e5158ec7741fe587" silent id="index-occ-2684" data-index-range="start"} {.unnumbered}

The execution procedures for the simplest kinds of expressions are essentially the same as those for the ordinary evaluator, except for the need to manage the continuations. The execution procedures simply succeed with the value of the expression, passing along the failure continuation that was passed to them.

```scheme
(define (analyze-self-evaluating exp)
  (lambda (env succeed fail)
    (succeed exp fail)))
```

```scheme
(define (analyze-variable exp)
  (lambda (env succeed fail)
    (succeed (lookup-variable-value exp env)
             fail)))
```

```scheme
(define (analyze-lambda exp)
  (let ((vars (lambda-parameters exp))
        (bproc (analyze-sequence (lambda-body exp))))
    (lambda (env succeed fail)
      (succeed (make-procedure vars bproc env)
               fail))))
```

Notice that looking up a variable always "succeeds.":tp-ref:{href="!sicp-index-d8dbe7dba559b6a1" silent id="index-occ-2685"} If `lookup-variable-value` fails to find the variable, it signals an error, as usual. Such a "failure" indicates a program bug—a reference to an unbound variable; it is not an indication that we should try another nondeterministic choice instead of the one that is currently being tried.

#### Conditionals and sequences {.unnumbered}

Conditionals are also handled in a similar way as in the ordinary evaluator. The execution procedure generated by `analyze-if` invokes the predicate execution procedure `pproc` with a success continuation that checks whether the predicate value is true and goes on to execute either the consequent or the alternative. If the execution of `pproc` fails, the original failure continuation for the `if` expression is called.

```scheme
(define (analyze-if exp)
  (let ((pproc (analyze (if-predicate exp)))
        (cproc (analyze (if-consequent exp)))
        (aproc (analyze (if-alternative exp))))
   (lambda (env succeed fail)
           (pproc env
                  ;; success continuation for evaluating the predicate
                  ;; to obtain pred-value
                  (lambda (pred-value fail2)
                    (if (true? pred-value)
                        (cproc env succeed fail2)
                        (aproc env succeed fail2)))
                  ;; failure continuation for evaluating the predicate
                  fail))))
```

Sequences are also handled in the same way as in the previous evaluator, except for the machinations in the subprocedure `sequentially` that are required for passing the continuations. Namely, to sequentially execute `a` and then `b`, we call `a` with a success continuation that calls `b`.

```scheme
(define (analyze-sequence exps)
	    (define (sequentially a b)
	    (lambda (env succeed fail)
	    (a env
            ;; success continuation for calling a
            (lambda (a-value fail2)
            (b env succeed fail2))
            ;; failure continuation for calling a
            fail)))
	    (define (loop first-proc rest-procs)
	    (if (null? rest-procs)
            first-proc
            (loop (sequentially first-proc (car rest-procs))
            (cdr rest-procs))))
	    (let ((procs (map analyze exps)))
	    (if (null? procs)
            (error "Empty sequence - - ANALYZE"))
	    (loop (car procs) (cdr procs))))
```

#### Definitions and assignments {.unnumbered}

Definitions are another case where we must go to some trouble to manage the continuations, because it is necessary to evaluate the definition-value expression before actually defining the new variable. To accomplish this, the definition-value execution procedure `vproc` is called with the environment, a success continuation, and the failure continuation. If the execution of `vproc` succeeds, obtaining a value `val` for the defined variable, the variable is defined and the success is propagated:

```scheme
(define (analyze-definition exp)
  (let ((var (definition-variable exp))
        (vproc (analyze (definition-value exp))))
    (lambda (env succeed fail)
      (vproc env                        
             (lambda (val fail2)
               (define-variable! var val env)
               (succeed 'ok fail2))
             fail))))
```

Assignments:tp-ref:{href="!sicp-index-250ed69035c65cac" silent id="index-occ-2686"} are more interesting. This is the first place where we really use the continuations, rather than just passing them around. The execution procedure for assignments starts out like the one for definitions. It first attempts to obtain the new value to be assigned to the variable. If this evaluation of `vproc` fails, the assignment fails.

If `vproc` succeeds, however, and we go on to make the assignment, we must consider the possibility that this branch of the computation might later fail, which will require us to backtrack out of the assignment. Thus, we must arrange to undo the assignment as part of the backtracking process.:tp-ref:{href="^4-56"}

This is accomplished by giving `vproc` a success continuation (marked with the comment "*1*" below) that saves the old value of the variable before assigning the new value to the variable and proceeding from the assignment. The failure continuation that is passed along with the value of the assignment (marked with the comment "*2*" below) restores the old value of the variable before continuing the failure. That is, a successful assignment provides a failure continuation that will intercept a subsequent failure; whatever failure would otherwise have called `fail2` calls this procedure instead, to undo the assignment before actually calling `fail2`.

```scheme
(define (analyze-assignment exp)
  (let ((var (assignment-variable exp))
        (vproc (analyze (assignment-value exp))))
    (lambda (env succeed fail)
      (vproc env
             (lambda (val fail2)        ; *1*
               (let ((old-value
                     (lookup-variable-value var env))) 
                 (set-variable-value! var val env)
                 (succeed 'ok
                          (lambda ()    ; *2*
                            (set-variable-value! var
                                                 old-value
                                                 env)
                            (fail2)))))
             fail))))
```

#### Procedure applications {.unnumbered}

The execution procedure for applications contains no new ideas except for the technical complexity of managing the continuations. This complexity arises in `analyze-application`, due to the need to keep track of the success and failure continuations as we evaluate the operands. We use a procedure `get-args` to evaluate the list of operands, rather than a simple `map` as in the ordinary evaluator.



:tp-ref:{href="!sicp-index-e5158ec7741fe587" silent id="index-occ-2688" data-index-range="end"}

```scheme
(define (analyze-application exp)
  (let ((fproc (analyze (operator exp)))
        (aprocs (map analyze (operands exp))))
    (lambda (env succeed fail)
      (fproc env
             (lambda (proc fail2)
               (get-args aprocs
                         env
                         (lambda (args fail3)
                           (execute-application
                            proc args succeed fail3))
                         fail2))
             fail))))
```

In `get-args`, notice how `cdr`ing down the list of `aproc` execution procedures and `cons`ing up the resulting list of `args` is accomplished by calling each `aproc` in the list with a success continuation that recursively calls `get-args`. Each of these recursive calls to `get-args` has a success continuation whose value is the `cons` of the newly obtained argument onto the list of accumulated arguments:

```scheme
(define (get-args aprocs env succeed fail)
  (if (null? aprocs)
      (succeed '() fail)
      ((car aprocs) env
                    ;; success continuation for this aproc
                    (lambda (arg fail2)
                      (get-args (cdr aprocs)
                                env
                                ;; success continuation for recursive
                                ;; call to get-args
                                (lambda (args fail3)
                                  (succeed (cons arg args)
                                           fail3))
                                fail2))
                    fail)))
```

The actual procedure application, which is performed by `execute-application`, is accomplished in the same way as for the ordinary evaluator, except for the need to manage the continuations.:tp-ref:{href="!sicp-index-a573f192aaacb7b6" silent id="index-occ-2689"}

```scheme
(define (execute-application proc args succeed fail)
  (cond ((primitive-procedure? proc)
         (succeed (apply-primitive-procedure proc args)
                  fail))
        ((compound-procedure? proc)
         ((procedure-body proc)
          (extend-environment (procedure-parameters proc)
                              args
                              (procedure-environment proc))
          succeed
          fail))
        (else
         (error
          "Unknown procedure type - - EXECUTE-APPLICATION"
          proc))))
```

#### Evaluating `amb` expressions {.unnumbered}

The `amb`special form is the key element in the nondeterministic language. Here we see the essence of the interpretation process and the reason for keeping track of the continuations. The execution procedure for `amb` defines a loop `try-next` that cycles through the execution procedures for all the possible values of the `amb` expression. Each execution procedure is called with a:tp-ref:{href="!sicp-index-00e7db1c47f78343" silent id="index-occ-2690"} failure continuation that will try the next one. When there are no more alternatives to try, the entire `amb` expression fails.:tp-ref:{href="!sicp-index-a5559bfa5a1658e6" silent id="index-occ-2691"}

```scheme
(define (analyze-amb exp)
  (let ((cprocs (map analyze (amb-choices exp))))
    (lambda (env succeed fail)
      (define (try-next choices)
        (if (null? choices)
            (fail)
            ((car choices) env
             succeed
             (lambda ()
               (try-next (cdr choices))))))
      (try-next cprocs))))
```

#### Driver loop:tp-ref:{href="!sicp-index-8a0599f590585d76" silent id="index-occ-2692"} {.unnumbered}

The driver loop for the `amb` evaluator is complex, due to the mechanism that permits the user to retry in evaluating an expression. The driver uses a procedure called `internal-loop`, which takes as argument a procedure:tp-ref:{href="!sicp-index-a0620b97934066aa" silent id="index-occ-2693"}`try-again`. The intent is that calling `try-again` should go on to the next untried alternative in the nondeterministic evaluation. `Internal-loop` either calls `try-again` in response to the user typing `try-again` at the driver loop, or else starts a new evaluation by calling `ambeval`.

The failure continuation for this call to `ambeval` informs the user that there are no more values and reinvokes the driver loop.

The success continuation for the call to `ambeval` is more subtle. We print the obtained value and then invoke the internal loop again with a `try-again`procedure that will be able to try the next alternative. This `next-alternative`procedure is the second argument that was passed to the success continuation. Ordinarily, we think of this second argument as a failure continuation to be used if the current evaluation branch later fails. In this case, however, we have completed a successful evaluation, so we can invoke the "failure" alternative branch in order to search for additional successful evaluations.:tp-ref:{href="!sicp-index-387201b6a2fa64d2" silent id="index-occ-2694"}:tp-ref:{href="!sicp-index-cdc24ef546cb272f" silent id="index-occ-2695"}

```scheme
(define input-prompt ";;; Amb-Eval input:")
(define output-prompt ";;; Amb-Eval value:")

(define (driver-loop)
  (define (internal-loop try-again)
    (prompt-for-input input-prompt)
    (let ((input (read)))
      (if (eq? input 'try-again)
          (try-again)
          (begin
            (newline)
            (display ";;; Starting a new problem ")
            (ambeval input
                     the-global-environment
                     ;; ambeval success
                     (lambda (val next-alternative)
                       (announce-output output-prompt)
                       (user-print val)
                       (internal-loop next-alternative))
                    ;; ambeval failure
                    (lambda ()
                      (announce-output
                       ";;; There are no more values of")
                      (user-print input)
                      (driver-loop)))))))
  (internal-loop
   (lambda ()
     (newline)
     (display ";;; There is no current problem")
     (driver-loop))))
```

The initial call to `internal-loop` uses a `try-again`procedure that complains that there is no current problem and restarts the driver loop. This is the behavior that will happen if the user types `try-again` when there is no evaluation in progress.

::: tp-scheme-playground-question {id="sicp-exercise-4-51" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-51.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-52" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-52.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-53" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-53.md"}
:::




:strong:` `{id="sicp-exercise-4-54" data-sicp-exercise data-numbering="exercise"} With `permanent-set!` as described in exercise 4.52 and `if-fail` as in exercise ??, what will be the result of evaluating

```scheme
(let ((pairs '()))
  (if-fail (let ((p (prime-sum-pair '(1 3 5 8) '(20 35 110))))
             (permanent-set! pairs (cons p pairs))
             (amb))
           pairs))
```


::: tp-scheme-playground-question {id="sicp-exercise-4-55" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-55.md"}
:::

:tp-ref:{href="!sicp-index-c512ca73a11d62b4" silent id="index-occ-2697" data-index-range="end"}

::::: tp-note {ref="4-54" number="54" id="note-4-54"}
We chose to implement the lazy evaluator in section 4.2 as a modification of the ordinary metacircular evaluator of section 4.1.1. In contrast, we will base the `amb` evaluator on the analyzing evaluator of section 4.1.7, because the execution procedures in that evaluator provide a convenient framework for implementing backtracking.
:::::

::::: tp-note {ref="4-55" number="55" id="note-4-55"}
We assume that the evaluator supports `let` (see exercise 4.23), which we have used in our nondeterministic programs.
:::::

::::: tp-note {ref="4-56" number="56" id="note-4-56"}
We  didn't worry about undoing definitions, since we can assume that:tp-ref:{href="!sicp-index-43e257a8a7e904dd" silent id="index-occ-2687"}  internal definitions are scanned out (section 4.1.6).
:::::



::: tp-index {ref="sicp-index-289af5658c12fda6" title="nondeterministic computing" sort-key="nondeterministic computing"}
:::

::: tp-index {ref="sicp-index-634b37b0c37daefd" title="automatic search" sort-key="automatic search" see-also='[{"ref":"sicp-index-f0d9e5f71a7c8bca","label":"search"}]'}
:::

::: tp-index {ref="sicp-index-f50c8d9f1c1d5fbd" title="nondeterministic programming vs. JavaScript programming" sort-key="nondeterministic programming vs. JavaScript programming"}
:::

::: tp-index {ref="sicp-index-7b3813fbe962992b" title="pairs with prime sums" sort-key="pairs with prime sums" parent="sicp-index-62b3c11582201b21"}
:::

::: tp-index {ref="sicp-index-62b3c11582201b21" title="nondeterministic programs" sort-key="nondeterministic programs"}
:::

::: tp-index {ref="sicp-index-cd018ffe4e86dd04" title="prime_sum_pair" sort-key="prime sum pair"}
:::

::: tp-index {ref="sicp-index-41097f2656b72a2c" title="nondeterministic computing and" sort-key="nondeterministic computing and" parent="sicp-index-84dc6644fc01365e"}
:::

::: tp-index {ref="sicp-index-84dc6644fc01365e" title="declarative vs. imperative knowledge" sort-key="declarative vs. imperative knowledge"}
:::

::: tp-index {ref="sicp-index-c65b15d8e2d64663" title="nondeterministic computing and" sort-key="nondeterministic computing and" parent="sicp-index-c58facca42cda62a"}
:::

::: tp-index {ref="sicp-index-c58facca42cda62a" title="imperative vs. declarative knowledge" sort-key="imperative vs. declarative knowledge"}
:::

::: tp-index {ref="sicp-index-f2d2e445e70d5b07" title="in nondeterministic computing" sort-key="in nondeterministic computing" parent="sicp-index-8a696a3750bb1222"}
:::

::: tp-index {ref="sicp-index-8a696a3750bb1222" title="time" sort-key="time"}
:::

::: tp-index {ref="sicp-index-d63fa277ca1c487b" title="amb" sort-key="amb"}
:::

::: tp-index {ref="sicp-index-e281e606e2069346" title="McCarthy, John" sort-key="McCarthy, John"}
:::

::: tp-index {ref="sicp-index-2e2123d3c58f2835" title="failure, in nondeterministic computation" sort-key="failure, in nondeterministic computation"}
:::

::: tp-index {ref="sicp-index-2cb6e399bca4d969" title="require" sort-key="require"}
:::

::: tp-index {ref="sicp-index-fe41d5b8c2ab2b11" title="an_element_of" sort-key="an element of"}
:::

::: tp-index {ref="sicp-index-fb1cd232d00045a8" title="an_integer_starting_from" sort-key="an integer starting from"}
:::

::: tp-index {ref="sicp-index-052091dd7dfe20d2" title="nondeterministic choice point" sort-key="nondeterministic choice point"}
:::

::: tp-index {ref="sicp-index-039f4f6667a0caa6" title="in 1965" sort-key="in 1965" parent="sicp-index-5a7ac5a67b16697b"}
:::

::: tp-index {ref="sicp-index-5a7ac5a67b16697b" title="memory" sort-key="memory"}
:::

::: tp-index {ref="sicp-index-52e4e644ec35f491" title="searching and" sort-key="searching and" parent="sicp-index-2e2123d3c58f2835"}
:::

::: tp-index {ref="sicp-index-9f80e9253a9e77e1" title="systematic search" sort-key="systematic search"}
:::

::: tp-index {ref="sicp-index-29cc6c8df880aa27" title="systematic" sort-key="systematic" parent="sicp-index-f0d9e5f71a7c8bca"}
:::

::: tp-index {ref="sicp-index-f0d9e5f71a7c8bca" title="search" sort-key="search"}
:::

::: tp-index {ref="sicp-index-3c111504c30b27e8" title="automagically" sort-key="automagically"}
:::

::: tp-index {ref="sicp-index-351ac48a9bf3b1fa" title="Steele, Guy Lewis Jr." sort-key="Steele, Guy Lewis Jr."}
:::

::: tp-index {ref="sicp-index-6516a3b33670b0f4" title="Raymond, Eric" sort-key="Raymond, Eric"}
:::

::: tp-index {ref="sicp-index-465a6e525be0c547" title="backtracking" sort-key="backtracking" see-also='[{"ref":"sicp-index-289af5658c12fda6","label":"nondeterministic computing"}]'}
:::

::: tp-index {ref="sicp-index-6a6e69ee0c07ee41" title="depth-first search" sort-key="depth first search"}
:::

::: tp-index {ref="sicp-index-de048283b82e9fbf" title="depth-first" sort-key="depth first" parent="sicp-index-f0d9e5f71a7c8bca"}
:::

::: tp-index {ref="sicp-index-e418c06cd79252c4" title="chronological backtracking" sort-key="chronological backtracking"}
:::

::: tp-index {ref="sicp-index-e0128ef214ef6f02" title="history of" sort-key="history of" parent="sicp-index-634b37b0c37daefd"}
:::

::: tp-index {ref="sicp-index-17cf8705646e6dce" title="Floyd, Robert" sort-key="Floyd, Robert"}
:::

::: tp-index {ref="sicp-index-2145e9518377869b" title="Hewitt, Carl Eddie" sort-key="Hewitt, Carl Eddie"}
:::

::: tp-index {ref="sicp-index-9f960d90696bf546" title="Planner" sort-key="Planner"}
:::

::: tp-index {ref="sicp-index-98c603ba5521f171" title="Sussman, Gerald Jay" sort-key="Sussman, Gerald Jay"}
:::

::: tp-index {ref="sicp-index-faafcdf519dcdf0b" title="Winograd, Terry" sort-key="Winograd, Terry"}
:::

::: tp-index {ref="sicp-index-60ac45835ebc01b4" title="Charniak, Eugene" sort-key="Charniak, Eugene"}
:::

::: tp-index {ref="sicp-index-f552c0177ac3d4bc" title="MicroPlanner" sort-key="MicroPlanner"}
:::

::: tp-index {ref="sicp-index-6c117a239f138992" title="Prolog" sort-key="Prolog"}
:::

::: tp-index {ref="sicp-index-000d1ea536dc7d1f" title="McDermott, Drew" sort-key="McDermott, Drew"}
:::

::: tp-index {ref="sicp-index-a21f79fa90ff065b" title="Conniver" sort-key="Conniver"}
:::

::: tp-index {ref="sicp-index-c1d9679e62e59022" title="Stallman, Richard M." sort-key="Stallman, Richard M."}
:::

::: tp-index {ref="sicp-index-25837f4aae281725" title="dependency-directed backtracking" sort-key="dependency directed backtracking"}
:::

::: tp-index {ref="sicp-index-5dc014e5b5bfeb1b" title="Doyle, Jon" sort-key="Doyle, Jon"}
:::

::: tp-index {ref="sicp-index-6a19fcf847ac8954" title="McAllester, David Allen" sort-key="McAllester, David Allen"}
:::

::: tp-index {ref="sicp-index-65686a04a80d4d6e" title="truth maintenance" sort-key="truth maintenance"}
:::

::: tp-index {ref="sicp-index-0534018910ea2655" title="Forbus, Kenneth D." sort-key="Forbus, Kenneth D."}
:::

::: tp-index {ref="sicp-index-aa593785248d4d7c" title="de Kleer, Johan" sort-key="de Kleer, Johan"}
:::

::: tp-index {ref="sicp-index-dff2c50126a67d15" title="Zabih, Ramin" sort-key="Zabih, Ramin"}
:::

::: tp-index {ref="sicp-index-6511147517faecc2" title="Chapman, David" sort-key="Chapman, David"}
:::

::: tp-index {ref="sicp-index-d6b90c5bf86f0633" title="nondeterministic extension of" sort-key="nondeterministic extension of" parent="sicp-index-23d392b91288cef9"}
:::

::: tp-index {ref="sicp-index-23d392b91288cef9" title="Scheme" sort-key="Scheme"}
:::

::: tp-index {ref="sicp-index-767bcaa4f9b2f095" title="Winston, Patrick Henry" sort-key="Winston, Patrick Henry"}
:::

::: tp-index {ref="sicp-index-8a0599f590585d76" title="in nondeterministic evaluator" sort-key="nondeterministic" parent="sicp-index-c290f7d49c1903d6"}
:::

::: tp-index {ref="sicp-index-c290f7d49c1903d6" title="driver loop" sort-key="driver loop"}
:::

::: tp-index {ref="sicp-index-6751ee38ad138593" title="try-again" sort-key="try-again"}
:::

::: tp-index {ref="sicp-index-1dec7d66eaf200bf" title="with nondeterministic programs" sort-key="with nondeterministic programs" parent="sicp-index-f4efc4fb741d6333"}
:::

::: tp-index {ref="sicp-index-f4efc4fb741d6333" title="Pythagorean triples" sort-key="Pythagorean triples"}
:::

::: tp-index {ref="sicp-index-690a67547ca38082" title="Pythagorean triples" sort-key="Pythagorean triples" parent="sicp-index-62b3c11582201b21"}
:::

::: tp-index {ref="sicp-index-980f0cfe2a9e61f9" title="of search in nondeterministic programming" sort-key="search" parent="sicp-index-eb8122c38b11ff0d"}
:::

::: tp-index {ref="sicp-index-eb8122c38b11ff0d" title="abstraction" sort-key="abstraction" see-also='[{"ref":"sicp-index-4a40eeae7f71e681","label":"data abstraction"},{"ref":"sicp-index-fd19fdd469d78def","label":"higher-order functions"},{"ref":"sicp-index-b94aef7f49d4b31b","label":"means of abstraction"}]'}
:::

::: tp-index {ref="sicp-index-55a168ac193750be" title="logic puzzles" sort-key="logic puzzles" parent="sicp-index-b85eb21ab8336f0f"}
:::

::: tp-index {ref="sicp-index-b85eb21ab8336f0f" title="puzzles" sort-key="puzzles"}
:::

::: tp-index {ref="sicp-index-7cca785f87d96d99" title="logic puzzles" sort-key="logic puzzles"}
:::

::: tp-index {ref="sicp-index-75415d8e55fe2c01" title="logic puzzles" sort-key="logic puzzles" parent="sicp-index-62b3c11582201b21"}
:::

::: tp-index {ref="sicp-index-9550d7606536ce12" title="Dinesman, Howard P." sort-key="Dinesman, Howard P."}
:::

::: tp-index {ref="sicp-index-35a0f221df9ffb53" title="Gargle" sort-key="Gargle"}
:::

::: tp-index {ref="sicp-index-e05859bc27fa5d4a" title="distinct" sort-key="distinct"}
:::

::: tp-index {ref="sicp-index-66da55b831bbebc1" title="member" sort-key="member"}
:::

::: tp-index {ref="sicp-index-ed677c508f93533e" title="office_move" sort-key="office move"}
:::

::: tp-index {ref="sicp-index-f4b1d8485276a7b8" title="Phillips, Hubert" sort-key="Phillips, Hubert"}
:::

::: tp-index {ref="sicp-index-6ebd7a71032b4ad7" title="chess, eight-queens puzzle" sort-key="chess, eight queens puzzle"}
:::

::: tp-index {ref="sicp-index-da3b964d62728971" title="eight-queens puzzle" sort-key="eight queens puzzle"}
:::

::: tp-index {ref="sicp-index-c2f7303d6b1e61c2" title="eight-queens puzzle" sort-key="eight queens puzzle" parent="sicp-index-b85eb21ab8336f0f"}
:::

::: tp-index {ref="sicp-index-5583bf27dcd6945f" title="parsing natural language" sort-key="parsing natural language"}
:::

::: tp-index {ref="sicp-index-f8895460306b73db" title="parsing natural language" sort-key="parsing natural language" parent="sicp-index-62b3c11582201b21"}
:::

::: tp-index {ref="sicp-index-f745d13e04d600ee" title="nouns" sort-key="nouns"}
:::

::: tp-index {ref="sicp-index-74fe8706cb579424" title="verbs" sort-key="verbs"}
:::

::: tp-index {ref="sicp-index-23e5460e892762dd" title="articles" sort-key="articles"}
:::

::: tp-index {ref="sicp-index-60af48eb004c0cf8" title="grammar" sort-key="grammar"}
:::

::: tp-index {ref="sicp-index-0770dfcc5f9311ae" title="parse_..." sort-key="parse ..."}
:::

::: tp-index {ref="sicp-index-a23517ffcfa75df0" title="prepositions" sort-key="prepositions"}
:::

::: tp-index {ref="sicp-index-7aa9b325994f6716" title="order of argument evaluation" sort-key="order of argument evaluation" parent="sicp-index-c512ca73a11d62b4"}
:::

::: tp-index {ref="sicp-index-c512ca73a11d62b4" title="nondeterministic evaluator" sort-key="nondeterministic evaluator"}
:::

::: tp-index {ref="sicp-index-0399dd592c51136d" title="real language understanding vs. toy parser" sort-key="real language understanding vs. toy parser" parent="sicp-index-5583bf27dcd6945f"}
:::

::: tp-index {ref="sicp-index-11e3bf3c242c0984" title="generating sentences" sort-key="generating sentences"}
:::

::: tp-index {ref="sicp-index-af2dfa8099430755" title="as basis for nondeterministic evaluator" sort-key="as basis for nondeterministic evaluator" parent="sicp-index-de0ae734b15b18c1"}
:::

::: tp-index {ref="sicp-index-de0ae734b15b18c1" title="analyzing evaluator" sort-key="analyzing evaluator"}
:::

::: tp-index {ref="sicp-index-ad2cac7f426f188c" title="in nondeterministic evaluator" sort-key="in nondeterministic evaluator" parent="sicp-index-e69ffc15fc64dcb9"}
:::

::: tp-index {ref="sicp-index-e69ffc15fc64dcb9" title="executionprocedure" sort-key="executionprocedure"}
:::

::: tp-index {ref="sicp-index-ea77235691625130" title="in nondeterministic evaluator" sort-key="in nondeterministic evaluator" parent="sicp-index-d2ec9bdfb4836501" see-also='[{"ref":"sicp-index-e548356edd97b633","label":"failure continuation"},{"ref":"sicp-index-7141a5e96e7ec32f","label":"success continuation"}]'}
:::

::: tp-index {ref="sicp-index-d2ec9bdfb4836501" title="continuation" sort-key="continuation"}
:::

::: tp-index {ref="sicp-index-50b1a10d6cc63823" title="in nondeterministic evaluator" sort-key="in nondeterministic evaluator" parent="sicp-index-27f81ddf8a35d48d"}
:::

::: tp-index {ref="sicp-index-27f81ddf8a35d48d" title="execution procedure" sort-key="execution procedure"}
:::

::: tp-index {ref="sicp-index-7141a5e96e7ec32f" title="success continuation (nondeterministic evaluator)" sort-key="success continuation (nondeterministic evaluator)"}
:::

::: tp-index {ref="sicp-index-e548356edd97b633" title="failure continuation (nondeterministic evaluator)" sort-key="failure continuation (nondeterministic evaluator)"}
:::

::: tp-index {ref="sicp-index-88c595ed55c46d40" title="nondeterministic" sort-key="nondeterministic" parent="sicp-index-4d6ff9a770d7bded"}
:::

::: tp-index {ref="sicp-index-4d6ff9a770d7bded" title="analyze" sort-key="analyze"}
:::

::: tp-index {ref="sicp-index-24f4b5b46e30edab" title="is_amb" sort-key="is amb"}
:::

::: tp-index {ref="sicp-index-e50c97a53680cb6d" title="ambeval" sort-key="ambeval"}
:::

::: tp-index {ref="sicp-index-e5158ec7741fe587" title="nondeterministic" sort-key="nondeterministic" parent="sicp-index-0dbaf2cd712d9873"}
:::

::: tp-index {ref="sicp-index-0dbaf2cd712d9873" title="analyze_..." sort-key="analyze ..."}
:::

::: tp-index {ref="sicp-index-d8dbe7dba559b6a1" title="bug vs." sort-key="bug vs." parent="sicp-index-2e2123d3c58f2835"}
:::

::: tp-index {ref="sicp-index-250ed69035c65cac" title="constructed by assignment" sort-key="constructed by assignment" parent="sicp-index-e548356edd97b633"}
:::

::: tp-index {ref="sicp-index-43e257a8a7e904dd" title="in nondeterministic evaluator" sort-key="nondeterministic" parent="sicp-index-5127cc331aba67f7"}
:::

::: tp-index {ref="sicp-index-5127cc331aba67f7" title="internal definition" sort-key="internal definition"}
:::

::: tp-index {ref="sicp-index-a573f192aaacb7b6" title="nondeterministic" sort-key="nondeterministic" parent="sicp-index-06cebaa68d04ffae"}
:::

::: tp-index {ref="sicp-index-06cebaa68d04ffae" title="execute_application" sort-key="execute application"}
:::

::: tp-index {ref="sicp-index-00e7db1c47f78343" title="constructed by amb" sort-key="constructed by amb" parent="sicp-index-e548356edd97b633"}
:::

::: tp-index {ref="sicp-index-a5559bfa5a1658e6" title="analyze_amb" sort-key="analyze amb"}
:::

::: tp-index {ref="sicp-index-a0620b97934066aa" title="constructed by driver loop" sort-key="constructed by driver loop" parent="sicp-index-e548356edd97b633"}
:::

::: tp-index {ref="sicp-index-387201b6a2fa64d2" title="nondeterministic evaluator" sort-key="nondeterministic evaluator" parent="sicp-index-e088af5cbafcb6bc"}
:::

::: tp-index {ref="sicp-index-e088af5cbafcb6bc" title="prompts" sort-key="prompts"}
:::

::: tp-index {ref="sicp-index-cdc24ef546cb272f" title="for nondeterministic evaluator" sort-key="for nondeterministic evaluator" parent="sicp-index-76d4c5dbc34e7261"}
:::

::: tp-index {ref="sicp-index-76d4c5dbc34e7261" title="driver_loop" sort-key="driver loop"}
:::

::: tp-index {ref="sicp-index-91322ba37dcda394" title="as a syntactic form" sort-key="as a syntactic form" parent="sicp-index-2cb6e399bca4d969"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="MCC67" label="McCarthy 1967" id="bib-mcc67"}
McCarthy, John. 1967. A basis for a mathematical theory of computation. In *Computer Programing and Formal Systems*, edited by P. Braffort and D. Hirschberg. North-Holland, pp. 33–70.
:::

::: tp-biblio {ref="STE83" label="Steele 1983" id="bib-ste83"}
Steele, Guy Lewis, Jr., Donald R. Woods, Raphael A. Finkel, Mark R. Crispin, Richard M. Stallman, and Geoffrey S. Goodfellow. 1983. *The Hacker's Dictionary.* New York: Harper \& Row.
:::

::: tp-biblio {ref="RAY96" label="Raymond 1996" id="bib-ray96"}
Raymond, Eric. 1996. *The New Hacker's Dictionary.* 3rd edition. Cambridge, MA: MIT Press.
:::

::: tp-biblio {ref="SICP-BIB-28" label="Floyd 1967" id="bib-sicp-bib-28"}
Floyd, Robert. 1967. Nondeterministic algorithms. *JACM,* 14(4):636–644.
:::

::: tp-biblio {ref="SICP-BIB-49" label="Hewitt 1969" id="bib-sicp-bib-49"}
Hewitt, Carl E. 1969. PLANNER: A language for proving theorems in robots. In *Proceedings of the International Joint Conference on Artificial Intelligence,* pp. 295–301.
:::

::: tp-biblio {ref="SICP-BIB-100" label="Sussman 1971" id="bib-sicp-bib-100"}
Sussman, Gerald Jay, Terry Winograd, and Eugene Charniak. 1971. Microplanner reference manual. Memo 203A, MIT Artificial Intelligence Laboratory.
:::

::: tp-biblio {ref="SICP-BIB-75" label="McDermott 1972" id="bib-sicp-bib-75"}
McDermott, Drew, and Gerald Jay Sussman. 1972. Conniver reference manual. Memo 259, MIT Artificial Intelligence Laboratory.
:::

::: tp-biblio {ref="SUS75" label="Sussman 1975" id="bib-sus75"}
Sussman, Gerald Jay, and Richard M. Stallman. 1975. Heuristic techniques in computer-aided circuit analysis. *IEEE Transactions on Circuits and Systems* CAS-22(11):857–865.
:::

::: tp-biblio {ref="DOY79" label="Doyle 1979" id="bib-doy79"}
Doyle, Jon. 1979. A truth maintenance system. *Artificial Intelligence* 12:231–272.
:::

::: tp-biblio {ref="MCA78" label="McAllester 1978" id="bib-mca78"}
McAllester, David Allen. 1978. A three-valued truth-maintenance system. Memo 473, MIT Artificial Intelligence Laboratory.
:::

::: tp-biblio {ref="MCA80" label="McAllester 1980" id="bib-mca80"}
McAllester, David Allen. 1980. An outlook on truth maintenance. Memo 551, MIT Artificial Intelligence Laboratory.
:::

::: tp-biblio {ref="FOR93" label="Forbus 1993" id="bib-for93"}
Forbus, Kenneth D., and Johan de Kleer. 1993. *Building Problem Solvers.* Cambridge, MA: MIT Press.
:::

::: tp-biblio {ref="ZAB87" label="Zabih 1987" id="bib-zab87"}
Zabih, Ramin, David McAllester, and David Chapman. 1987. Non-deterministic Lisp with dependency-directed backtracking. *AAAI-87*, pp. 59–64.
:::

::: tp-biblio {ref="WIN92" label="Winston 1992" id="bib-win92"}
Winston, Patrick. 1992. *Artificial Intelligence*. 3rd edition. Reading, MA: Addison-Wesley.
:::

::: tp-biblio {ref="DIN68" label="Dinesman 1968" id="bib-din68"}
Dinesman, Howard P. 1968. *Superior Mathematical Puzzles*. New York: Simon and Schuster.
:::

::: tp-biblio {ref="PHI34" label="Phillips 1934" id="bib-phi34"}
Phillips, Hubert. 1934. *The Sphinx Problem Book*. London: Faber and Faber.
:::

::: tp-biblio {ref="PHI61" label="Phillips 1961" id="bib-phi61"}
Phillips, Hubert. 1961. *My Best Puzzles in Logic and Reasoning*. New York: Dover Publications.
:::

::: tp-listof {selector="tp-biblio"}
:::

<!-- tp-local-lists:start -->

## Examples on this page {.unnumbered}

<tp-listof selector='tp-scheme[id^="example-"]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
