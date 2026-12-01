---
exerciseNumbering:
  enabled: true
  start: 12
  prefix: "3."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [3, 3]
figureNumbering:
  enabled: true
  start: 12
  prefix: "3."
math: latexmath
---

## Modeling with Mutable Data:tp-ref:{href="!sicp-index-69761900bafff3df" silent id="index-occ-1691" data-index-range="start"} {#3.3-modeling-with-mutable-data}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 251](original/sicp.pdf#page=251)

Chapter 2 dealt with compound data as a means for constructing computational objects that have several parts, in order to model real-world objects that have several aspects. In that chapter we introduced the discipline of data abstraction, according to which data structures are specified in terms of constructors, which create data objects, and selectors, which access the parts of compound data objects. But we now know that there is another aspect of data that chapter 2 did not address. The desire to model systems composed of objects that have changing state leads us to the need to modify compound data objects, as well as to construct and select from them. In order to model compound objects with changing state, we will design data abstractions to include, in addition to selectors and constructors, operations called:tp-ref:{href="!sicp-index-d5fa6333bd43c4d2" silent id="index-occ-1692"} *mutators*, which modify data objects. For instance, modeling a banking system requires us to change account balances. Thus, a data structure for representing bank accounts might admit an operation

(set-balance! :latexmath:`account` :latexmath:`new`-:latexmath:`value`)

that changes the balance of the designated account to the designated new value. Data objects for which mutators are defined are known as *mutable data objects*.

Chapter 2 introduced pairs as a general-purpose "glue" for synthesizing compound data. We begin this section by defining basic mutators for pairs, so that pairs can serve as building blocks for constructing mutable data objects. These mutators greatly enhance the representational power of pairs, enabling us to build data structures other than the sequences and trees that we worked with in section 2.2. We also present some examples of simulations in which complex systems are modeled as collections of objects with local state.

### Mutable List Structure:tp-ref:{href="!sicp-index-545660f161e9240b" silent id="index-occ-1693" data-index-range="start"}:tp-ref:{href="!sicp-index-b5751bcafe171095" silent id="index-occ-1694" data-index-range="start"}:tp-ref:{href="!sicp-index-0b3d3a4e430fc67e" silent id="index-occ-1695" data-index-range="start"}:tp-ref:{href="!sicp-index-eb78759a516faf12" silent id="index-occ-1696" data-index-range="start"} {#3.3.1-mutable-list-structure}

The basic operations on pairs—`cons`, `car`, and `cdr`—can be used to construct list structure and to select parts from list structure, but they are incapable of modifying list structure. The same is true of the list operations we have used so far, such as `append` and `list`, since these can be defined in terms of `cons`,`car`, and `cdr`. To modify list structures we need new operations.

The primitive mutators for pairs are:tp-ref:{href="!sicp-index-3b7d737bc7cf7a15" silent id="index-occ-1697"}:tp-ref:{href="!sicp-index-ff1a7394616c1598" silent id="index-occ-1698"} `set-car!` and:tp-ref:{href="!sicp-index-1c9d5f2db64023f6" silent id="index-occ-1699"}:tp-ref:{href="!sicp-index-402765ce8644a8fb" silent id="index-occ-1700"} `set-cdr!`.`Set-car!` takes two arguments, the first of which must be a pair. It modifies this pair, replacing the `car` pointer by a pointer to the second argument of `set-car!`.:tp-ref:{href="^3-17"}

As an example, suppose that `x` is bound to the list `((a b) c d)` and `y` to the list `(e f)` as illustrated in figure 3.12. Evaluating the expression `(set-car! x y)` modifies the pair to which `x` is bound, replacing its `car` by the value of `y`. The result of the operation is shown in figure 3.13. The structure `x` has been modified and would now be printed as `((e f) c d)`. The pairs representing the list `(a b)`, identified by the pointer that was replaced, are now detached from the original structure.:tp-ref:{href="^3-18"}



:::::::: figure {id="sicp-figure-3-12" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-13.svg)

::::::: figcaption
Lists `x`: `((a b) c d)` and `y`: `(e f)`.
:::::::
::::::::





:::::::: figure {id="sicp-figure-3-13" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-14.svg)

::::::: figcaption
Effect of `(set-car! x y)` on the lists in figure 3.12.
:::::::
::::::::





:::::::: figure {id="sicp-figure-3-14" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-15.svg)

::::::: figcaption
Effect of `(define z (cons y (cdr x)))` on the lists in figure 3.12.
:::::::
::::::::





:::::::: figure {id="sicp-figure-3-15" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-16.svg)

::::::: figcaption
Effect of `(set-cdr! x y)` on the lists in figure 3.12.
:::::::
::::::::



Compare figure 3.13 with figure 3.14, which illustrates the result of executing

```scheme
(define z (cons y (cdr x)))
```

with `x` and `y` bound to the original lists of figure 3.12. The variable `z` is now bound to a new pair created by the `cons` operation; the list to which `x` is bound is unchanged.

The `set-cdr!` operation is similar to `set-car!`. The only difference is that the `cdr` pointer of the pair, rather than the `car` pointer, is replaced. The effect of executing `(set-cdr! x y)` on the lists of figure 3.12 is shown in figure 3.15. Here the `cdr` pointer of `x` has been replaced by the pointer to `(e f)`. Also, the list `(c d)`, which used to be the `cdr` of `x`, is now detached from the structure.

`Cons` builds new list structure by creating new pairs, while `set-car!` and `set-cdr!` modify existing pairs. Indeed, we could:tp-ref:{href="!sicp-index-ceb5a2bac640e0f6" silent id="index-occ-1706"} implement `cons` in terms of the two mutators, together with a procedure`get-new-pair`, which returns a new pair that is not part of any existing list structure. We obtain the new pair, set its `car` and `cdr` pointers to the designated objects, and return the new pair as the result of the `cons`.:tp-ref:{href="^3-19"}:tp-ref:{href="!sicp-index-ceb5a2bac640e0f6" silent id="index-occ-1707"}

```scheme
(define (cons x y)
  (let ((new (get-new-pair)))
    (set-car! new x)
    (set-cdr! new y)
    new))
```


:strong:` `{id="sicp-exercise-3-12" data-sicp-exercise data-numbering="exercise"} The following procedure for appending lists was introduced in section 2.2.1::tp-ref:{href="!sicp-index-bb4736ae3e84d59e" silent id="index-occ-1708"}

```scheme
(define (append x y)
  (if (null? x)
    y
    (cons (car x) (append (cdr x) y))))
```

`Append` forms a new list by successively `cons`ing the elements of `x` onto `y`. The procedure:tp-ref:{href="!sicp-index-5995ff41a6e1595c" silent id="index-occ-1709"}`append!` is similar to `append`, but it is a mutator rather than a constructor. It appends the lists by splicing them together, modifying the final pair of `x` so that its `cdr` is now `y`. (It is an error to call `append!` with an empty `x`.):tp-ref:{href="!sicp-index-92fb50ac26863d65" silent id="index-occ-1710"}

```scheme
(define (append! x y)
  (set-cdr! (last-pair x) y)
            x)
```

Here `last-pair` is a procedure that returns the last pair in its argument::tp-ref:{href="!sicp-index-bd0063589815069c" silent id="index-occ-1711"}

```scheme
(define (last-pair x)
  (if (null? (cdr x))
      x
      (last-pair (cdr x))))
```

Consider the interaction

```scheme
(define x (list 'a 'b))
```

```scheme
(define y (list 'c 'd))
```

```scheme
(define z (append x y))
```

::: tp-scheme {mode="simple" id="example-071" title="Example 71" filename="example-071.scm" src="examples/example-071.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(a b c d)
<response>
```

</details>

```scheme
(define w (append! x y))
```

::: tp-scheme {mode="simple" id="example-072" title="Example 72" filename="example-072.scm" src="examples/example-072.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(a b c d)
<response>
```

</details>

What are the missing *response*s? Draw box-and-pointer diagrams to explain your answer.



:strong:` `{id="sicp-exercise-3-13" data-sicp-exercise data-numbering="exercise"} Consider the following:tp-ref:{href="!sicp-index-9ef8f4a6fc36583c" silent id="index-occ-1712"} `make-cycle`procedure, which uses the `last-pair`procedure defined in exercise 3.12::tp-ref:{href="!sicp-index-840806b46f9eb15e" silent id="index-occ-1713"}

```scheme
(define (make-cycle x)
  (set-cdr! (last-pair x) x)
            x)
```

Draw a box-and-pointer diagram that shows the structure `z` created by

```scheme
(define z (make-cycle (list 'a 'b 'c)))
```

What happens if we try to compute `(last-pair z)`?



:strong:` `{id="sicp-exercise-3-14" data-sicp-exercise data-numbering="exercise"} The following procedure is quite useful, although obscure::tp-ref:{href="!sicp-index-71bbfe35731a1517" silent id="index-occ-1714"}

```scheme
(define (mystery x)
  (define (loop x y)
    (if (null? x)
        y
        (let ((temp (cdr x)))
          (set-cdr! x y)
          (loop temp x))))
  (loop x '()))
```

`Loop` uses the "temporary" variable `temp` to hold the old value of the `cdr` of `x`, since the `set-cdr!` on the next line destroys the `cdr`. Explain what `mystery` does in general. Suppose `v` is defined by

```scheme
(define v (list 'a 'b 'c 'd))
```

Draw the box-and-pointer diagram that represents the list to which `v` is bound. Suppose that we now evaluate

```scheme
(define w (mystery v))
```

Draw box-and-pointer diagrams that show the structures `v` and `w` after evaluating this expression. What would be printed as the values of `v` and `w`?
:tp-ref:{href="!sicp-index-545660f161e9240b" silent id="index-occ-1715" data-index-range="end"}:tp-ref:{href="!sicp-index-b5751bcafe171095" silent id="index-occ-1716" data-index-range="end"}:tp-ref:{href="!sicp-index-0b3d3a4e430fc67e" silent id="index-occ-1717" data-index-range="end"}:tp-ref:{href="!sicp-index-eb78759a516faf12" silent id="index-occ-1718" data-index-range="end"}

#### Sharing and identity:tp-ref:{href="!sicp-index-47e8de683ecdb22b" silent id="index-occ-1719" data-index-range="start"}:tp-ref:{href="!sicp-index-b60bc9ffdf36060a" silent id="index-occ-1720" data-index-range="start"} {.unnumbered}

We mentioned in section 3.1.3 the theoretical issues of:tp-ref:{href="!sicp-index-d8e38caa91a85749" silent id="index-occ-1721"}:tp-ref:{href="!sicp-index-1bf15e6f568ef480" silent id="index-occ-1722"} "sameness" and "change" raised by the introduction of assignment. These issues arise in practice when individual pairs are *shared* among different data objects. For example, consider the structure formed by

```scheme
(define x (list 'a 'b))
(define z1 (cons x x))
```

As shown in figure 3.16, `z1` is a pair whose `car` and `cdr` both point to the same pair `x`. This sharing of `x` by the `car` and `cdr` of `z1` is a consequence of the straightforward way in which `cons` is implemented. In general, using `cons` to construct lists will result in an interlinked structure of pairs in which many individual pairs are shared by many different structures.



:::::::: figure {id="sicp-figure-3-16" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-17.svg)

::::::: figcaption
The list `z1` formed by `(cons x x)`.
:::::::
::::::::





:::::::: figure {id="sicp-figure-3-17" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-18.svg)

::::::: figcaption
The list `z2` formed by `(cons (list 'a 'b) (list 'a 'b))`.
:::::::
::::::::



In contrast to figure 3.16, figure 3.17 shows the structure created by

```scheme
(define z2 (cons (list 'a 'b) (list 'a 'b)))
```

In this structure, the pairs in the two `(a b)` lists are distinct, although the actual symbols are shared. :tp-ref:{href="^3-20"}

When thought of as a list, `z1` and `z2` both represent "the same" list:

```scheme
((a b) a b)
```

In general, sharing is completely undetectable if we operate on lists using only `cons`,`car`, and `cdr`. However, if we allow mutators on list structure, sharing becomes significant. As an example of the difference that sharing can make, consider the following procedure, which modifies the `car` of the structure to which it is applied:

```scheme
(define (set-to-wow! x)
  (set-car! (car x) 'wow)
  x)
```

Even though `z1` and `z2` are "the same" structure, applying `set-to-wow!` to them yields different results. With `z1`, altering the `car` also changes the `cdr`, because in `z1` the `car` and the `cdr` are the same pair. With `z2`, the `car` and `cdr` are distinct, so `set-to-wow!` modifies only the `car`:

::: tp-scheme {mode="simple" id="example-073" title="Example 73" filename="example-073.scm" src="examples/example-073.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
((a b) a b)
((wow b) wow b)
((a b) a b)
((wow b) a b)
```

</details>

One way to detect sharing in list structures is to use the predicate `eq?`, which we introduced in section 2.3.1 as a way to test whether two symbols are equal. More generally, `(eq? x y)` tests whether `x` and `y` are the same object (that is, whether `x` and `y` are equal as pointers). Thus, with `z1` and `z2` as defined in figure 3.16 and 3.17, `(eq? (car z1) (cdr z1))` is true and `(eq? (car z2) (cdr z2))` is false.

As will be seen in the following sections, we can exploit sharing to greatly extend the repertoire of data structures that can be represented by pairs. On the other hand, sharing can also be:tp-ref:{href="!sicp-index-770116c222792230" silent id="index-occ-1724"} dangerous, since modifications made to structures will also affect other structures that happen to share the modified parts. The mutation operations `set-car!` and `set-cdr!` should be used with care; unless we have a good understanding of how our data objects are shared, mutation can have unanticipated results.:tp-ref:{href="^3-21"}


:strong:` `{id="sicp-exercise-3-15" data-sicp-exercise data-numbering="exercise"} Draw box-and-pointer diagrams to explain the effect of `set-to-wow!` on the structures `z1` and `z2` above.



:strong:` `{id="sicp-exercise-3-16" data-sicp-exercise data-numbering="exercise"} Ben Bitdiddle decides to write a procedure to count the number of pairs in any list structure. "It's easy," he reasons. "The number of pairs in any structure is the number in the `car` plus the number in the `cdr` plus one more to count the current pair." So Ben writes the following procedure::tp-ref:{href="!sicp-index-e57c15698768efbd" silent id="index-occ-1725"}

```scheme
(define (count-pairs x)
  (if (not (pair? x))
      0
      (+ (count-pairs (car x))
         (count-pairs (cdr x))
         1)))
```

Show that this procedure is not correct. In particular, draw box-and-pointer diagrams representing list structures made up of exactly three pairs for which Ben's procedure would return 3; return 4; return 7; never return at all.


::: tp-scheme-interpreter-question {id="sicp-exercise-3-17" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-17.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-18" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-18.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-19" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-19.md"}
:::

:tp-ref:{href="!sicp-index-47e8de683ecdb22b" silent id="index-occ-1727" data-index-range="end"}:tp-ref:{href="!sicp-index-b60bc9ffdf36060a" silent id="index-occ-1728" data-index-range="end"}

#### Mutation is just assignment:tp-ref:{href="!sicp-index-3615c41cb64676bb" silent id="index-occ-1729" data-index-range="start"}:tp-ref:{href="!sicp-index-e6c3883f6e3b7f4e" silent id="index-occ-1730" data-index-range="start"}:tp-ref:{href="!sicp-index-cad80c9ab6c0e75a" silent id="index-occ-1731" data-index-range="start"}:tp-ref:{href="!sicp-index-a54301d97a50cdac" silent id="index-occ-1732" data-index-range="start"} {.unnumbered}

When we introduced compound data, we observed in section 2.1.3 that pairs can be represented purely in terms of procedures::tp-ref:{href="!sicp-index-5630f21169d6bf4a" silent id="index-occ-1733"}:tp-ref:{href="!sicp-index-329a5b3094e1cbc0" silent id="index-occ-1734"}:tp-ref:{href="!sicp-index-9d6975463a41c19c" silent id="index-occ-1735"}

```scheme
(define (cons x y)
  (define (dispatch m)
    (cond ((eq? m 'car) x)
          ((eq? m 'cdr) y)
          (else (error "Undefined operation - - CONS" m))))
  dispatch)

(define (car z) (z 'car))

(define (cdr z) (z 'cdr))
```

The same observation is true for mutable data. We can implement mutable data objects as procedures using assignment and local state. For instance, we can extend the above pair implementation to handle `set-car!` and `set-cdr!` in a manner analogous to the way we implemented bank accounts using `make-account` in section 3.1.1::tp-ref:{href="!sicp-index-5630f21169d6bf4a" silent id="index-occ-1736"}:tp-ref:{href="!sicp-index-329a5b3094e1cbc0" silent id="index-occ-1737"}:tp-ref:{href="!sicp-index-9d6975463a41c19c" silent id="index-occ-1738"}:tp-ref:{href="!sicp-index-4494513b5cbb0566" silent id="index-occ-1739"}:tp-ref:{href="!sicp-index-a363d2c965d12685" silent id="index-occ-1740"}

```scheme
(define (cons x y)
  (define (set-x! v) (set! x v))
  (define (set-y! v) (set! y v))
  (define (dispatch m)
    (cond ((eq? m 'car) x)
          ((eq? m 'cdr) y)
          ((eq? m 'set-car!) set-x!)
          ((eq? m 'set-cdr!) set-y!)
          (else (error "Undefined operation - - CONS" m))))
  dispatch)

(define (car z) (z 'car))

(define (cdr z) (z 'cdr))

(define (set-car! z new-value)
  ((z 'set-car!) new-value)
  z)

(define (set-cdr! z new-value)
  ((z 'set-cdr!) new-value)
  z)
```

Assignment is all that is needed, theoretically, to account for the behavior of mutable data. As soon as we admit `set!` to our language, we raise all the issues, not only of assignment, but of mutable data in general.:tp-ref:{href="^3-22"}


:strong:` `{id="sicp-exercise-3-20" data-sicp-exercise data-numbering="exercise"} Draw environment diagrams to illustrate the evaluation of the sequence of expressions

```scheme
(define x (cons 1 2))
(define z (cons x x))
(set-car! (cdr z) 17)

(car x)
```

::: tp-scheme {mode="simple" id="example-074" title="Example 74" filename="example-074.scm" src="examples/example-074.scm" tracer query="(car x)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
17
```

</details>

using the procedural implementation of pairs given above. (Compare exercise 3.11.)
:tp-ref:{href="!sicp-index-3615c41cb64676bb" silent id="index-occ-1741" data-index-range="end"}:tp-ref:{href="!sicp-index-e6c3883f6e3b7f4e" silent id="index-occ-1742" data-index-range="end"}:tp-ref:{href="!sicp-index-cad80c9ab6c0e75a" silent id="index-occ-1743" data-index-range="end"}:tp-ref:{href="!sicp-index-a54301d97a50cdac" silent id="index-occ-1744" data-index-range="end"}:tp-ref:{href="!sicp-index-69761900bafff3df" silent id="index-occ-1745" data-index-range="end"}

::::: tp-note {ref="3-17" number="17" id="note-3-17"}
`Set-car!` and `set-cdr!` return implementation-dependent:tp-ref:{href="!sicp-index-4b95bd57ea610a48" silent id="index-occ-1701"}:tp-ref:{href="!sicp-index-aeee9032bc0f20f3" silent id="index-occ-1702"}:tp-ref:{href="!sicp-index-1b83d737732eafc2" silent id="index-occ-1703"}:tp-ref:{href="!sicp-index-da9b9765f0f9de41" silent id="index-occ-1704"}  values. Like `set!`, they should be used only for their effect.
:::::

::::: tp-note {ref="3-18" number="18" id="note-3-18"}
We see from this that mutation operations on lists can create "garbage" that is not part of any accessible structure. We will see in section 5.3.2 that Lisp memory-management systems include a:tp-ref:{href="!sicp-index-0a69b72206e6088d" silent id="index-occ-1705"} *garbage collector*, which identifies and recycles the memory space used by unneeded pairs.
:::::

::::: tp-note {ref="3-19" number="19" id="note-3-19"}
`Get-new-pair` is one of the operations that must be implemented as part of the memory management required by a Lisp implementation. We will discuss this in section 5.3.1.
:::::

::::: tp-note {ref="3-20" number="20" id="note-3-20"}
The two pairs are distinct because each call to `cons` returns a new pair. The symbols are shared; in Scheme there is a:tp-ref:{href="!sicp-index-9d8437a1063857ee" silent id="index-occ-1723"}  unique symbol with any given name. Since Scheme provides no way to mutate a symbol, this sharing is undetectable. Note also that the sharing is what enables us to compare symbols using `eq?`, which simply checks equality of pointers.
:::::

::::: tp-note {ref="3-21" number="21" id="note-3-21"}
The subtleties of dealing with sharing of mutable data objects reflect the underlying issues of "sameness" and "change" that were raised in section 3.1.3. We mentioned there that admitting change to our language requires that a compound object must have an "identity" that is something different from the pieces from which it is composed. In Lisp, we consider this "identity" to be the quality that is tested by `eq?`, i.e., by equality of pointers. Since in most Lisp implementations a pointer is essentially a memory address, we are "solving the problem" of defining the identity of objects by stipulating that a data object "itself" is the information stored in some particular set of memory locations in the computer. This suffices for simple Lisp programs, but is hardly a general way to resolve the issue of "sameness" in computational models.
:::::

::::: tp-note {ref="3-22" number="22" id="note-3-22"}
On the other hand, from the viewpoint of implementation, assignment requires us to modify the environment, which is itself a mutable data structure. Thus, assignment and mutation are equipotent: Each can be implemented in terms of the other.
:::::

### Representing Queues:tp-ref:{href="!sicp-index-2b6ee69c3137fb30" silent id="index-occ-1746" data-index-range="start"} {#3.3.2-representing-queues}

The mutators `set-car!` and `set-cdr!` enable us to use pairs to construct data structures that cannot be built with `cons`,`car`, and `cdr` alone. This section shows how to use pairs to represent a data structure called a queue. Section 3.3.3 will show how to represent data structures called tables.

A *queue* is a sequence in which items are inserted at one end (called the:tp-ref:{href="!sicp-index-cd019e5ae112f7b6" silent id="index-occ-1747"} *rear* of the queue) and deleted from the other end (the:tp-ref:{href="!sicp-index-f9f7e9094a82b2a7" silent id="index-occ-1748"} *front*). Figure 3.18 shows an initially empty queue in which the items `a` and `b` are inserted. Then `a` is removed, `c` and `d` are inserted, and `b` is removed. Because items are always removed in the order in which they are inserted, a queue is sometimes called a:tp-ref:{href="!sicp-index-17f11ebb9f8f43b5" silent id="index-occ-1749"} *FIFO* (first in, first out) buffer.



:::::::: figure {id="sicp-figure-3-18" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3.18.svg)

::::::: figcaption
Queue operations.
:::::::
::::::::



In terms of:tp-ref:{href="!sicp-index-278e80b23c45ab14" silent id="index-occ-1750"}:tp-ref:{href="!sicp-index-a16aca13f34b92d2" silent id="index-occ-1751"} data abstraction, we can regard a queue as defined by the following set of operations:
- a constructor::tp-ref:{href="!sicp-index-70dbc549d9ba36f9" silent id="index-occ-1752"}
`(make-queue)`
returns an empty queue (a queue containing no items).
- a predicate::tp-ref:{href="!sicp-index-e1e33586685aed57" silent id="index-occ-1753"}
`(empty-queue? queue)`
tests if the queue is empty.
- a selector::tp-ref:{href="!sicp-index-5fa06547f0544a77" silent id="index-occ-1754"}
`(front-queue queue)`
returns the object at the front of the queue, signaling an error if the queue is empty; it does not modify the queue.
- two mutators:
`(insert-queue! queue item)`
inserts:tp-ref:{href="!sicp-index-7111655dce8c613e" silent id="index-occ-1755"} the item at the rear of the queue and returns the modified queue as its value.

`(delete-queue! queue)`
removes:tp-ref:{href="!sicp-index-5e4a2567509fa226" silent id="index-occ-1756"} the item at the front of the queue and returns the modified queue as its value, signaling an error if the queue is empty before the deletion.

Because a queue is a sequence of items, we could certainly represent it as an ordinary list; the front of the queue would be the `car` of the list, inserting an item in the queue would amount to appending a new element at the end of the list, and deleting an item from the queue would just be taking the `cdr` of the list. However, this representation is inefficient, because in order to insert an item we must scan the list until we reach the end. Since the only method we have for scanning a list is by successive `cdr` operations, this scanning requires :latexmath:`\Theta(n)` steps for a list of :latexmath:`n` items. A simple modification to the list representation overcomes this disadvantage by allowing the queue operations to be implemented so that they require :latexmath:`\Theta(1)` steps; that is, so that the number of steps needed is independent of the length of the queue.

The difficulty with the list representation arises from the need to scan to find the end of the list. The reason we need to scan is that, although the standard way of representing a list as a chain of pairs readily provides us with a pointer to the beginning of the list, it gives us no easily accessible pointer to the end. The modification that avoids the drawback is to represent the queue as a list, together with an additional pointer that indicates the final pair in the list. That way, when we go to insert an item, we can consult the rear pointer and so avoid scanning the list.

A queue is represented, then, as a pair of pointers, `front-ptr` and `rear-ptr`, which indicate, respectively, the first and last pairs in an ordinary list. Since we would like the queue to be an identifiable object, we can use `cons` to combine the two pointers. Thus, the queue itself will be the `cons` of the two pointers. Figure 3.19 illustrates this representation.



:::::::: figure {id="sicp-figure-3-19" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-19.svg)

::::::: figcaption
Implementation of a queue as a list with front and rear pointers.
:::::::
::::::::



To define the queue operations we use the following procedures, which enable us to select and to modify the front and rear pointers of a queue::tp-ref:{href="!sicp-index-6df4eca76469c816" silent id="index-occ-1757"}:tp-ref:{href="!sicp-index-c3e1f21bc497877a" silent id="index-occ-1758"}:tp-ref:{href="!sicp-index-59e49a617da2a541" silent id="index-occ-1759"}:tp-ref:{href="!sicp-index-150b1256476d6547" silent id="index-occ-1760"}

```scheme
(define (front-ptr queue) (car queue))

(define (rear-ptr queue) (cdr queue))

(define (set-front-ptr! queue item) (set-car! queue item))

(define (set-rear-ptr! queue item) (set-cdr! queue item))
```

Now we can implement the actual queue operations. We will consider a queue to be empty if its front pointer is the empty list::tp-ref:{href="!sicp-index-e1e33586685aed57" silent id="index-occ-1761"}

```scheme
(define (empty-queue? queue) (null? (front-ptr queue)))
```

The `make-queue` constructor returns, as an initially empty queue, a pair whose `car` and `cdr` are both the empty list::tp-ref:{href="!sicp-index-70dbc549d9ba36f9" silent id="index-occ-1762"}

```scheme
(define (make-queue) (cons '() '()))
```

To select the item at the front of the queue, we return the `car` of the pair indicated by the front pointer::tp-ref:{href="!sicp-index-5fa06547f0544a77" silent id="index-occ-1763"}

```scheme
(define (front-queue queue)
  (if (empty-queue? queue)
      (error "FRONT called with an empty queue" queue)
      (car (front-ptr queue))))
```

To insert an item in a queue, we follow the method whose result is indicated in figure ??. We first create a new pair whose `car` is the item to be inserted and whose `cdr` is the empty list. If the queue was initially empty, we set the front and rear pointers of the queue to this new pair. Otherwise, we modify the final pair in the queue to point to the new pair, and also set the rear pointer to the new pair.



:::::::: figure {id="sicp-figure-3-20" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-20.svg)

::::::: figcaption
Result of using `(insert-queue! q 'd)` on the queue of figure 3.19.
:::::::
::::::::

:tp-ref:{href="!sicp-index-7111655dce8c613e" silent id="index-occ-1764"}

```scheme
(define (insert-queue! queue item)
  (let ((new-pair (cons item '())))
    (cond ((empty-queue? queue)
           (set-front-ptr! queue new-pair)
           (set-rear-ptr! queue new-pair)
           queue)
          (else
           (set-cdr! (rear-ptr queue) new-pair)
           (set-rear-ptr! queue new-pair)
           queue))))
```

To delete the item at the front of the queue, we merely modify the front pointer so that it now points at the second item in the queue, which can be found by following the `cdr` pointer of the first item (see figure 3.21)::tp-ref:{href="^3-23"}



:::::::: figure {id="sicp-figure-3-21" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-21.svg)

::::::: figcaption
Result of using `(delete-queue! q)` on the queue of figure 3.20.
:::::::
::::::::

:tp-ref:{href="!sicp-index-5e4a2567509fa226" silent id="index-occ-1765"}

```scheme
(define (delete-queue! queue)
  (cond ((empty-queue? queue)
         (error "DELETE! called with an empty queue" queue))
        (else
         (set-front-ptr! queue (cdr (front-ptr queue)))
         queue)))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-3-21" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-21.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-22" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-22.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-23" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-23.md"}
:::

:tp-ref:{href="!sicp-index-2b6ee69c3137fb30" silent id="index-occ-1770" data-index-range="end"}

::::: tp-note {ref="3-23" number="23" id="note-3-23"}
If the first item is the final item in the queue, the front pointer will be the empty list after the deletion, which will mark the queue as empty; we needn't worry about updating the rear pointer, which will still point to the deleted item, because `empty-queue?` looks only at the front pointer.
:::::

::::: tp-note {ref="3-24" number="24" id="note-3-24"}
Be careful not to make the interpreter try to print a structure that contains cycles. (See exercise 3.13.)
:::::

### Representing Tables:tp-ref:{href="!sicp-index-532a533aa4069a91" silent id="index-occ-1771" data-index-range="start"} {#3.3.3-representing-tables}

When we studied various ways of representing sets in chapter 2, we mentioned in section 2.3.3 the task of maintaining a table of records:tp-ref:{href="!sicp-index-d75906e1855b0575" silent id="index-occ-1772"} indexed by identifying keys. In the implementation of data-directed programming in section 2.4.3, we made extensive use of two-dimensional tables, in which information is stored and retrieved using two keys. Here we see how to build tables as mutable list structures.

We first consider a:tp-ref:{href="!sicp-index-8fd75e1017f22391" silent id="index-occ-1773" data-index-range="start"} one-dimensional table, in which each value is stored under a single key. We implement the table as a list of records, each of which is implemented as a pair consisting of a key and the associated value. The records are glued together to form a list by pairs whose `car`s point to successive records. These gluing pairs are called the:tp-ref:{href="!sicp-index-3dd72e5f94dd90fb" silent id="index-occ-1774"} *backbone* of the table. In order to have a place that we can change when we add a new record to the table, we build the table as a:tp-ref:{href="!sicp-index-b78f1408c7c08621" silent id="index-occ-1775"}:tp-ref:{href="!sicp-index-dffeb89e49e2c678" silent id="index-occ-1776"} *headed list*. A headed list has a special backbone pair at the beginning, which holds a dummy "record"—in this case the arbitrarily chosen symbol `*table*`. Figure 3.22 shows the box-and-pointer diagram for the table

```scheme
a:  1
b:  2
c:  3
```



:::::::: figure {id="sicp-figure-3-22" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-22.svg)

::::::: figcaption
A table represented as a headed list.
:::::::
::::::::



To extract information from a table we use the `lookup`procedure, which takes a key as argument and returns the associated value (or false if there is no value stored under that key). `Lookup` is defined in terms of the `assoc` operation, which expects a key and a list of records as arguments. Note that `assoc` never sees the dummy record. `Assoc` returns the record that has the given key as its `car`.:tp-ref:{href="^3-25"}`Lookup` then checks to see that the resulting record returned by `assoc` is not false, and returns the value (the `cdr`) of the record.:tp-ref:{href="!sicp-index-b2514ac815b52522" silent id="index-occ-1777"}:tp-ref:{href="!sicp-index-62f7867bd6b38a90" silent id="index-occ-1778"}

```scheme
(define (lookup key table)
  (let ((record (assoc key (cdr table))))
    (if record
        (cdr record)
        false)))

(define (assoc key records)
  (cond ((null? records) false)
        ((equal? key (caar records)) (car records))
        (else (assoc key (cdr records)))))
```

To insert a value in a table under a specified key, we first use `assoc` to see if there is already a record in the table with this key. If not, we form a new record by `cons`ing the key with the value, and insert this at the head of the table's list of records, after the dummy record. If there already is a record with this key, we set the `cdr` of this record to the designated new value. The header of the table provides us with a fixed location to modify in order to insert the new record.:tp-ref:{href="^3-26"}:tp-ref:{href="!sicp-index-6c4162f302cb606c" silent id="index-occ-1779"}

```scheme
(define (insert! key value table)
  (let ((record (assoc key (cdr table))))
    (if record
        (set-cdr! record value)
        (set-cdr! table
                  (cons (cons key value) (cdr table)))))
  'ok)
```

To construct a new table, we simply create a list containing the symbol `*table*`::tp-ref:{href="!sicp-index-c20ec5d5a9634f6a" silent id="index-occ-1780"}



:tp-ref:{href="!sicp-index-8fd75e1017f22391" silent id="index-occ-1781" data-index-range="end"}

```scheme
(define (make-table)
  (list '*table*))
```

#### Two-dimensional tables:tp-ref:{href="!sicp-index-837bce494c2eba98" silent id="index-occ-1782" data-index-range="start"} {.unnumbered}

In a two-dimensional table, each value is indexed by two keys. We can construct such a table as a one-dimensional table in which each key identifies a subtable. Figure 3.23 shows the box-and-pointer diagram for the table

```scheme
math:
    +:  43
    -:  45
    *:  42
letters:
    a:  97
    b:  98
```

which has two subtables. (The subtables don't need a special header symbol, since the key that identifies the subtable serves this purpose.)



:::::::: figure {id="sicp-figure-3-23" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-23.svg)

::::::: figcaption
A two-dimensional table.
:::::::
::::::::



When we look up an item, we use the first key to identify the correct subtable. Then we use the second key to identify the record within the subtable.:tp-ref:{href="!sicp-index-ea65ece47e8796b1" silent id="index-occ-1783"}

```scheme
(define (lookup key-1 key-2 table)
  (let ((subtable (assoc key-1 (cdr table))))
    (if subtable
        (let ((record (assoc key-2 (cdr subtable))))
          (if record
              (cdr record)
              false))
        false)))
```

To insert a new item under a pair of keys, we use `assoc` to see if there is a subtable stored under the first key. If not, we build a new subtable containing the single record (`key-2`,`value`) and insert it into the table under the first key. If a subtable already exists for the first key, we insert the new record into this subtable, using the insertion method for one-dimensional tables described above::tp-ref:{href="!sicp-index-35d7788ed627ff5a" silent id="index-occ-1784"}



:tp-ref:{href="!sicp-index-837bce494c2eba98" silent id="index-occ-1785" data-index-range="end"}

```scheme
(define (insert! key-1 key-2 value table)
  (let ((subtable (assoc key-1 (cdr table))))
        (if subtable
            (let ((record (assoc key-2 (cdr subtable))))
              (if record
                  (set-cdr! record value)
                  (set-cdr! subtable
                            (cons (cons key-2 value)
                                  (cdr subtable)))))
            (set-cdr! table
                      (cons (list key-1
                                  (cons key-2 value))
                            (cdr table)))))
  'ok)
```

#### Creating local tables:tp-ref:{href="!sicp-index-eb577270023a83a8" silent id="index-occ-1786" data-index-range="start"} {.unnumbered}

The `lookup` and `insert!` operations defined above take the table as an argument. This enables us to use programs that access more than one table. Another way to deal with multiple tables is to have separate `lookup` and `insert!`procedures for each table. We can do this by representing a table procedurally, as an object that maintains an internal table as part of its local state. When sent an appropriate message, this "table object" supplies the procedure with which to operate on the internal table. Here is a generator for two-dimensional tables represented in this fashion::tp-ref:{href="!sicp-index-4367a4541e071fcf" silent id="index-occ-1787"}

```scheme
(define (make-table)
  (let ((local-table (list '*table*)))
    (define (lookup key-1 key-2)
      (let ((subtable (assoc key-1 (cdr local-table))))
        (if subtable
            (let ((record (assoc key-2 (cdr subtable))))
              (if record
                  (cdr record)
                  false))
            false)))
    (define (insert! key-1 key-2 value)
      (let ((subtable (assoc key-1 (cdr local-table))))
        (if subtable
            (let ((record (assoc key-2 (cdr subtable))))
              (if record
                  (set-cdr! record value)
                  (set-cdr! subtable
                            (cons (cons key-2 value)
                                  (cdr subtable)))))
            (set-cdr! local-table
                      (cons (list key-1
                                  (cons key-2 value))
                            (cdr local-table)))))
      'ok)    
    (define (dispatch m)
      (cond ((eq? m 'lookup-proc) lookup)
            ((eq? m 'insert-proc!) insert!)
            (else (error "Unknown operation - - TABLE" m))))
  dispatch))
```

Using `make-table`, we could:tp-ref:{href="!sicp-index-4b0a1ded9d494427" silent id="index-occ-1788"} implement the `get` and `put` operations used in section 2.4.3 for data-directed programming, as follows::tp-ref:{href="!sicp-index-01d434e32f2c0df4" silent id="index-occ-1789"}:tp-ref:{href="!sicp-index-01d59b3863fc0edd" silent id="index-occ-1790"}:tp-ref:{href="!sicp-index-4b0a1ded9d494427" silent id="index-occ-1791"}

```scheme
(define operation-table (make-table))
(define get (operation-table 'lookup-proc))
(define put (operation-table 'insert-proc!))
```

`Get` takes as arguments two keys, and `put` takes as arguments two keys and a value. Both operations access the same local table, which is encapsulated within the object created by the call to `make-table`.:tp-ref:{href="!sicp-index-eb577270023a83a8" silent id="index-occ-1792" data-index-range="end"}

::: tp-scheme-interpreter-question {id="sicp-exercise-3-24" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-24.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-25" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-25.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-26" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-26.md"}
:::




:strong:` `{id="sicp-exercise-3-27" data-sicp-exercise data-numbering="exercise"} *Memoization*:tp-ref:{href="!sicp-index-1b46b10d922ca793" silent id="index-occ-1798"}:tp-ref:{href="!sicp-index-f66e9baf9db4d0d8" silent id="index-occ-1799"}:tp-ref:{href="!sicp-index-f5b8969ef09c2b68" silent id="index-occ-1800"}:tp-ref:{href="!sicp-index-ea5ce2ede47d5bc8" silent id="index-occ-1801"} (also called *tabulation*) is a technique that enables a procedure to record, in a local table, values that have previously been computed. This technique can make a vast difference in the performance of a program. A memoized procedure maintains a table in which values of previous calls are stored using as keys the arguments that produced the values. When the memoized procedure is asked to compute a value, it first checks the table to see if the value is already there and, if so, just returns that value. Otherwise, it computes the new value in the ordinary way and stores this in the table. As an example of memoization, recall from section 1.2.2 the exponential process for computing Fibonacci numbers:

```scheme
(define (fib n)
  (cond ((= n 0) 0)
        ((= n 1) 1)
        (else (+ (fib (- n 1))
                 (fib (- n 2))))))
```

The memoized version of the same procedure is:tp-ref:{href="!sicp-index-93790910fa86812a" silent id="index-occ-1802"}:tp-ref:{href="!sicp-index-813ff22eb260df25" silent id="index-occ-1803"}

```scheme
(define memo-fib
  (memoize (lambda (n)
             (cond ((= n 0) 0)
                   ((= n 1) 1)
                   (else (+ (memo-fib (- n 1))
                            (memo-fib (- n 2))))))))
```

where the memoizer is defined as:tp-ref:{href="!sicp-index-3fa69a6679e03a1a" silent id="index-occ-1804"}

```scheme
(define (memoize f)
  (let ((table (make-table)))
    (lambda (x)
      (let ((previously-computed-result (lookup x table)))
        (or previously-computed-result
            (let ((result (f x)))
              (insert! x result table)
              result))))))
```

Draw an environment diagram to analyze the computation of `(memo-fib 3)`. Explain why `memo-fib` computes the :latexmath:`n`th Fibonacci number in a number of steps proportional to :latexmath:`n`. Would the scheme still work if we had simply defined `memo-fib` to be `(memoize fib)`?
:tp-ref:{href="!sicp-index-532a533aa4069a91" silent id="index-occ-1805" data-index-range="end"}

::::: tp-note {ref="3-25" number="25" id="note-3-25"}
Because `assoc` uses `equal?`, it can recognize keys that are symbols, numbers, or list structure.
:::::

::::: tp-note {ref="3-26" number="26" id="note-3-26"}
Thus, the first backbone pair is the object that represents the table "itself"; that is, a pointer to the table is a pointer to this pair. This same backbone pair always starts the table. If we did not arrange things in this way, `insert!` would have to return a new value for the start of the table when it added a new record.
:::::

### A Simulator for Digital Circuits:tp-ref:{href="!sicp-index-fa05707182881699" silent id="index-occ-1806" data-index-range="start"} {#3.3.4-a-simulator-for-digital-circuits}

Designing complex digital systems, such as computers, is an important engineering activity. Digital systems are constructed by interconnecting simple elements. Although the behavior of these individual elements is simple, networks of them can have very complex behavior. Computer simulation of proposed circuit designs is an important tool used by digital systems engineers. In this section we design a system for performing digital logic simulations. This system typifies a kind of program called an:tp-ref:{href="!sicp-index-50499c8f662c65c6" silent id="index-occ-1807"}:tp-ref:{href="!sicp-index-b3c791bce913b086" silent id="index-occ-1808"} *event-driven simulation*, in which actions ("events") trigger further events that happen at a later time, which in turn trigger more events, and so on.

Our computational model of a circuit will be composed of objects that correspond to the elementary components from which the circuit is constructed. There are:tp-ref:{href="!sicp-index-d390ee20edce3058" silent id="index-occ-1809"} *wires*, which carry:tp-ref:{href="!sicp-index-ac7f056a9ff86145" silent id="index-occ-1810"}:tp-ref:{href="!sicp-index-7f828b4a91ab9e78" silent id="index-occ-1811"} *digital signals*. A digital signal may at any moment have only one of two possible values, 0 and 1. There are also various types of digital:tp-ref:{href="!sicp-index-4f137e324a6778a0" silent id="index-occ-1812"} *function boxes*, which connect wires carrying input signals to other output wires. Such boxes produce output signals computed from their input signals. The output signal is:tp-ref:{href="!sicp-index-c57f341fad2e241f" silent id="index-occ-1813"} delayed by a time that depends on the type of the function box. For example, an:tp-ref:{href="!sicp-index-8409fa5460e96cdc" silent id="index-occ-1814"} *inverter* is a primitive function box that inverts its input. If the input signal to an inverter changes to 0, then one *inverter-delay* later the inverter will change its output signal to 1. If the input signal to an inverter changes to 1, then one *inverter-delay* later the inverter will change its output signal to 0. We draw an inverter symbolically as in figure 3.24. An:tp-ref:{href="!sicp-index-24a308f415916d38" silent id="index-occ-1815"} *and-gate*, also shown in figure 3.24, is a primitive function box with two inputs and one output. It drives its output signal to a value that is the:tp-ref:{href="!sicp-index-b2b36d60d4d4e387" silent id="index-occ-1816"} *logical and* of the inputs. That is, if both of its input signals become 1, then one *and-gate-delay* time later the and-gate will force its output signal to be 1; otherwise the output will be 0. An:tp-ref:{href="!sicp-index-e1ca62d601b97f34" silent id="index-occ-1817"} *or-gate* is a similar two-input primitive function box that drives its output signal to a value that is the:tp-ref:{href="!sicp-index-6212cb592aec2da0" silent id="index-occ-1818"} *logical or* of the inputs. That is, the output will become 1 if at least one of the input signals is 1; otherwise the output will become 0.



:::::::: figure {id="sicp-figure-3-24" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-24.svg)

::::::: figcaption
Primitive functions in the digital logic simulator.
:::::::
::::::::



We can connect primitive functions together to construct more complex functions. To accomplish this we wire the outputs of some function boxes to the inputs of other function boxes. For example, the:tp-ref:{href="!sicp-index-9ec00474f4b9e3d7" silent id="index-occ-1819"}:tp-ref:{href="!sicp-index-77b11ae067b9f690" silent id="index-occ-1820"} *half-adder* circuit shown in figure 3.25 consists of an or-gate, two and-gates, and an inverter. It takes two input signals, :latexmath:`A` and :latexmath:`B`, and has two output signals, :latexmath:`S` and :latexmath:`C`. :latexmath:`S` will become 1 whenever precisely one of :latexmath:`A` and :latexmath:`B` is 1, and :latexmath:`C` will become 1 whenever :latexmath:`A` and :latexmath:`B` are both 1. We can see from the figure that, because of the delays involved, the outputs may be generated at different times. Many of the difficulties in the design of digital circuits arise from this fact.



:::::::: figure {id="sicp-figure-3-25" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-25.svg)

::::::: figcaption
A half-adder circuit.
:::::::
::::::::



We will now build a program for modeling the digital logic circuits we wish to study. The program will construct computational objects modeling the wires, which will "hold" the signals. Function boxes will be modeled by procedures that enforce the correct relationships among the signals.

One basic element of our simulation will be a procedure:tp-ref:{href="!sicp-index-bd49a0e532eabdd9" silent id="index-occ-1821"}`make-wire`, which constructs wires. For example, we can construct six wires as follows:

```scheme
(define a (make-wire))
(define b (make-wire))
(define c (make-wire))
(define d (make-wire))
(define e (make-wire))
(define s (make-wire))
```

We attach a function box to a set of wires by calling a procedure that constructs that kind of box. The arguments to the constructor procedure are the wires to be attached to the box. For example, given that we can construct and-gates, or-gates, and inverters, we can wire together the half-adder shown in figure 3.25:

::: tp-scheme {mode="simple" id="example-076" title="Example 76" filename="example-076.scm" src="examples/example-076.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
ok
ok
ok
ok
```

</details>

Better yet, we can explicitly name this operation by defining a procedure`half-adder` that constructs this circuit, given the four external wires to be attached to the half-adder::tp-ref:{href="!sicp-index-db2352bdb92cf824" silent id="index-occ-1822"}

```scheme
(define (half-adder a b s c)
  (let ((d (make-wire)) (e (make-wire)))
    (or-gate a b d)
    (and-gate a b c)
    (inverter c e)
    (and-gate d e s)
    'ok))
```

The advantage of making this definition is that we can use `half-adder` itself as a building block in creating more complex circuits. Figure 3.26, for example, shows a:tp-ref:{href="!sicp-index-b9955a42a46446c7" silent id="index-occ-1823"}:tp-ref:{href="!sicp-index-d55b4098c81ca0c0" silent id="index-occ-1824"} *full-adder* composed of two half-adders and an or-gate.:tp-ref:{href="^3-27"} We can construct a full-adder as follows::tp-ref:{href="!sicp-index-525a152b5dde31f5" silent id="index-occ-1825"}

```scheme
(define (full-adder a b c-in sum c-out)
  (let ((s (make-wire))
        (c1 (make-wire))
        (c2 (make-wire)))
    (half-adder b c-in s c1)
    (half-adder a s sum c2)
    (or-gate c1 c2 c-out)
    'ok))
```

Having defined `full-adder` as a procedure, we can now use it as a building block for creating still more complex circuits. (For example, see exercise 3.30.)

In essence, our simulator provides us with the tools to construct a language of circuits. If we adopt the general perspective on languages with which we approached the study of Lisp in section 1.1, we can say that the primitive function boxes form the primitive elements of the language, that wiring boxes together provides a means of combination, and that specifying wiring patterns as procedures serves as a means of abstraction.

#### Primitive function boxes {.unnumbered}

The primitive function boxes:tp-ref:{href="!sicp-index-1e2b6109d20caf2a" silent id="index-occ-1826" data-index-range="start"} implement the "forces" by which a change in the signal on one wire influences the signals on other wires. To build function boxes, we use the following operations on wires:
- `(get-signal wire)`::tp-ref:{href="!sicp-index-4a8e368aa181e6df" silent id="index-occ-1827"}
returns the current value of the signal on the wire.
- `(set-signal! wire new-value)`::tp-ref:{href="!sicp-index-bc06f479f1e5160b" silent id="index-occ-1828"}
changes the value of the signal on the wire to the new value.
- `(add-action! wire procedure-of-no-arguments)`::tp-ref:{href="!sicp-index-fe64e7ff9b043fc0" silent id="index-occ-1829"}
asserts that the designated procedure should be run whenever the signal on the wire changes value. Such procedures are the vehicles by which changes in the signal value on the wire are communicated to other wires.
In addition, we will make use of a procedure:tp-ref:{href="!sicp-index-1d5aa234105d1cbe" silent id="index-occ-1830"}`after-delay` that takes a time delay and a procedure to be run and executes the given procedure after the given delay.

Using these procedures, we can define the primitive digital logic functions. To connect an input to an output through an inverter, we use `add-action!` to associate with the input wire a procedure that will be run whenever the signal on the input wire changes value. The procedure computes the `logical-not` of the input signal, and then, after one `inverter-delay`, sets the output signal to be this new value::tp-ref:{href="!sicp-index-79b1649f0ebf068a" silent id="index-occ-1831"}:tp-ref:{href="!sicp-index-7b030b1e44d4d597" silent id="index-occ-1832"}

```scheme
(define (inverter input output)
  (define (invert-input)
    (let ((new-value (logical-not (get-signal input))))
      (after-delay inverter-delay
                   (lambda ()
                     (set-signal! output new-value)))))
  (add-action! input invert-input)
  'ok)
                
(define (logical-not s)
  (cond ((= s 0) 1)
        ((= s 1) 0)
        (else (error "Invalid signal" s))))
```



:::::::: figure {id="sicp-figure-3-26" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-26.svg)

::::::: figcaption
A full-adder circuit.
:::::::
::::::::



An and-gate is a little more complex. The action procedure must be run if either of the inputs to the gate changes. It computes the `logical-and` (using a procedure analogous to `logical-not`) of the values of the signals on the input wires and sets up a change to the new value to occur on the output wire after one `and-gate-delay`.:tp-ref:{href="!sicp-index-6605eb7f1ef8f748" silent id="index-occ-1833"}

```scheme
(define (and-gate a1 a2 output)
  (define (and-action-procedure)
    (let ((new-value
          (logical-and (get-signal a1) (get-signal a2))))
      (after-delay and-gate-delay
                   (lambda ()
                     (set-signal! output new-value)))))
  (add-action! a1 and-action-procedure)
  (add-action! a2 and-action-procedure)
  'ok)
```

::: tp-scheme-interpreter-question {id="sicp-exercise-3-28" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-28.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-29" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-29.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-30" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-30.md"}
:::





:::::::: figure {id="sicp-figure-3-27" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-27.svg)

::::::: figcaption
A ripple-carry adder for :latexmath:`n`-bit numbers.
:::::::
::::::::

:tp-ref:{href="!sicp-index-1e2b6109d20caf2a" silent id="index-occ-1838" data-index-range="end"}

#### Representing wires {.unnumbered}

A wire:tp-ref:{href="!sicp-index-ece3ec44eccab1a9" silent id="index-occ-1839" data-index-range="start"} in our simulation will be a computational object with two local state variables: a `signal-value` (initially taken to be 0) and a collection of `action-procedures` to be run when the signal changes value. We implement the wire, using:tp-ref:{href="!sicp-index-0e8719403fdb945c" silent id="index-occ-1840"} message-passing style, as a collection of local procedures together with a `dispatch`procedure that selects the appropriate local operation, just as we did with the simple bank-account object in section  3.1.1::tp-ref:{href="!sicp-index-bd49a0e532eabdd9" silent id="index-occ-1841"}

```scheme
(define (make-wire)
  (let ((signal-value 0) (action-procedures '()))
    (define (set-my-signal! new-value)
      (if (not (= signal-value new-value))
          (begin (set! signal-value new-value)
            (call-each action-procedures))
            'done))
                
(define (accept-action-procedure! proc)
  (set! action-procedures (cons proc action-procedures))
  (proc))
               
(define (dispatch m)
  (cond ((eq? m 'get-signal) signal-value)
        ((eq? m 'set-signal!) set-my-signal!)
        ((eq? m 'add-action!) accept-action-procedure!)
        (else (error "Unknown operation -- WIRE" m))))
  dispatch))
```

The local procedure`set-my-signal` tests whether the new signal value changes the signal on the wire. If so, it runs each of the action procedures, using the following procedure`call-each`, which calls each of the items in a list of no-argument procedures::tp-ref:{href="!sicp-index-67020762c23916f8" silent id="index-occ-1842"}

```scheme
(define (call-each procedures)
  (if (null? procedures)
      'done
      (begin
        ((car procedures))
        (call-each (cdr procedures)))))
```

The local procedure`accept-action-procedure` adds the given procedure to the list of procedures to be run, and then runs the new procedure once. (See exercise 3.31.)

With the local `dispatch`procedure set up as specified, we can provide the following procedures to access the local operations on wires::tp-ref:{href="^3-28"}:tp-ref:{href="!sicp-index-4a8e368aa181e6df" silent id="index-occ-1845"}:tp-ref:{href="!sicp-index-bc06f479f1e5160b" silent id="index-occ-1846"}:tp-ref:{href="!sicp-index-fe64e7ff9b043fc0" silent id="index-occ-1847"}

```scheme
(define (get-signal wire)
  (wire 'get-signal))
                
(define (set-signal! wire new-value)
  ((wire 'set-signal!) new-value))
                

(define (add-action! wire action-procedure)
  ((wire 'add-action!) action-procedure))
```

Wires, which have time-varying signals and may be incrementally attached to devices, are typical of mutable objects. We have modeled them as procedures with local state variables that are modified by assignment. When a new wire is created, a new set of state variables is allocated (by the `let` expression in`make-wire`) and a new `dispatch`procedure is constructed and returned, capturing the environment with the new state variables.

The wires are shared among the various devices that have been connected to them. Thus, a change made by an interaction with one device will affect all the other devices attached to the wire. The wire communicates the change to its neighbors by calling the action procedures provided to it when the connections were established.:tp-ref:{href="!sicp-index-ece3ec44eccab1a9" silent id="index-occ-1848" data-index-range="end"}

#### The agenda:tp-ref:{href="!sicp-index-57ccbd89e0f62c9f" silent id="index-occ-1849" data-index-range="start"} {.unnumbered}

The only thing needed to complete the simulator is `after-delay`. The idea here is that we maintain a data structure, called an *agenda*, that contains a schedule of things to do. The following operations are defined for agendas:
- `(make-agenda)`::tp-ref:{href="!sicp-index-dcc9999f5c7e3a7a" silent id="index-occ-1850"}
returns a new empty agenda.
- `(empty-agenda? agenda)`::tp-ref:{href="!sicp-index-888ad159aaf1fb94" silent id="index-occ-1851"}
is true if the specified agenda is empty.
- `(first-agenda-item agenda)`::tp-ref:{href="!sicp-index-cf9d09f54ca381ff" silent id="index-occ-1852"}
returns the first item on the agenda.
- `(remove-first-agenda-item! agenda)`::tp-ref:{href="!sicp-index-df8b5ab45460573c" silent id="index-occ-1853"}
modifies the agenda by removing the first item.
- `(add-to-agenda! time action agenda)`::tp-ref:{href="!sicp-index-618801a41e1a73b6" silent id="index-occ-1854"}
modifies the agenda by adding the given action procedure to be run at the specified time.
- `(current-time agenda)`::tp-ref:{href="!sicp-index-f49ca74f0506405a" silent id="index-occ-1855"}
returns the current simulation time.

The particular agenda that we use is denoted by `the-agenda`. The procedure`after-delay` adds new elements to `the-agenda`::tp-ref:{href="!sicp-index-1d5aa234105d1cbe" silent id="index-occ-1856"}

```scheme
(define (after-delay delay action)
  (add-to-agenda! (+ delay (current-time the-agenda))
                  action
                  the-agenda))
```

The simulation is driven by the procedure `propagate`, which operates on `the-agenda`, executing each procedure on the agenda in sequence. In general, as the simulation runs, new items will be added to the agenda, and `propagate` will continue the simulation as long as there are items on the agenda::tp-ref:{href="!sicp-index-7d7e95028d5bdb19" silent id="index-occ-1857"}



:tp-ref:{href="!sicp-index-57ccbd89e0f62c9f" silent id="index-occ-1858" data-index-range="end"}

```scheme
(define (propagate)
  (if (empty-agenda? the-agenda)
      'done
      (let ((first-item (first-agenda-item the-agenda)))
        (first-item)
        (remove-first-agenda-item! the-agenda)
        (propagate))))
```

#### A sample simulation:tp-ref:{href="!sicp-index-78b05aaddeff9261" silent id="index-occ-1859" data-index-range="start"}:tp-ref:{href="!sicp-index-05f12ca464a13753" silent id="index-occ-1860" data-index-range="start"} {.unnumbered}

The following procedure, which places a "probe" on a wire, shows the simulator in action. The probe tells the wire that, whenever its signal changes value, it should print the new signal value, together with the current time and a name that identifies the wire::tp-ref:{href="!sicp-index-d388bf4ec55a4870" silent id="index-occ-1861"}

```scheme
(define (probe name wire)
  (add-action! wire
               (lambda ()
                 (newline)
                 (display name)
                 (display " ")
                 (display (current-time the-agenda))
                 (display "  New-value = ")
                 (display (get-signal wire)))))
```

We begin by initializing the agenda and specifying delays for the primitive function boxes:

```scheme
(define the-agenda (make-agenda))
(define inverter-delay 2)
(define and-gate-delay 3)
(define or-gate-delay 5)
```

Now we define four wires, placing probes on two of them:

::: tp-scheme {mode="simple" id="example-077" title="Example 77" filename="example-077.scm" src="examples/example-077.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
sum 0  New-value = 0
carry 0  New-value = 0
```

</details>

Next we connect the wires in a half-adder circuit (as in figure 3.25), set the signal on `input-1` to 1, and run the simulation:

::: tp-scheme {mode="simple" id="example-078" title="Example 78" filename="example-078.scm" src="examples/example-078.scm" tracer query="(run-result)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
ok
done
sum 8  New-value = 1
done
```

</details>

The `sum` signal changes to 1 at time 8. We are now eight time units from the beginning of the simulation. At this point, we can set the signal on `input-2` to 1 and allow the values to propagate:

::: tp-scheme {mode="simple" id="example-079" title="Example 79" filename="example-079.scm" src="examples/example-079.scm" tracer query="(run-result)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
done
carry 11  New value = 1
sum 16  New value = 0
done
```

</details>

The `carry` changes to 1 at time 11 and the `sum` changes to 0 at time 16.:tp-ref:{href="!sicp-index-78b05aaddeff9261" silent id="index-occ-1862" data-index-range="end"}:tp-ref:{href="!sicp-index-05f12ca464a13753" silent id="index-occ-1863" data-index-range="end"}


:strong:` `{id="sicp-exercise-3-31" data-sicp-exercise data-numbering="exercise"} The internal procedure`accept-action-procedure!` defined in:tp-ref:{href="!sicp-index-bd49a0e532eabdd9" silent id="index-occ-1864"} `make-wire` specifies that when a new action procedure is added to a wire, the procedure is immediately run. Explain why this initialization is necessary. In particular, trace through the half-adder example in the paragraphs above and say how the system's response would differ if we had defined `accept-action-procedure!` as

```scheme
(define (accept-action-procedure! proc)
  (set! action-procedures (cons proc action-procedures)))
```


#### Implementing the agenda:tp-ref:{href="!sicp-index-2f04be2747acbc2e" silent id="index-occ-1865" data-index-range="start"} {.unnumbered}

Finally, we give details of the agenda data structure, which holds the procedures that are scheduled for future execution.

The agenda is made up of:tp-ref:{href="!sicp-index-471972358c3b3044" silent id="index-occ-1866"} *time segments*. Each time segment is a pair consisting of a number (the time) and a:tp-ref:{href="!sicp-index-ec2e184b19b77386" silent id="index-occ-1867"} queue (see exercise 3.32) that holds the procedures that are scheduled to be run during that time segment.:tp-ref:{href="!sicp-index-1dd081383269ab26" silent id="index-occ-1868"}:tp-ref:{href="!sicp-index-99155bfa80cf1ea4" silent id="index-occ-1869"}:tp-ref:{href="!sicp-index-f5a37e59b7dedb3d" silent id="index-occ-1870"}

```scheme
(define (make-time-segment time queue)
  (cons time queue))
                
(define (segment-time s) (car s))
                
(define (segment-queue s) (cdr s))
```

We will operate on the time-segment queues using the queue operations described in section 3.3.2.

The agenda itself is a one-dimensional:tp-ref:{href="!sicp-index-ee2bd7bfafb44e8d" silent id="index-occ-1871"} table of time segments. It differs from the tables described in section 3.3.3 in that the segments will be sorted in order of increasing time. In addition, we store the:tp-ref:{href="!sicp-index-1816b85186b346d7" silent id="index-occ-1872"} *current time* (i.e., the time of the last action that was processed) at the head of the agenda. A newly constructed agenda has no time segments and has a current time of 0::tp-ref:{href="^3-29"}:tp-ref:{href="!sicp-index-dcc9999f5c7e3a7a" silent id="index-occ-1875"}:tp-ref:{href="!sicp-index-f49ca74f0506405a" silent id="index-occ-1876"}:tp-ref:{href="!sicp-index-5fab5c0e8032ce95" silent id="index-occ-1877"}:tp-ref:{href="!sicp-index-50f170b232e5a12a" silent id="index-occ-1878"}:tp-ref:{href="!sicp-index-8dac793299e2708c" silent id="index-occ-1879"}:tp-ref:{href="!sicp-index-70afb4713e8be360" silent id="index-occ-1880"}:tp-ref:{href="!sicp-index-87f33dd1e9102534" silent id="index-occ-1881"}

```scheme
(define (make-agenda) (list 0))
                
(define (current-time agenda) (car agenda))
                
(define (set-current-time! agenda time)
  (set-car! agenda time))
                
(define (segments agenda) (cdr agenda))
                
(define (set-segments! agenda segments)
  (set-cdr! agenda segments))
                
(define (first-segment agenda) (car (segments agenda)))
                
(define (rest-segments agenda) (cdr (segments agenda)))
```

An agenda is empty if it has no time segments::tp-ref:{href="!sicp-index-888ad159aaf1fb94" silent id="index-occ-1882"}

```scheme
(define (empty-agenda? agenda)
  (null? (segments agenda)))
```

To add an action to an agenda, we first check if the agenda is empty. If so, we create a time segment for the action and install this in the agenda. Otherwise, we scan the agenda, examining the time of each segment. If we find a segment for our appointed time, we add the action to the associated queue. If we reach a time later than the one to which we are appointed, we insert a new time segment into the agenda just before it. If we reach the end of the agenda, we must create a new time segment at the end.:tp-ref:{href="!sicp-index-618801a41e1a73b6" silent id="index-occ-1883"}

```scheme
(define (add-to-agenda! time action agenda)
  (define (belongs-before? segments)
    (or (null? segments)
        (< time (segment-time (car segments)))))
  (define (make-new-time-segment time action)
    (let ((q (make-queue)))
      (insert-queue! q action)
      (make-time-segment time q)))
  (define (add-to-segments! segments)
     (if (= (segment-time (car segments)) time)
         (insert-queue! (segment-queue (car segments))
                        action)
         (let ((rest (cdr segments)))
           (if (belongs-before? rest)
               (set-cdr!
                segments
                (cons (make-new-time-segment time action)
                      (cdr segments)))
               (add-to-segments! rest)))))
  (let ((segments (segments agenda)))
    (if (belongs-before? segments)
        (set-segments!
         agenda
         (cons (make-new-time-segment time action)
               segments))
        (add-to-segments! segments))))
```

The procedure that removes the first item from the agenda deletes the item at the front of the queue in the first time segment. If this deletion makes the time segment empty, we remove it from the list of segments::tp-ref:{href="^3-30"}:tp-ref:{href="!sicp-index-df8b5ab45460573c" silent id="index-occ-1885"}

```scheme
(define (remove-first-agenda-item! agenda)
  (let ((q (segment-queue (first-segment agenda))))
    (delete-queue! q)
    (if (empty-queue? q)
        (set-segments! agenda (rest-segments agenda)))))
```

The first agenda item is found at the head of the queue in the first time segment. Whenever we extract an item, we also update the current time::tp-ref:{href="^3-31"}:tp-ref:{href="!sicp-index-cf9d09f54ca381ff" silent id="index-occ-1886"}

```scheme
(define (first-agenda-item agenda)
  (if (empty-agenda? agenda)
      (error "Agenda is empty -- FIRST-AGENDA-ITEM")
      (let ((first-seg (first-segment agenda)))
        (set-current-time! agenda (segment-time first-seg))
        (front-queue (segment-queue first-seg)))))
```


:strong:` `{id="sicp-exercise-3-32" data-sicp-exercise data-numbering="exercise"} The procedures to be run during each time segment of the agenda are kept in a queue. Thus, the procedures for each segment are called in the order in which they were added to the agenda (first in, first out). Explain why this order must be used. In particular, trace the behavior of an and-gate whose inputs change from 0,1 to 1,0 in the same segment and say how the behavior would differ if we stored a segment's procedures in an ordinary list, adding and removing procedures only at the front (last in, first out).
:tp-ref:{href="!sicp-index-fa05707182881699" silent id="index-occ-1887" data-index-range="end"}:tp-ref:{href="!sicp-index-2f04be2747acbc2e" silent id="index-occ-1888" data-index-range="end"}

::::: tp-note {ref="3-27" number="27" id="note-3-27"}
A full-adder is a basic circuit element used in adding two binary numbers. Here :latexmath:`A` and :latexmath:`B` are the bits at corresponding positions in the two numbers to be added, and :latexmath:`C_{\mathit{in}}` is the carry bit from the addition one place to the right. The circuit generates :latexmath:`\mathit{SUM}`, which is the sum bit in the corresponding position, and :latexmath:`C_{\mathit{out}}`, which is the carry bit to be propagated to the left.
:::::

::::: tp-note {ref="3-28" number="28" id="note-3-28"}
These procedures are simply syntactic sugar that allow:tp-ref:{href="!sicp-index-5d42c82c07bcc7a2" silent id="index-occ-1843"}:tp-ref:{href="!sicp-index-08c5d04e39961c99" silent id="index-occ-1844"}  us to use ordinary  procedural  syntax to access the local procedures of objects. It is striking that we can interchange the role of "procedures" and "data" in such a simple way. For example, if we write `(wire 'get-signal)` we think of `wire` as a procedure that is called with the message `get-signal` as input. Alternatively, writing `(get-signal wire)` encourages us to think of `wire` as a data object that is the input to a procedure`get-signal`. The truth of the matter is that, in a language in which we can deal with procedures as objects, there is no fundamental difference between "procedures" and "data," and we can choose our syntactic sugar to allow us to program in whatever style we choose.
:::::

::::: tp-note {ref="3-29" number="29" id="note-3-29"}
The agenda is a:tp-ref:{href="!sicp-index-b78f1408c7c08621" silent id="index-occ-1873"}:tp-ref:{href="!sicp-index-dffeb89e49e2c678" silent id="index-occ-1874"}  headed list, like the tables in section 3.3.3, but since the list is headed by the time, we do not need an additional dummy header (such as the `*table*` symbol  used with tables).
:::::

::::: tp-note {ref="3-30" number="30" id="note-3-30"}
Observe that the `if` expression in this procedure has no alternative expression.  Such a:tp-ref:{href="!sicp-index-758411318e6b48d1" silent id="index-occ-1884"} "one-armed `if` expression" is used to decide whether to do something, rather than to select between two  expressions. An `if` expression returns an unspecified value if the predicate is false and there is no *alternative*.
:::::

::::: tp-note {ref="3-31" number="31" id="note-3-31"}
In this way, the current time will always be the time of the action most recently processed. Storing this time at the head of the agenda ensures that it will still be available even if the associated time segment has been deleted.
:::::

### Propagation of Constraints:tp-ref:{href="!sicp-index-ac0bed1f067c3f56" silent id="index-occ-1889" data-index-range="start"}:tp-ref:{href="!sicp-index-2551878727a7f4fe" silent id="index-occ-1890" data-index-range="start"} {#3.3.5-propagation-of-constraints}

Computer programs are traditionally organized as one-directional computations, which perform operations on prespecified arguments to produce desired outputs. On the other hand, we often model systems in terms of relations among quantities. For example, a mathematical model of a mechanical structure might include the information that the deflection :latexmath:`d` of a metal rod is related to the force :latexmath:`F` on the rod, the length :latexmath:`L` of the rod, the cross-sectional area :latexmath:`A`, and the elastic modulus :latexmath:`E` via the equation



```latexmath
\begin{array}{lll}
d A E & = & F L
\end{array}
```



Such an equation is not one-directional. Given any four of the quantities, we can use it to compute the fifth. Yet translating the equation into a traditional computer language would force us to choose one of the quantities to be computed in terms of the other four. Thus, a procedure for computing the area :latexmath:`A` could not be used to compute the deflection :latexmath:`d`, even though the computations of :latexmath:`A` and :latexmath:`d` arise from the same equation.:tp-ref:{href="^3-32"}

In this section, we sketch the design of a language that enables us to work in terms of:tp-ref:{href="!sicp-index-f191130bada1bb9a" silent id="index-occ-1902"} relations themselves. The primitive elements of the language are:tp-ref:{href="!sicp-index-241db2be04139471" silent id="index-occ-1903"}:tp-ref:{href="!sicp-index-8c289a45aea62edd" silent id="index-occ-1904"} *primitive constraints*, which state that certain relations hold between quantities. For example, `(adder a b c)` specifies that the quantities :latexmath:`a`, :latexmath:`b`, and :latexmath:`c` must be related by the equation :latexmath:`a+b=c`, `(multiplier x y z)` expresses the constraint :latexmath:`xy = z`, and `(constant 3.14 x)` says that the value of :latexmath:`x` must be 3.14.

Our language provides a means of combining primitive constraints in order to express more complex relations. We combine constraints by constructing:tp-ref:{href="!sicp-index-355d0e00a529309d" silent id="index-occ-1905"} *constraint networks*, in which constraints are joined by:tp-ref:{href="!sicp-index-64cdae9df74ad074" silent id="index-occ-1906"} *connectors*. A connector is an object that "holds" a value that may participate in one or more constraints. For example, we know that the relationship between Fahrenheit and Celsius temperatures is



```latexmath
\begin{array}{lll}
9C & = & 5(F - 32)
\end{array}
```



Such a constraint can be thought of as a network consisting of primitive adder, multiplier, and constant constraints (figure 3.28). In the figure, we see on the left a multiplier box with three terminals, labeled :latexmath:`m_1`, :latexmath:`m_2`, and :latexmath:`p`. These connect the multiplier to the rest of the network as follows: The :latexmath:`m_1` terminal is linked to a connector :latexmath:`C`, which will hold the Celsius temperature. The :latexmath:`m_2` terminal is linked to a connector :latexmath:`w`, which is also linked to a constant box that holds 9. The :latexmath:`p` terminal, which the multiplier box constrains to be the product of :latexmath:`m_1` and :latexmath:`m_2`, is linked to the :latexmath:`p` terminal of another multiplier box, whose :latexmath:`m_2` is connected to a constant 5 and whose :latexmath:`m_1` is connected to one of the terms in a sum.



:::::::: figure {id="sicp-figure-3-28" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-30.svg)

::::::: figcaption
The relation :latexmath:`9C = 5(F - 32)` expressed as a constraint network.
:::::::
::::::::



Computation by such a network proceeds as follows: When a connector is given a value (by the user or by a constraint box to which it is linked), it awakens all of its associated constraints (except for the constraint that just awakened it) to inform them that it has a value. Each awakened constraint box then polls its connectors to see if there is enough information to determine a value for a connector. If so, the box sets that connector, which then awakens all of its associated constraints, and so on. For instance, in conversion between Celsius and Fahrenheit, :latexmath:`w`, :latexmath:`x`, and :latexmath:`y` are immediately set by the constant boxes to :latexmath:`9`, :latexmath:`5`, and :latexmath:`32`, respectively. The connectors awaken the multipliers and the adder, which determine that there is not enough information to proceed. If the user (or some other part of the network) sets :latexmath:`C` to a value (say 25), the leftmost multiplier will be awakened, and it will set :latexmath:`u` to :latexmath:`25\cdot 9=225`. Then :latexmath:`u` awakens the second multiplier, which sets :latexmath:`v` to :latexmath:`45`, and :latexmath:`v` awakens the adder, which sets :latexmath:`F` to :latexmath:`77`.

#### Using the constraint system {.unnumbered}

To use the constraint system to carry out the temperature computation outlined above, we first create two connectors, `C` and `F`, by calling the constructor `make-connector`, and link `C` and `F` in an appropriate network:

::: tp-scheme {mode="simple" id="example-080" title="Example 80" filename="example-080.scm" src="examples/example-080.scm" tracer query="(celsius-fahrenheit-converter C F)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
ok
```

</details>

The procedure that creates the network is defined as follows::tp-ref:{href="!sicp-index-6c914aae22b66b07" silent id="index-occ-1907"}

```scheme
(define (celsius-fahrenheit-converter c f)
  (let ((u (make-connector))
        (v (make-connector))
        (w (make-connector))
        (x (make-connector))
        (y (make-connector)))
    (multiplier c w u)
    (multiplier v x u)
    (adder v y f)
    (constant 9 w)
    (constant 5 x)
    (constant 32 y)
    'ok))
```

This procedure creates the internal connectors `u`, `v`, `w`, `x`, and `y`, and links them as shown in figure 3.28 using the primitive constraint constructors `adder`, `multiplier`, and `constant`. Just as with the digital-circuit simulator of section 3.3.4, expressing these combinations of primitive elements in terms of procedures automatically provides our language with a means of abstraction for compound objects.

To watch the network in action, we can place probes on the connectors `C` and `F`, using a `probe`procedure similar to the one we used to monitor wires in section 3.3.4. Placing a probe on a connector will cause a message to be printed whenever the connector is given a value:

```scheme
(probe "Celsius temp" C)
(probe "Fahrenheit temp" F)
```

Next we set the value of `C` to 25. (The third argument to `set-value!` tells `C` that this directive comes from the `user`.)

::: tp-scheme {mode="simple" id="example-081" title="Example 81" filename="example-081.scm" src="examples/example-081.scm" tracer query="(run-result)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
Probe: Celsius temp = 25
Probe: Fahrenheit temp = 77
done
```

</details>

The probe on `C` awakens and reports the value. `C` also propagates its value through the network as described above. This sets `F` to 77, which is reported by the probe on `F`.

Now we can try to set `F` to a new value, say 212:

::: tp-scheme {mode="simple" id="example-082" title="Example 82" filename="example-082.scm" src="examples/example-082.scm" tracer query="(set-value! F 212 'user)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
Error! Contradiction (77 212)
```

</details>

The connector complains that it has sensed a contradiction: Its value is 77, and someone is trying to set it to 212. If we really want to reuse the network with new values, we can tell `C` to forget its old value:

::: tp-scheme {mode="simple" id="example-083" title="Example 83" filename="example-083.scm" src="examples/example-083.scm" tracer query="(run-result)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
Probe: Celsius temp = ?
Probe: Fahrenheit temp = ?
done
```

</details>

`C` finds that the `user`, who set its value originally, is now retracting that value, so `C` agrees to lose its value, as shown by the probe, and informs the rest of the network of this fact. This information eventually propagates to `F`, which now finds that it has no reason for continuing to believe that its own value is 77. Thus, `F` also gives up its value, as shown by the probe.

Now that `F` has no value, we are free to set it to 212:

::: tp-scheme {mode="simple" id="example-084" title="Example 84" filename="example-084.scm" src="examples/example-084.scm" tracer query="(run-result)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
Probe: Fahrenheit temp = 212
Probe: Celsius temp = 100
done
```

</details>

This new value, when propagated through the network, forces `C` to have a value of 100, and this is registered by the probe on `C`. Notice that the very same network is being used to compute `C` given `F` and to compute `F` given `C`. This nondirectionality of computation is the distinguishing feature of constraint-based systems.

#### Implementing the constraint system {.unnumbered}

The constraint system is implemented via procedural objects with local state, in a manner very similar to the digital-circuit simulator of section 3.3.4. Although the primitive objects of the constraint system are somewhat more complex, the overall system is simpler, since there is no concern about agendas and logic delays.

The basic:tp-ref:{href="!sicp-index-7bb8efb05bc5f41d" silent id="index-occ-1908"} operations on connectors are the following:
- `(has-value? connector)`::tp-ref:{href="!sicp-index-b4e894271038248e" silent id="index-occ-1909"}
tells whether the connector has a value.
- `(get-value connector)`::tp-ref:{href="!sicp-index-48bf2d17b9342482" silent id="index-occ-1910"}
returns the connector's current value.
- `(set-value! connector new-value informant)`::tp-ref:{href="!sicp-index-32c0769f8c37184f" silent id="index-occ-1911"}
indicates that the informant is requesting the connector to set its value to the new value.
- `(forget-value! connector retractor)`::tp-ref:{href="!sicp-index-bd5bf62acdeb3c7f" silent id="index-occ-1912"}
tells the connector that the retractor is requesting it to forget its value.
- `(connect connector new-constraint)`::tp-ref:{href="!sicp-index-b898ef4cae705b9b" silent id="index-occ-1913"}
tells the connector to participate in the new constraint.
The connectors communicate with the constraints by means of the procedures`inform-about-value`, which tells the given constraint that the connector has a value, and `inform-about-no-value`, which tells the constraint that the connector has lost its value.

`Adder` constructs an adder constraint among summand connectors `a1` and `a2` and a `sum` connector. An adder is implemented as a procedure with local state (the procedure`me` below)::tp-ref:{href="!sicp-index-640ac4e0c1796eff" silent id="index-occ-1914"}

```scheme
(define (adder a1 a2 sum)
  (define (process-new-value)
    (cond ((and (has-value? a1) (has-value? a2))
            (set-value! sum
                        (+ (get-value a1) (get-value a2))
                        me))
          ((and (has-value? a1) (has-value? sum))
           (set-value! a2
                       (- (get-value sum) (get-value a1))
                       me))
          ((and (has-value? a2) (has-value? sum))
           (set-value! a1
                       (- (get-value sum) (get-value a2))
                       me))))
  (define (process-forget-value)
    (forget-value! sum me)
    (forget-value! a1 me)
    (forget-value! a2 me)
    (process-new-value))
  (define (me request)
    (cond ((eq? request 'I-have-a-value)  
           (process-new-value))
          ((eq? request 'I-lost-my-value) 
            (process-forget-value))
          (else 
            (error "Unknown request - - ADDER" request))))
  (connect a1 me)
  (connect a2 me)
  (connect sum me)
  me)
```

`Adder` connects the new adder to the designated connectors and returns it as its value. The procedure`me`, which represents the adder, acts as a dispatch to the local procedures. The following "syntax interfaces" (see footnote 28 in section 3.3.4) are used in conjunction with the dispatch::tp-ref:{href="!sicp-index-bb9c245966bb736c" silent id="index-occ-1915"}:tp-ref:{href="!sicp-index-2b8c3189e251fb16" silent id="index-occ-1916"}

```scheme
(define (inform-about-value constraint)
  (constraint 'I-have-a-value))

(define (inform-about-no-value constraint)
  (constraint 'I-lost-my-value))
```

The adder's local procedure`process-new-value` is called when the adder is informed that one of its connectors has a value. The adder first checks to see if both `a1` and `a2` have values. If so, it tells `sum` to set its value to the sum of the two addends. The `informant` argument to `set-value!` is `me`, which is the adder object itself. If `a1` and `a2` do not both have values, then the adder checks to see if perhaps `a1` and `sum` have values. If so, it sets `a2` to the difference of these two. Finally, if `a2` and `sum` have values, this gives the adder enough information to set `a1`. If the adder is told that one of its connectors has lost a value, it requests that all of its connectors now lose their values. (Only those values that were set by this adder are actually lost.) Then it runs `process-new-value`. The reason for this last step is that one or more connectors may still have a value (that is, a connector may have had a value that was not originally set by the adder), and these values may need to be propagated back through the adder.

A multiplier is very similar to an adder. It will set its `product` to 0 if either of the factors is 0, even if the other factor is not known.:tp-ref:{href="!sicp-index-fe896368c3e0cd23" silent id="index-occ-1917"}

```scheme
(define (multiplier m1 m2 product)
  (define (process-new-value)
            (cond ((or (and (has-value? m1) (= (get-value m1) 0))
                       (and (has-value? m2) (= (get-value m2) 0)))
                   (set-value! product 0 me))
                  ((and (has-value? m1) (has-value? m2))
                   (set-value! product
                               (* (get-value m1) (get-value m2))
                               me))
                  ((and (has-value? product) (has-value? m1))
                   (set-value! m2
                               (/ (get-value product) (get-value m1))
                               me))
                  ((and (has-value? product) (has-value? m2))
                   (set-value! m1
                               (/ (get-value product) (get-value m2))
                               me))))
  (define (process-forget-value)
    (forget-value! product me)
    (forget-value! m1 me)
    (forget-value! m2 me)
    (process-new-value))
  (define (me request)
    (cond ((eq? request 'I-have-a-value)
           (process-new-value))
          ((eq? request 'I-lost-my-value)
           (process-forget-value))
          (else
            (error "Unknown request - - MULTIPLIER" request))))
  (connect m1 me)
  (connect m2 me)
  (connect product me)
  me)
```

A `constant` constructor simply sets the value of the designated connector. Any `I-have-a-value` or `I-lost-my-value` message sent to the constant box will produce an error.:tp-ref:{href="!sicp-index-20b59e5368020467" silent id="index-occ-1918"}

```scheme
(define (constant value connector)
  (define (me request)
    (error "Unknown request - - CONSTANT" request))
  (connect connector me)
  (set-value! connector value me)
  me)
```

Finally, a probe prints a message about the setting or unsetting of the designated connector::tp-ref:{href="!sicp-index-d8186c9853c32b74" silent id="index-occ-1919"}

```scheme
(define (probe name connector)
  (define (print-probe value)
    (newline)
    (display "Probe: ")
    (display name)
    (display " = ")
    (display value))
  (define (process-new-value)
    (print-probe (get-value connector)))
  (define (process-forget-value)
    (print-probe "?"))
  (define (me request)
    (cond ((eq? request 'I-have-a-value)
           (process-new-value))
          ((eq? request 'I-lost-my-value)
           (process-forget-value))
          (else
           (error "Unknown request - - PROBE" request))))
  (connect connector me)
  me)
```

#### Representing connectors:tp-ref:{href="!sicp-index-ed7782202b7acfdb" silent id="index-occ-1920"} {.unnumbered}

A connector is represented as a procedural object with local state variables `value`, the current value of the connector; `informant`, the object that set the connector's value; and `constraints`, a list of the constraints in which the connector participates.:tp-ref:{href="!sicp-index-32afabf9fd7ed7b0" silent id="index-occ-1921"}

```scheme
(define (make-connector)
  (let ((value false) (informant false) (constraints '()))
    (define (set-my-value newval setter)
      (cond ((not (has-value? me))
             (set! value newval)
             (set! informant setter)
             (for-each-except setter
                              inform-about-value
                              constraints))
            ((not (= value newval))
             (error "Contradiction" (list value newval)))
            (else 'ignored)))
    (define (forget-my-value retractor)
      (if (eq? retractor informant)
          (begin (set! informant false)
            (for-each-except retractor
                             inform-about-no-value
                             constraints))
          'ignored))
    (define (connect new-constraint)
      (if (not (memq new-constraint constraints))
          (set! constraints 
                (cons new-constraint constraints)))
      (if (has-value? me)
          (inform-about-value new-constraint))
      'done)
    (define (me request)
      (cond ((eq? request 'has-value?)
             (if informant true false))
            ((eq? request 'value) value)
            ((eq? request 'set-value!) set-my-value)
            ((eq? request 'forget) forget-my-value)
            ((eq? request 'connect) connect)
            (else (error "Unknown operation - - CONNECTOR"
                         request))))
    me))
```

The connector's local procedure`set-my-value` is called when there is a request to set the connector's value. If the connector does not currently have a value, it will set its value and remember as `informant` the constraint that requested the value to be set.:tp-ref:{href="^3-33"} Then the connector will notify all of its participating constraints except the constraint that requested the value to be set. This is accomplished using the following iterator, which applies a designated procedure to all items in a list except a given one::tp-ref:{href="!sicp-index-5a63c12f8bc4f14d" silent id="index-occ-1922"}

```scheme
(define (for-each-except exception procedure list)
  (define (loop items)
    (cond ((null? items) 'done)
          ((eq? (car items) exception) (loop (cdr items)))
          (else (procedure (car items))
                (loop (cdr items)))))
  (loop list))
```

If a connector is asked to forget its value, it runs the local procedure `forget-my-value`, which first checks to make sure that the request is coming from the same object that set the value originally. If so, the connector informs its associated constraints about the loss of the value.

The local procedure`connect` adds the designated new constraint to the list of constraints if it is not already in that list. Then, if the connector has a value, it informs the new constraint of this fact.

The connector's procedure`me` serves as a dispatch to the other internal procedures and also represents the connector as an object. The following procedures provide a syntax interface for the dispatch::tp-ref:{href="!sicp-index-b4e894271038248e" silent id="index-occ-1923"}:tp-ref:{href="!sicp-index-48bf2d17b9342482" silent id="index-occ-1924"}:tp-ref:{href="!sicp-index-32c0769f8c37184f" silent id="index-occ-1925"}:tp-ref:{href="!sicp-index-bd5bf62acdeb3c7f" silent id="index-occ-1926"}:tp-ref:{href="!sicp-index-b898ef4cae705b9b" silent id="index-occ-1927"}

```scheme
(define (has-value? connector)
  (connector 'has-value?))

(define (get-value connector)
  (connector 'value))

(define (set-value! connector new-value informant)
  ((connector 'set-value!) new-value informant))

(define (forget-value! connector retractor)
  ((connector 'forget) retractor))

(define (connect connector new-constraint)
  ((connector 'connect) new-constraint))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-3-33" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-33.md"}
:::




:strong:` `{id="sicp-exercise-3-34" data-sicp-exercise data-numbering="exercise"} Louis Reasoner wants to build a:tp-ref:{href="!sicp-index-6b47126e3aac489e" silent id="index-occ-1929"} squarer, a constraint device with two terminals such that the value of connector `b` on the second terminal will always be the square of the value `a` on the first terminal. He proposes the following simple device made from a multiplier:

```scheme
(define (squarer a b)
  (multiplier a a b))
```

There is a serious flaw in this idea. Explain.


::: tp-scheme-interpreter-question {id="sicp-exercise-3-35" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-35.md"}
:::




:strong:` `{id="sicp-exercise-3-36" data-sicp-exercise data-numbering="exercise"} Suppose we evaluate the following sequence of expressions in the global environment:

```scheme
(define a (make-connector))
(define b (make-connector))
(set-value! a 10 'user)
```

At some time during evaluation of the `set-value!`, the following expression from the connector's local procedure is evaluated:

```scheme
(for-each-except setter inform-about-value constraints)
```

Draw an environment diagram showing the environment in which the above expression is evaluated.


::: tp-scheme-interpreter-question {id="sicp-exercise-3-37" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-37.md"}
:::

:tp-ref:{href="!sicp-index-ac0bed1f067c3f56" silent id="index-occ-1937" data-index-range="end"}:tp-ref:{href="!sicp-index-2551878727a7f4fe" silent id="index-occ-1938" data-index-range="end"}

::::: tp-note {ref="3-32" number="32" id="note-3-32"}
Constraint propagation first appeared in the incredibly forward-looking:tp-ref:{href="!sicp-index-43d350b1feb89fdd" silent id="index-occ-1891"}  SKETCHPAD system of:tp-ref:{href="!sicp-index-67af97395a3812ab" silent id="index-occ-1892"}  Ivan :tp-ref:{href="@SICP-BIB-101" label="Sutherland (1963)"}. A beautiful constraint-propagation system based on the:tp-ref:{href="!sicp-index-c1a5c897f067fc71" silent id="index-occ-1893"}  Smalltalk language was developed by:tp-ref:{href="!sicp-index-2eb40ec230fe9d1b" silent id="index-occ-1894"}  Alan :tp-ref:{href="@SICP-BIB-8" label="Borning (1977)"} at:tp-ref:{href="!sicp-index-8493ef64ba237b1a" silent id="index-occ-1895"}  Xerox Palo Alto Research Center. Sussman, Stallman, and Steele applied constraint propagation to electrical circuit analysis:tp-ref:{href="!sicp-index-98c603ba5521f171" silent id="index-occ-1896"}:tp-ref:{href="!sicp-index-c1d9679e62e59022" silent id="index-occ-1897"}  (:tp-ref:{href="@SUS75" label="Sussman and Stallman 1975"};:tp-ref:{href="!sicp-index-351ac48a9bf3b1fa" silent id="index-occ-1898"} :tp-ref:{href="@SUS80" label="Sussman and Steele 1980"}).:tp-ref:{href="!sicp-index-bf34287e35f99107" silent id="index-occ-1899"}  TK!Solver:tp-ref:{href="!sicp-index-f25ec21713116c74" silent id="index-occ-1900"}:tp-ref:{href="!sicp-index-39112d659733e30c" silent id="index-occ-1901"}  (:tp-ref:{href="@KON84" label="Konopasek and Jayaraman 1984"}) is an extensive modeling environment based on constraints.
:::::

::::: tp-note {ref="3-33" number="33" id="note-3-33"}
The `setter` might not be a constraint. In our temperature example, we used `user` as the `setter`.
:::::

::::: tp-note {ref="3-34" number="34" id="note-3-34"}
The:tp-ref:{href="!sicp-index-e5c97d5a0a72d08d" silent id="index-occ-1932"}:tp-ref:{href="!sicp-index-76f2004a62b7f040" silent id="index-occ-1933"}  expression-oriented format is convenient because it avoids the need to name the intermediate expressions in a computation. Our original formulation of the constraint language is cumbersome in the same way that many languages are cumbersome when dealing with operations on compound data. For example, if we wanted to compute the product :latexmath:`{(a+b)}\cdot{(c+d)}`, where the variables represent vectors, we could work in "imperative style," using procedures that set the values of designated vector arguments but do not themselves return vectors as values: 

```scheme
(v-sum a b temp1)
(v-sum c d temp2)
(v-prod temp1 temp2 answer)
```

 Alternatively, we could deal with expressions, using procedures that return vectors as values, and thus avoid explicitly mentioning `temp1` and `temp2`: 

```scheme
(define answer (v-prod (v-sum a b) (v-sum c d)))
```

 Since Lisp allows us to return compound objects as values of procedures, we can transform our imperative-style constraint language into an expression-oriented style as shown in this exercise.  In languages that are impoverished in handling compound objects, such as:tp-ref:{href="!sicp-index-3b9e33f1649d104a" silent id="index-occ-1934"}:tp-ref:{href="!sicp-index-757a9278705b3af2" silent id="index-occ-1935"}:tp-ref:{href="!sicp-index-aca18975bcf65eaa" silent id="index-occ-1936"}  Algol, Basic, and Pascal (unless one explicitly uses Pascal pointer variables), one is usually stuck with the imperative style when manipulating compound objects.  Given the advantage of the expression-oriented format, one might ask if there is any reason to have implemented the system in imperative style, as we did in this section. One reason is that the non-expression-oriented constraint language provides a handle on constraint objects (e.g., the value of the `adder`procedure) as well as on connector objects. This is useful if we wish to extend the system with new operations that communicate with constraints directly rather than only indirectly via operations on connectors. Although it is easy to implement the expression-oriented style in terms of the imperative implementation, it is very difficult to do the converse.
:::::



::: tp-index {ref="sicp-index-69761900bafff3df" title="mutable data objects" sort-key="mutable data objects" see-also='[{"ref":"sicp-index-2b6ee69c3137fb30","label":"queue"},{"ref":"sicp-index-532a533aa4069a91","label":"table"}]'}
:::

::: tp-index {ref="sicp-index-d5fa6333bd43c4d2" title="mutator" sort-key="mutator"}
:::

::: tp-index {ref="sicp-index-545660f161e9240b" title="list structure" sort-key="list structure" parent="sicp-index-69761900bafff3df"}
:::

::: tp-index {ref="sicp-index-b5751bcafe171095" title="mutable" sort-key="mutable" parent="sicp-index-1b63c9b31dc67c1a"}
:::

::: tp-index {ref="sicp-index-1b63c9b31dc67c1a" title="list structure" sort-key="list structure" see-also='[{"ref":"sicp-index-76bc25d6f2ecb7f2","label":"list(s)"}]'}
:::

::: tp-index {ref="sicp-index-0b3d3a4e430fc67e" title="pairs" sort-key="pairs" parent="sicp-index-69761900bafff3df"}
:::

::: tp-index {ref="sicp-index-eb78759a516faf12" title="mutable" sort-key="mutable" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-c8c1c7968a4df47c" title="pair(s)" sort-key="pair(s)"}
:::

::: tp-index {ref="sicp-index-3b7d737bc7cf7a15" title="set_head (primitive function)" sort-key="set head"}
:::

::: tp-index {ref="sicp-index-ff1a7394616c1598" title="set_head (ns)" sort-key="set head" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-1c9d5f2db64023f6" title="set_tail (primitive function)" sort-key="set tail"}
:::

::: tp-index {ref="sicp-index-402765ce8644a8fb" title="set_tail (ns)" sort-key="set tail" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-4b95bd57ea610a48" title="value of" sort-key="value of" parent="sicp-index-186791d9a2619bbd"}
:::

::: tp-index {ref="sicp-index-186791d9a2619bbd" title="set-car! (primitive function)" sort-key="set-car!"}
:::

::: tp-index {ref="sicp-index-aeee9032bc0f20f3" title="set-car!" sort-key="set-car" parent="sicp-index-ec92b21b63f87caf"}
:::

::: tp-index {ref="sicp-index-ec92b21b63f87caf" title="unspecified values" sort-key="unspecified values"}
:::

::: tp-index {ref="sicp-index-1b83d737732eafc2" title="value of" sort-key="value of" parent="sicp-index-af4dc168a0a73fdd"}
:::

::: tp-index {ref="sicp-index-af4dc168a0a73fdd" title="set-cdr! (primitive function)" sort-key="set-cdr!"}
:::

::: tp-index {ref="sicp-index-da9b9765f0f9de41" title="set-cdr!" sort-key="set-cdr" parent="sicp-index-ec92b21b63f87caf"}
:::

::: tp-index {ref="sicp-index-0a69b72206e6088d" title="mutation and" sort-key="mutation and" parent="sicp-index-94528392c78e9bce"}
:::

::: tp-index {ref="sicp-index-94528392c78e9bce" title="garbage collection" sort-key="garbage collection"}
:::

::: tp-index {ref="sicp-index-ceb5a2bac640e0f6" title="implemented with mutators" sort-key="implemented with mutators" parent="sicp-index-30caa691b6965cf7"}
:::

::: tp-index {ref="sicp-index-30caa691b6965cf7" title="pair (primitive function)" sort-key="pair"}
:::

::: tp-index {ref="sicp-index-bb4736ae3e84d59e" title="append" sort-key="append"}
:::

::: tp-index {ref="sicp-index-5995ff41a6e1595c" title="append_mutator vs." sort-key="append mutator" parent="sicp-index-bb4736ae3e84d59e"}
:::

::: tp-index {ref="sicp-index-92fb50ac26863d65" title="append_mutator" sort-key="append mutator"}
:::

::: tp-index {ref="sicp-index-bd0063589815069c" title="last_pair" sort-key="last pair"}
:::

::: tp-index {ref="sicp-index-9ef8f4a6fc36583c" title="cycle in list" sort-key="cycle in list"}
:::

::: tp-index {ref="sicp-index-840806b46f9eb15e" title="make_cycle" sort-key="make cycle"}
:::

::: tp-index {ref="sicp-index-71bbfe35731a1517" title="mystery" sort-key="mystery"}
:::

::: tp-index {ref="sicp-index-47e8de683ecdb22b" title="shared" sort-key="shared" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-b60bc9ffdf36060a" title="shared data" sort-key="shared data"}
:::

::: tp-index {ref="sicp-index-d8e38caa91a85749" title="shared data and" sort-key="shared data and" parent="sicp-index-d085a7cbea50b1d2"}
:::

::: tp-index {ref="sicp-index-d085a7cbea50b1d2" title="sameness and change" sort-key="sameness and change"}
:::

::: tp-index {ref="sicp-index-1bf15e6f568ef480" title="shared data and" sort-key="shared data and" parent="sicp-index-ce7aa46235d8267b"}
:::

::: tp-index {ref="sicp-index-ce7aa46235d8267b" title="change and sameness" sort-key="change and sameness"}
:::

::: tp-index {ref="sicp-index-9d8437a1063857ee" title="uniqueness of" sort-key="uniqueness of" parent="sicp-index-c46a7ab6da73fc5b"}
:::

::: tp-index {ref="sicp-index-c46a7ab6da73fc5b" title="symbol(s)" sort-key="symbol(s)"}
:::

::: tp-index {ref="sicp-index-770116c222792230" title="shared data" sort-key="shared data" parent="sicp-index-69761900bafff3df"}
:::

::: tp-index {ref="sicp-index-e57c15698768efbd" title="count_pairs" sort-key="count pairs"}
:::

::: tp-index {ref="sicp-index-c57470161ff5bec2" title="detecting" sort-key="detecting" parent="sicp-index-9ef8f4a6fc36583c"}
:::

::: tp-index {ref="sicp-index-3615c41cb64676bb" title="functional representation of" sort-key="functional representation of" parent="sicp-index-69761900bafff3df"}
:::

::: tp-index {ref="sicp-index-e6c3883f6e3b7f4e" title="implemented with assignment" sort-key="implemented with assignment" parent="sicp-index-69761900bafff3df"}
:::

::: tp-index {ref="sicp-index-cad80c9ab6c0e75a" title="functional representation of" sort-key="functional representation of" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-a54301d97a50cdac" title="mutable data" sort-key="mutable data" parent="sicp-index-4b40264c05eca831"}
:::

::: tp-index {ref="sicp-index-4b40264c05eca831" title="functional representation of data" sort-key="functional representation of data"}
:::

::: tp-index {ref="sicp-index-5630f21169d6bf4a" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-30caa691b6965cf7"}
:::

::: tp-index {ref="sicp-index-329a5b3094e1cbc0" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-0e4da0b714698886"}
:::

::: tp-index {ref="sicp-index-0e4da0b714698886" title="head (primitive function)" sort-key="head"}
:::

::: tp-index {ref="sicp-index-9d6975463a41c19c" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-a3f2dea41167d79b"}
:::

::: tp-index {ref="sicp-index-a3f2dea41167d79b" title="tail (primitive function)" sort-key="tail"}
:::

::: tp-index {ref="sicp-index-4494513b5cbb0566" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-3b7d737bc7cf7a15"}
:::

::: tp-index {ref="sicp-index-a363d2c965d12685" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-1c9d5f2db64023f6"}
:::

::: tp-index {ref="sicp-index-2b6ee69c3137fb30" title="queue" sort-key="queue"}
:::

::: tp-index {ref="sicp-index-cd019e5ae112f7b6" title="rear of" sort-key="rear of" parent="sicp-index-2b6ee69c3137fb30"}
:::

::: tp-index {ref="sicp-index-f9f7e9094a82b2a7" title="front of" sort-key="front of" parent="sicp-index-2b6ee69c3137fb30"}
:::

::: tp-index {ref="sicp-index-17f11ebb9f8f43b5" title="FIFO buffer" sort-key="FIFO buffer"}
:::

::: tp-index {ref="sicp-index-278e80b23c45ab14" title="for queue" sort-key="for queue" parent="sicp-index-4a40eeae7f71e681"}
:::

::: tp-index {ref="sicp-index-4a40eeae7f71e681" title="data abstraction" sort-key="data abstraction" see-also='[{"ref":"sicp-index-73f9e01b1595c1e7","label":"metacircular evaluator"}]'}
:::

::: tp-index {ref="sicp-index-a16aca13f34b92d2" title="operations on" sort-key="operations on" parent="sicp-index-2b6ee69c3137fb30"}
:::

::: tp-index {ref="sicp-index-70dbc549d9ba36f9" title="make_queue" sort-key="make queue"}
:::

::: tp-index {ref="sicp-index-e1e33586685aed57" title="is_empty_queue" sort-key="is empty queue"}
:::

::: tp-index {ref="sicp-index-5fa06547f0544a77" title="front_queue" sort-key="front queue"}
:::

::: tp-index {ref="sicp-index-7111655dce8c613e" title="insert_queue" sort-key="insert queue"}
:::

::: tp-index {ref="sicp-index-5e4a2567509fa226" title="delete_queue" sort-key="delete queue"}
:::

::: tp-index {ref="sicp-index-6df4eca76469c816" title="front_ptr" sort-key="front ptr"}
:::

::: tp-index {ref="sicp-index-c3e1f21bc497877a" title="rear_ptr" sort-key="rear ptr"}
:::

::: tp-index {ref="sicp-index-59e49a617da2a541" title="set_front_ptr" sort-key="set front ptr"}
:::

::: tp-index {ref="sicp-index-150b1256476d6547" title="set_rear_ptr" sort-key="set rear ptr"}
:::

::: tp-index {ref="sicp-index-3100fe2622dda53c" title="print_queue" sort-key="print queue"}
:::

::: tp-index {ref="sicp-index-affcaa0b613f1f02" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-2b6ee69c3137fb30"}
:::

::: tp-index {ref="sicp-index-1213574304e47463" title="double-ended" sort-key="double ended" parent="sicp-index-2b6ee69c3137fb30"}
:::

::: tp-index {ref="sicp-index-3e225d3be7bc9308" title="deque" sort-key="deque"}
:::

::: tp-index {ref="sicp-index-532a533aa4069a91" title="table" sort-key="table"}
:::

::: tp-index {ref="sicp-index-d75906e1855b0575" title="in a table" sort-key="in a table" parent="sicp-index-fc07ee354af3ecf2"}
:::

::: tp-index {ref="sicp-index-fc07ee354af3ecf2" title="key of a record" sort-key="key of a record"}
:::

::: tp-index {ref="sicp-index-8fd75e1017f22391" title="one-dimensional" sort-key="one dimensional" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-3dd72e5f94dd90fb" title="backbone of" sort-key="backbone of" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-b78f1408c7c08621" title="headed list" sort-key="headed list"}
:::

::: tp-index {ref="sicp-index-dffeb89e49e2c678" title="headed" sort-key="headed" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-76bc25d6f2ecb7f2" title="list(s)" sort-key="list(s)" see-also='[{"ref":"sicp-index-1b63c9b31dc67c1a","label":"list structure"}]'}
:::

::: tp-index {ref="sicp-index-b2514ac815b52522" title="in one-dimensional table" sort-key="in one dimensional table" parent="sicp-index-e6424f84151d2729"}
:::

::: tp-index {ref="sicp-index-e6424f84151d2729" title="lookup" sort-key="lookup"}
:::

::: tp-index {ref="sicp-index-62f7867bd6b38a90" title="assoc" sort-key="assoc"}
:::

::: tp-index {ref="sicp-index-6c4162f302cb606c" title="in one-dimensional table" sort-key="in one dimensional table" parent="sicp-index-229ad78c83650f2f"}
:::

::: tp-index {ref="sicp-index-229ad78c83650f2f" title="insert" sort-key="insert"}
:::

::: tp-index {ref="sicp-index-c20ec5d5a9634f6a" title="one-dimensional table" sort-key="one dimensional table" parent="sicp-index-41875bf3c0b72141"}
:::

::: tp-index {ref="sicp-index-41875bf3c0b72141" title="make_table" sort-key="make table"}
:::

::: tp-index {ref="sicp-index-837bce494c2eba98" title="two-dimensional" sort-key="two dimensional" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-ea65ece47e8796b1" title="in two-dimensional table" sort-key="in two dimensional table" parent="sicp-index-e6424f84151d2729"}
:::

::: tp-index {ref="sicp-index-35d7788ed627ff5a" title="in two-dimensional table" sort-key="in two dimensional table" parent="sicp-index-229ad78c83650f2f"}
:::

::: tp-index {ref="sicp-index-eb577270023a83a8" title="local" sort-key="local" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-4367a4541e071fcf" title="message-passing implementation" sort-key="message passing implementation" parent="sicp-index-41875bf3c0b72141"}
:::

::: tp-index {ref="sicp-index-4b0a1ded9d494427" title="implementing" sort-key="implementing" parent="sicp-index-5d49f82bb87275cc"}
:::

::: tp-index {ref="sicp-index-5d49f82bb87275cc" title="operation-and-type table" sort-key="operation and type table"}
:::

::: tp-index {ref="sicp-index-01d434e32f2c0df4" title="get" sort-key="get"}
:::

::: tp-index {ref="sicp-index-01d59b3863fc0edd" title="put" sort-key="put"}
:::

::: tp-index {ref="sicp-index-994228acc9c607a5" title="testing equality of keys" sort-key="testing equality of keys" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-86178b207e07e1c9" title="testing equality of" sort-key="testing equality of" parent="sicp-index-fc07ee354af3ecf2"}
:::

::: tp-index {ref="sicp-index-b005bf71d9a6b4e8" title="n-dimensional" sort-key="n" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-834a89196ac2e6a3" title="table structured as" sort-key="table structured as" parent="sicp-index-2786fdf1cc092803"}
:::

::: tp-index {ref="sicp-index-2786fdf1cc092803" title="binary tree" sort-key="binary tree"}
:::

::: tp-index {ref="sicp-index-88d54450c5c2eb65" title="represented as binary tree vs. unordered list" sort-key="represented as binary tree vs. unordered list" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-1b46b10d922ca793" title="memoization" sort-key="memoization"}
:::

::: tp-index {ref="sicp-index-f66e9baf9db4d0d8" title="tabulation" sort-key="tabulation"}
:::

::: tp-index {ref="sicp-index-f5b8969ef09c2b68" title="used to store computed values" sort-key="used to store computed values" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-ea5ce2ede47d5bc8" title="memoized" sort-key="memoized" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-42cfa850acddcc82" title="function (Scheme)" sort-key="function (Scheme)"}
:::

::: tp-index {ref="sicp-index-93790910fa86812a" title="with memoization" sort-key="with memoization" parent="sicp-index-d1a9adb7f322dd07"}
:::

::: tp-index {ref="sicp-index-d1a9adb7f322dd07" title="fib" sort-key="fib"}
:::

::: tp-index {ref="sicp-index-813ff22eb260df25" title="memo_fib" sort-key="memo fib"}
:::

::: tp-index {ref="sicp-index-3fa69a6679e03a1a" title="memoize" sort-key="memoize"}
:::

::: tp-index {ref="sicp-index-fa05707182881699" title="digital-circuit simulation" sort-key="digital circuit simulation"}
:::

::: tp-index {ref="sicp-index-50499c8f662c65c6" title="event-driven simulation" sort-key="event driven simulation"}
:::

::: tp-index {ref="sicp-index-b3c791bce913b086" title="event-driven" sort-key="event driven" parent="sicp-index-f1f604fc141a8b4c"}
:::

::: tp-index {ref="sicp-index-f1f604fc141a8b4c" title="simulation" sort-key="simulation"}
:::

::: tp-index {ref="sicp-index-d390ee20edce3058" title="wire, in digital circuit" sort-key="wire, in digital circuit"}
:::

::: tp-index {ref="sicp-index-ac7f056a9ff86145" title="signal, digital" sort-key="signal, digital"}
:::

::: tp-index {ref="sicp-index-7f828b4a91ab9e78" title="digital signal" sort-key="digital signal"}
:::

::: tp-index {ref="sicp-index-4f137e324a6778a0" title="function box, in digital circuit" sort-key="function box, in digital circuit"}
:::

::: tp-index {ref="sicp-index-c57f341fad2e241f" title="delay, in digital circuit" sort-key="delay"}
:::

::: tp-index {ref="sicp-index-8409fa5460e96cdc" title="inverter" sort-key="inverter"}
:::

::: tp-index {ref="sicp-index-24a308f415916d38" title="and-gate" sort-key="and gate"}
:::

::: tp-index {ref="sicp-index-b2b36d60d4d4e387" title="logical and (digital logic)" sort-key="logical and (digital logic)"}
:::

::: tp-index {ref="sicp-index-e1ca62d601b97f34" title="or-gate" sort-key="or gate"}
:::

::: tp-index {ref="sicp-index-6212cb592aec2da0" title="logical or (digital logic)" sort-key="logical or (digital logic)"}
:::

::: tp-index {ref="sicp-index-9ec00474f4b9e3d7" title="half-adder" sort-key="half adder"}
:::

::: tp-index {ref="sicp-index-77b11ae067b9f690" title="half" sort-key="half" parent="sicp-index-185f9edcdde8e9f6"}
:::

::: tp-index {ref="sicp-index-185f9edcdde8e9f6" title="adder" sort-key="adder"}
:::

::: tp-index {ref="sicp-index-bd49a0e532eabdd9" title="make_wire" sort-key="make wire"}
:::

::: tp-index {ref="sicp-index-db2352bdb92cf824" title="half_adder" sort-key="half adder" parent="sicp-index-9ec00474f4b9e3d7"}
:::

::: tp-index {ref="sicp-index-b9955a42a46446c7" title="full-adder" sort-key="full adder"}
:::

::: tp-index {ref="sicp-index-d55b4098c81ca0c0" title="full" sort-key="full" parent="sicp-index-185f9edcdde8e9f6"}
:::

::: tp-index {ref="sicp-index-525a152b5dde31f5" title="full_adder" sort-key="full adder" parent="sicp-index-b9955a42a46446c7"}
:::

::: tp-index {ref="sicp-index-1e2b6109d20caf2a" title="primitive function boxes" sort-key="primitive function boxes" parent="sicp-index-fa05707182881699"}
:::

::: tp-index {ref="sicp-index-4a8e368aa181e6df" title="get_signal" sort-key="get signal"}
:::

::: tp-index {ref="sicp-index-bc06f479f1e5160b" title="set_signal" sort-key="set signal"}
:::

::: tp-index {ref="sicp-index-fe64e7ff9b043fc0" title="add_action" sort-key="add action"}
:::

::: tp-index {ref="sicp-index-1d5aa234105d1cbe" title="after_delay" sort-key="after delay"}
:::

::: tp-index {ref="sicp-index-79b1649f0ebf068a" title="inverter" sort-key="inverter" parent="sicp-index-8409fa5460e96cdc"}
:::

::: tp-index {ref="sicp-index-7b030b1e44d4d597" title="logical_not" sort-key="logical not"}
:::

::: tp-index {ref="sicp-index-6605eb7f1ef8f748" title="and_gate" sort-key="and gate" parent="sicp-index-24a308f415916d38"}
:::

::: tp-index {ref="sicp-index-75b84ed46355b970" title="or-gate" sort-key="or gate" parent="sicp-index-e1ca62d601b97f34"}
:::

::: tp-index {ref="sicp-index-0c7082245db70c54" title="ripple-carry adder" sort-key="ripple carry adder"}
:::

::: tp-index {ref="sicp-index-faf1e56e200f42b8" title="ripple-carry" sort-key="ripple carry" parent="sicp-index-185f9edcdde8e9f6"}
:::

::: tp-index {ref="sicp-index-ece3ec44eccab1a9" title="representing wires" sort-key="representing wires" parent="sicp-index-fa05707182881699"}
:::

::: tp-index {ref="sicp-index-0e8719403fdb945c" title="in digital-circuit simulation" sort-key="in digital circuit simulation" parent="sicp-index-0aed9dfbedaafd81"}
:::

::: tp-index {ref="sicp-index-0aed9dfbedaafd81" title="message passing" sort-key="message passing"}
:::

::: tp-index {ref="sicp-index-67020762c23916f8" title="call_each" sort-key="call each"}
:::

::: tp-index {ref="sicp-index-5d42c82c07bcc7a2" title="procedure vs. data as" sort-key="procedure vs. data as" parent="sicp-index-5f7a6a5865e59bdd"}
:::

::: tp-index {ref="sicp-index-5f7a6a5865e59bdd" title="syntactic sugar" sort-key="syntactic sugar"}
:::

::: tp-index {ref="sicp-index-08c5d04e39961c99" title="syntax interface" sort-key="syntax interface"}
:::

::: tp-index {ref="sicp-index-57ccbd89e0f62c9f" title="agenda" sort-key="agenda" parent="sicp-index-fa05707182881699"}
:::

::: tp-index {ref="sicp-index-dcc9999f5c7e3a7a" title="make_agenda" sort-key="make agenda"}
:::

::: tp-index {ref="sicp-index-888ad159aaf1fb94" title="is_empty_agenda" sort-key="is empty agenda"}
:::

::: tp-index {ref="sicp-index-cf9d09f54ca381ff" title="first_agenda_item" sort-key="first agenda item"}
:::

::: tp-index {ref="sicp-index-df8b5ab45460573c" title="remove_first_agenda_item" sort-key="remove first agenda item"}
:::

::: tp-index {ref="sicp-index-618801a41e1a73b6" title="add_to_agenda" sort-key="add to agenda"}
:::

::: tp-index {ref="sicp-index-f49ca74f0506405a" title="current_time" sort-key="current time"}
:::

::: tp-index {ref="sicp-index-7d7e95028d5bdb19" title="propagate" sort-key="propagate"}
:::

::: tp-index {ref="sicp-index-78b05aaddeff9261" title="sample simulation" sort-key="sample simulation" parent="sicp-index-fa05707182881699"}
:::

::: tp-index {ref="sicp-index-05f12ca464a13753" title="simulation of" sort-key="simulation of" parent="sicp-index-9ec00474f4b9e3d7"}
:::

::: tp-index {ref="sicp-index-d388bf4ec55a4870" title="in digital-circuit simulator" sort-key="in digital circuit simulator" parent="sicp-index-4e9dfa84e2dd497e"}
:::

::: tp-index {ref="sicp-index-4e9dfa84e2dd497e" title="probe" sort-key="probe"}
:::

::: tp-index {ref="sicp-index-2f04be2747acbc2e" title="agenda implementation" sort-key="agenda implementation" parent="sicp-index-fa05707182881699"}
:::

::: tp-index {ref="sicp-index-471972358c3b3044" title="time segment, in agenda" sort-key="time segment, in agenda"}
:::

::: tp-index {ref="sicp-index-ec2e184b19b77386" title="in simulation agenda" sort-key="simulation" parent="sicp-index-2b6ee69c3137fb30"}
:::

::: tp-index {ref="sicp-index-1dd081383269ab26" title="make_time_segment" sort-key="make time segment"}
:::

::: tp-index {ref="sicp-index-99155bfa80cf1ea4" title="segment_time" sort-key="segment time"}
:::

::: tp-index {ref="sicp-index-f5a37e59b7dedb3d" title="segment_queue" sort-key="segment queue"}
:::

::: tp-index {ref="sicp-index-ee2bd7bfafb44e8d" title="used in simulation agenda" sort-key="used in simulation agenda" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-1816b85186b346d7" title="current time, for simulation agenda" sort-key="current time, for simulation agenda"}
:::

::: tp-index {ref="sicp-index-5fab5c0e8032ce95" title="set_current_time" sort-key="set current time"}
:::

::: tp-index {ref="sicp-index-50f170b232e5a12a" title="segments" sort-key="segments"}
:::

::: tp-index {ref="sicp-index-8dac793299e2708c" title="set_segments" sort-key="set segments"}
:::

::: tp-index {ref="sicp-index-70afb4713e8be360" title="first_segment" sort-key="first segment"}
:::

::: tp-index {ref="sicp-index-87f33dd1e9102534" title="rest_segments" sort-key="rest segments"}
:::

::: tp-index {ref="sicp-index-758411318e6b48d1" title="one-armed (without alternative)" sort-key="one armed (without alternative)" parent="sicp-index-59df284c086850e5"}
:::

::: tp-index {ref="sicp-index-59df284c086850e5" title="conditional statement" sort-key="conditional statement"}
:::

::: tp-index {ref="sicp-index-ac0bed1f067c3f56" title="propagation of constraints" sort-key="propagation of constraints"}
:::

::: tp-index {ref="sicp-index-2551878727a7f4fe" title="propagation of" sort-key="propagation of" parent="sicp-index-611835147fc184dc"}
:::

::: tp-index {ref="sicp-index-611835147fc184dc" title="constraint(s)" sort-key="constraint(s)"}
:::

::: tp-index {ref="sicp-index-43d350b1feb89fdd" title="SKETCHPAD" sort-key="SKETCHPAD"}
:::

::: tp-index {ref="sicp-index-67af97395a3812ab" title="Sutherland, Ivan" sort-key="Sutherland, Ivan"}
:::

::: tp-index {ref="sicp-index-c1a5c897f067fc71" title="Smalltalk" sort-key="Smalltalk"}
:::

::: tp-index {ref="sicp-index-2eb40ec230fe9d1b" title="Borning, Alan" sort-key="Borning, Alan"}
:::

::: tp-index {ref="sicp-index-8493ef64ba237b1a" title="Xerox Palo Alto Research Center" sort-key="Xerox Palo Alto Research Center"}
:::

::: tp-index {ref="sicp-index-98c603ba5521f171" title="Sussman, Gerald Jay" sort-key="Sussman, Gerald Jay"}
:::

::: tp-index {ref="sicp-index-c1d9679e62e59022" title="Stallman, Richard M." sort-key="Stallman, Richard M."}
:::

::: tp-index {ref="sicp-index-351ac48a9bf3b1fa" title="Steele, Guy Lewis Jr." sort-key="Steele, Guy Lewis Jr."}
:::

::: tp-index {ref="sicp-index-bf34287e35f99107" title='TK"!Solver' sort-key='TK"!Solver'}
:::

::: tp-index {ref="sicp-index-f25ec21713116c74" title="Konopasek, Milos" sort-key="Konopasek, Milos"}
:::

::: tp-index {ref="sicp-index-39112d659733e30c" title="Jayaraman, Sundaresan" sort-key="Jayaraman, Sundaresan"}
:::

::: tp-index {ref="sicp-index-f191130bada1bb9a" title="relations, computing in terms of" sort-key="relations, computing in terms of"}
:::

::: tp-index {ref="sicp-index-241db2be04139471" title="primitive constraints" sort-key="primitive constraints"}
:::

::: tp-index {ref="sicp-index-8c289a45aea62edd" title="primitive" sort-key="primitive" parent="sicp-index-611835147fc184dc"}
:::

::: tp-index {ref="sicp-index-355d0e00a529309d" title="constraint network" sort-key="constraint network"}
:::

::: tp-index {ref="sicp-index-64cdae9df74ad074" title="connector(s), in constraint system" sort-key="connector(s), in constraint system"}
:::

::: tp-index {ref="sicp-index-6c914aae22b66b07" title="celsius_fahrenheit_converter" sort-key="celsius fahrenheit converter"}
:::

::: tp-index {ref="sicp-index-7bb8efb05bc5f41d" title="operations on" sort-key="operations on" parent="sicp-index-64cdae9df74ad074"}
:::

::: tp-index {ref="sicp-index-b4e894271038248e" title="has_value" sort-key="has value"}
:::

::: tp-index {ref="sicp-index-48bf2d17b9342482" title="get_value" sort-key="get value"}
:::

::: tp-index {ref="sicp-index-32c0769f8c37184f" title="set_value" sort-key="set value"}
:::

::: tp-index {ref="sicp-index-bd5bf62acdeb3c7f" title="forget_value" sort-key="forget value"}
:::

::: tp-index {ref="sicp-index-b898ef4cae705b9b" title="connect" sort-key="connect"}
:::

::: tp-index {ref="sicp-index-640ac4e0c1796eff" title="adder (primitive constraint)" sort-key="adder"}
:::

::: tp-index {ref="sicp-index-bb9c245966bb736c" title="inform_about_value" sort-key="inform about value"}
:::

::: tp-index {ref="sicp-index-2b8c3189e251fb16" title="inform_about_no_value" sort-key="inform about no value"}
:::

::: tp-index {ref="sicp-index-fe896368c3e0cd23" title="primitive constraint" sort-key="primitive constraint" parent="sicp-index-bb5fbe6d66394a79"}
:::

::: tp-index {ref="sicp-index-bb5fbe6d66394a79" title="multiplier" sort-key="multiplier"}
:::

::: tp-index {ref="sicp-index-20b59e5368020467" title="constant (primitive constraint)" sort-key="constant"}
:::

::: tp-index {ref="sicp-index-d8186c9853c32b74" title="in constraint system" sort-key="in constraint system" parent="sicp-index-4e9dfa84e2dd497e"}
:::

::: tp-index {ref="sicp-index-ed7782202b7acfdb" title="representing" sort-key="representing" parent="sicp-index-64cdae9df74ad074"}
:::

::: tp-index {ref="sicp-index-32afabf9fd7ed7b0" title="make_connector" sort-key="make connector"}
:::

::: tp-index {ref="sicp-index-5a63c12f8bc4f14d" title="for_each_except" sort-key="for each except"}
:::

::: tp-index {ref="sicp-index-0e694e8f79797d50" title="averager (constraint)" sort-key="averager"}
:::

::: tp-index {ref="sicp-index-6b47126e3aac489e" title="squarer (constraint)" sort-key="squarer"}
:::

::: tp-index {ref="sicp-index-9d42f9a93fff8e24" title="expression-oriented" sort-key="expression oriented" parent="sicp-index-6c914aae22b66b07"}
:::

::: tp-index {ref="sicp-index-e5c97d5a0a72d08d" title="expression-oriented vs. imperative programming style" sort-key="expression oriented vs. imperative programming style"}
:::

::: tp-index {ref="sicp-index-76f2004a62b7f040" title="imperative vs. expression-oriented programming style" sort-key="imperative vs. expression oriented programming style"}
:::

::: tp-index {ref="sicp-index-3b9e33f1649d104a" title="weakness in handling compound objects" sort-key="weakness in handling compound objects" parent="sicp-index-37af96d094a4129e"}
:::

::: tp-index {ref="sicp-index-37af96d094a4129e" title="Algol" sort-key="Algol"}
:::

::: tp-index {ref="sicp-index-757a9278705b3af2" title="weakness in handling compound objects" sort-key="weakness in handling compound objects" parent="sicp-index-3b236334599ad4ed"}
:::

::: tp-index {ref="sicp-index-3b236334599ad4ed" title="Basic" sort-key="Basic"}
:::

::: tp-index {ref="sicp-index-aca18975bcf65eaa" title="weakness in handling compound objects" sort-key="weakness in handling compound objects" parent="sicp-index-6d5da2b89b8bc679"}
:::

::: tp-index {ref="sicp-index-6d5da2b89b8bc679" title="Pascal" sort-key="Pascal"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="SICP-BIB-101" label="Sutherland 1963" id="bib-sicp-bib-101"}
Sutherland, Ivan E. 1963. SKETCHPAD: A man-machine graphical communication system. Technical report 296, MIT Lincoln Laboratory.
:::

::: tp-biblio {ref="SICP-BIB-8" label="Borning 1977" id="bib-sicp-bib-8"}
Borning, Alan. 1977. ThingLab—An object-oriented system for building simulations using constraints. In *Proceedings of the 5th International Joint Conference on Artificial Intelligence.*
:::

::: tp-biblio {ref="SUS75" label="Sussman 1975" id="bib-sus75"}
Sussman, Gerald Jay, and Richard M. Stallman. 1975. Heuristic techniques in computer-aided circuit analysis. *IEEE Transactions on Circuits and Systems* CAS-22(11):857–865.
:::

::: tp-biblio {ref="SUS80" label="Sussman 1980" id="bib-sus80"}
Sussman, Gerald Jay, and Guy Lewis Steele Jr. 1980. Constraints—A language for expressing almost-hierarchical descriptions. *AI Journal* 14:1–39.
:::

::: tp-biblio {ref="KON84" label="Konopasek 1984" id="bib-kon84"}
Konopasek, Milos, and Sundaresan Jayaraman. 1984. *The TK!Solver Book: A Guide to Problem-Solving in Science, Engineering, Business, and Education.* Berkeley, CA: Osborne/McGraw-Hill.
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
