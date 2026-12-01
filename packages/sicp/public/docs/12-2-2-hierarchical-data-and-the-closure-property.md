---
exerciseNumbering:
  enabled: true
  start: 17
  prefix: "2."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [2, 2]
figureNumbering:
  enabled: true
  start: 2
  prefix: "2."
math: latexmath
---

## Hierarchical Data and the Closure Property {#2.2-hierarchical-data-and-the-closure-property}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 114](original/sicp.pdf#page=114)

As we have seen, pairs provide a primitive "glue" that we can use to construct compound data objects. Figure 2.2 shows a standard way to visualize a:tp-ref:{href="!sicp-index-a9f1206be214a5a3" silent id="index-occ-0825"} pair—in this case, the pair formed by `(cons 1 2)`. In this representation, which is called:tp-ref:{href="!sicp-index-e7049fbc33cbf386" silent id="index-occ-0826"}:tp-ref:{href="!sicp-index-ce59167f1ac806cf" silent id="index-occ-0827"} *box-and-pointer notation*, each object is shown as a:tp-ref:{href="!sicp-index-39a5118d1020cb5e" silent id="index-occ-0828"} *pointer* to a box. The box for a primitive object contains a representation of the object. For example, the box for a number contains a numeral. The box for a pair is actually a double box, the left part containing (a pointer to) the `car` of the pair and the right part containing the `cdr`.



:::::::: figure {id="sicp-figure-2-2" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-11.svg)

::::::: figcaption
Box-and-pointer representation of `(cons 1 2)`.
:::::::
::::::::



We have already seen that `cons` can be used to combine not only numbers but pairs as well. (You made use of this fact, or should have, in doing exercises 2.2 and 2.3.) As a consequence, pairs provide a universal building block from which we can construct all sorts of data structures. Figure 2.3 shows two ways to use pairs to combine the numbers 1, 2, 3, and 4.



:::::::: figure {id="sicp-figure-2-3" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-12.svg)

::::::: figcaption
Two ways to combine 1, 2, 3, and 4 using pairs.
:::::::
::::::::



The ability to create pairs whose elements are pairs is the essence of list structure's importance as a representational tool. We refer to this ability as the:tp-ref:{href="!sicp-index-6a1ed5abcfa260ca" silent id="index-occ-0829"}:tp-ref:{href="!sicp-index-888c41d1db67a6ea" silent id="index-occ-0830"} *closure property* of `cons`. In general, an operation for combining data objects satisfies the closure property if the results of combining things with that operation can themselves be combined using the same operation.:tp-ref:{href="^2-6"} Closure is the key to power in any means of combination because it permits us to create:tp-ref:{href="!sicp-index-005558aabfead4c5" silent id="index-occ-0832"}:tp-ref:{href="!sicp-index-5b1d55f7b590300c" silent id="index-occ-0833"} *hierarchical* structures—structures made up of parts, which themselves are made up of parts, and so on.

From the outset of chapter 1, we've made essential use of closure in dealing with procedures, because all but the very simplest programs rely on the fact that the elements of a combination can themselves be combinations. In this section, we take up the consequences of closure for compound data. We describe some conventional techniques for using pairs to represent sequences and trees, and we exhibit a graphics language that illustrates closure in a vivid way.:tp-ref:{href="^2-7"}

::::: tp-note {ref="2-6" number="6" id="note-2-6"}
The use of the word:tp-ref:{href="!sicp-index-f3c26b184fb7262e" silent id="index-occ-0831"} "closure" here comes from abstract algebra, where a set of elements is said to be closed under an operation if applying the operation to elements in the set produces an element that is again an element of the set. The Lisp community also (unfortunately) uses the word "closure" to describe a totally unrelated concept: A closure is an implementation technique for representing procedures with free variables.  We do not use the word "closure" in this second sense in this book.
:::::

::::: tp-note {ref="2-7" number="7" id="note-2-7"}
The notion that a means of:tp-ref:{href="!sicp-index-6581916ea5e15a20" silent id="index-occ-0834"}  combination should satisfy closure is a straightforward idea. Unfortunately, the data combiners provided in many popular programming languages do not satisfy closure, or make closure cumbersome to exploit. In:tp-ref:{href="!sicp-index-eadc81f02795be82" silent id="index-occ-0835"}  Fortran or:tp-ref:{href="!sicp-index-72a6d013edaba150" silent id="index-occ-0836"}  Basic, one typically combines data elements by assembling them into arrays—but one cannot form arrays whose elements are themselves arrays.:tp-ref:{href="!sicp-index-d961fe0943b6aeb2" silent id="index-occ-0837"}  Pascal and:tp-ref:{href="!sicp-index-91c3e51ff9a13d66" silent id="index-occ-0838"}  C admit structures whose elements are structures. However, this requires that the programmer manipulate pointers explicitly, and adhere to the restriction that each field of a structure can contain only elements of a prespecified form. Unlike Lisp with its pairs, these languages have no built-in general-purpose glue that makes it easy to manipulate compound data in a uniform way. This limitation lies behind Alan:tp-ref:{href="!sicp-index-a53cde4c3619d339" silent id="index-occ-0839"}  Perlis's comment in his foreword to this book: "In Pascal the plethora of declarable data structures induces a specialization within functions that inhibits and penalizes casual cooperation. It is better to have 100 functions operate on one data structure than to have 10 functions operate on 10 data structures."
:::::

### Representing Sequences {#2.2.1-representing-sequences}

One of the useful structures we can build with pairs is a:tp-ref:{href="!sicp-index-88ebb0b3e03d4de3" silent id="index-occ-0840"}:tp-ref:{href="!sicp-index-3a73c8da9090d417" silent id="index-occ-0841"}:tp-ref:{href="!sicp-index-1d0eac6bf2bc5571" silent id="index-occ-0842"} *sequence*—an ordered collection of data objects. There are, of course, many ways to represent sequences in terms of pairs. One particularly straightforward representation is illustrated in figure 2.4, where the sequence 1, 2, 3, 4 is represented as a chain of pairs. The `car` of each pair is the corresponding item in the chain, and the `cdr` of the pair is the next pair in the chain. The `cdr` of the final pair signals the end of the sequence by pointing to a distinguished value that is not a pair, represented in box-and-pointer diagrams as a diagonal line:tp-ref:{href="!sicp-index-2584073556ab9112" silent id="index-occ-0843"} and in programs as:tp-ref:{href="!sicp-index-0ef144b352169f28" silent id="index-occ-0844"}:tp-ref:{href="!sicp-index-2e98ee6ac0529398" silent id="index-occ-0845"}:tp-ref:{href="!sicp-index-60fec4c5fdab9f34" silent id="index-occ-0846"} the value of the variable `nil`. The entire sequence is constructed by nested `cons` operations:

```scheme
(cons 1
      (cons 2
            (cons 3
                  (cons 4 nil))))
```



:::::::: figure {id="sicp-figure-2-4" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-13.svg)

::::::: figcaption
The sequence 1, 2, 3, 4 represented as a chain of pairs.
:::::::
::::::::



Such a sequence of pairs, formed by nested `cons`es, is called a:tp-ref:{href="!sicp-index-76bc25d6f2ecb7f2" silent id="index-occ-0847"} *list*, and Scheme provides a primitive called:tp-ref:{href="!sicp-index-8fffb43c51ac56dd" silent id="index-occ-0848"}:tp-ref:{href="!sicp-index-4f8792b7f8aec082" silent id="index-occ-0849"} `list` to help in constructing lists.:tp-ref:{href="^2-8"} The above sequence could be produced by:tp-ref:{href="!sicp-index-8fffb43c51ac56dd" silent id="index-occ-0852"}:tp-ref:{href="!sicp-index-4f8792b7f8aec082" silent id="index-occ-0853"} `(list 1 2 3 4)`. In general,

(list a:latexmath:`_{1}` a:latexmath:`_{2}` :latexmath:`\ldots` a:latexmath:`_{n}`)

is equivalent to

(cons a:latexmath:`_{1}` (cons a:latexmath:`_{2}` (cons :latexmath:`\ldots` (cons a:latexmath:`_{n}` nil) :latexmath:`\ldots`)))

Lisp systems conventionally print lists by printing the sequence of elements, enclosed in parentheses. Thus, the data object in figure 2.4 is printed as `(1 2 3 4)`:

```scheme
(define one-through-four (list 1 2 3 4))
```

::: tp-scheme {mode="simple" id="example-030" title="Example 30" filename="example-030.scm" src="examples/example-030.scm" tracer query="one-through-four"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(1 2 3 4)
```

</details>

Be careful not to confuse the expression `(list 1 2 3 4)` with the list `(1 2 3 4)`, which is the result obtained when the expression is evaluated. Attempting to evaluate the expression `(1 2 3 4)` will signal an error when the interpreter tries to apply the procedure `1` to arguments `2`, `3`, and `4`.

We can think of:tp-ref:{href="!sicp-index-dde942ab3d552ea6" silent id="index-occ-0854"}:tp-ref:{href="!sicp-index-f55ff16a0f8dc712" silent id="index-occ-0855"} `car` as selecting the first item in the list, and of:tp-ref:{href="!sicp-index-b5ec6fcedc6890da" silent id="index-occ-0856"} `cdr` as selecting the sublist consisting of all but the first item. Nested applications of `car` and `cdr` can be used to extract the second, third, and subsequent items in the list.:tp-ref:{href="^2-9"} The constructor:tp-ref:{href="!sicp-index-eefd89851e01590a" silent id="index-occ-0861"} `cons` makes a list like the original one, but with an additional item at the beginning.

::: tp-scheme {mode="simple" id="example-031" title="Example 31" filename="example-031.scm" src="examples/example-031.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
1
(2 3 4)
2
(10 1 2 3 4)
(5 1 2 3 4)
```

</details>

The value of `nil`, used to terminate the chain of pairs, can be thought of as a sequence of no elements, the:tp-ref:{href="!sicp-index-bd94b1948a94a2fb" silent id="index-occ-0862"}:tp-ref:{href="!sicp-index-55b0db823e0daa4f" silent id="index-occ-0863"} *empty list*. The word *nil* is a contraction of the Latin word *nihil*, which means "nothing.":tp-ref:{href="^2-10"}

#### List operations:tp-ref:{href="!sicp-index-8ae172b18e44f917" silent id="index-occ-0866" data-index-range="start"}:tp-ref:{href="!sicp-index-76025451f27f98c1" silent id="index-occ-0867" data-index-range="start"} {.unnumbered}

The use of pairs to represent sequences of elements as lists is accompanied by conventional programming techniques for manipulating lists by successively:tp-ref:{href="!sicp-index-f1e54117d7087c33" silent id="index-occ-0868"}:tp-ref:{href="!sicp-index-9adcb261036f7f9b" silent id="index-occ-0869"} "`cdr`ing down" the lists. For example, the procedure:tp-ref:{href="!sicp-index-41f4cbafa3a28cd3" silent id="index-occ-0870"}`list-ref` takes as arguments a list and a number :latexmath:`n` and returns the :latexmath:`n`th item of the list. It is customary to number the elements of the list beginning with 0. The method for computing `list-ref` is the following:
- For :latexmath:`n=0`, `list-ref` should return the `car` of the list.
- Otherwise, `list-ref` should return the :latexmath:`(n-1)`st item of the `cdr` of the list.:tp-ref:{href="!sicp-index-263b6e12810dec68" silent id="index-occ-0871"}

```scheme
(define (list-ref items n)
  (if (= n 0)
      (car items)
      (list-ref (cdr items) (- n 1))))
```

::: tp-scheme {mode="simple" id="example-032" title="Example 32" filename="example-032.scm" src="examples/example-032.scm" tracer query="(list-ref squares 3)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
16
```

</details>

Often we `cdr` down the whole list. To aid in this, Scheme includes a primitive predicate:tp-ref:{href="!sicp-index-2a436b9b2eb120bc" silent id="index-occ-0872"}:tp-ref:{href="!sicp-index-15f6c0c112d0c010" silent id="index-occ-0873"}:tp-ref:{href="!sicp-index-8318b98efdb41a0f" silent id="index-occ-0874"}:tp-ref:{href="!sicp-index-98270d9a13158962" silent id="index-occ-0875"} `null?`, which tests whether its argument is the empty list. The procedure:tp-ref:{href="!sicp-index-40fec63e9b7b50ef" silent id="index-occ-0876"}:tp-ref:{href="!sicp-index-f28c4998bcb78c59" silent id="index-occ-0877"}`length`, which returns the number of items in a list, illustrates this typical pattern of use::tp-ref:{href="!sicp-index-4e5b707a87713fe9" silent id="index-occ-0878"}

```scheme
(define (length items)
  (if (null? items)
      0
      (+ 1 (length (cdr items)))))
```

```scheme
(define odds (list 1 3 5 7))
(length odds)
```

The `length`procedure implements a simple recursive plan. The reduction step is:
- The `length` of any list is 1 plus the `length` of the `cdr` of the list.
This is applied successively until we reach the base case:
- The `length` of the empty list is 0.
We could also compute `length` in an iterative style::tp-ref:{href="!sicp-index-357bd49caf3e966c" silent id="index-occ-0879"}

```scheme
(define (length items)
  (define (length-iter a count)
    (if (null? a)
        count
        (length-iter (cdr a) (+ 1 count))))
  (length-iter items 0))
```

Another conventional programming technique is to:tp-ref:{href="!sicp-index-0c2005b81eb2eb8a" silent id="index-occ-0880"}:tp-ref:{href="!sicp-index-be9bff1fe19f6794" silent id="index-occ-0881"} "`cons` up" the heads and tails of an answer list while `cdr`ing down a list, as in the procedure:tp-ref:{href="!sicp-index-cab6de676e76c9b0" silent id="index-occ-0882"}`append`, which takes two lists as arguments and combines their elements to make a new list:

::: tp-scheme {mode="simple" id="example-033" title="Example 33" filename="example-033.scm" src="examples/example-033.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(1 4 9 16 25 1 3 5 7)
(1 3 5 7 1 4 9 16 25)
```

</details>

`Append` is also implemented using a recursive plan. To `append` lists `list1` and `list2`, do the following:
- If `list1` is the empty list, then the result is just `list2`.
- Otherwise, `append` the `cdr` of `list1` and `list2`, and `cons` the `car` of `list1` onto the result::tp-ref:{href="!sicp-index-bb4736ae3e84d59e" silent id="index-occ-0883"}

```scheme
(define (append list1 list2)
  (if (null? list1)
      list2
      (cons (car list1) (append (cdr list1) list2))))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-2-17" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-17.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-18" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-18.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-19" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-19.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-20" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-20.md"}
:::

:tp-ref:{href="!sicp-index-8ae172b18e44f917" silent id="index-occ-0894" data-index-range="end"}:tp-ref:{href="!sicp-index-76025451f27f98c1" silent id="index-occ-0895" data-index-range="end"}

#### Mapping over lists:tp-ref:{href="!sicp-index-760e574c54a7a152" silent id="index-occ-0896" data-index-range="start"}:tp-ref:{href="!sicp-index-8014a6b8d4f5b9e3" silent id="index-occ-0897" data-index-range="start"} {.unnumbered}

One extremely useful operation is to apply some transformation to each element in a list and generate the list of results. For instance, the following procedure scales each number in a list by a given factor::tp-ref:{href="!sicp-index-7cd1342bb53ed8a7" silent id="index-occ-0898"}

```scheme
(define (scale-list items factor)
  (if (null? items)
      nil
      (cons (* (car items) factor)
            (scale-list (cdr items) factor))))
```

::: tp-scheme {mode="simple" id="example-038" title="Example 38" filename="example-038.scm" src="examples/example-038.scm" tracer query="(scale-list (list 1 2 3 4 5) 10)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(10 20 30 40 50)
```

</details>

We can abstract this general idea and capture it as a common pattern expressed as a higher-order procedure, just as in section 1.3. The higher-order procedure here is called `map`. `Map` takes as arguments a procedure of one argument and a list, and returns a list of the results produced by applying the procedure to each element in the list::tp-ref:{href="^2-12"}:tp-ref:{href="!sicp-index-8db00406fed18f01" silent id="index-occ-0900"}

```scheme
(define (map proc items)
  (if (null? items)
      nil
      (cons (proc (car items))
            (map proc (cdr items)))))
```

::: tp-scheme {mode="simple" id="example-039" title="Example 39" filename="example-039.scm" src="examples/example-039.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(10 2.5 11.6 17)
(1 4 9 16)
```

</details>

Now we can give a new definition of `scale-list` in terms of `map`::tp-ref:{href="!sicp-index-7cd1342bb53ed8a7" silent id="index-occ-0901"}

```scheme
(define (scale-list items factor)
  (map (lambda (x) (* x factor))
       items))
```

`Map` is an important construct, not only because it captures a common pattern, but because it establishes a higher level of abstraction in dealing with lists. In the original definition of `scale-list`, the recursive structure of the program draws attention to the element-by-element processing of the list. Defining `scale-list` in terms of `map` suppresses that level of detail and emphasizes that scaling transforms a list of elements to a list of results. The difference between the two definitions is not that the computer is performing a different process (it isn't) but that we think about the process differently. In effect, `map` helps establish an abstraction barrier that isolates the implementation of procedures that transform lists from the details of how the elements of the list are extracted and combined. Like the barriers shown in figure 2.1, this abstraction gives us the flexibility to change the low-level details of how sequences are implemented, while preserving the conceptual framework of operations that transform sequences to sequences. Section 2.2.3 expands on this use of sequences as a framework for organizing programs.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-21" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-21.md"}
:::




:strong:` `{id="sicp-exercise-2-22" data-sicp-exercise data-numbering="exercise"} Louis Reasoner tries to rewrite the first `square-list`procedure of exercise 2.21 so that it evolves an iterative process:

```scheme
(define (square-list items)
  (define (iter things answer)
    (if (null? things)
        answer
        (iter (cdr things) 
              (cons (square (car things))
                    answer))))
  (iter items nil))
```

Unfortunately, defining `square-list` this way produces the answer list in the reverse order of the one desired. Why?

Louis then tries to fix his bug by interchanging the arguments to `cons`:

```scheme
(define (square-list items)
  (define (iter things answer)
    (if (null? things)
        answer
        (iter (cdr things)
              (cons answer
                    (square (car things))))))
  (iter items nil))
```

This doesn't work either. Explain.


::: tp-scheme-interpreter-question {id="sicp-exercise-2-23" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-23.md"}
:::

:tp-ref:{href="!sicp-index-760e574c54a7a152" silent id="index-occ-0903" data-index-range="end"}:tp-ref:{href="!sicp-index-8014a6b8d4f5b9e3" silent id="index-occ-0904" data-index-range="end"}

::::: tp-note {ref="2-8" number="8" id="note-2-8"}
In this book, we use *list* to mean a chain of pairs terminated by the end-of-list marker. In contrast, the term:tp-ref:{href="!sicp-index-25e07a7c8c52cf3e" silent id="index-occ-0850"}:tp-ref:{href="!sicp-index-9990ded824071f97" silent id="index-occ-0851"} *list structure* refers to any data structure made out of pairs, not just to lists.
:::::

::::: tp-note {ref="2-9" number="9" id="note-2-9"}
Since nested applications of `car` and `cdr` are cumbersome to write, Lisp dialects provide abbreviations for them—for instance,:tp-ref:{href="!sicp-index-43d834d6d91b7a9e" silent id="index-occ-0857"}:tp-ref:{href="!sicp-index-086f7597c87ff91d" silent id="index-occ-0858"} 

(cadr :latexmath:`\langle arg \rangle`) = (car (cdr :latexmath:`\langle arg \rangle`))

 The names of all such procedures start with `c` and end with `r`. Each `a` between them stands for a:tp-ref:{href="!sicp-index-dde3bfca1e5a32f9" silent id="index-occ-0859"}:tp-ref:{href="!sicp-index-aa3161bf6654f535" silent id="index-occ-0860"} `car` operation and each `d` for a `cdr` operation, to be applied in the same order in which they appear in the name. The names `car` and `cdr` persist because simple combinations like `cadr` are pronounceable.
:::::

::::: tp-note {ref="2-10" number="10" id="note-2-10"}
It's remarkable how much energy in the standardization of Lisp dialects has been dissipated in arguments that are literally over nothing: Should `nil` be an ordinary name? Should the value of `nil` be a symbol? Should it be a list? Should it be a pair?:tp-ref:{href="!sicp-index-a6fe21343bfec14a" silent id="index-occ-0864"}  In Scheme, `nil` is an ordinary name, which we use in this section as a variable whose value is the end-of-list marker (just as `true` is an ordinary variable that has a true value). Other dialects of Lisp, including Common Lisp, treat `nil` as a special symbol. The:tp-ref:{href="!sicp-index-e564bb619a215e28" silent id="index-occ-0865"}  authors of this book, who have endured too many language standardization brawls, would like to avoid the entire issue. Once we have introduced quotation in section 2.3, we will denote the empty list as `'()` and dispense with the variable `nil` entirely.
:::::

::::: tp-note {ref="2-11" number="11" id="note-2-11"}
To define `f` and `g` using:tp-ref:{href="!sicp-index-451b5b16061ad30b" silent id="index-occ-0893"} `lambda` we would write 

```scheme
(define f (lambda (x y . z) body))
(define g (lambda w body))
```
:::::

::::: tp-note {ref="2-12" number="12" id="note-2-12"}
Scheme standardly provides a:tp-ref:{href="!sicp-index-f1ce4f599ea92d90" silent id="index-occ-0899"} `map` procedure that is more general than the one described here. This more general `map` takes a procedure of :latexmath:`n` arguments, together with :latexmath:`n` lists, and applies the procedure to all the first elements of the lists, all the second elements of the lists, and so on, returning a list of the results. For example: 

```scheme
(map + (list 1 2 3) (list 40 50 60) (list 700 800 900))
```



```text
(741 852 963)
```



```scheme
(map (lambda (x y) (+ x (* 2 y)))
     (list 1 2 3)
     (list 4 5 6))
```
:::::

### Hierarchical Structures:tp-ref:{href="!sicp-index-5b1d55f7b590300c" silent id="index-occ-0905" data-index-range="start"}:tp-ref:{href="!sicp-index-005558aabfead4c5" silent id="index-occ-0906" data-index-range="start"}:tp-ref:{href="!sicp-index-ced6c446d2d89484" silent id="index-occ-0907" data-index-range="start"}:tp-ref:{href="!sicp-index-3aea735133093243" silent id="index-occ-0908" data-index-range="start"} {#2.2.2-hierarchical-structures}

The representation of sequences in terms of lists generalizes naturally to represent sequences whose elements may themselves be sequences. For example, we can regard the object `((1 2) 3 4)` constructed by

```scheme
(cons (list 1 2) (list 3 4))
```

as a list of three items, the first of which is itself a list, `(1 2)`. Indeed, this is suggested by the form in which the result is printed by the interpreter. Figure 2.5 shows the representation of this structure in terms of pairs.



:::::::: figure {id="sicp-figure-2-5" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-15.svg)

::::::: figcaption
Structure formed by `(cons (list 1 2) (list 3 4))`.
:::::::
::::::::



Another way to think of sequences whose elements are sequences is as *trees*. The elements of the sequence are the branches of the tree, and elements that are themselves sequences are subtrees. Figure 2.6 shows the structure in figure 2.5 viewed as a tree.



:::::::: figure {id="sicp-figure-2-6" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-16.svg)

::::::: figcaption
The list structure in figure 2.5 viewed as a tree.
:::::::
::::::::



Recursion:tp-ref:{href="!sicp-index-13388fbcac8777cd" silent id="index-occ-0909"} is a natural tool for dealing with tree structures, since we can often reduce operations on trees to operations on their branches, which reduce in turn to operations on the branches of the branches, and so on, until we reach the leaves of the tree. As an example, compare the `length`procedure of section 2.2.1 with the:tp-ref:{href="!sicp-index-3f973b79492e3d59" silent id="index-occ-0910"}:tp-ref:{href="!sicp-index-04352548771a97bf" silent id="index-occ-0911"} `count-leaves`procedure, which returns the total number of leaves of a tree:

```scheme
(define x (cons (list 1 2) (list 3 4)))
```

::: tp-scheme {mode="simple" id="example-042" title="Example 42" filename="example-042.scm" src="examples/example-042.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
3
4
(((1 2) 3 4) ((1 2) 3 4))
2
8
```

</details>

To implement `count-leaves`, recall the recursive plan for computing `length`:
- `Length` of a list `x` is 1 plus `length` of the `cdr` of `x`.
- `Length` of the empty list is 0.
`Count-leaves` is similar. The value for the empty list is the same:
- `Count-leaves` of the empty list is 0.
But in the reduction step, where we strip off the `car` of the list, we must take into account that the `car` may itself be a tree whose leaves we need to count. Thus, the appropriate reduction step is
- `Count-leaves` of a tree `x` is `count-leaves` of the `car` of `x` plus `count-leaves` of the `cdr` of `x`.
Finally, by taking `car`s we reach actual leaves, so we need another base case:
- `Count-leaves` of a leaf is 1.
To aid in writing recursive procedures on trees, Scheme provides the primitive predicate:tp-ref:{href="!sicp-index-d07b56122ce5ac1e" silent id="index-occ-0912"}:tp-ref:{href="!sicp-index-3e6b28cf73b9fe55" silent id="index-occ-0913"} `pair?`, which tests whether its argument is a pair. Here is the complete procedure::tp-ref:{href="^2-13"}:tp-ref:{href="!sicp-index-3f973b79492e3d59" silent id="index-occ-0914"}

```scheme
(define (count-leaves x)
  (cond ((null? x) 0)
    ((not (pair? x)) 1)
    (else (+ (count-leaves (car x))
             (count-leaves (cdr x))))))
```


:strong:` `{id="sicp-exercise-2-24" data-sicp-exercise data-numbering="exercise"} Suppose we evaluate the expression `(list 1 (list 2 (list 3 4)))`. Give the result printed by the interpreter, the corresponding box-and-pointer structure, and the interpretation of this as a tree (as in figure 2.6).


::: tp-scheme-interpreter-question {id="sicp-exercise-2-25" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-25.md"}
:::




:strong:` `{id="sicp-exercise-2-26" data-sicp-exercise data-numbering="exercise"} Suppose we define `x` and `y` to be two lists:

```scheme
(define x (list 1 2 3))

(define y (list 4 5 6))
```

What result is printed by the interpreter in response to evaluating each of the following expressions:

```scheme
(append x y)
```

```scheme
(cons x y)
```

```scheme
(list x y)
```


::: tp-scheme-interpreter-question {id="sicp-exercise-2-27" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-27.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-28" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-28.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-29" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-29.md"}
:::

:tp-ref:{href="!sicp-index-5b1d55f7b590300c" silent id="index-occ-0921" data-index-range="end"}:tp-ref:{href="!sicp-index-005558aabfead4c5" silent id="index-occ-0922" data-index-range="end"}:tp-ref:{href="!sicp-index-ced6c446d2d89484" silent id="index-occ-0923" data-index-range="end"}:tp-ref:{href="!sicp-index-3aea735133093243" silent id="index-occ-0924" data-index-range="end"}

#### Mapping over trees:tp-ref:{href="!sicp-index-176d7545234bfcfd" silent id="index-occ-0925" data-index-range="start"}:tp-ref:{href="!sicp-index-59d1ea461ba8c5f5" silent id="index-occ-0926" data-index-range="start"} {.unnumbered}

Just as `map` is a powerful abstraction for dealing with sequences, `map` together with recursion is a powerful abstraction for dealing with trees. For instance, the `scale-tree`procedure, analogous to `scale-list` of section 2.2.1, takes as arguments a numeric factor and a tree whose leaves are numbers. It returns a tree of the same shape, where each number is multiplied by the factor. The recursive plan for `scale-tree` is similar to the one for `count-leaves`::tp-ref:{href="!sicp-index-c91024e07be81918" silent id="index-occ-0927"}

```scheme
(define (scale-tree tree factor)
  (cond ((null? tree) nil)
     ((not (pair? tree)) (* tree factor))
     (else (cons (scale-tree (car tree) factor)
                 (scale-tree (cdr tree) factor)))))
```

::: tp-scheme {mode="simple" id="example-045" title="Example 45" filename="example-045.scm" src="examples/example-045.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(10 (20 (30 40) 50) (60 70))
```

</details>

Another way to implement `scale-tree` is to regard the tree as a sequence of sub-trees and use `map`. We map over the sequence, scaling each sub-tree in turn, and return the list of results. In the base case, where the tree is a leaf, we simply multiply by the factor::tp-ref:{href="!sicp-index-c91024e07be81918" silent id="index-occ-0928"}

```scheme
(define (scale-tree tree factor)
  (map (lambda (sub-tree)
         (if (pair? sub-tree)
           (scale-tree sub-tree factor)
           (* sub-tree factor)))
       tree))
```

Many tree operations can be implemented by similar combinations of sequence operations and recursion.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-30" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-30.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-31" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-31.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-32" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-32.md"}
:::

:tp-ref:{href="!sicp-index-176d7545234bfcfd" silent id="index-occ-0932" data-index-range="end"}:tp-ref:{href="!sicp-index-59d1ea461ba8c5f5" silent id="index-occ-0933" data-index-range="end"}

::::: tp-note {ref="2-13" number="13" id="note-2-13"}
The order of the first two clauses in the `cond` matters, since the empty list satisfies `null?` and also is not a pair.
:::::

### Sequences as Conventional Interfaces:tp-ref:{href="!sicp-index-a9c782fdeb88f753" silent id="index-occ-0934" data-index-range="start"}:tp-ref:{href="!sicp-index-035ffb30a571f2b5" silent id="index-occ-0935" data-index-range="start"} {#2.2.3-sequences-as-conventional-interfaces}

In working with compound data, we've stressed how data abstraction permits us to design programs without becoming enmeshed in the details of data representations, and how abstraction preserves for us the flexibility to experiment with alternative representations. In this section, we introduce another powerful design principle for working with data structures—the use of *conventional interfaces*.

In section 1.3 we saw how program abstractions, implemented as higher-order procedures, can capture common patterns in programs that deal with numerical data. Our ability to formulate analogous operations for working with compound data depends crucially on the style in which we manipulate our data structures. Consider, for example, the following procedure, analogous to the `count-leaves`procedure of section 2.2.2, which takes a tree as argument and computes the sum of the squares of the leaves that are odd::tp-ref:{href="!sicp-index-4a3d31f331acb527" silent id="index-occ-0936"}

```scheme
(define (sum-odd-squares tree)
  (cond ((null? tree) 0)  
        ((not (pair? tree))
          (if (odd? tree) (square tree) 0))
        (else (+ (sum-odd-squares (car tree))
          (sum-odd-squares (cdr tree))))))
```

On the surface, this procedure is very different from the following one, which constructs a list of all the even Fibonacci numbers :latexmath:`{\textrm{Fib}}(k)`, where :latexmath:`k` is less than or equal to a given integer :latexmath:`n`::tp-ref:{href="!sicp-index-84b11c5023951251" silent id="index-occ-0937"}

```scheme
(define (even-fibs n)
  (define (next k)
    (if (> k n)
      nil
      (let ((f (fib k)))
        (if (even? f)
          (cons f (next (+ k 1)))
          (next (+ k 1))))))
  (next 0))
```

Despite the fact that these two procedures are structurally very different, a more abstract description of the two computations reveals a great deal of similarity. The first program
- enumerates the leaves of a tree;
- filters them, selecting the odd ones;
- squares each of the selected ones; and
- accumulates the results using `+`, starting with 0.
The second program
- enumerates the integers from 0 to :latexmath:`n`;
- computes the Fibonacci number for each integer;
- filters them, selecting the even ones; and
- accumulates the results using `cons`, starting with the empty list.



:::::::: figure {id="sicp-figure-2-7" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-17.svg)

::::::: figcaption
The signal-flow plans for the procedures `sum-odd-squares` (top) and `even-fibs` (bottom) reveal the commonality between the two programs.
:::::::
::::::::



A signal-processing engineer would find it natural to conceptualize these processes in terms of:tp-ref:{href="!sicp-index-3bab38367a853b3e" silent id="index-occ-0938"}:tp-ref:{href="!sicp-index-290f98e444e3fea7" silent id="index-occ-0939"} signals flowing through a cascade of stages, each of which implements part of the program plan, as shown in figure 2.7. In `sum-odd-squares`, we begin with an:tp-ref:{href="!sicp-index-416d3b188168cb41" silent id="index-occ-0940"} *enumerator*, which generates a "signal" consisting of the leaves of a given tree. This signal is passed through a:tp-ref:{href="!sicp-index-0e1e9caa4953f85a" silent id="index-occ-0941"} *filter*, which eliminates all but the odd elements. The resulting signal is in turn passed through a:tp-ref:{href="!sicp-index-b77cd39166473690" silent id="index-occ-0942"} *map*, which is a "transducer" that applies the `square`procedure to each element. The output of the map is then fed to an:tp-ref:{href="!sicp-index-f8b2ff94e3ba7eda" silent id="index-occ-0943"} *accumulator*, which combines the elements using `+`, starting from an initial 0. The plan for `even-fibs` is analogous.

Unfortunately, the two procedure definitions above fail to exhibit this signal-flow structure. For instance, if we examine the `sum-odd-squares`procedure, we find that the enumeration is implemented partly by the `null?` and `pair?` tests and partly by the tree-recursive structure of the procedure. Similarly, the accumulation is found partly in the tests and partly in the addition used in the recursion. In general, there are no distinct parts of either procedure that correspond to the elements in the signal-flow description. Our two procedures decompose the computations in a different way, spreading the enumeration over the program and mingling it with the map, the filter, and the accumulation. If we could organize our programs to make the signal-flow structure manifest in the procedures we write, this would increase the conceptual clarity of the resulting code.

#### Sequence Operations:tp-ref:{href="!sicp-index-befe89df4a8fba37" silent id="index-occ-0944" data-index-range="start"} {.unnumbered}

The key to organizing programs so as to more clearly reflect the signal-flow structure is to concentrate on the "signals" that flow from one stage in the process to the next. If we represent these signals as lists, then we can use list operations to implement the processing at each of the stages. For instance, we can implement the mapping stages of the signal-flow diagrams using the `map`procedure from section 2.2.1:

::: tp-scheme {mode="simple" id="example-047" title="Example 47" filename="example-047.scm" src="examples/example-047.scm" tracer query="(map square (list 1 2 3 4 5))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(1 4 9 16 25)
```

</details>

Filtering a sequence to select only those elements that satisfy a given predicate is accomplished by:tp-ref:{href="!sicp-index-0e1e9caa4953f85a" silent id="index-occ-0945"}

```scheme
(define (filter predicate sequence)
  (cond ((null? sequence) nil)
        ((predicate (car sequence))
          (cons (car sequence)
                (filter predicate (cdr sequence))))
        (else (filter predicate (cdr sequence)))))
```

For example,

::: tp-scheme {mode="simple" id="example-048" title="Example 48" filename="example-048.scm" src="examples/example-048.scm" tracer query="(filter odd? (list 1 2 3 4 5))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(1 3 5)
```

</details>

Accumulations can be implemented by:tp-ref:{href="!sicp-index-81ddc96e01a1955b" silent id="index-occ-0946"}

```scheme
(define (accumulate op initial sequence)
  (if (null? sequence)
    initial
    (op (car sequence)
        (accumulate op initial (cdr sequence)))))
```

::: tp-scheme {mode="simple" id="example-049" title="Example 49" filename="example-049.scm" src="examples/example-049.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
15
120
(1 2 3 4 5)
```

</details>

All that remains to implement signal-flow diagrams is to enumerate the sequence of elements to be processed. For `even-fibs`, we need to generate the sequence of integers in a given range, which we can do as follows::tp-ref:{href="!sicp-index-533c61738646cd89" silent id="index-occ-0947"}

```scheme
(define (enumerate-interval low high)
   (if (> low high)
      nil
      (cons low (enumerate-interval (+ low 1) high))))
```

::: tp-scheme {mode="simple" id="example-050" title="Example 50" filename="example-050.scm" src="examples/example-050.scm" tracer query="(enumerate-interval 2 7)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(2 3 4 5 6 7)
```

</details>

To enumerate the leaves of a tree, we can use:tp-ref:{href="^2-14"}:tp-ref:{href="!sicp-index-6fa552c4606fef52" silent id="index-occ-0949"}:tp-ref:{href="!sicp-index-906732a54fd1c833" silent id="index-occ-0950"}

```scheme
(define (enumerate-tree tree)
   (cond ((null? tree) nil)
         ((not (pair? tree)) (list tree))
         (else (append (enumerate-tree (car tree))
                       (enumerate-tree (cdr tree))))))
```

::: tp-scheme {mode="simple" id="example-051" title="Example 51" filename="example-051.scm" src="examples/example-051.scm" tracer query="(enumerate-tree (list 1 (list 2 (list 3 4)) 5))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(1 2 3 4 5)
```

</details>

Now we can reformulate `sum-odd-squares` and `even-fibs` as in the signal-flow diagrams. For `sum-odd-squares`, we enumerate the sequence of leaves of the tree, filter this to keep only the odd numbers in the sequence, square each element, and sum the results::tp-ref:{href="!sicp-index-4a3d31f331acb527" silent id="index-occ-0951"}

```scheme
(define (sum-odd-squares tree)
   (accumulate +
               0
               (map square
                 (filter odd?
                  (enumerate-tree tree)))))
```

For `even-fibs`, we enumerate the integers from 0 to :latexmath:`n`, generate the Fibonacci number for each of these integers, filter the resulting sequence to keep only the even elements, and accumulate the results into a list::tp-ref:{href="!sicp-index-84b11c5023951251" silent id="index-occ-0952"}

```scheme
(define (even-fibs n)
   (accumulate cons
               nil
               (filter even?
                 (map fib
                      (enumerate-interval 0 n)))))
```

The value of expressing programs as sequence operations is that this helps us make program designs that are modular, that is, designs that are constructed by combining relatively independent pieces. We can encourage modular design by providing a library of standard components together with a conventional interface for connecting the components in flexible ways.

Modular construction:tp-ref:{href="!sicp-index-5ac6f57eb5fb50e5" silent id="index-occ-0953"}:tp-ref:{href="!sicp-index-cc7247fbbb58f38e" silent id="index-occ-0954"} is a powerful strategy for controlling complexity in engineering design. In real signal-processing applications, for example, designers regularly build systems by cascading elements selected from standardized families of filters and transducers. Similarly, sequence operations provide a library of standard program elements that we can mix and match. For instance, we can reuse pieces from the `sum-odd-squares` and `even-fibs`procedures in a program that constructs a list of the squares of the first :latexmath:`n+1` Fibonacci numbers:

```scheme
(define (list-fib-squares n)
  (accumulate cons
              nil
              (map square
                   (map fib
                        (enumerate-interval 0 n)))))
```

::: tp-scheme {mode="simple" id="example-052" title="Example 52" filename="example-052.scm" src="examples/example-052.scm" query="(list-fib-squares 10)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(0 1 1 4 9 25 64 169 441 1156 3025)
```

</details>

We can rearrange the pieces and use them in computing the product of the squares of the odd integers in a sequence:

```scheme
(define (product-of-squares-of-odd-elements sequence)
  (accumulate *
              1
              (map square
                (filter odd? sequence))))
```

::: tp-scheme {mode="simple" id="example-053" title="Example 53" filename="example-053.scm" src="examples/example-053.scm" tracer query="(product-of-squares-of-odd-elements (list 1 2 3 4 5))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
225
```

</details>

We can also formulate conventional data-processing applications in terms of sequence operations. Suppose we have a sequence of personnel records and we want to find the salary of the highest-paid programmer. Assume that we have a selector `salary` that returns the salary of a record, and a predicate `programmer?` that tests if a record is for a programmer. Then we can write

```scheme
(define (salary-of-highest-paid-programmer records)
  (accumulate max
              0
              (map salary
                   (filter programmer? records))))
```

These examples give just a hint of the vast range of operations that can be expressed as sequence operations.:tp-ref:{href="^2-15"}

Sequences, implemented here as lists, serve as a conventional interface that permits us to combine processing modules. Additionally, when we uniformly represent structures as sequences, we have localized the data-structure dependencies in our programs to a small number of sequence operations. By changing these, we can experiment with alternative representations of sequences, while leaving the overall design of our programs intact. We will exploit this capability in section 3.5, when we generalize the sequence-processing paradigm to admit infinite sequences.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-33" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-33.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-34" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-34.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-35" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-35.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-36" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-36.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-37" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-37.md"}
:::




:strong:` `{id="sicp-exercise-2-38" data-sicp-exercise data-numbering="exercise"} The:tp-ref:{href="!sicp-index-fd52fd147448ef15" silent id="index-occ-0979"}:tp-ref:{href="!sicp-index-80b73b02ce2e4c58" silent id="index-occ-0980"} `accumulate`procedure is also known as `fold-right`, because it combines the first element of the sequence with the result of combining all the elements to the right. There is also a `fold-left`, which is similar to `fold-right`, except that it combines elements working in the opposite direction::tp-ref:{href="!sicp-index-c79b5bd91c88d912" silent id="index-occ-0981"}

```scheme
(define (fold-left op initial sequence)
  (define (iter result rest)
    (if (null? rest)
      result
      (iter (op result (car rest))
            (cdr rest))))
  (iter initial sequence))
```

What are the values of

```scheme
(fold-right / 1 (list 1 2 3))
```

```scheme
(fold-left / 1 (list 1 2 3))
```

```scheme
(fold-right list nil (list 1 2 3))
```

```scheme
(fold-left list nil (list 1 2 3))
```

Give a property that `op` should satisfy to guarantee that `fold-right` and `fold-left` will produce the same values for any sequence.


::: tp-scheme-interpreter-question {id="sicp-exercise-2-39" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-39.md"}
:::

:tp-ref:{href="!sicp-index-befe89df4a8fba37" silent id="index-occ-0983" data-index-range="end"}

#### Nested Mappings:tp-ref:{href="!sicp-index-21a51c4202a9f470" silent id="index-occ-0984" data-index-range="start"} {.unnumbered}

We can extend the sequence paradigm to include many computations that are commonly expressed using nested loops.:tp-ref:{href="^2-18"} Consider this problem: Given a positive integer :latexmath:`n`, find all ordered pairs of distinct positive integers :latexmath:`i` and :latexmath:`j`, where :latexmath:`1\leq j < i\leq n`, such that :latexmath:`i +j` is prime. For example, if :latexmath:`n` is 6, then the pairs are the following:



```latexmath
\begin{array}{c|ccccccc}
i & 2 & 3 & 4 & 4 & 5 & 6 & 6 \\
j & 1 & 2 & 1 & 3 & 2 & 1 & 5 \\
\hline
i+j & 3 & 5 & 5 & 7 & 7 & 7 & 11
\end{array}
```



A natural way to organize this computation is to generate the sequence of all ordered pairs of positive integers less than or equal to :latexmath:`n`, filter to select those pairs whose sum is prime, and then, for each pair :latexmath:`(i, j)` that passes through the filter, produce the triple :latexmath:`(i, j, i+j)`.

Here is a way to generate the sequence of pairs: For each integer :latexmath:`i\leq n`, enumerate the integers :latexmath:`j < i`, and for each such :latexmath:`i` and :latexmath:`j` generate the pair :latexmath:`(i, j)`. In terms of sequence operations, we map along the sequence `(enumerate-interval 1 n)`. For each :latexmath:`i` in this sequence, we map along the sequence `(enumerate-interval 1 (- i 1))`. For each :latexmath:`j` in this latter sequence, we generate the pair `(list i j)`. This gives us a sequence of pairs for each :latexmath:`i`. Combining all the sequences for all the :latexmath:`i` (by accumulating with `append`) produces the required sequence of pairs::tp-ref:{href="^2-19"}

```scheme
;; replace n below by the desired number
(accumulate append
  nil
  (map (lambda (i)
         (map (lambda (j) (list i j))
              (enumerate-interval 1 (- i 1))))
       (enumerate-interval 1 n)))
```

The combination of mapping and accumulating with `append` is so common in this sort of program that we will isolate it as a separate procedure::tp-ref:{href="!sicp-index-c88f0e4b633aba8e" silent id="index-occ-0988"}

```scheme
(define (flatmap proc seq)
  (accumulate append nil (map proc seq)))
```

Now filter this sequence of pairs to find those whose sum is prime. The filter predicate is called for each element of the sequence; its argument is a pair and it must extract the integers from the pair. Thus, the predicate to apply to each element in the sequence is

```scheme
(define (prime-sum? pair)
  (prime? (+ (car pair) (cadr pair))))
```

Finally, generate the sequence of results by mapping over the filtered pairs using the following procedure, which constructs a triple consisting of the two elements of the pair along with their sum:

```scheme
(define (make-pair-sum pair)
  (list (car pair) (cadr pair) (+ (car pair) (cadr pair))))
```

Combining all these steps yields the complete procedure::tp-ref:{href="!sicp-index-7d4984f0d42a7b6b" silent id="index-occ-0989"}

```scheme
(define (prime-sum-pairs n)
  (map make-pair-sum
       (filter prime-sum?
               (flatmap
                 (lambda (i)
                   (map (lambda (j) (list i j))
                        (enumerate-interval 1 (- i 1))))
                 (enumerate-interval 1 n)))))
```

Nested mappings are also useful for sequences other than those that enumerate intervals. Suppose we wish to generate all the:tp-ref:{href="!sicp-index-5fcf7c113eb838ec" silent id="index-occ-0990"}:tp-ref:{href="!sicp-index-8e05c3cf2bba3832" silent id="index-occ-0991"} permutations of a set :latexmath:`S`; that is, all the ways of ordering the items in the set. For instance, the permutations of :latexmath:`\{1, 2, 3\}` are :latexmath:`\{1, 2, 3\}`, :latexmath:`\{ 1, 3, 2\}`, :latexmath:`\{2, 1, 3\}`, :latexmath:`\{ 2, 3, 1\}`, :latexmath:`\{ 3, 1, 2\}`, and :latexmath:`\{ 3, 2, 1\}`. Here is a plan for generating the permutations of :latexmath:`S`: For each item :latexmath:`x` in :latexmath:`S`, recursively generate the sequence of permutations of :latexmath:`S-x`,:tp-ref:{href="^2-20"} and adjoin :latexmath:`x` to the front of each one. This yields, for each :latexmath:`x` in :latexmath:`S`, the sequence of permutations of :latexmath:`S` that begin with :latexmath:`x`. Combining these sequences for all :latexmath:`x` gives all the permutations of :latexmath:`S`::tp-ref:{href="^2-21"}:tp-ref:{href="!sicp-index-8f21d3862cee872c" silent id="index-occ-0996"}

```scheme
(define (permutations s)
  (if (null? s)             ; empty set?
    (list nil)              ; sequence containing empty set
    (flatmap (lambda (x)
               (map (lambda (p) (cons x p))
                    (permutations (remove x s))))
             s)))
```

Notice how this strategy reduces the problem of generating permutations of :latexmath:`S` to the problem of generating the permutations of sets with fewer elements than :latexmath:`S`. In the terminal case, we work our way down to the empty list, which represents a set of no elements. For this, we generate `(list nil)`, which is a sequence with one item, namely the set with no elements. The `remove`procedure used in `permutations` returns all the items in a given sequence except for a given item. This can be expressed as a simple filter::tp-ref:{href="!sicp-index-6004b1292fc64fbd" silent id="index-occ-0997"}

```scheme
(define (remove item sequence)
  (filter (lambda (x) (not (= x item)))
          sequence))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-2-40" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-40.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-41" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-41.md"}
:::





:::::::: figure {id="sicp-figure-2-8" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-23.svg)

::::::: figcaption
A solution to the eight-queens puzzle.
:::::::
::::::::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-42" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-42.md"}
:::




:strong:` `{id="sicp-exercise-2-43" data-sicp-exercise data-numbering="exercise"} Louis Reasoner is having a terrible time doing exercise 2.42. His `queens`procedure seems to work, but it runs extremely slowly. (Louis never does manage to wait long enough for it to solve even the :latexmath:`6\times 6` case.) When Louis asks Eva Lu Ator for help, she points out that he has interchanged the order of the nested mappings in the `flatmap`, writing it as

```scheme
(flatmap
  (lambda (new-row)
    (map (lambda (rest-of-queens)
           (adjoin-position new-row k rest-of-queens))
         (queen-cols (- k 1))))
  (enumerate-interval 1 board-size))
```

Explain why this interchange makes the program run slowly. Estimate how long it will take Louis's program to solve the eight-queens puzzle, assuming that the program in exercise 2.42 solves the puzzle in time :latexmath:`T`.
:tp-ref:{href="!sicp-index-a9c782fdeb88f753" silent id="index-occ-1003" data-index-range="end"}:tp-ref:{href="!sicp-index-035ffb30a571f2b5" silent id="index-occ-1004" data-index-range="end"}:tp-ref:{href="!sicp-index-21a51c4202a9f470" silent id="index-occ-1005" data-index-range="end"}

::::: tp-note {ref="2-14" number="14" id="note-2-14"}
This is, in fact, precisely the:tp-ref:{href="!sicp-index-5d2b46a36674943e" silent id="index-occ-0948"} `fringe`procedure from exercise 2.28. Here we've renamed it to emphasize that it is part of a family of general sequence-manipulation procedures.
:::::

::::: tp-note {ref="2-15" number="15" id="note-2-15"}
:tp-ref:{href="!sicp-index-c625116a02857876" silent id="index-occ-0955"}Richard :tp-ref:{href="@SICP-BIB-105" label="Waters (1979)"} developed a program that automatically analyzes traditional:tp-ref:{href="!sicp-index-54bf34f1f3abc663" silent id="index-occ-0956"}  Fortran programs, viewing them in terms of maps, filters, and accumulations. He found that fully 90 percent of the code in the Fortran Scientific Subroutine Package fits neatly into this paradigm. One of the reasons for the success of Lisp as a programming language is that lists provide a standard medium for expressing ordered collections so that they can be manipulated using higher-order operations. Many modern languages, such as Python, have learned this lesson.
:::::

::::: tp-note {ref="2-16" number="16" id="note-2-16"}
According to:tp-ref:{href="!sicp-index-30be2dfec7d91c0a" silent id="index-occ-0962"}  :tp-ref:{href="@KNU97B" label="Knuth (1997b)"}, this rule was formulated by:tp-ref:{href="!sicp-index-822ea71079b88561" silent id="index-occ-0963"}  W. G. Horner early in the nineteenth century, but the method was actually used by Newton over a hundred years earlier. Horner's rule evaluates the polynomial using fewer additions and multiplications than does the straightforward method of first computing :latexmath:`a_{n} x^n`, then adding :latexmath:`a_{n-1}x^{n-1}`, and so on. In fact, it is possible to prove that any algorithm for evaluating arbitrary polynomials must use at least as many additions and multiplications as does Horner's rule, and thus Horner's rule is an:tp-ref:{href="!sicp-index-127b2bf0fe2b37a8" silent id="index-occ-0964"}:tp-ref:{href="!sicp-index-fd21c7643bf72d81" silent id="index-occ-0965"}  optimal algorithm for polynomial evaluation. This was proved (for the number of additions) by:tp-ref:{href="!sicp-index-27f48ea08eeb8277" silent id="index-occ-0966"}  A. M. Ostrowski in a 1954 paper that essentially founded the modern study of optimal algorithms. The analogous statement for multiplications was proved by:tp-ref:{href="!sicp-index-f8076e086c3c7d16" silent id="index-occ-0967"}  V. Y. Pan in 1966. The book by:tp-ref:{href="!sicp-index-0cce28607eeddae9" silent id="index-occ-0968"}:tp-ref:{href="!sicp-index-11edde7640ad3ced" silent id="index-occ-0969"} :tp-ref:{href="@BOR75" label="Borodin and Munro (1975)"} provides an overview of these and other results about optimal algorithms.
:::::

::::: tp-note {ref="2-17" number="17" id="note-2-17"}
This definition uses  the extended version of `map` described in footnote 12.
:::::

::::: tp-note {ref="2-18" number="18" id="note-2-18"}
This approach to nested mappings was shown to us by:tp-ref:{href="!sicp-index-f54aa51ac06defca" silent id="index-occ-0985"}  David Turner, whose languages:tp-ref:{href="!sicp-index-c6fe42754e81c164" silent id="index-occ-0986"}  KRC and:tp-ref:{href="!sicp-index-6f50039ac2e4854f" silent id="index-occ-0987"}  Miranda provide elegant formalisms for dealing with these constructs. The examples in this section (see also exercise 2.42) are adapted from :tp-ref:{href="@TUR81" label="Turner 1981"}. In section 3.5.3, we'll see how this approach generalizes to infinite sequences.
:::::

::::: tp-note {ref="2-19" number="19" id="note-2-19"}
We're representing a pair here as a list of two elements rather than as a Lisp pair. Thus, the "pair":latexmath:`(i, j)` is represented as `(list i j)`, not `(cons i j)`.
:::::

::::: tp-note {ref="2-20" number="20" id="note-2-20"}
The set :latexmath:`S-x` is the set of all elements of :latexmath:`S`, excluding :latexmath:`x`.
:::::

::::: tp-note {ref="2-21" number="21" id="note-2-21"}
:tp-ref:{href="!sicp-index-25c1992ac79730cc" silent id="index-occ-0992"}:tp-ref:{href="!sicp-index-5c4b003f47a1620f" silent id="index-occ-0993"}:tp-ref:{href="!sicp-index-0321d9867a14670a" silent id="index-occ-0994"}:tp-ref:{href="!sicp-index-65aaad91fd962e8d" silent id="index-occ-0995"}Semicolons in Scheme code are used to introduce *comments*. Everything from the semicolon to the end of the line is ignored by the interpreter. In this book we don't use many comments; we try to make our programs self-documenting by using descriptive names.
:::::

### Example: A Picture Language:tp-ref:{href="!sicp-index-fd5f321e1a7b825c" silent id="index-occ-1006" data-index-range="start"} {#2.2.4-example%3A-a-picture-language}

This section presents a simple language for drawing pictures that illustrates the power of data abstraction and closure, and also exploits higher-order procedures in an essential way. The language is designed to make it easy to experiment with patterns such as the ones in figure 2.9, which are composed of repeated elements that are shifted and scaled.:tp-ref:{href="^2-22"} In this language, the data objects being combined are represented as procedures rather than as list structure. Just as `cons`, which satisfies the:tp-ref:{href="!sicp-index-405ed9a7d955980a" silent id="index-occ-1009"} closure property, allowed us to easily build arbitrarily complicated list structure, the operations in this language, which also satisfy the closure property, allow us to easily build arbitrarily complicated patterns.



:::::::: figure {id="sicp-figure-2-9" data-sicp-figure data-numbering="figure"}
![](docs/img_original/2.9.svg)

::::::: figcaption
Designs generated with the picture language.
:::::::
::::::::



#### The picture language {.unnumbered}

When we began our study of programming in section 1.1, we emphasized the importance of describing a language by focusing on the language's primitives, its means of combination, and its means of abstraction. We'll follow that framework here.

Part of the elegance of this picture language is that there is only one kind of element, called a:tp-ref:{href="!sicp-index-62c1fce15b5ee17a" silent id="index-occ-1010"} *painter*. A painter draws an image that is shifted and scaled to fit within a designated:tp-ref:{href="!sicp-index-452979371fba6352" silent id="index-occ-1011"} parallelogram-shaped frame. For example, there's a primitive painter we'll call `wave` that makes a crude line drawing, as shown in figure 2.10.



:::::::: figure {id="sicp-figure-2-10" data-sicp-figure data-numbering="figure"}
![](docs/img_original/2.10.svg)

::::::: figcaption
Images produced by the `wave` painter, with respect to four different frames. The frames, shown with dashed lines, are not part of the images.
:::::::
::::::::



The actual shape of the drawing depends on the frame—all four images in figure 2.10 are produced by the same `wave` painter, but with respect to four different frames. Painters can be more elaborate than this: The primitive painter called `rogers` paints a picture of MIT's founder, William Barton Rogers, as shown in figure 2.11.:tp-ref:{href="^2-23"} The four images in figure 2.11 are drawn with respect to the same four frames as the `wave` images in figure 2.10.



:::::::: figure {id="sicp-figure-2-11" data-sicp-figure data-numbering="figure"}
![](docs/img_original/2.11.svg)

::::::: figcaption
Images of William Barton Rogers, founder and first president of MIT, painted with respect to the same four frames as in figure 2.10 (original image courtesy MIT Museum).
:::::::
::::::::



To combine images, we use various:tp-ref:{href="!sicp-index-155a3fa82d1c2715" silent id="index-occ-1017"} operations that construct new painters from given painters. For example, the:tp-ref:{href="!sicp-index-ebcf7b3e3f2b1938" silent id="index-occ-1018"} `beside` operation takes two painters and produces a new, compound painter that draws the first painter's image in the left half of the frame and the second painter's image in the right half of the frame. Similarly,:tp-ref:{href="!sicp-index-f11222221956366b" silent id="index-occ-1019"} `below` takes two painters and produces a compound painter that draws the first painter's image below the second painter's image. Some operations transform a single painter to produce a new painter. For example,:tp-ref:{href="!sicp-index-cc1f0b4b73e17579" silent id="index-occ-1020"} `flip-vert` takes a painter and produces a painter that draws its image upside-down, and:tp-ref:{href="!sicp-index-04ce679eaa8c3594" silent id="index-occ-1021"} `flip-horiz` produces a painter that draws the original painter's image left-to-right reversed.

Figure 2.12 shows the drawing of a painter called `wave4` that is built up in two stages starting from `wave`:

```scheme
(define wave2
  (beside wave (flip-vert wave)))
(define wave4
  (below wave2 wave2))
```

In building up a complex image in this manner we are exploiting the fact that painters are:tp-ref:{href="!sicp-index-405ed9a7d955980a" silent id="index-occ-1022"} closed under the language's means of combination. The `beside` or `below` of two painters is itself a painter; therefore, we can use it as an element in making more complex painters. As with building up list structure using `cons`, the closure of our data under the means of combination is crucial to the ability to create complex structures while using only a few operations.



:::::::: figure {id="sicp-figure-2-12" data-sicp-figure data-numbering="figure"}
![](docs/img_original/2.12.svg)

```scheme
(define wave2
  (beside wave (flip-vert wave)))
(define wave4
  (below wave2 wave2))
```

::::::: figcaption
Creating a complex figure, starting from the `wave` painter of figure 2.10.
:::::::
::::::::



Once we can combine painters, we would like to be able to abstract typical patterns of combining painters. We will implement the painter operations as Scheme procedures. This means that we don't need a special abstraction mechanism in the picture language: Since the means of combination are ordinary Scheme procedures, we automatically have the capability to do anything with painter operations that we can do with procedures. For example, we can abstract the pattern in `wave4` as:tp-ref:{href="!sicp-index-77535a6de511cf62" silent id="index-occ-1023"}

```scheme
(define (flipped-pairs painter)
  (let ((painter2 (beside painter (flip-vert painter))))
    (below painter2 painter2)))
```

and define`wave4` as an instance of this pattern:

```scheme
(define wave4 (flipped-pairs wave))
```



:::::::: figure {id="sicp-figure-2-13" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-37.svg)

::::::: figcaption
Recursive plans for `right-split` and `corner-split`.
:::::::
::::::::



We can also define recursive operations. Here's one that makes painters split and branch towards the right as shown in figures 2.13 and 2.14::tp-ref:{href="!sicp-index-621af03665bb236c" silent id="index-occ-1024"}

```scheme
(define (right-split painter n)
  (if (= n 0)
    painter
    (let ((smaller (right-split painter (- n 1))))
      (beside painter (below smaller smaller)))))
```

We can produce balanced patterns by branching upwards as well as towards the right (see exercise 2.44 and figures ?? and ??)::tp-ref:{href="!sicp-index-0667b4727a8afe06" silent id="index-occ-1025"}

```scheme
(define (corner-split painter n)
  (if (= n 0)
    painter
    (let ((up (up-split painter (- n 1)))
          (right (right-split painter (- n 1))))
      (let ((top-left (beside up up))
            (bottom-right (below right right))
            (corner (corner-split painter (- n 1))))
        (beside (below painter top-left)
                (below bottom-right corner))))))
```



:::::::: figure {id="sicp-figure-2-14" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig2.14b.std.svg)

::::::: figcaption
The recursive operation `right-split` applied to the painters `wave` and `rogers`. Combining four `corner-split` figures produces symmetric `square-limit` as shown in figure 2.9.
:::::::
::::::::



By placing four copies of a `corner-split` appropriately, we obtain a pattern called `square-limit`, whose application to `wave` and `rogers` is shown in figure 2.9::tp-ref:{href="!sicp-index-ab567c072e94d308" silent id="index-occ-1026"}

```scheme
(define (square-limit painter n)
  (let ((quarter (corner-split painter n)))
    (let ((half (beside (flip-horiz quarter) quarter)))
      (below (flip-vert half) half))))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-2-44" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-44.md"}
:::



#### Higher-order operations:tp-ref:{href="!sicp-index-fb9cda414476ccc5" silent id="index-occ-1028"} {.unnumbered}

In addition to abstracting patterns of combining painters, we can work at a higher level, abstracting patterns of combining painter operations. That is, we can view the painter operations as elements to manipulate and can write means of combination for these elements—procedures that take painter operations as arguments and create new painter operations.

For example, `flipped-pairs` and `square-limit` each arrange four copies of a painter's image in a square pattern; they differ only in how they orient the copies. One way to abstract this pattern of painter combination is with the following procedure, which takes four one-argument painter operations and produces a painter operation that transforms a given painter with those four operations and arranges the results in a square.`Tl`,`tr`, `bl`, and `br` are the transformations to apply to the top left copy, the top right copy, the bottom left copy, and the bottom right copy, respectively.:tp-ref:{href="!sicp-index-3bbb1dc74081be24" silent id="index-occ-1029"}

```scheme
(define (square-of-four tl tr bl br)
  (lambda (painter)
    (let ((top (beside (tl painter) (tr painter)))
          (bottom (beside (bl painter) (br painter))))
      (below bottom top))))
```

Then `flipped-pairs` can be defined in terms of `square-of-four` as follows::tp-ref:{href="^2-24"}:tp-ref:{href="!sicp-index-77535a6de511cf62" silent id="index-occ-1031"}

```scheme
(define (flipped-pairs painter)
  (let ((combine4 (square-of-four identity flip-vert
                                  identity flip-vert)))
    (combine4 painter)))
```

and `square-limit` can be expressed as:tp-ref:{href="^2-25"}:tp-ref:{href="!sicp-index-ab567c072e94d308" silent id="index-occ-1032"}

```scheme
(define (square-limit painter n)
  (let ((combine4 (square-of-four flip-horiz identity
                                  rotate180 flip-vert)))
    (combine4 (corner-split painter n))))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-2-45" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-45.md"}
:::



#### Frames:tp-ref:{href="!sicp-index-452979371fba6352" silent id="index-occ-1034"} {.unnumbered}

Before we can show how to implement painters and their means of combination, we must first consider:tp-ref:{href="!sicp-index-5dbc3195ebe4d491" silent id="index-occ-1035"} frames. A frame can be described by three vectors—an origin vector and two edge vectors. The origin vector specifies the offset of the frame's origin from some absolute origin in the plane, and the edge vectors specify the offsets of the frame's corners from its origin. If the edges are perpendicular, the frame will be rectangular. Otherwise the frame will be a more general parallelogram.

Figure 2.15 shows a frame and its associated vectors. In accordance with data abstraction, we need not be specific yet about how frames are represented, other than to say that there is a constructor:tp-ref:{href="!sicp-index-02cd27c76761a82a" silent id="index-occ-1036"} `make-frame`, which takes three vectors and produces a frame, and three corresponding selectors:tp-ref:{href="!sicp-index-23f612d56f564e8c" silent id="index-occ-1037"} `origin-frame`,:tp-ref:{href="!sicp-index-f55019c9053a0d0f" silent id="index-occ-1038"}`edge1-frame`, and:tp-ref:{href="!sicp-index-14d19f5581a0378d" silent id="index-occ-1039"} `edge2-frame` (see exercise 2.47).



:::::::: figure {id="sicp-figure-2-15" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-42.svg)

::::::: figcaption
A frame is described by three vectors—an origin and two edges.
:::::::
::::::::



We will use coordinates in the:tp-ref:{href="!sicp-index-89e10c3620821e6d" silent id="index-occ-1040"} unit square (:latexmath:`0\leq x, y\leq 1`) to specify images. With each frame, we associate a:tp-ref:{href="!sicp-index-791aff1d21fe1e7a" silent id="index-occ-1041"} *frame coordinate map*, which will be used to shift and scale images to fit the frame. The map transforms the unit square into the frame by mapping the vector :latexmath:`\mathbf{v}=(x, y)` to the vector sum



```latexmath
\text{Origin(Frame)} + x\cdot \text{ Edge}_1\text{ (Frame)}
      + y\cdot \text{ Edge}_2\text{ (Frame)}
```



For example, :latexmath:`(0, 0)` is mapped to the origin of the frame, :latexmath:`(1, 1)` to the vertex diagonally opposite the origin, and :latexmath:`(0.5, 0.5)` to the center of the frame. We can create a frame's coordinate map with the following procedure::tp-ref:{href="^2-26"}:tp-ref:{href="!sicp-index-c49c0b0f9c5194f0" silent id="index-occ-1042"}

```scheme
(define (frame-coord-map frame)
  (lambda (v)
    (add-vect
      (origin-frame frame)
      (add-vect (scale-vect (xcor-vect v)
                            (edge1-frame frame))
                (scale-vect (ycor-vect v)
                            (edge2-frame frame))))))
```

Observe that applying `frame-coord-map` to a frame returns a procedure that, given a vector, returns a vector. If the argument vector is in the unit square, the result vector will be in the frame. For example,

```scheme
((frame-coord-map a-frame) (make-vect 0 0))
```

returns the same vector as

```scheme
(origin-frame a-frame)
```

::: tp-scheme-interpreter-question {id="sicp-exercise-2-46" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-46.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-47" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-47.md"}
:::



#### Painters {.unnumbered}

A painter is represented as a:tp-ref:{href="!sicp-index-b192b716d901f490" silent id="index-occ-1052"} procedure that, given a frame as argument, draws a particular image shifted and scaled to fit the frame. That is to say, if `p` is a painter and `f` is a frame, then we produce `p`'s image in `f` by calling `p` with `f` as argument.

The details of how primitive painters are implemented depend on the particular characteristics of the graphics system and the type of image to be drawn. For instance, suppose we have a procedure:tp-ref:{href="!sicp-index-fbd121f034b4829b" silent id="index-occ-1053"}`draw-line` that draws a line on the screen between two specified points. Then we can create painters for line drawings, such as the `wave` painter in figure 2.10, from lists of line segments as follows::tp-ref:{href="^2-27"}:tp-ref:{href="!sicp-index-d405031faa9a9f88" silent id="index-occ-1054"}

```scheme
(define (segments->painter segment-list)
  (lambda (frame)
    (for-each
      (lambda (segment)
        (draw-line
          ((frame-coord-map frame) (start-segment segment))
          ((frame-coord-map frame) (end-segment segment))))
      segment-list)))
```

The segments are given using coordinates with respect to the unit square. For each segment in the list, the painter transforms the segment endpoints with the frame coordinate map and draws a line between the transformed points.

Representing painters as procedures erects a powerful abstraction barrier in the picture language. We can create and intermix all sorts of primitive painters, based on a variety of graphics capabilities. The details of their implementation do not matter. Any procedure can serve as a painter, provided that it takes a frame as argument and draws something scaled to fit the frame.:tp-ref:{href="^2-28"}

::: tp-scheme-interpreter-question {id="sicp-exercise-2-48" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-48.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-49" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-49.md"}
:::



#### Transforming and combining painters:tp-ref:{href="!sicp-index-f29eb49f9f586a22" silent id="index-occ-1059"} {.unnumbered}

An operation on painters (such as `flip-vert` or `beside`) works by creating a painter that invokes the original painters with respect to frames derived from the argument frame. Thus, for example, `flip-vert` doesn't have to know how a painter works in order to flip it—it just has to know how to turn a frame upside down: The flipped painter just uses the original painter, but in the inverted frame.

Painter operations are based on the procedure`transform-painter`, which takes as arguments a painter and information on how to transform a frame and produces a new painter. The transformed painter, when called on a frame, transforms the frame and calls the original painter on the transformed frame. The arguments to `transform-painter` are points (represented as vectors) that specify the corners of the new frame: When mapped into the frame, the first point specifies the new frame's origin and the other two specify the ends of its edge vectors. Thus, arguments within the unit square specify a frame contained within the original frame.:tp-ref:{href="!sicp-index-fd1adc737dd410df" silent id="index-occ-1060"}

```scheme
(define (transform-painter painter origin corner1 corner2)
  (lambda (frame)
    (let ((m (frame-coord-map frame)))
      (let ((new-origin (m origin)))
        (painter
          (make-frame new-origin
            (sub-vect (m corner1) new-origin)
            (sub-vect (m corner2) new-origin)))))))
```

Here's how to flip painter images vertically::tp-ref:{href="!sicp-index-cc1f0b4b73e17579" silent id="index-occ-1061"}

```scheme
(define (flip-vert painter)
  (transform-painter painter
    (make-vect 0.0 1.0)   ; new origin
    (make-vect 1.0 1.0)   ; new end of edge1
    (make-vect 0.0 0.0))) ; new end of edge2
```

Using `transform-painter`, we can easily define new transformations. For example, we can define a painter that shrinks its image to the upper-right quarter of the frame it is given::tp-ref:{href="!sicp-index-5c6e4e5af7285910" silent id="index-occ-1062"}

```scheme
(define (shrink-to-upper-right painter)
  (transform-painter painter
    (make-vect 0.5 0.5)
    (make-vect 1.0 0.5)
    (make-vect 0.5 1.0)))
```

Other transformations rotate images counterclockwise by 90 degrees:tp-ref:{href="^2-29"}:tp-ref:{href="!sicp-index-6944df6347d9f288" silent id="index-occ-1063"}

```scheme
(define (rotate90 painter)
  (transform-painter painter
    (make-vect 1.0 0.0)
    (make-vect 1.0 1.0)
    (make-vect 0.0 0.0)))
```

or squash images towards the center of the frame::tp-ref:{href="^2-30"}:tp-ref:{href="!sicp-index-b1e8de55387cae9e" silent id="index-occ-1064"}

```scheme
(define (squash-inwards painter)
  (transform-painter painter
    (make-vect 0.0 0.0)
    (make-vect 0.65 0.35)
    (make-vect 0.35 0.65)))
```

Frame transformation is also the key to defining means of combining two or more painters. The `beside`procedure, for example, takes two painters, transforms them to paint in the left and right halves of an argument frame respectively, and produces a new, compound painter. When the compound painter is given a frame, it calls the first transformed painter to paint in the left half of the frame and calls the second transformed painter to paint in the right half of the frame::tp-ref:{href="!sicp-index-ebcf7b3e3f2b1938" silent id="index-occ-1065"}

```scheme
(define (beside painter1 painter2)
  (let ((split-point (make-vect 0.5 0.0)))
    (let ((paint-left
            (transform-painter painter1
              (make-vect 0.0 0.0)
              split-point
              (make-vect 0.0 1.0)))
          (paint-right
            (transform-painter painter2
              split-point
              (make-vect 1.0 0.0)
              (make-vect 0.5 1.0))))
      (lambda (frame)
        (paint-left frame)
        (paint-right frame)))))
```

Observe how the painter data abstraction, and in particular the representation of painters as procedures, makes `beside` easy to implement. The `beside`procedure need not know anything about the details of the component painters other than that each painter will draw something in its designated frame.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-50" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-50.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-51" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-51.md"}
:::



#### Levels of language for robust design {.unnumbered}

The picture language exploits some of the critical ideas we've introduced about abstraction with procedures and data. The fundamental data abstractions, painters, are implemented using procedural representations, which enables the language to handle different basic drawing capabilities in a uniform way. The means of combination satisfy the closure property, which permits us to easily build up complex designs. Finally, all the tools for abstracting procedures are available to us for abstracting means of combination for painters.

We have also obtained a glimpse of another crucial idea about languages and program design. This is the approach of:tp-ref:{href="!sicp-index-20fb17bdd7ae78b9" silent id="index-occ-1068"}:tp-ref:{href="!sicp-index-5eda89e4c67ec13b" silent id="index-occ-1069"} *stratified design*, the notion that a complex system should be structured as a sequence of levels that are described using a sequence of languages. Each level is constructed by combining parts that are regarded as primitive at that level, and the parts constructed at each level are used as primitives at the next level. The language used at each level of a stratified design has primitives, means of combination, and means of abstraction appropriate to that level of detail.

Stratified design pervades the engineering of complex systems. For example, in computer engineering, resistors and transistors are combined (and described using a language of analog circuits) to produce parts such as and-gates and or-gates, which form the primitives of a language for digital-circuit design.:tp-ref:{href="^2-31"} These parts are combined to build processors, bus structures, and memory systems, which are in turn combined to form computers, using languages appropriate to computer architecture. Computers are combined to form distributed systems, using languages appropriate for describing network interconnections, and so on.

As a tiny example of stratification, our picture language uses primitive elements (primitive painters) that specify points and lines to provide the shapes of a painter like `rogers`. The bulk of our description of the picture language focused on combining these primitives, using geometric combiners such as `beside` and `below`. We also worked at a higher level, regarding `beside` and `below` as primitives to be manipulated in a language whose operations, such as `square-of-four`, capture common patterns of combining geometric combiners.

Stratified design helps make programs:tp-ref:{href="!sicp-index-4e8fb49aa016c8be" silent id="index-occ-1070"} *robust*, that is, it makes it likely that small changes in a specification will require correspondingly small changes in the program. For instance, suppose we wanted to change the image based on `wave` shown in figure 2.9. We could work at the lowest level to change the detailed appearance of the `wave` element; we could work at the middle level to change the way `corner-split` replicates the `wave`; we could work at the highest level to change how `square-limit` arranges the four copies of the corner. In general, each level of a stratified design provides a different vocabulary for expressing the characteristics of the system, and a different kind of ability to change it.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-52" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-52.md"}
:::

:tp-ref:{href="!sicp-index-fd5f321e1a7b825c" silent id="index-occ-1073" data-index-range="end"}

::::: tp-note {ref="2-22" number="22" id="note-2-22"}
The picture language is based on the language:tp-ref:{href="!sicp-index-60a59e7df07e892f" silent id="index-occ-1007"}  Peter Henderson created to construct images like:tp-ref:{href="!sicp-index-16d1243acd4e06fb" silent id="index-occ-1008"}  M.C. Escher's "Square Limit" woodcut (see :tp-ref:{href="@HEN82" label="Henderson 1982"}). The woodcut incorporates a repeated scaled pattern, similar to the arrangements drawn using the `square-limit`procedure in this section.
:::::

::::: tp-note {ref="2-23" number="23" id="note-2-23"}
:tp-ref:{href="!sicp-index-5871323c61bcd6c2" silent id="index-occ-1012"}:tp-ref:{href="!sicp-index-289ee5773afeb72a" silent id="index-occ-1013"}William Barton Rogers (1804–1882) was the founder and first president of MIT. A geologist and talented teacher, he taught at William and Mary College and at the University of Virginia. In 1859 he moved to Boston, where he had more time for research, worked on a plan for establishing a "polytechnic institute," and served as Massachusetts's first State Inspector of Gas Meters. 



 When MIT was established in 1861, Rogers was elected its first president. Rogers espoused an ideal of "useful learning" that was different from the university education of the time, with its overemphasis on the classics, which, as he wrote, "stand in the way of the broader, higher and more practical instruction and discipline of the natural and social sciences." This education was likewise to be different from narrow trade-school education. In Rogers's words: 

> The world-enforced distinction between the practical and the scientific worker is utterly futile, and the whole experience of modern times has demonstrated its utter worthlessness.

 Rogers served as president of MIT until 1870, when he resigned due to ill health. In 1878 the second president of MIT,:tp-ref:{href="!sicp-index-19a9016777360ed0" silent id="index-occ-1014"}  John Runkle, resigned under the pressure of a financial crisis brought on by the Panic of 1873 and strain of fighting off attempts by Harvard to take over MIT. Rogers returned to hold the office of president until 1881. 



 Rogers collapsed and died while addressing MIT's graduating class at the commencement exercises of 1882. Runkle quoted Rogers's last words in a memorial address delivered that same year: 

> "As I stand here today and see what the Institute is, … I call to mind the beginnings of science. I remember one hundred and fifty years ago Stephen Hales published a pamphlet on the subject of illuminating gas, in which he stated that his researches had demonstrated that 128 grains of bituminous coal—"
> 
> 
> 
>:tp-ref:{href="!sicp-index-a72d4ed66969dd39" silent id="index-occ-1015"} "Bituminous coal," these were his last words on earth. Here he bent forward, as if consulting some notes on the table before him, then slowly regaining an erect position, threw up his hands, and was translated from the scene of his earthly labors and triumphs to "the tomorrow of death," where the mysteries of life are solved, and the disembodied spirit finds unending satisfaction in contemplating the new and still unfathomable mysteries of the infinite future.

 In the words of Francis A. Walker:tp-ref:{href="!sicp-index-7cb7e12dbe7c0650" silent id="index-occ-1016"}  (MIT's third president): 

> All his life he had borne himself most faithfully and heroically, and he died as so good a knight would surely have wished, in harness, at his post, and in the very part and act of public duty.
:::::

::::: tp-note {ref="2-24" number="24" id="note-2-24"}
Equivalently, we could write:tp-ref:{href="!sicp-index-77535a6de511cf62" silent id="index-occ-1030"} 

```scheme
(define flipped-pairs
  (square-of-four identity flip-vert identity flip-vert))
```
:::::

::::: tp-note {ref="2-25" number="25" id="note-2-25"}
`Rotate180` rotates a painter by 180 degrees. Instead of `rotate180` we could say `(compose flip-vert flip-horiz)`,  using the `compose`procedure from exercise 1.42.
:::::

::::: tp-note {ref="2-26" number="26" id="note-2-26"}
`Frame-coord-map` uses the vector operations described in exercise 2.46 below, which we assume have been implemented using some representation for vectors. Because of data abstraction, it doesn't matter what this vector representation is, so long as the vector operations behave correctly.
:::::

::::: tp-note {ref="2-27" number="27" id="note-2-27"}
`Segments->painter` uses the representation for line segments described in exercise 2.48 below. It also uses the `for-each`procedure described in exercise 2.23.
:::::

::::: tp-note {ref="2-28" number="28" id="note-2-28"}
For example, the `rogers` painter of figure 2.11 was constructed from a gray-level image. For each point in a given frame, the `rogers` painter determines the point in the image that is mapped to it under the frame coordinate map, and shades it accordingly.  By allowing different types of painters, we are capitalizing on the abstract data idea discussed in section 2.1.3, where we argued that a rational-number representation could be anything at all that satisfies an appropriate condition. Here we're using the fact that a painter can be implemented in any way at all, so long as it draws something in the designated frame.  Section 2.1.3 also showed how pairs could be implemented as procedures. Painters are our second example of a  procedural  representation for data.
:::::

::::: tp-note {ref="2-29" number="29" id="note-2-29"}
`Rotate90` is a pure rotation only for square frames, because it also stretches and shrinks the image to fit into the rotated frame.
:::::

::::: tp-note {ref="2-30" number="30" id="note-2-30"}
The diamond-shaped images in figures 2.10 and 2.11 were created with `squash-inwards` applied to `wave` and `rogers`.
:::::

::::: tp-note {ref="2-31" number="31" id="note-2-31"}
Section 3.3.4 describes one such language.
:::::



::: tp-index {ref="sicp-index-a9f1206be214a5a3" title="box-and-pointer notation for" sort-key="box and pointer notation for" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-c8c1c7968a4df47c" title="pair(s)" sort-key="pair(s)"}
:::

::: tp-index {ref="sicp-index-e7049fbc33cbf386" title="box-and-pointer notation for data" sort-key="box and pointer notation for data"}
:::

::: tp-index {ref="sicp-index-ce59167f1ac806cf" title="box-and-pointer notation for data" sort-key="box and pointer notation for data" parent="sicp-index-aa96130ad6357a60"}
:::

::: tp-index {ref="sicp-index-aa96130ad6357a60" title="notation in this book" sort-key="notation in this book"}
:::

::: tp-index {ref="sicp-index-39a5118d1020cb5e" title="in box-and-pointer notation" sort-key="in box and pointer notation" parent="sicp-index-ff0676f755b4f012"}
:::

::: tp-index {ref="sicp-index-ff0676f755b4f012" title="pointer" sort-key="pointer"}
:::

::: tp-index {ref="sicp-index-6a1ed5abcfa260ca" title="closure property of cons" sort-key="closure property of cons" parent="sicp-index-4e6268a117bcd988"}
:::

::: tp-index {ref="sicp-index-4e6268a117bcd988" title="closure" sort-key="closure"}
:::

::: tp-index {ref="sicp-index-888c41d1db67a6ea" title="closure property of" sort-key="closure property of" parent="sicp-index-30caa691b6965cf7"}
:::

::: tp-index {ref="sicp-index-30caa691b6965cf7" title="pair (primitive function)" sort-key="pair"}
:::

::: tp-index {ref="sicp-index-f3c26b184fb7262e" title="in abstract algebra" sort-key="abstract" parent="sicp-index-4e6268a117bcd988"}
:::

::: tp-index {ref="sicp-index-005558aabfead4c5" title="hierarchical data structures" sort-key="hierarchical data structures"}
:::

::: tp-index {ref="sicp-index-5b1d55f7b590300c" title="hierarchical" sort-key="hierarchical" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-6581916ea5e15a20" title="lack of in many languages" sort-key="lack of in many languages" parent="sicp-index-4e6268a117bcd988"}
:::

::: tp-index {ref="sicp-index-eadc81f02795be82" title="restrictions on compound data" sort-key="restrictions on compound data" parent="sicp-index-54bf34f1f3abc663"}
:::

::: tp-index {ref="sicp-index-54bf34f1f3abc663" title="Fortran" sort-key="Fortran"}
:::

::: tp-index {ref="sicp-index-72a6d013edaba150" title="restrictions on compound data" sort-key="restrictions on compound data" parent="sicp-index-3b236334599ad4ed"}
:::

::: tp-index {ref="sicp-index-3b236334599ad4ed" title="Basic" sort-key="Basic"}
:::

::: tp-index {ref="sicp-index-d961fe0943b6aeb2" title="restrictions on compound data" sort-key="restrictions on compound data" parent="sicp-index-6d5da2b89b8bc679"}
:::

::: tp-index {ref="sicp-index-6d5da2b89b8bc679" title="Pascal" sort-key="Pascal"}
:::

::: tp-index {ref="sicp-index-91c3e51ff9a13d66" title="restrictions on compound data" sort-key="restrictions on compound data" parent="sicp-index-2ad97e2df8049650"}
:::

::: tp-index {ref="sicp-index-2ad97e2df8049650" title="C" sort-key="C"}
:::

::: tp-index {ref="sicp-index-a53cde4c3619d339" title="Perlis, Alan J." sort-key="Perlis, Alan J."}
:::

::: tp-index {ref="sicp-index-88ebb0b3e03d4de3" title="sequence(s)" sort-key="sequence(s)"}
:::

::: tp-index {ref="sicp-index-3a73c8da9090d417" title="represented by pairs" sort-key="represented by pairs" parent="sicp-index-88ebb0b3e03d4de3"}
:::

::: tp-index {ref="sicp-index-1d0eac6bf2bc5571" title="used to represent sequence" sort-key="used to represent sequence" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-2584073556ab9112" title="end-of-list marker" sort-key="end of list marker" parent="sicp-index-d67faeff1bb26012"}
:::

::: tp-index {ref="sicp-index-d67faeff1bb26012" title="box-and-pointer notation" sort-key="box and pointer notation"}
:::

::: tp-index {ref="sicp-index-0ef144b352169f28" title="null" sort-key="null" parent="sicp-index-ac7085ddd4a5739d"}
:::

::: tp-index {ref="sicp-index-ac7085ddd4a5739d" title="keywords" sort-key="keywords"}
:::

::: tp-index {ref="sicp-index-2e98ee6ac0529398" title="as end-of-list marker" sort-key="end" parent="sicp-index-9dec3991f7a753ee"}
:::

::: tp-index {ref="sicp-index-9dec3991f7a753ee" title="null (keyword)" sort-key="null"}
:::

::: tp-index {ref="sicp-index-60fec4c5fdab9f34" title="end-of-list marker" sort-key="end of list marker"}
:::

::: tp-index {ref="sicp-index-76bc25d6f2ecb7f2" title="list(s)" sort-key="list(s)" see-also='[{"ref":"sicp-index-1b63c9b31dc67c1a","label":"list structure"}]'}
:::

::: tp-index {ref="sicp-index-8fffb43c51ac56dd" title="list (primitive function)" sort-key="list"}
:::

::: tp-index {ref="sicp-index-4f8792b7f8aec082" title="list (ns)" sort-key="list" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-25e07a7c8c52cf3e" title="list vs." sort-key="list vs." parent="sicp-index-1b63c9b31dc67c1a"}
:::

::: tp-index {ref="sicp-index-1b63c9b31dc67c1a" title="list structure" sort-key="list structure" see-also='[{"ref":"sicp-index-76bc25d6f2ecb7f2","label":"list(s)"}]'}
:::

::: tp-index {ref="sicp-index-9990ded824071f97" title="list structure vs." sort-key="list structure vs." parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-dde942ab3d552ea6" title="manipulation with car, cdr, and cons" sort-key="manipulation with car, cdr, and cons" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-f55ff16a0f8dc712" title="as list operation" sort-key="list" parent="sicp-index-0e4da0b714698886"}
:::

::: tp-index {ref="sicp-index-0e4da0b714698886" title="head (primitive function)" sort-key="head"}
:::

::: tp-index {ref="sicp-index-b5ec6fcedc6890da" title="as list operation" sort-key="list" parent="sicp-index-a3f2dea41167d79b"}
:::

::: tp-index {ref="sicp-index-a3f2dea41167d79b" title="tail (primitive function)" sort-key="tail"}
:::

::: tp-index {ref="sicp-index-43d834d6d91b7a9e" title="nested applications of car and cdr" sort-key="nested applications of car and cdr"}
:::

::: tp-index {ref="sicp-index-086f7597c87ff91d" title="cadr" sort-key="cadr"}
:::

::: tp-index {ref="sicp-index-dde3bfca1e5a32f9" title="ca...r" sort-key="ca...r"}
:::

::: tp-index {ref="sicp-index-aa3161bf6654f535" title="cd...r" sort-key="cd...r"}
:::

::: tp-index {ref="sicp-index-eefd89851e01590a" title="as list operation" sort-key="list" parent="sicp-index-30caa691b6965cf7"}
:::

::: tp-index {ref="sicp-index-bd94b1948a94a2fb" title="empty list" sort-key="empty list" see-also='[{"ref":"sicp-index-9dec3991f7a753ee","label":"null"}]'}
:::

::: tp-index {ref="sicp-index-55b0db823e0daa4f" title="nil" sort-key="nil"}
:::

::: tp-index {ref="sicp-index-a6fe21343bfec14a" title="as ordinary variable in Scheme" sort-key="ordinary" parent="sicp-index-55b0db823e0daa4f"}
:::

::: tp-index {ref="sicp-index-e564bb619a215e28" title="treatment of nil" sort-key="treatment of nil" parent="sicp-index-868fe2dc8d007092"}
:::

::: tp-index {ref="sicp-index-868fe2dc8d007092" title="Common Lisp" sort-key="Common Lisp"}
:::

::: tp-index {ref="sicp-index-8ae172b18e44f917" title="operations on" sort-key="operations on" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-76025451f27f98c1" title="techniques for manipulating" sort-key="techniques for manipulating" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-f1e54117d7087c33" title="cdr down a list" sort-key="cdr"}
:::

::: tp-index {ref="sicp-index-9adcb261036f7f9b" title="cdring down" sort-key="cdring" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-41f4cbafa3a28cd3" title="nth element of" sort-key="nth" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-263b6e12810dec68" title="list_ref" sort-key="list ref"}
:::

::: tp-index {ref="sicp-index-2a436b9b2eb120bc" title="is_null (primitive function)" sort-key="is null"}
:::

::: tp-index {ref="sicp-index-15f6c0c112d0c010" title="is_null (ns)" sort-key="is null" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-8318b98efdb41a0f" title="recognizing with is_null" sort-key="recognizing with is_null" parent="sicp-index-bd94b1948a94a2fb"}
:::

::: tp-index {ref="sicp-index-98270d9a13158962" title="recognizing with is_null" sort-key="recognizing with is_null" parent="sicp-index-9dec3991f7a753ee"}
:::

::: tp-index {ref="sicp-index-40fec63e9b7b50ef" title="length" sort-key="length"}
:::

::: tp-index {ref="sicp-index-f28c4998bcb78c59" title="length of" sort-key="length of" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-4e5b707a87713fe9" title="recursive version" sort-key="recursive version" parent="sicp-index-40fec63e9b7b50ef"}
:::

::: tp-index {ref="sicp-index-357bd49caf3e966c" title="iterative version" sort-key="iterative version" parent="sicp-index-40fec63e9b7b50ef"}
:::

::: tp-index {ref="sicp-index-0c2005b81eb2eb8a" title="cons up a list" sort-key="cons"}
:::

::: tp-index {ref="sicp-index-be9bff1fe19f6794" title="consing up" sort-key="consing" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-cab6de676e76c9b0" title="combining with append" sort-key="combining with append" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-bb4736ae3e84d59e" title="append" sort-key="append"}
:::

::: tp-index {ref="sicp-index-bd0063589815069c" title="last_pair" sort-key="last pair"}
:::

::: tp-index {ref="sicp-index-692f76722bbe9562" title="last pair of" sort-key="last pair of" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-3fdc43d137745a9d" title="reverse" sort-key="reverse"}
:::

::: tp-index {ref="sicp-index-52c9768ff21def4c" title="reversing" sort-key="reversing" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-c2f7f7a2fae971e9" title="counting change" sort-key="counting change"}
:::

::: tp-index {ref="sicp-index-a37772740f391a49" title="for procedure parameters" sort-key="procedure" parent="sicp-index-ce0040c07c2574a4"}
:::

::: tp-index {ref="sicp-index-ce0040c07c2574a4" title="dotted-tail notation" sort-key="dotted tail notation"}
:::

::: tp-index {ref="sicp-index-f9fcf194513f3d84" title="with dotted-tail notation" sort-key="dotted" parent="sicp-index-0e5940838735f865"}
:::

::: tp-index {ref="sicp-index-0e5940838735f865" title="define" sort-key="define"}
:::

::: tp-index {ref="sicp-index-922d9039dc121191" title="arbitrary number of" sort-key="arbitrary number of" parent="sicp-index-6a131333f85b57e7"}
:::

::: tp-index {ref="sicp-index-6a131333f85b57e7" title="argument(s)" sort-key="argument(s)"}
:::

::: tp-index {ref="sicp-index-84074b5d07e10c9e" title="arbitrary number of arguments" sort-key="arbitrary number of arguments" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-fa298470d7055223" title="procedure" sort-key="procedure"}
:::

::: tp-index {ref="sicp-index-451b5b16061ad30b" title="with dotted-tail notation" sort-key="dotted" parent="sicp-index-329ff39f09d05527"}
:::

::: tp-index {ref="sicp-index-329ff39f09d05527" title="lambda" sort-key="lambda"}
:::

::: tp-index {ref="sicp-index-760e574c54a7a152" title="mapping over" sort-key="mapping over" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-8014a6b8d4f5b9e3" title="over lists" sort-key="list" parent="sicp-index-0e8e45b7f9371ca4"}
:::

::: tp-index {ref="sicp-index-0e8e45b7f9371ca4" title="mapping" sort-key="mapping"}
:::

::: tp-index {ref="sicp-index-7cd1342bb53ed8a7" title="scale_list" sort-key="scale list"}
:::

::: tp-index {ref="sicp-index-f1ce4f599ea92d90" title="with multiple arguments" sort-key="with multiple arguments" parent="sicp-index-8db00406fed18f01"}
:::

::: tp-index {ref="sicp-index-8db00406fed18f01" title="map" sort-key="map"}
:::

::: tp-index {ref="sicp-index-3e223f994ed34c79" title="for_each" sort-key="for each"}
:::

::: tp-index {ref="sicp-index-ced6c446d2d89484" title="represented as pairs" sort-key="represented as pairs" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-b9fdffae4337dabc" title="tree" sort-key="tree"}
:::

::: tp-index {ref="sicp-index-3aea735133093243" title="used to represent tree" sort-key="used to represent tree" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-13388fbcac8777cd" title="in working with trees" sort-key="working" parent="sicp-index-f93dd6866133454d"}
:::

::: tp-index {ref="sicp-index-f93dd6866133454d" title="recursion" sort-key="recursion"}
:::

::: tp-index {ref="sicp-index-3f973b79492e3d59" title="count_leaves" sort-key="count leaves"}
:::

::: tp-index {ref="sicp-index-04352548771a97bf" title="counting leaves of" sort-key="counting leaves of" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-d07b56122ce5ac1e" title="is_pair (primitive function)" sort-key="is pair"}
:::

::: tp-index {ref="sicp-index-3e6b28cf73b9fe55" title="is_pair (ns)" sort-key="is pair" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-db2d43611064d3f7" title="deep_reverse" sort-key="deep reverse"}
:::

::: tp-index {ref="sicp-index-dacba5fe9a426e81" title="reversing at all levels" sort-key="reversing at all levels" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-bc518eb8fb262f51" title="fringe" sort-key="fringe"}
:::

::: tp-index {ref="sicp-index-8871740302b7c53c" title="fringe of" sort-key="fringe of" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-e2741e9e2a2caa98" title="mobile" sort-key="mobile"}
:::

::: tp-index {ref="sicp-index-c308d82f7adaba3c" title="balanced mobile" sort-key="balanced mobile"}
:::

::: tp-index {ref="sicp-index-176d7545234bfcfd" title="mapping over" sort-key="mapping over" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-59d1ea461ba8c5f5" title="over trees" sort-key="tree" parent="sicp-index-0e8e45b7f9371ca4"}
:::

::: tp-index {ref="sicp-index-c91024e07be81918" title="scale_tree" sort-key="scale tree"}
:::

::: tp-index {ref="sicp-index-3cb6caf219daf2c0" title="tree_map" sort-key="tree map"}
:::

::: tp-index {ref="sicp-index-6533ef9fc350dc7a" title="subsets of" sort-key="subsets of" parent="sicp-index-8035b96f360a4ff7"}
:::

::: tp-index {ref="sicp-index-8035b96f360a4ff7" title="set" sort-key="set"}
:::

::: tp-index {ref="sicp-index-9846aed05d5337bd" title="subsets of a set" sort-key="subsets"}
:::

::: tp-index {ref="sicp-index-a9c782fdeb88f753" title="as conventional interface" sort-key="as conventional interface" parent="sicp-index-88ebb0b3e03d4de3"}
:::

::: tp-index {ref="sicp-index-035ffb30a571f2b5" title="sequence as" sort-key="sequence as" parent="sicp-index-f60901d5a8035b68"}
:::

::: tp-index {ref="sicp-index-f60901d5a8035b68" title="conventional interface" sort-key="conventional interface"}
:::

::: tp-index {ref="sicp-index-4a3d31f331acb527" title="sum_odd_squares" sort-key="sum odd squares"}
:::

::: tp-index {ref="sicp-index-84b11c5023951251" title="even_fibs" sort-key="even fibs"}
:::

::: tp-index {ref="sicp-index-3bab38367a853b3e" title="signal-processing view of computation" sort-key="signal processing view of computation"}
:::

::: tp-index {ref="sicp-index-290f98e444e3fea7" title="signal-flow diagram" sort-key="signal flow diagram"}
:::

::: tp-index {ref="sicp-index-416d3b188168cb41" title="enumerator" sort-key="enumerator"}
:::

::: tp-index {ref="sicp-index-0e1e9caa4953f85a" title="filter" sort-key="filter"}
:::

::: tp-index {ref="sicp-index-b77cd39166473690" title="as a transducer" sort-key="trans" parent="sicp-index-0e8e45b7f9371ca4"}
:::

::: tp-index {ref="sicp-index-f8b2ff94e3ba7eda" title="accumulator" sort-key="accumulator"}
:::

::: tp-index {ref="sicp-index-befe89df4a8fba37" title="operations on" sort-key="operations on" parent="sicp-index-88ebb0b3e03d4de3"}
:::

::: tp-index {ref="sicp-index-81ddc96e01a1955b" title="accumulate" sort-key="accumulate"}
:::

::: tp-index {ref="sicp-index-533c61738646cd89" title="enumerate_interval" sort-key="enumerate interval"}
:::

::: tp-index {ref="sicp-index-5d2b46a36674943e" title="as a tree enumeration" sort-key="as a tree enumeration" parent="sicp-index-bc518eb8fb262f51"}
:::

::: tp-index {ref="sicp-index-6fa552c4606fef52" title="enumerating leaves of" sort-key="enumerating leaves of" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-906732a54fd1c833" title="enumerate_tree" sort-key="enumerate tree"}
:::

::: tp-index {ref="sicp-index-5ac6f57eb5fb50e5" title="modularity" sort-key="modularity"}
:::

::: tp-index {ref="sicp-index-cc7247fbbb58f38e" title="as source of modularity" sort-key="as source of modularity" parent="sicp-index-88ebb0b3e03d4de3"}
:::

::: tp-index {ref="sicp-index-c625116a02857876" title="Waters, Richard C." sort-key="Waters, Richard C."}
:::

::: tp-index {ref="sicp-index-a3f848149cd6496c" title="as accumulation" sort-key="accumulation" parent="sicp-index-40fec63e9b7b50ef"}
:::

::: tp-index {ref="sicp-index-0854b668c2a72080" title="as accumulation" sort-key="accumulation" parent="sicp-index-8db00406fed18f01"}
:::

::: tp-index {ref="sicp-index-cf81f50863b07d6c" title="as accumulation" sort-key="accumulation" parent="sicp-index-bb4736ae3e84d59e"}
:::

::: tp-index {ref="sicp-index-16751f7a47b184cc" title="evaluating with Horner's rule" sort-key="evaluating with Horner's rule" parent="sicp-index-cb9832d2092ea7b2"}
:::

::: tp-index {ref="sicp-index-cb9832d2092ea7b2" title="polynomial(s)" sort-key="polynomial(s)"}
:::

::: tp-index {ref="sicp-index-c5ecbc24f09e78db" title="Horner's rule" sort-key="Horner's rule"}
:::

::: tp-index {ref="sicp-index-30be2dfec7d91c0a" title="Knuth, Donald E." sort-key="Knuth, Donald E."}
:::

::: tp-index {ref="sicp-index-822ea71079b88561" title="Horner, W. G." sort-key="Horner"}
:::

::: tp-index {ref="sicp-index-127b2bf0fe2b37a8" title="optimal" sort-key="optimal" parent="sicp-index-62674c12c0358130"}
:::

::: tp-index {ref="sicp-index-62674c12c0358130" title="algorithm" sort-key="algorithm"}
:::

::: tp-index {ref="sicp-index-fd21c7643bf72d81" title="of Horner's rule" sort-key="of Horner's rule" parent="sicp-index-5271e02ff23914a3"}
:::

::: tp-index {ref="sicp-index-5271e02ff23914a3" title="optimality" sort-key="optimality"}
:::

::: tp-index {ref="sicp-index-27f48ea08eeb8277" title="Ostrowski, A. M." sort-key="Ostrowski, A. M."}
:::

::: tp-index {ref="sicp-index-f8076e086c3c7d16" title="Pan, V. Y." sort-key="Pan, V. Y."}
:::

::: tp-index {ref="sicp-index-0cce28607eeddae9" title="Borodin, Alan" sort-key="Borodin, Alan"}
:::

::: tp-index {ref="sicp-index-11edde7640ad3ced" title="Munro, Ian" sort-key="Munro, Ian"}
:::

::: tp-index {ref="sicp-index-ec8dcacdd459d93a" title="as accumulation" sort-key="accumulation" parent="sicp-index-3f973b79492e3d59"}
:::

::: tp-index {ref="sicp-index-9b7402968cd7429c" title="accumulate_n" sort-key="accumulate n"}
:::

::: tp-index {ref="sicp-index-5b9683bc721524b5" title="matrix, represented as sequence" sort-key="matrix, represented as sequence"}
:::

::: tp-index {ref="sicp-index-0046107cb861934a" title="represented as sequence" sort-key="represented as sequence" parent="sicp-index-2962202fb88a309d"}
:::

::: tp-index {ref="sicp-index-2962202fb88a309d" title="vector (mathematical)" sort-key="vector (mathematical)"}
:::

::: tp-index {ref="sicp-index-2e09e7cec4d52ec2" title="operations on" sort-key="operations on" parent="sicp-index-2962202fb88a309d"}
:::

::: tp-index {ref="sicp-index-5f2e626ee39a9504" title="dot_product" sort-key="dot product"}
:::

::: tp-index {ref="sicp-index-ebca79797143fee1" title="matrix_times_vector" sort-key="matrix times vector"}
:::

::: tp-index {ref="sicp-index-a97fefde0c1feaa3" title="matrix_times_matrix" sort-key="matrix times matrix"}
:::

::: tp-index {ref="sicp-index-306703d0661e195a" title="transpose a matrix" sort-key="transpose"}
:::

::: tp-index {ref="sicp-index-fd52fd147448ef15" title="same as fold_right" sort-key="same as fold right" parent="sicp-index-81ddc96e01a1955b"}
:::

::: tp-index {ref="sicp-index-80b73b02ce2e4c58" title="fold_right" sort-key="fold right"}
:::

::: tp-index {ref="sicp-index-c79b5bd91c88d912" title="fold_left" sort-key="fold left"}
:::

::: tp-index {ref="sicp-index-032822f48d606227" title="as folding" sort-key="folding" parent="sicp-index-3fdc43d137745a9d"}
:::

::: tp-index {ref="sicp-index-21a51c4202a9f470" title="nested" sort-key="nested" parent="sicp-index-0e8e45b7f9371ca4"}
:::

::: tp-index {ref="sicp-index-f54aa51ac06defca" title="Turner, David" sort-key="Turner, David"}
:::

::: tp-index {ref="sicp-index-c6fe42754e81c164" title="KRC" sort-key="KRC"}
:::

::: tp-index {ref="sicp-index-6f50039ac2e4854f" title="Miranda" sort-key="Miranda"}
:::

::: tp-index {ref="sicp-index-c88f0e4b633aba8e" title="flatmap" sort-key="flatmap"}
:::

::: tp-index {ref="sicp-index-7d4984f0d42a7b6b" title="prime_sum_pairs" sort-key="prime sum pairs"}
:::

::: tp-index {ref="sicp-index-5fcf7c113eb838ec" title="permutations of" sort-key="permutations of" parent="sicp-index-8035b96f360a4ff7"}
:::

::: tp-index {ref="sicp-index-8e05c3cf2bba3832" title="permutations of a set" sort-key="permutations of a set"}
:::

::: tp-index {ref="sicp-index-25c1992ac79730cc" title="// (for comments in programs)" sort-key="0a5"}
:::

::: tp-index {ref="sicp-index-5c4b003f47a1620f" title="comments in programs" sort-key="comments in programs"}
:::

::: tp-index {ref="sicp-index-0321d9867a14670a" title="comments in" sort-key="comments in" parent="sicp-index-b0750ac040fba850"}
:::

::: tp-index {ref="sicp-index-b0750ac040fba850" title="program" sort-key="program"}
:::

::: tp-index {ref="sicp-index-65aaad91fd962e8d" title="slash (double slash // for comments in programs)" sort-key="slash (double slash // for comments in programs)"}
:::

::: tp-index {ref="sicp-index-8f21d3862cee872c" title="permutations" sort-key="permutations" parent="sicp-index-8e05c3cf2bba3832"}
:::

::: tp-index {ref="sicp-index-6004b1292fc64fbd" title="remove" sort-key="remove"}
:::

::: tp-index {ref="sicp-index-603a2fc1a1c78d60" title="unique_pairs" sort-key="unique pairs"}
:::

::: tp-index {ref="sicp-index-da3b964d62728971" title="eight-queens puzzle" sort-key="eight queens puzzle"}
:::

::: tp-index {ref="sicp-index-6ebd7a71032b4ad7" title="chess, eight-queens puzzle" sort-key="chess, eight queens puzzle"}
:::

::: tp-index {ref="sicp-index-c2f7303d6b1e61c2" title="eight-queens puzzle" sort-key="eight queens puzzle" parent="sicp-index-b85eb21ab8336f0f"}
:::

::: tp-index {ref="sicp-index-b85eb21ab8336f0f" title="puzzles" sort-key="puzzles"}
:::

::: tp-index {ref="sicp-index-4bf44cdc81db824f" title="queens" sort-key="queens"}
:::

::: tp-index {ref="sicp-index-fd5f321e1a7b825c" title="picture language" sort-key="picture language"}
:::

::: tp-index {ref="sicp-index-60a59e7df07e892f" title="Henderson, Peter" sort-key="Henderson, Peter"}
:::

::: tp-index {ref="sicp-index-16d1243acd4e06fb" title="Escher, Maurits Cornelis" sort-key="Escher, Maurits Cornelis"}
:::

::: tp-index {ref="sicp-index-405ed9a7d955980a" title="closure property of picture-language operations" sort-key="closurepict" parent="sicp-index-4e6268a117bcd988"}
:::

::: tp-index {ref="sicp-index-62c1fce15b5ee17a" title="painter(s)" sort-key="painter(s)"}
:::

::: tp-index {ref="sicp-index-452979371fba6352" title="frame (picture language)" sort-key="frame (picture language)"}
:::

::: tp-index {ref="sicp-index-5871323c61bcd6c2" title="early history of" sort-key="early history of" parent="sicp-index-24843607822ab72d"}
:::

::: tp-index {ref="sicp-index-24843607822ab72d" title="MIT" sort-key="MIT"}
:::

::: tp-index {ref="sicp-index-289ee5773afeb72a" title="Rogers, William Barton" sort-key="Rogers, William Barton"}
:::

::: tp-index {ref="sicp-index-19a9016777360ed0" title="Runkle, John Daniel" sort-key="Runkle, John Daniel"}
:::

::: tp-index {ref="sicp-index-a72d4ed66969dd39" title="coal, bituminous" sort-key="coal, bituminous"}
:::

::: tp-index {ref="sicp-index-7cb7e12dbe7c0650" title="Walker, Francis Amasa" sort-key="Walker, Francis Amasa"}
:::

::: tp-index {ref="sicp-index-155a3fa82d1c2715" title="operations" sort-key="operations" parent="sicp-index-62c1fce15b5ee17a"}
:::

::: tp-index {ref="sicp-index-ebcf7b3e3f2b1938" title="beside" sort-key="beside"}
:::

::: tp-index {ref="sicp-index-f11222221956366b" title="below" sort-key="below"}
:::

::: tp-index {ref="sicp-index-cc1f0b4b73e17579" title="flip_vert" sort-key="flip vert"}
:::

::: tp-index {ref="sicp-index-04ce679eaa8c3594" title="flip_horiz" sort-key="flip horiz"}
:::

::: tp-index {ref="sicp-index-77535a6de511cf62" title="flipped_pairs" sort-key="flipped pairs"}
:::

::: tp-index {ref="sicp-index-621af03665bb236c" title="right_split" sort-key="right split"}
:::

::: tp-index {ref="sicp-index-0667b4727a8afe06" title="corner_split" sort-key="corner split"}
:::

::: tp-index {ref="sicp-index-ab567c072e94d308" title="square_limit" sort-key="square limit"}
:::

::: tp-index {ref="sicp-index-6d518f75b947bae8" title="up_split" sort-key="up split"}
:::

::: tp-index {ref="sicp-index-fb9cda414476ccc5" title="higher-order operations" sort-key="higher order operations" parent="sicp-index-62c1fce15b5ee17a"}
:::

::: tp-index {ref="sicp-index-3bbb1dc74081be24" title="square_of_four" sort-key="square of four"}
:::

::: tp-index {ref="sicp-index-290773b840ed8ce8" title="split" sort-key="split"}
:::

::: tp-index {ref="sicp-index-5dbc3195ebe4d491" title="in picture-language frame" sort-key="picture" parent="sicp-index-2962202fb88a309d"}
:::

::: tp-index {ref="sicp-index-02cd27c76761a82a" title="make_frame" sort-key="make frame"}
:::

::: tp-index {ref="sicp-index-23f612d56f564e8c" title="origin_frame" sort-key="origin frame"}
:::

::: tp-index {ref="sicp-index-f55019c9053a0d0f" title="edge1_frame" sort-key="edge1 frame"}
:::

::: tp-index {ref="sicp-index-14d19f5581a0378d" title="edge2_frame" sort-key="edge2 frame"}
:::

::: tp-index {ref="sicp-index-89e10c3620821e6d" title="unit square" sort-key="unit square"}
:::

::: tp-index {ref="sicp-index-791aff1d21fe1e7a" title="coordinate map" sort-key="coordinate map" parent="sicp-index-452979371fba6352"}
:::

::: tp-index {ref="sicp-index-c49c0b0f9c5194f0" title="frame_coord_map" sort-key="frame coord map"}
:::

::: tp-index {ref="sicp-index-7dd9ba7fb3a939d2" title="represented as pair" sort-key="represented as pair" parent="sicp-index-2962202fb88a309d"}
:::

::: tp-index {ref="sicp-index-506a0b9b9d600a08" title="make_vect" sort-key="make vect"}
:::

::: tp-index {ref="sicp-index-8d25e5f9e299d0ef" title="xcor_vect" sort-key="xcor vect"}
:::

::: tp-index {ref="sicp-index-eac5f9f8538bc000" title="ycor_vect" sort-key="ycor vect"}
:::

::: tp-index {ref="sicp-index-7e5499900737ef25" title="add_vect" sort-key="add vect"}
:::

::: tp-index {ref="sicp-index-6faa3a74ba5383ea" title="sub_vect" sort-key="sub vect"}
:::

::: tp-index {ref="sicp-index-61cede827982e034" title="scale_vect" sort-key="scale vect"}
:::

::: tp-index {ref="sicp-index-b192b716d901f490" title="represented as procedures" sort-key="represented as procedures" parent="sicp-index-62c1fce15b5ee17a"}
:::

::: tp-index {ref="sicp-index-fbd121f034b4829b" title="draw_line" sort-key="draw line"}
:::

::: tp-index {ref="sicp-index-d405031faa9a9f88" title="segments_to_painter" sort-key="segments to painter"}
:::

::: tp-index {ref="sicp-index-5708abf395c08d39" title="represented as pair of vectors" sort-key="represented as pair of vectors" parent="sicp-index-96524989699eaef3"}
:::

::: tp-index {ref="sicp-index-96524989699eaef3" title="line segment" sort-key="line segment"}
:::

::: tp-index {ref="sicp-index-3103b09bef05bed7" title="make_segment" sort-key="make segment"}
:::

::: tp-index {ref="sicp-index-92f2f12c1479ea13" title="start_segment" sort-key="start segment"}
:::

::: tp-index {ref="sicp-index-5c86ffbf433271f5" title="end_segment" sort-key="end segment"}
:::

::: tp-index {ref="sicp-index-f29eb49f9f586a22" title="transforming and combining" sort-key="transforming and combining" parent="sicp-index-62c1fce15b5ee17a"}
:::

::: tp-index {ref="sicp-index-fd1adc737dd410df" title="transform_painter" sort-key="transform painter"}
:::

::: tp-index {ref="sicp-index-5c6e4e5af7285910" title="shrink_to_upper_right" sort-key="shrink to upper right"}
:::

::: tp-index {ref="sicp-index-6944df6347d9f288" title="rotate90" sort-key="rotate90"}
:::

::: tp-index {ref="sicp-index-b1e8de55387cae9e" title="squash_inwards" sort-key="squash inwards"}
:::

::: tp-index {ref="sicp-index-20fb17bdd7ae78b9" title="stratified design" sort-key="stratified design"}
:::

::: tp-index {ref="sicp-index-5eda89e4c67ec13b" title="design, stratified" sort-key="design, stratified"}
:::

::: tp-index {ref="sicp-index-4e8fb49aa016c8be" title="robustness" sort-key="robustness"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="SICP-BIB-105" label="Waters 1979" id="bib-sicp-bib-105"}
Waters, Richard C. 1979. A method for analyzing loop programs. *IEEE Transactions on Software Engineering* 5(3):237–247.
:::

::: tp-biblio {ref="KNU97B" label="Knuth 1997b" id="bib-knu97b"}
Knuth, Donald E. 1997b. *Seminumerical Algorithms.* Volume 2 of *The Art of Computer Programming.* 3rd edition. Reading, MA: Addison-Wesley.
:::

::: tp-biblio {ref="BOR75" label="Borodin 1975" id="bib-bor75"}
Borodin, Alan, and Ian Munro. 1975. *The Computational Complexity of Algebraic and Numeric Problems.* New York: American Elsevier.
:::

::: tp-biblio {ref="TUR81" label="Turner 1981" id="bib-tur81"}
Turner, David. 1981. The future of applicative languages. In *Proceedings of the 3rd European Conference on Informatics,* Lecture Notes in Computer Science, volume 123. New York: Springer-Verlag, pp. 334–348.
:::

::: tp-biblio {ref="HEN82" label="Henderson 1982" id="bib-hen82"}
Henderson. Peter. 1982. Functional Geometry. In *Conference Record of the 1982 ACM Symposium on Lisp and Functional Programming,* pp. 179–187.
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
