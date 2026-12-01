---
exerciseNumbering:
  enabled: true
  start: 26
  prefix: "4."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [4, 2]
math: latexmath
---

## Variations on a Scheme: Lazy Evaluation:tp-ref:{href="!sicp-index-6719a61ad1d19c2b" silent id="index-occ-2493" data-index-range="start"}:tp-ref:{href="!sicp-index-efe93cc9b34b4657" silent id="index-occ-2494" data-index-range="start"} {#4.2-variations-on-a-scheme%3A-lazy-evaluation}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 385](original/sicp.pdf#page=385)

Now that we have an evaluator expressed as a Lisp program, we can experiment with alternative choices in:tp-ref:{href="!sicp-index-93bc950ab29e911d" silent id="index-occ-2495"}:tp-ref:{href="!sicp-index-1cd3524b3a6add70" silent id="index-occ-2496"} language design simply by modifying the evaluator. Indeed, new languages are often invented by first writing an evaluator that embeds the new language within an existing high-level language. For example, if we wish to discuss some aspect of a proposed modification to Lisp with another member of the Lisp community, we can supply an evaluator that embodies the change. The recipient can then experiment with the new evaluator and send back comments as further modifications. Not only does the high-level implementation base make it easier to test and debug the evaluator; in addition, the embedding enables the designer to snarf:tp-ref:{href="^4-31"} features from the underlying language, just as our embedded Lisp evaluator uses primitives and control structure from the underlying Lisp. Only later (if ever) need the designer go to the trouble of building a complete implementation in a low-level language or in hardware. In this section and the next we explore some variations on Scheme that provide significant additional expressive power.

::::: tp-note {ref="4-31" number="31" id="note-4-31"}
Snarf: "To grab, especially a large document or file for the purpose of using it either with or without the owner's permission." Snarf down: "To snarf, sometimes with the connotation of absorbing, processing, or understanding." (These definitions were:tp-ref:{href="!sicp-index-0fd8eba57f20f156" silent id="index-occ-2497"}  snarfed from:tp-ref:{href="!sicp-index-351ac48a9bf3b1fa" silent id="index-occ-2498"} :tp-ref:{href="@STE83" label="Steele et al. 1983"}. See also:tp-ref:{href="!sicp-index-6516a3b33670b0f4" silent id="index-occ-2499"} :tp-ref:{href="@RAY96" label="Raymond 1996"}.)
:::::

### Normal Order and Applicative Order:tp-ref:{href="!sicp-index-894669e8d5b137c3" silent id="index-occ-2500" data-index-range="start"}:tp-ref:{href="!sicp-index-cde33c0b34029608" silent id="index-occ-2501" data-index-range="start"} {#4.2.1-normal-order-and-applicative-order}

In section 1.1, where we began our discussion of models of evaluation, we noted that Scheme is an *applicative-order* language, namely, that all the arguments to Scheme procedures are evaluated when the procedure is applied. In contrast, *normal-order* languages delay evaluation of procedure arguments until the actual argument values are needed. Delaying evaluation of procedure arguments until the last possible moment (e.g., until they are required by a primitive operation) is called:tp-ref:{href="!sicp-index-a007858d3c470703" silent id="index-occ-2502"} *lazy evaluation*.:tp-ref:{href="^4-32"} Consider the procedure

```scheme
(define (try a b)
  (if (= a 0) 1 b))
```

Evaluating `(try 0 (/ 1 0))` generates an error in Scheme. With lazy evaluation, there would be no error. Evaluating the expression would return 1, because the argument `(/ 1 0)` would never be evaluated.

An example that exploits lazy evaluation is the definition of a procedure`unless`

```scheme
(define (unless condition usual-value exceptional-value)
  (if condition exceptional-value usual-value))
```

that can be used in expressions such as

```scheme
(unless (= b 0)
        (/ a b)
        (begin (display "exception: returning 0")
               0))
```

This won't work in an applicative-order language because both the usual value and the exceptional value will be evaluated before `unless` is called (compare exercise 1.6). An advantage of lazy evaluation is that some procedures, such as `unless`, can do useful computation even if evaluation of some of their arguments would produce errors or would not terminate.

If the body of a procedure is entered before an argument has been evaluated we say that the procedure is:tp-ref:{href="!sicp-index-1388c8b833271a53" silent id="index-occ-2503"} *non-strict* in that argument. If the argument is evaluated before the body of the procedure is entered we say that the procedure is:tp-ref:{href="!sicp-index-65c9495264a0f582" silent id="index-occ-2504"} *strict* in that argument.:tp-ref:{href="^4-33"} In a purely applicative-order language, all procedures are strict in each argument. In a purely normal-order language, all compound procedures are non-strict in each argument, and primitive procedures may be either strict or non-strict. There are also languages (see exercise 4.32) that give programmers detailed control over the strictness of the procedures they define.

A striking example of a procedure that can usefully be made non-strict is `cons` (or, in general, almost any constructor for data structures). One can do useful computation, combining elements to form data structures and operating on the resulting data structures, even if the values of the elements are not known. It makes perfect sense, for instance, to compute the length of a list without knowing the values of the individual elements in the list. We will exploit this idea in section 4.2.3 to implement the streams of chapter 3 as lists formed of non-strict `cons` pairs.


:strong:` `{id="sicp-exercise-4-26" data-sicp-exercise data-numbering="exercise"} Suppose that (in ordinary applicative-order Scheme) we define `unless` as shown above and then define `factorial` in terms of `unless` as

```scheme
(define (factorial n)
  (unless (= n 1)
          (* n (factorial (- n 1)))
          1))
```

What happens if we attempt to evaluate `(factorial 5)`? Will our definitions work in a normal-order language?


::: tp-scheme-playground-question {id="sicp-exercise-4-27" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-27.md"}
:::

:tp-ref:{href="!sicp-index-894669e8d5b137c3" silent id="index-occ-2508" data-index-range="end"}:tp-ref:{href="!sicp-index-cde33c0b34029608" silent id="index-occ-2509" data-index-range="end"}

::::: tp-note {ref="4-32" number="32" id="note-4-32"}
The difference between the "lazy" terminology and the "normal-order" terminology is somewhat fuzzy. Generally, "lazy" refers to the mechanisms of particular evaluators, while "normal-order" refers to the semantics of languages, independent of any particular evaluation strategy. But this is not a hard-and-fast distinction, and the two terminologies are often used interchangeably.
:::::

::::: tp-note {ref="4-33" number="33" id="note-4-33"}
The "strict" versus "non-strict" terminology means essentially the same as "applicative-order" versus "normal-order," except that it refers to individual procedures and arguments rather than to the language as a whole. At a conference on programming languages you might hear someone say, "The normal-order language:tp-ref:{href="!sicp-index-5376a607a6c753e8" silent id="index-occ-2505"}  Hassle has certain strict primitives. Other procedures take their arguments by lazy evaluation."
:::::

### An Interpreter with Lazy Evaluation {#4.2.2-an-interpreter-with-lazy-evaluation}

In this section we will implement a normal-order language that is the same as Scheme except that compound procedures are non-strict in each argument. Primitive procedures will still be strict. It is not difficult to modify the evaluator of section 4.1.1 so that the language it interprets behaves this way. Almost all the required changes center around procedure application.

The basic idea is that, when applying a procedure, the interpreter must determine which arguments are to be evaluated and which are to be delayed. The delayed arguments are not evaluated; instead, they are transformed into objects called:tp-ref:{href="!sicp-index-6aab526318365282" silent id="index-occ-2510" data-index-range="start"} *thunk*s.:tp-ref:{href="^4-34"} The thunk must contain the information required to produce the value of the argument when it is needed, as if it had been evaluated at the time of the application. Thus, the thunk must contain the argument expression and the environment in which the procedure application is being evaluated.

The process of evaluating the expression in a thunk is called:tp-ref:{href="!sicp-index-ef5835131cf814dd" silent id="index-occ-2514"}:tp-ref:{href="!sicp-index-16d185b77c334b25" silent id="index-occ-2515"} *forcing*.:tp-ref:{href="^4-35"} In general, a thunk will be forced only when its value is needed: when it is passed to a primitive procedure that will use the value of the thunk; when it is the value of a predicate of a conditional; and when it is the value of an operator that is about to be applied as a procedure. One design choice we have available is whether or not to:tp-ref:{href="!sicp-index-bb932f2106100551" silent id="index-occ-2517"} *memoize* thunks, similar to the optimization for streams in section 3.5.1. With memoization, the first time a thunk is forced, it stores the value that is computed. Subsequent forcings simply return the stored value without repeating the computation. We'll make our interpreter memoize, because this is more efficient for many applications. There are tricky considerations here, however.:tp-ref:{href="^4-36"}:tp-ref:{href="!sicp-index-6aab526318365282" silent id="index-occ-2522" data-index-range="end"}

#### Modifying the evaluator {.unnumbered}

The main difference between the lazy evaluator and the one in section 4.1 is in the handling of procedure applications in `eval` and `apply`.:tp-ref:{href="!sicp-index-eeccc6b4bc028cfd" silent id="index-occ-2523"}

The `application?` clause of:tp-ref:{href="!sicp-index-eeccc6b4bc028cfd" silent id="index-occ-2524"} `eval` becomes

```scheme
((application? exp)
(apply (actual-value (operator exp) env)
       (operands exp)
       env))
```

This is almost the same as the `application?` clause of `eval` in section 4.1.1. For lazy evaluation, however, we call `apply` with the operand expressions, rather than the arguments produced by evaluating them. Since we will need the environment to construct thunks if the arguments are to be delayed, we must pass this as well. We still evaluate the operator, because `apply` needs the actual procedure to be applied in order to dispatch on its type (primitive versus compound) and apply it.

Whenever we need the actual value of an expression, we use:tp-ref:{href="!sicp-index-342954a3a8badd90" silent id="index-occ-2525"}

```scheme
(define (actual-value exp env)
  (force-it (eval exp env)))
```

instead of just `eval`, so that if the expression's value is a thunk, it will be forced.

Our new version of `apply` is also almost the same as the version in section 4.1.1. The difference is that `eval` has passed in unevaluated operand expressions: For primitive procedures (which are strict), we evaluate all the arguments before applying the primitive; for compound procedures (which are non-strict) we delay all the arguments before applying the procedure.:tp-ref:{href="!sicp-index-141085e810a49a33" silent id="index-occ-2526"}

```scheme
(define (apply procedure arguments env)
  (cond ((primitive-procedure? procedure)
         (apply-primitive-procedure
          procedure
          (list-of-arg-values arguments env)))  ; changed
        ((compound-procedure? procedure)
         (eval-sequence
          (procedure-body procedure)
          (extend-environment
           (procedure-parameters procedure)
           (list-of-delayed-args arguments env) ; changed
           (procedure-environment procedure))))
        (else
         (error
          "Unknown procedure type - - APPLY" procedure))))
```

The procedures that process the arguments are just like `list-of-values` from section 4.1.1, except that `list-of-delayed-args` delays the arguments instead of evaluating them, and `list-of-arg-values` uses `actual-value` instead of `eval`::tp-ref:{href="!sicp-index-9c37e826f1fb4669" silent id="index-occ-2527"}:tp-ref:{href="!sicp-index-8a843c3119a8454c" silent id="index-occ-2528"}

```scheme
(define (list-of-arg-values exps env)
  (if (no-operands? exps)
      '()
      (cons (actual-value (first-operand exps) env)
            (list-of-arg-values (rest-operands exps)
                                env))))

(define (list-of-delayed-args exps env)
  (if (no-operands? exps)
      '()
      (cons (delay-it (first-operand exps) env)
            (list-of-delayed-args (rest-operands exps)
                                  env))))
```

The other place we must change the evaluator is in the handling of `if`, where we must use `actual-value` instead of `eval` to get the value of the predicate expression before testing whether it is true or false::tp-ref:{href="!sicp-index-ae99b51c26bf5bf0" silent id="index-occ-2529"}

```scheme
(define (eval-if exp env)
  (if (true? (actual-value (if-predicate exp) env))
      (eval (if-consequent exp) env)
      (eval (if-alternative exp) env)))
```

Finally, we must change the:tp-ref:{href="!sicp-index-3bcbbdd01a9df78a" silent id="index-occ-2530"} `driver-loop`procedure (from section 4.1.4) to use `actual-value` instead of `eval`, so that if a delayed value is propagated back to the read-eval-print loop, it will be forced before being printed. We also change the prompts to indicate that this is the lazy evaluator::tp-ref:{href="!sicp-index-0dfb5cb9079d3352" silent id="index-occ-2531"}:tp-ref:{href="!sicp-index-cae284776f5268b0" silent id="index-occ-2532"}

```scheme
(define input-prompt ";;; L-Eval input:")
(define output-prompt ";;; L-Eval value:")

(define (driver-loop)
  (prompt-for-input input-prompt)
  (let ((input (read)))
    (let ((output
           (actual-value input the-global-environment)))
      (announce-output output-prompt)
      (user-print output)))
  (driver-loop))
```

With these changes made, we can start the evaluator and test it. The successful evaluation of the `try` expression discussed in section 4.2.1 indicates that the interpreter is performing lazy evaluation:

::: tp-scheme {mode="simple" id="example-095" title="Example 95" filename="example-095.scm" src="examples/example-095.scm" tracer query="(l-input '(define (try a b) (if (= a 0) 1 b)))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; L-Eval input:
(define (try a b)
(if (= a 0) 1 b))
;;; L-Eval value:
ok
```

</details>

```text
;;; L-Eval input:
(try 0 (/ 1 0))
;;; L-Eval value:
1
```

#### Representing thunks:tp-ref:{href="!sicp-index-041432f0bbccef97" silent id="index-occ-2533" data-index-range="start"} {.unnumbered}

Our evaluator must arrange to create thunks when procedures are applied to arguments and to force these thunks later. A thunk must package an expression together with the environment, so that the argument can be produced later. To force the thunk, we simply extract the expression and environment from the thunk and evaluate the expression in the environment. We use `actual-value` rather than `eval` so that in case the value of the expression is itself a thunk, we will force that, and so on, until we reach something that is not a thunk::tp-ref:{href="!sicp-index-14d3f2ba27f04c8a" silent id="index-occ-2534"}

```scheme
(define (force-it obj)
  (if (thunk? obj)
      (actual-value (thunk-exp obj) (thunk-env obj))
      obj))
```

One easy way to package an expression with an environment is to make a list containing the expression and the environment. Thus, we create a thunk as follows::tp-ref:{href="!sicp-index-0259d42173857b28" silent id="index-occ-2535"}

```scheme
(define (delay-it exp env)
  (list 'thunk exp env))

(define (thunk? obj)
  (tagged-list? obj 'thunk))

(define (thunk-exp thunk) (cadr thunk))

(define (thunk-env thunk) (caddr thunk))
```

Actually, what we want for our interpreter is not quite this, but rather thunks that have been memoized. When a thunk is forced, we will turn it into an evaluated thunk by replacing the stored expression with its value and changing the `thunk` tag so that it can be recognized as already evaluated.:tp-ref:{href="^4-37"}:tp-ref:{href="!sicp-index-1407b8174fee1397" silent id="index-occ-2538"}

```scheme
(define (evaluated-thunk? obj)
  (tagged-list? obj 'evaluated-thunk))

(define (thunk-value evaluated-thunk) (cadr evaluated-thunk))

(define (force-it obj)
  (cond ((thunk? obj)
         (let ((result (actual-value
                        (thunk-exp obj)
                        (thunk-env obj))))
           (set-car! obj 'evaluated-thunk)
           (set-car! (cdr obj) result)  ; replace exp with its value
           (set-cdr! (cdr obj) '())     ; forget unneeded env
           result))
        ((evaluated-thunk? obj)
         (thunk-value obj))
        (else obj)))
```

Notice that the same `delay-it`procedure works both with and without memoization.:tp-ref:{href="!sicp-index-041432f0bbccef97" silent id="index-occ-2539" data-index-range="end"}


:strong:` `{id="sicp-exercise-4-28" data-sicp-exercise data-numbering="exercise"} Suppose we type in the following definitions to the lazy evaluator:

```scheme
(define count 0)

(define (id x)
  (set! count (+ count 1))
  x)
```

Give the missing values in the following sequence of interactions, and explain your answers.:tp-ref:{href="^4-38"}

```scheme
(define w (id (id 10)))
```


::: tp-scheme-playground-question {id="sicp-exercise-4-29" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-29.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-30" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-30.md"}
:::




:strong:` `{id="sicp-exercise-4-31" data-sicp-exercise data-numbering="exercise"} Cy D. Fect, a reformed C programmer, is worried that some side effects may never take place, because the lazy evaluator doesn't force the expressions in a sequence. Since the value of an expression in a sequence other than the last one is not used (the expression is there only for its effect, such as assigning to a variable or printing), there can be no subsequent use of this value (e.g., as an argument to a primitive procedure) that will cause it to be forced. Cy thus thinks that when evaluating sequences, we must force all expressions in the sequence except the final one. He proposes to modify `eval-sequence` from section 4.1.1 to use `actual-value` rather than `eval`:

```scheme
(define (eval-sequence exps env)
  (cond ((last-exp? exps) (actual-value (first-exp exps) env))
        (else (actual-value (first-exp exps) env)
              (eval-sequence (rest-exps exps) env))))
```

a. Ben Bitdiddle thinks Cy is wrong. He shows Cy the `for-each`procedure described in exercise 2.23, which gives an important example of a sequence with side effects::tp-ref:{href="!sicp-index-3e223f994ed34c79" silent id="index-occ-2540"}

```scheme
(define (for-each proc items)
  (if (null? items)
      'done
      (begin (proc (car items))
             (for-each proc (cdr items)))))
```

He claims that the evaluator in the text (with the original `eval-sequence`) handles this correctly:

```scheme
;;; L-Eval input:
```

::: tp-scheme {mode="simple" id="example-097" title="Example 97" filename="example-097.scm" src="examples/example-097.scm" tracer query="(l-run '(for-each (lambda (x) (newline) (display x)) (list 57 321 88)))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
57
321
88
;;; L-Eval value:
done
```

</details>

Explain why Ben is right about the behavior of `for-each`.
b. Cy agrees that Ben is right about the `for-each` example, but says that that's not the kind of program he was thinking about when he proposed his change to `eval-sequence`. He defines the following two procedures in the lazy evaluator:

```scheme
(define (p1 x)
  (set! x (cons x '(2)))
  x)

(define (p2 x)
  (define (p e)
    e
    x)
  (p (set! x (cons x '(2)))))
```

What are the values of `(p1 1)` and `(p2 1)` with the original `eval-sequence`? What would the values be with Cy's proposed change to `eval-sequence`?
c. Cy also points out that changing `eval-sequence` as he proposes does not affect the behavior of the example in part a. Explain why this is true.
d. How do you think sequences ought to be treated in the lazy evaluator? Do you like Cy's approach, the approach in the text, or some other approach?


::: tp-scheme-playground-question {id="sicp-exercise-4-32" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-32.md"}
:::

:tp-ref:{href="!sicp-index-6719a61ad1d19c2b" silent id="index-occ-2542" data-index-range="end"}

::::: tp-note {ref="4-34" number="34" id="note-4-34"}
The word *thunk* was invented by an informal:tp-ref:{href="!sicp-index-7cedcf9254bf01f1" silent id="index-occ-2511"}  working group that was discussing the implementation of call-by-name:tp-ref:{href="!sicp-index-ffba0947cd9e0bfe" silent id="index-occ-2512"}  in Algol 60. They observed that most of the analysis of ("thinking about") the expression could be done at compile time; thus, at run time, the expression would already have been "thunk" about:tp-ref:{href="!sicp-index-de53f6ba39d04ce3" silent id="index-occ-2513"}  (:tp-ref:{href="@ING60" label="Ingerman et al. 1960"}).
:::::

::::: tp-note {ref="4-35" number="35" id="note-4-35"}
This is analogous to the  use of:tp-ref:{href="!sicp-index-b84bbb7b7e794262" silent id="index-occ-2516"} `force` on  the delayed objects that were introduced in chapter 3 to represent streams. The critical difference between what we are doing here and what we did in chapter 3 is that we are building delaying and forcing into the evaluator, and thus making this uniform and automatic throughout the language.
:::::

::::: tp-note {ref="4-36" number="36" id="note-4-36"}
Lazy evaluation combined with memoization is sometimes referred to as:tp-ref:{href="!sicp-index-8ade0b76325e28b3" silent id="index-occ-2518"} *call-by-need* argument passing, in contrast to *call-by-name* argument passing.:tp-ref:{href="!sicp-index-b2c563ba0a7fdf24" silent id="index-occ-2519"}  (Call-by-name, introduced in:tp-ref:{href="!sicp-index-493d6fc0b22a3173" silent id="index-occ-2520"}  Algol 60, is similar to non-memoized lazy evaluation.) As language designers, we can build our evaluator to memoize, not to memoize, or leave this an option for programmers (exercise 4.32). As you might expect from chapter 3, these choices raise issues that become both subtle and confusing in the presence of assignments. (See exercises 4.28 and 4.30.) An excellent article by:tp-ref:{href="!sicp-index-773ffda27e228e46" silent id="index-occ-2521"}  :tp-ref:{href="@SICP-BIB-13" label="Clinger (1982)"} attempts to clarify the multiple dimensions of confusion that arise here.
:::::

::::: tp-note {ref="4-37" number="37" id="note-4-37"}
Notice that we also erase the `env` from the thunk once the expression's value has been computed. This makes no difference in the values returned by the interpreter. It does help save space, however, because removing the reference from the thunk to the `env` once it is no longer needed allows this structure to be:tp-ref:{href="!sicp-index-38100536ed84f58c" silent id="index-occ-2536"}:tp-ref:{href="!sicp-index-63f18043a159b290" silent id="index-occ-2537"} *garbage-collected* and its space recycled, as we will discuss in section 5.3. 

 Similarly, we could have allowed unneeded environments in the memoized delayed objects of section 3.5.1 to be garbage-collected, by having `memo-proc` do something like `(set! proc '())` to discard the procedure `proc` (which includes the environment in which the `delay` was evaluated) after storing its value.
:::::

::::: tp-note {ref="4-38" number="38" id="note-4-38"}
This exercise demonstrates that the interaction between lazy evaluation and side effects can be very confusing. This is just what you might expect from the discussion in chapter 3.
:::::

### Streams as Lazy Lists:tp-ref:{href="!sicp-index-77c77099f21d77f5" silent id="index-occ-2543" data-index-range="start"}:tp-ref:{href="!sicp-index-a037710c0916a973" silent id="index-occ-2544" data-index-range="start"}:tp-ref:{href="!sicp-index-49885d1d32da003a" silent id="index-occ-2545" data-index-range="start"}:tp-ref:{href="!sicp-index-2f55b4b9edfa93ca" silent id="index-occ-2546" data-index-range="start"}:tp-ref:{href="!sicp-index-bd90673df11ebd9e" silent id="index-occ-2547" data-index-range="start"} {#4.2.3-streams-as-lazy-lists}

In section 3.5.1, we showed how to implement streams as delayed lists.:tp-ref:{href="!sicp-index-3e8f45bc6172d9a0" silent id="index-occ-2548"}:tp-ref:{href="!sicp-index-ea254313db791bdd" silent id="index-occ-2549"} We introduced special forms `delay` and `cons-stream`, which allowed us to construct a:tp-ref:{href="!sicp-index-cb8ec47687f99464" silent id="index-occ-2550"} "promise" to compute the `cdr` of a stream, without actually fulfilling that promise until later. We could use this general technique of introducing special forms whenever we need more control over the evaluation process, but this is awkward. For one thing, a special form is not a first-class object like a procedure, so we cannot use it together with higher-order procedures.:tp-ref:{href="^4-39"} Additionally, we were forced to create streams as a new kind of data object similar but not identical to lists, and this required us to reimplement many ordinary list operations (`map`, `append`, and so on) for use with streams.

With lazy evaluation, streams and lists can be identical, so there is no need for special forms or for separate list and stream operations. All we need to do is to arrange matters so that `cons` is non-strict. One way to accomplish this is to extend the lazy evaluator to allow for non-strict primitives, and to implement `cons` as one of these. An easier way is to recall (section 2.1.3) that there is no fundamental need to implement `cons` as a primitive at all. Instead, we can represent:tp-ref:{href="!sicp-index-cad80c9ab6c0e75a" silent id="index-occ-2551"} pairs as procedures::tp-ref:{href="^4-40"}:tp-ref:{href="!sicp-index-5630f21169d6bf4a" silent id="index-occ-2552"}:tp-ref:{href="!sicp-index-329a5b3094e1cbc0" silent id="index-occ-2553"}:tp-ref:{href="!sicp-index-9d6975463a41c19c" silent id="index-occ-2554"}

```scheme
(define (cons x y)
  (lambda (m) (m x y)))

(define (car z)
  (z (lambda (p q) p)))

(define (cdr z)
  (z (lambda (p q) q)))
```

In terms of these basic operations, the standard definitions of the list operations will work with infinite lists (streams) as well as finite ones, and the stream operations can be implemented as list operations. Here are some examples::tp-ref:{href="!sicp-index-263b6e12810dec68" silent id="index-occ-2555"}:tp-ref:{href="!sicp-index-8db00406fed18f01" silent id="index-occ-2556"}:tp-ref:{href="!sicp-index-7cd1342bb53ed8a7" silent id="index-occ-2557"}:tp-ref:{href="!sicp-index-e3700012c98bdca3" silent id="index-occ-2558"}:tp-ref:{href="!sicp-index-2c6a0b6ea1fa91ff" silent id="index-occ-2559"}:tp-ref:{href="!sicp-index-2f7b7e448a650ea4" silent id="index-occ-2560"}

```scheme
(define (list-ref items n)
  (if (= n 0)
      (car items)
      (list-ref (cdr items) (- n 1))))

(define (map proc items)
  (if (null? items)
      '()
      (cons (proc (car items))
            (map proc (cdr items)))))

(define (scale-list items factor)
  (map (lambda (x) (* x factor))
       items))

(define (add-lists list1 list2)
  (cond ((null? list1) list2)
         ((null? list2) list1)
         (else (cons (+ (car list1) (car list2))
                     (add-lists (cdr list1) (cdr list2))))))

(define ones (cons 1 ones))

(define integers (cons 1 (add-lists ones integers)))
```

```scheme
;;; L-Eval input:
```

::: tp-scheme {mode="simple" id="example-098" title="Example 98" filename="example-098.scm" src="examples/example-098.scm" query="(l-run '(list-ref integers 17))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; L-Eval value:
18
```

</details>

Note that these lazy lists are even lazier than the streams of chapter 3: The `car` of the list, as well as the `cdr`, is delayed.:tp-ref:{href="^4-41"} In fact, even accessing the `car` or `cdr` of a lazy pair need not force the value of a list element. The value will be forced only when it is really needed—e.g., for use as the argument of a primitive, or to be printed as an answer.

Lazy pairs also help with the problem that arose with streams in section 3.5.4, where we found that formulating stream models of systems with loops may require us to sprinkle our programs with:tp-ref:{href="!sicp-index-96f799c42ca7f84f" silent id="index-occ-2564"}:tp-ref:{href="!sicp-index-45083ed47cc39c65" silent id="index-occ-2565"} explicit `delay` operations, beyond the ones supplied by `cons-stream`. With lazy evaluation, all arguments to procedures are delayed uniformly. For instance, we can implement procedures to integrate lists and solve differential equations as we originally intended in section 3.5.4::tp-ref:{href="!sicp-index-f34f49f178beb1f2" silent id="index-occ-2566"}:tp-ref:{href="!sicp-index-cfd1586ccdc9979b" silent id="index-occ-2567"}

::: tp-scheme {mode="simple" id="example-099" title="Example 99" filename="example-099.scm" src="examples/example-099.scm" query="(run-lazy-integral)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; L-Eval input:
      (list-ref (solve (lambda (x) x) 1 0.001) 1000)
      ;;; L-Eval value:
      2.716924
```

</details>

::: tp-scheme-playground-question {id="sicp-exercise-4-33" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-33.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-34" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-34.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-35" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-35.md"}
:::

:tp-ref:{href="!sicp-index-efe93cc9b34b4657" silent id="index-occ-2568" data-index-range="end"}:tp-ref:{href="!sicp-index-77c77099f21d77f5" silent id="index-occ-2569" data-index-range="end"}:tp-ref:{href="!sicp-index-a037710c0916a973" silent id="index-occ-2570" data-index-range="end"}:tp-ref:{href="!sicp-index-49885d1d32da003a" silent id="index-occ-2571" data-index-range="end"}:tp-ref:{href="!sicp-index-2f55b4b9edfa93ca" silent id="index-occ-2572" data-index-range="end"}:tp-ref:{href="!sicp-index-bd90673df11ebd9e" silent id="index-occ-2573" data-index-range="end"}

::::: tp-note {ref="4-39" number="39" id="note-4-39"}
This is precisely the issue with the `unless` procedure, as in exercise 4.27.
:::::

::::: tp-note {ref="4-40" number="40" id="note-4-40"}
This is the procedural representation described in exercise 2.4. Essentially any procedural representation (e.g., a message-passing implementation) would do as well. Notice that we can install these definitions in the lazy evaluator simply by typing them at the driver loop. If we had originally included `cons`,`car`, and `cdr` as primitives in the global environment, they will be redefined. (Also see exercises 4.34 and 4.35.)
:::::

::::: tp-note {ref="4-41" number="41" id="note-4-41"}
This permits us to create delayed versions of more general kinds of list structures, not just sequences.:tp-ref:{href="!sicp-index-bc6102a852d4acd4" silent id="index-occ-2561"} :tp-ref:{href="@HUG90" label="Hughes 1990"} discusses some applications of:tp-ref:{href="!sicp-index-679949a7b5c6c929" silent id="index-occ-2562"}:tp-ref:{href="!sicp-index-6914134933e2c5ba" silent id="index-occ-2563"} "lazy trees."
:::::



::: tp-index {ref="sicp-index-6719a61ad1d19c2b" title="lazy evaluator" sort-key="lazy evaluator"}
:::

::: tp-index {ref="sicp-index-efe93cc9b34b4657" title="in lazy evaluator" sort-key="lazy" parent="sicp-index-70cf4ac0abb7abaf"}
:::

::: tp-index {ref="sicp-index-70cf4ac0abb7abaf" title="delayed evaluation" sort-key="delayed evaluation"}
:::

::: tp-index {ref="sicp-index-93bc950ab29e911d" title="design of" sort-key="design of" parent="sicp-index-414540259de3151b"}
:::

::: tp-index {ref="sicp-index-414540259de3151b" title="programming language" sort-key="programming language"}
:::

::: tp-index {ref="sicp-index-1cd3524b3a6add70" title="embedded language, language design using" sort-key="embedded language, language design using"}
:::

::: tp-index {ref="sicp-index-0fd8eba57f20f156" title="snarf" sort-key="snarf"}
:::

::: tp-index {ref="sicp-index-351ac48a9bf3b1fa" title="Steele, Guy Lewis Jr." sort-key="Steele, Guy Lewis Jr."}
:::

::: tp-index {ref="sicp-index-6516a3b33670b0f4" title="Raymond, Eric" sort-key="Raymond, Eric"}
:::

::: tp-index {ref="sicp-index-894669e8d5b137c3" title="applicative order vs." sort-key="applicative order vs." parent="sicp-index-22cd22372047a3b5"}
:::

::: tp-index {ref="sicp-index-22cd22372047a3b5" title="normal-order evaluation" sort-key="normal order evaluation"}
:::

::: tp-index {ref="sicp-index-cde33c0b34029608" title="normal order vs." sort-key="normal order vs." parent="sicp-index-936de461312e9d38"}
:::

::: tp-index {ref="sicp-index-936de461312e9d38" title="applicative-order evaluation" sort-key="applicative order evaluation"}
:::

::: tp-index {ref="sicp-index-a007858d3c470703" title="lazy evaluation" sort-key="lazy evaluation"}
:::

::: tp-index {ref="sicp-index-1388c8b833271a53" title="non-strict" sort-key="non strict"}
:::

::: tp-index {ref="sicp-index-65c9495264a0f582" title="strict" sort-key="strict"}
:::

::: tp-index {ref="sicp-index-5376a607a6c753e8" title="Hassle" sort-key="Hassle"}
:::

::: tp-index {ref="sicp-index-0be35e9891f9d460" title="procedure vs." sort-key="procedure vs." parent="sicp-index-4c5cef6dde5e2911"}
:::

::: tp-index {ref="sicp-index-4c5cef6dde5e2911" title="syntactic form" sort-key="syntactic form"}
:::

::: tp-index {ref="sicp-index-be360cebd77d978b" title="syntactic form vs." sort-key="syntactic form vs." parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-42cfa850acddcc82" title="function (Scheme)" sort-key="function (Scheme)"}
:::

::: tp-index {ref="sicp-index-6aab526318365282" title="thunk" sort-key="thunk"}
:::

::: tp-index {ref="sicp-index-7cedcf9254bf01f1" title="origin of name" sort-key="origin of name" parent="sicp-index-6aab526318365282"}
:::

::: tp-index {ref="sicp-index-ffba0947cd9e0bfe" title="thunks" sort-key="thunks" parent="sicp-index-37af96d094a4129e"}
:::

::: tp-index {ref="sicp-index-37af96d094a4129e" title="Algol" sort-key="Algol"}
:::

::: tp-index {ref="sicp-index-de53f6ba39d04ce3" title="Ingerman, Peter" sort-key="Ingerman, Peter"}
:::

::: tp-index {ref="sicp-index-ef5835131cf814dd" title="of thunk" sort-key="thunk" parent="sicp-index-7dcbf682c6c991e4"}
:::

::: tp-index {ref="sicp-index-7dcbf682c6c991e4" title="forcing" sort-key="forcing"}
:::

::: tp-index {ref="sicp-index-16d185b77c334b25" title="forcing" sort-key="forcing" parent="sicp-index-6aab526318365282"}
:::

::: tp-index {ref="sicp-index-b84bbb7b7e794262" title="forcing a thunk vs." sort-key="forcing a thunk vs." parent="sicp-index-ee4b5318129b67a1"}
:::

::: tp-index {ref="sicp-index-ee4b5318129b67a1" title="force" sort-key="force"}
:::

::: tp-index {ref="sicp-index-bb932f2106100551" title="of thunks" sort-key="thunk" parent="sicp-index-1b46b10d922ca793"}
:::

::: tp-index {ref="sicp-index-1b46b10d922ca793" title="memoization" sort-key="memoization"}
:::

::: tp-index {ref="sicp-index-8ade0b76325e28b3" title="call-by-need argument passing" sort-key="call by need argument passing"}
:::

::: tp-index {ref="sicp-index-b2c563ba0a7fdf24" title="call-by-name argument passing" sort-key="call by name argument passing"}
:::

::: tp-index {ref="sicp-index-493d6fc0b22a3173" title="call-by-name argument passing" sort-key="call by name argument passing" parent="sicp-index-37af96d094a4129e"}
:::

::: tp-index {ref="sicp-index-773ffda27e228e46" title="Clinger, William" sort-key="Clinger, William"}
:::

::: tp-index {ref="sicp-index-eeccc6b4bc028cfd" title="evaluate (lazy)" sort-key="evaluate"}
:::

::: tp-index {ref="sicp-index-342954a3a8badd90" title="actual_value" sort-key="actual value"}
:::

::: tp-index {ref="sicp-index-141085e810a49a33" title="apply (lazy)" sort-key="apply"}
:::

::: tp-index {ref="sicp-index-9c37e826f1fb4669" title="list_of_arg_values" sort-key="list of arg values"}
:::

::: tp-index {ref="sicp-index-8a843c3119a8454c" title="list_of_delayed_args" sort-key="list of delayed args"}
:::

::: tp-index {ref="sicp-index-ae99b51c26bf5bf0" title="eval_conditional (lazy)" sort-key="eval conditional"}
:::

::: tp-index {ref="sicp-index-3bcbbdd01a9df78a" title="in lazy evaluator" sort-key="lazy" parent="sicp-index-c290f7d49c1903d6"}
:::

::: tp-index {ref="sicp-index-c290f7d49c1903d6" title="driver loop" sort-key="driver loop"}
:::

::: tp-index {ref="sicp-index-0dfb5cb9079d3352" title="lazy evaluator" sort-key="lazy evaluator" parent="sicp-index-e088af5cbafcb6bc"}
:::

::: tp-index {ref="sicp-index-e088af5cbafcb6bc" title="prompts" sort-key="prompts"}
:::

::: tp-index {ref="sicp-index-cae284776f5268b0" title="for lazy evaluator" sort-key="for lazy evaluator" parent="sicp-index-76d4c5dbc34e7261"}
:::

::: tp-index {ref="sicp-index-76d4c5dbc34e7261" title="driver_loop" sort-key="driver loop"}
:::

::: tp-index {ref="sicp-index-041432f0bbccef97" title="implementation of" sort-key="implementation of" parent="sicp-index-6aab526318365282"}
:::

::: tp-index {ref="sicp-index-14d3f2ba27f04c8a" title="force_it" sort-key="force it"}
:::

::: tp-index {ref="sicp-index-0259d42173857b28" title="delay_it" sort-key="delay it"}
:::

::: tp-index {ref="sicp-index-38100536ed84f58c" title="memoization and" sort-key="memoization and" parent="sicp-index-94528392c78e9bce"}
:::

::: tp-index {ref="sicp-index-94528392c78e9bce" title="garbage collection" sort-key="garbage collection"}
:::

::: tp-index {ref="sicp-index-63f18043a159b290" title="garbage collection and" sort-key="garbage collection and" parent="sicp-index-1b46b10d922ca793"}
:::

::: tp-index {ref="sicp-index-1407b8174fee1397" title="memoized version" sort-key="memoized version" parent="sicp-index-14d3f2ba27f04c8a"}
:::

::: tp-index {ref="sicp-index-3e223f994ed34c79" title="for_each" sort-key="for each"}
:::

::: tp-index {ref="sicp-index-7e999bda536d31a9" title="upward compatibility" sort-key="upward compatibility"}
:::

::: tp-index {ref="sicp-index-77c77099f21d77f5" title="implemented as lazy lists" sort-key="implemented as lazy lists" parent="sicp-index-8f3315739ff12574"}
:::

::: tp-index {ref="sicp-index-8f3315739ff12574" title="stream(s)" sort-key="stream(s)"}
:::

::: tp-index {ref="sicp-index-a037710c0916a973" title="lazy list" sort-key="lazy list"}
:::

::: tp-index {ref="sicp-index-49885d1d32da003a" title="lazy" sort-key="lazy" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-76bc25d6f2ecb7f2" title="list(s)" sort-key="list(s)" see-also='[{"ref":"sicp-index-1b63c9b31dc67c1a","label":"list structure"}]'}
:::

::: tp-index {ref="sicp-index-2f55b4b9edfa93ca" title="lazy pair" sort-key="lazy pair"}
:::

::: tp-index {ref="sicp-index-bd90673df11ebd9e" title="lazy" sort-key="lazy" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-c8c1c7968a4df47c" title="pair(s)" sort-key="pair(s)"}
:::

::: tp-index {ref="sicp-index-3e8f45bc6172d9a0" title="procedure vs." sort-key="procedure vs." parent="sicp-index-12cea9739e8e67c1"}
:::

::: tp-index {ref="sicp-index-12cea9739e8e67c1" title="special form" sort-key="special form"}
:::

::: tp-index {ref="sicp-index-ea254313db791bdd" title="special form vs." sort-key="special form vs." parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-cb8ec47687f99464" title="lazy evaluation and" sort-key="lazy evaluation and" parent="sicp-index-ed3e21a39f9ab6f7"}
:::

::: tp-index {ref="sicp-index-ed3e21a39f9ab6f7" title="promise to evaluate" sort-key="promise to evaluate"}
:::

::: tp-index {ref="sicp-index-cad80c9ab6c0e75a" title="functional representation of" sort-key="functional representation of" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-5630f21169d6bf4a" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-30caa691b6965cf7"}
:::

::: tp-index {ref="sicp-index-30caa691b6965cf7" title="pair (primitive function)" sort-key="pair"}
:::

::: tp-index {ref="sicp-index-329a5b3094e1cbc0" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-0e4da0b714698886"}
:::

::: tp-index {ref="sicp-index-0e4da0b714698886" title="head (primitive function)" sort-key="head"}
:::

::: tp-index {ref="sicp-index-9d6975463a41c19c" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-a3f2dea41167d79b"}
:::

::: tp-index {ref="sicp-index-a3f2dea41167d79b" title="tail (primitive function)" sort-key="tail"}
:::

::: tp-index {ref="sicp-index-263b6e12810dec68" title="list_ref" sort-key="list ref"}
:::

::: tp-index {ref="sicp-index-8db00406fed18f01" title="map" sort-key="map"}
:::

::: tp-index {ref="sicp-index-7cd1342bb53ed8a7" title="scale_list" sort-key="scale list"}
:::

::: tp-index {ref="sicp-index-e3700012c98bdca3" title="add_lists" sort-key="add lists"}
:::

::: tp-index {ref="sicp-index-2c6a0b6ea1fa91ff" title="lazy-list version" sort-key="lazy list version" parent="sicp-index-94a74b76f3d9c9cd"}
:::

::: tp-index {ref="sicp-index-94a74b76f3d9c9cd" title="ones (infinite stream)" sort-key="ones"}
:::

::: tp-index {ref="sicp-index-2f7b7e448a650ea4" title="lazy-list version" sort-key="lazy list version" parent="sicp-index-bfe0a20d163cc042"}
:::

::: tp-index {ref="sicp-index-bfe0a20d163cc042" title="integers (infinite stream)" sort-key="integers"}
:::

::: tp-index {ref="sicp-index-bc6102a852d4acd4" title="Hughes, R. J. M." sort-key="Hughes, R. J. M."}
:::

::: tp-index {ref="sicp-index-679949a7b5c6c929" title="lazy tree" sort-key="lazy tree"}
:::

::: tp-index {ref="sicp-index-6914134933e2c5ba" title="lazy" sort-key="lazy" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-b9fdffae4337dabc" title="tree" sort-key="tree"}
:::

::: tp-index {ref="sicp-index-96f799c42ca7f84f" title="explicit vs. automatic" sort-key="explicit vs. automatic" parent="sicp-index-dcedf5ad80262542"}
:::

::: tp-index {ref="sicp-index-dcedf5ad80262542" title="delay" sort-key="delay"}
:::

::: tp-index {ref="sicp-index-45083ed47cc39c65" title="explicit vs. automatic" sort-key="explicit vs. automatic" parent="sicp-index-70cf4ac0abb7abaf"}
:::

::: tp-index {ref="sicp-index-f34f49f178beb1f2" title="lazy-list version" sort-key="lazy list version" parent="sicp-index-ea71fa937bfe17b9"}
:::

::: tp-index {ref="sicp-index-ea71fa937bfe17b9" title="integral" sort-key="integral" see-also='[{"ref":"sicp-index-24ab931a4ec13a7d","label":"definite integral"},{"ref":"sicp-index-9f63866501a0bfa7","label":"Monte Carlo integration"}]'}
:::

::: tp-index {ref="sicp-index-cfd1586ccdc9979b" title="lazy-list version" sort-key="lazy list version" parent="sicp-index-6b83d63000a250df"}
:::

::: tp-index {ref="sicp-index-6b83d63000a250df" title="solve differential equation" sort-key="solve"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="STE83" label="Steele 1983" id="bib-ste83"}
Steele, Guy Lewis, Jr., Donald R. Woods, Raphael A. Finkel, Mark R. Crispin, Richard M. Stallman, and Geoffrey S. Goodfellow. 1983. *The Hacker's Dictionary.* New York: Harper \& Row.
:::

::: tp-biblio {ref="RAY96" label="Raymond 1996" id="bib-ray96"}
Raymond, Eric. 1996. *The New Hacker's Dictionary.* 3rd edition. Cambridge, MA: MIT Press.
:::

::: tp-biblio {ref="ING60" label="Ingerman 1960" id="bib-ing60"}
Ingerman, Peter, Edgar Irons, Kirk Sattley, and Wallace Feurzeig; assisted by M. Lind, Herbert Kanner, and Robert Floyd. 1960. THUNKS: A way of compiling procedure statements, with some comments on procedure declarations. Unpublished manuscript. (Also, private communication from Wallace Feurzeig.)
:::

::: tp-biblio {ref="SICP-BIB-13" label="Clinger 1982" id="bib-sicp-bib-13"}
Clinger, William. 1982. Nondeterministic call by need is neither lazy nor by name. In *Proceedings of the ACM Symposium on Lisp and Functional Programming,* pp. 226–234.
:::

::: tp-biblio {ref="HUG90" label="Hughes 1990" id="bib-hug90"}
Hughes, R. J. M. 1990. Why functional programming matters. In *Research Topics in Functional Programming*, edited by David Turner. Reading, MA: Addison-Wesley, pp. 17–42.
:::

::: tp-listof {selector="tp-biblio"}
:::

<!-- tp-local-lists:start -->

## Examples on this page {.unnumbered}

<tp-listof selector='tp-scheme[id^="example-"]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
