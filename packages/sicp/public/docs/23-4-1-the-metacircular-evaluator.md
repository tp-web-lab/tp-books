---
exerciseNumbering:
  enabled: true
  start: 1
  prefix: "4."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [4, 1]
figureNumbering:
  enabled: true
  start: 1
  prefix: "4."
math: latexmath
---

## The Metacircular Evaluator:tp-ref:{href="!sicp-index-4d18309d032debec" silent id="index-occ-2284" data-index-range="start"} {#4.1-the-metacircular-evaluator}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 351](original/sicp.pdf#page=351)

Our evaluator for Lisp will be implemented as a Lisp program. It may seem circular to think about evaluating Lisp programs using an evaluator that is itself implemented in Lisp. However, evaluation is a process, so it is appropriate to describe the evaluation process using Lisp, which, after all, is our tool for describing processes.:tp-ref:{href="^4-3"} An evaluator that is written in the same language that it evaluates is said to be:tp-ref:{href="!sicp-index-73f9e01b1595c1e7" silent id="index-occ-2285"}:tp-ref:{href="!sicp-index-88767ba6756ef682" silent id="index-occ-2286"} *metacircular*.

The metacircular evaluator is essentially a Scheme formulation of the:tp-ref:{href="!sicp-index-281623d28e66ef37" silent id="index-occ-2287"}:tp-ref:{href="!sicp-index-a48585aa5b8d83e0" silent id="index-occ-2288"} environment model of evaluation described in section 3.2. Recall that the model has two basic parts:

1. To evaluate a combination (a compound expression other than a special form), evaluate the subexpressions and then apply the value of the operator subexpression to the values of the operand subexpressions.
2. To apply a compound procedure to a set of arguments, evaluate the body of the procedure in a new environment. To construct this environment, extend the environment part of the procedure object by a frame in which the formal parameters of the procedure are bound to the arguments to which the procedure is applied.

These two rules describe the essence of the evaluation process, a basic:tp-ref:{href="!sicp-index-982ca3d94ffe9b17" silent id="index-occ-2289"} cycle in which expressions to be evaluated in environments are reduced to procedures to be applied to arguments, which in turn are reduced to new expressions to be evaluated in new environments, and so on, until we get down to symbols, whose values are looked up in the environment, and to primitive procedures, which are applied directly (see figure ??).:tp-ref:{href="^4-4"} This evaluation cycle will be embodied by the interplay between the two critical procedures in the evaluator, `eval` and `apply`, which are described in section 4.1.1 (see figure ??).

The implementation of the evaluator will depend upon procedures that define the *syntax* of the expressions to be evaluated. We will use:tp-ref:{href="!sicp-index-575cfc9cf0cc25b9" silent id="index-occ-2291"} data abstraction to make the evaluator independent of the representation of the language. For example, rather than committing to a choice that an assignment is to be represented by a list beginning with the symbol `set!` we use an abstract predicate `assignment?` to test for an assignment, and we use abstract selectors `assignment-variable` and `assignment-value` to access the parts of an assignment. Implementation of expressions will be described in detail in section 4.1.2. There are also operations, described in section 4.1.3, that specify the representation of procedures and environments. For example, `make-procedure` constructs compound procedures,`lookup-variable-value` accesses the values of variables, and `apply-primitive-procedure` applies a primitive procedure to a given list of arguments.

::::: tp-note {ref="4-3" number="3" id="note-4-3"}
Even so, there will remain important aspects of the evaluation process that are not elucidated by our evaluator. The most important of these are the detailed mechanisms by which procedures call other procedures and return values to their callers. We will address these issues in chapter 5, where we take a closer look at the evaluation process by implementing the evaluator as a simple register machine.
:::::

::::: tp-note {ref="4-4" number="4" id="note-4-4"}
If we grant ourselves the ability to apply primitives, then what remains for us to implement in the evaluator? The:tp-ref:{href="!sicp-index-94e7e7e5bba38728" silent id="index-occ-2290"}  job of the evaluator is not to specify the primitives of the language, but rather to provide the connective tissue—the means of combination and the means of abstraction—that binds a collection of primitives to form a language. Specifically: 
-  The evaluator enables us to deal with nested expressions. For example, although simply applying primitives would suffice for evaluating the expression `(+ 1 6)`, it is not adequate for handling `(+ 1 (* 2 3))`. As far as the  primitive procedure `+` is concerned, its arguments must be numbers, and it would choke if we passed it the expression `(* 2 3)` as an argument. One important role of the evaluator is to choreograph procedure composition so that `(* 2 3)` is reduced to 6 before being passed as an  argument to `+`. 
-  The evaluator allows us to use variables. For example, the primitive procedure for addition has no way to deal with expressions such as `(+ x 1)`. We need an evaluator to keep track of variables and obtain their values before invoking the primitive procedures.
-  The evaluator allows us to define compound procedures. This involves keeping track of procedure definitions, knowing how to use these definitions in evaluating expressions, and providing a mechanism that enables procedures to accept arguments. 
- The evaluator provides the special forms, which must be evaluated differently from procedure calls.
:::::

### The Core of the Evaluator:tp-ref:{href="!sicp-index-61c43a7dcc01f6bf" silent id="index-occ-2292" data-index-range="start"} {#4.1.1-the-core-of-the-evaluator}



:::::::: figure {id="sicp-figure-4-1" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch4-Z-G-1.svg)

::::::: figcaption
The `eval`–`apply` cycle exposes the essence of a computer language.
:::::::
::::::::



The evaluation:tp-ref:{href="!sicp-index-1324b71c0d60f46f" silent id="index-occ-2293" data-index-range="start"} process can be described as the interplay between two procedures:`eval` and `apply`.

#### Eval {.unnumbered}

`Eval` takes as arguments and an environment. It classifies the expression and directs its evaluation. `Eval` is structured as a case analysis of the syntactic type of the expression to be evaluated. In order to keep the procedure general, we express the determination of the type of an expression abstractly, making no commitment to any particular:tp-ref:{href="!sicp-index-4574413282b28695" silent id="index-occ-2294"} representation for the various types of expressions. Each type of expression has a predicate that tests for it and an abstract means for selecting its parts. This:tp-ref:{href="!sicp-index-d4d2bd55b6292449" silent id="index-occ-2295"}:tp-ref:{href="!sicp-index-70716689fc6acd5e" silent id="index-occ-2296"} *abstract syntax* makes it easy to see how we can change the syntax of the language by using the same evaluator, but with a different collection of syntax procedures.

**Primitive expressions**

- For:tp-ref:{href="!sicp-index-e8508c12cf0d1a40" silent id="index-occ-2297"}:tp-ref:{href="!sicp-index-2d966ce391b605b8" silent id="index-occ-2298"} self-evaluating expressions, such as numbers, `eval` returns the expression itself.
- `Eval` must look up variables in the environment to find their values.

**Special forms**

- For quoted expressions, `eval` returns the expression that was quoted.
- An assignment to (or a definition of) a variable must recursively call `eval` to compute the new value to be associated with the variable. The environment must be modified to change (or create) the binding of the variable.
- An if expression requires special processing of its parts, so as to evaluate the consequent if the predicate is true, and otherwise to evaluate the alternative.
- A `lambda` expression must be transformed into an applicable procedure by packaging together the parameters and body specified by the `lambda` expression with the environment of the evaluation.
- A `begin` expression requires evaluating its sequence of expressions in the order in which they appear.
- A case analysis (`cond`) is transformed into a nest of `if` expressions and then evaluated.

**Combinations**

- For a procedure application, `eval` must recursively evaluate the operator part and the operands of the combination. The resulting procedure and arguments are passed to `apply`, which handles the actual procedure application.
Here is the definition of `eval`::tp-ref:{href="!sicp-index-8e84fe54b46f34e3" silent id="index-occ-2299"}

```scheme
(define (eval exp env)
  (cond ((self-evaluating? exp) exp)
        ((variable? exp) (lookup-variable-value exp env))
        ((quoted? exp) (text-of-quotation exp))
        ((assignment? exp) (eval-assignment exp env))
        ((definition? exp) (eval-definition exp env))
        ((if? exp) (eval-if exp env))
        ((lambda? exp)
         (make-procedure (lambda-parameters exp)
                         (lambda-body exp)
                         env))
        ((begin? exp) 
         (eval-sequence (begin-actions exp) env))
        ((cond? exp) (eval (cond->if exp) env))
        ((application? exp)
         (apply (eval (operator exp) env)
                (list-of-values (operands exp) env)))
        (else
         (error "Unknown expression type - - EVAL" exp))))
```

For clarity, `eval` has been implemented as a:tp-ref:{href="!sicp-index-23ff10d32de705fd" silent id="index-occ-2300"}:tp-ref:{href="!sicp-index-a40cb053ad27433a" silent id="index-occ-2301"} case analysis using `cond`. The disadvantage of this is that our procedure handles only a few distinguishable types of expressions, and no new ones can be defined without editing the definition of `eval`. In most Lisp implementations, dispatching on the type of an expression is done in a data-directed style. This allows a user to add new types of expressions that `eval` can distinguish, without modifying the definition of `eval` itself. (See exercise ??.)

The representation of names is handled by the syntax abstractions. Internally, the evaluator uses strings to represent names, and we refer to such strings as:tp-ref:{href="!sicp-index-759c5a6052281dce" silent id="index-occ-2302"} *symbols*. The function `symbol_of_name` used in `evaluate` extracts from a name the symbol by which it is represented.

#### Apply {.unnumbered}

`Apply` takes two arguments, a procedure and a list of arguments to which the procedure should be applied. `Apply` classifies procedures into two kinds: It calls:tp-ref:{href="!sicp-index-ab5bc62c1181be1a" silent id="index-occ-2303"} `apply-primitive-procedure` to apply primitives; it applies compound procedures by sequentially evaluating the expressions that make up the body of the procedure. The environment for the evaluation of the body of a compound procedure is constructed by extending the base environment carried by the procedure to include a frame that binds the parameters of the procedure to the arguments to which the procedure is to be applied. Here is the definition of `apply`::tp-ref:{href="!sicp-index-c87e8416e0fe2735" silent id="index-occ-2304"}

```scheme
(define (apply procedure arguments)
  (cond ((primitive-procedure? procedure)
         (apply-primitive-procedure procedure arguments))
        ((compound-procedure? procedure)
         (eval-sequence
           (procedure-body procedure)
           (extend-environment
             (procedure-parameters procedure)
             arguments
             (procedure-environment procedure))))
        (else
         (error
          "Unknown procedure type - - APPLY" procedure))))
```

#### Procedure arguments {.unnumbered}

When `eval` processes a procedure application, it uses `list-of-values` to produce the list of arguments to which the procedure is to be applied. `List-of-values` takes as an argument the operands of the combination. It evaluates each operand and returns a list of the corresponding values::tp-ref:{href="^4-5"}:tp-ref:{href="!sicp-index-622bd3c112c7df7e" silent id="index-occ-2307"}

```scheme
(define (list-of-values exps env)
  (if (no-operands? exps)
      '()
      (cons (eval (first-operand exps) env)
            (list-of-values (rest-operands exps) env))))
```

#### Conditionals {.unnumbered}

`Eval-if` evaluates the predicate part of an `if` expression in the given environment. If the result is true, `eval-if` evaluates the consequent, otherwise it evaluates the alternative::tp-ref:{href="!sicp-index-9887cba43cdf0b26" silent id="index-occ-2308"}

```scheme
(define (eval-if exp env)
  (if (true? (eval (if-predicate exp) env))
      (eval (if-consequent exp) env)
      (eval (if-alternative exp) env)))
```

The use of:tp-ref:{href="!sicp-index-14031c2b746e2d48" silent id="index-occ-2309"}:tp-ref:{href="!sicp-index-6634e3ed49885c97" silent id="index-occ-2310"} `true?` in `eval-if`:tp-ref:{href="!sicp-index-8f00709ef7163378" silent id="index-occ-2311"} highlights the issue of the connection between an implemented language and an implementation language. The `if-predicate` is evaluated in the language being implemented and thus yields a value in that language. The interpreter predicate `true?` translates that value into a value that can be tested by the `if` in the implementation language: The metacircular representation of truth might not be the same as that of the underlying Scheme.:tp-ref:{href="^4-6"}

#### Sequences {.unnumbered}

`Eval-sequence` is used by `apply` to evaluate the sequence of expressions in a procedure body and by `eval` to evaluate the sequence of expressions in a `begin` expression. It takes as arguments a sequence of expressions and an environment, and evaluates the expressions in the order in which they occur. The value returned is the value of the final expression.

```scheme
(define (eval-sequence exps env)
  (cond ((last-exp? exps) (eval (first-exp exps) env))
        (else (eval (first-exp exps) env)
              (eval-sequence (rest-exps exps) env))))
```

#### Assignments and definitions {.unnumbered}

The following procedure handles assignments to variables. It calls `eval` to find the value to be assigned and transmits the variable and the resulting value to `set-variable-value!` to be installed in the designated environment.:tp-ref:{href="!sicp-index-c8e040fecc7a84ce" silent id="index-occ-2313"}

```scheme
(define (eval-assignment exp env)
  (set-variable-value! (assignment-variable exp)
                       (eval (assignment-value exp) env)
                       env)
  'ok)
```

Definitions of variables are handled in a similar manner.:tp-ref:{href="^4-7"}

```scheme
(define (eval-definition exp env)
  (define-variable! (definition-variable exp)
                    (eval (definition-value exp) env)
                    env)
  'ok)
```

We have chosen here to return the symbol `ok` as the value of an assignment or a definition.:tp-ref:{href="^4-8"}:tp-ref:{href="!sicp-index-61c43a7dcc01f6bf" silent id="index-occ-2314" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-4-1" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-1.md"}
:::



::::: tp-note {ref="4-5" number="5" id="note-4-5"}
We could have simplified the `application?` clause in `eval` by using `map` (and stipulating that `operands` returns a list) rather than writing an explicit `list-of-values` procedure. We chose not to use `map` here to emphasize the fact that the:tp-ref:{href="!sicp-index-355639008ab54ccd" silent id="index-occ-2305"}:tp-ref:{href="!sicp-index-e8fedcec26ad4c10" silent id="index-occ-2306"}  evaluator can be implemented without any use of higher-order procedures (and thus could be written in a language that doesn't have higher-order procedures), even though the language that it supports will include higher-order procedures.
:::::

::::: tp-note {ref="4-6" number="6" id="note-4-6"}
In this case, the language being implemented and the implementation language are the same. Contemplation of the meaning of `true?` here yields:tp-ref:{href="!sicp-index-d0e881e74b673e23" silent id="index-occ-2312"}  expansion of consciousness without the abuse of substance.
:::::

::::: tp-note {ref="4-7" number="7" id="note-4-7"}
This implementation of `define` ignores a subtle issue in the handling of internal definitions, although it works correctly in most cases. We will see what the problem is and how to solve it in section 4.1.6.
:::::

::::: tp-note {ref="4-8" number="8" id="note-4-8"}
As we said when we introduced `define` and `set!`, these values are implementation-dependent in Scheme—that is, the implementor can choose what value to return.
:::::

### Representing Expressions:tp-ref:{href="!sicp-index-4574413282b28695" silent id="index-occ-2317" data-index-range="start"}:tp-ref:{href="!sicp-index-54b303b099239643" silent id="index-occ-2318" data-index-range="start"}:tp-ref:{href="!sicp-index-cab9f4271302386c" silent id="index-occ-2319" data-index-range="start"} {#4.1.2-representing-expressions}

The evaluator is reminiscent of the:tp-ref:{href="!sicp-index-361e62d4bf53daf1" silent id="index-occ-2320"} symbolic differentiation program discussed in section 2.3.2. Both programs operate on symbolic expressions. In both programs, the result of operating on a compound expression is determined by operating recursively on the pieces of the expression and combining the results in a way that depends on the type of the expression. In both programs we used:tp-ref:{href="!sicp-index-4a40eeae7f71e681" silent id="index-occ-2321"} data abstraction to decouple the general rules of operation from the details of how expressions are represented. In the differentiation program this meant that the same differentiation procedure could deal with algebraic expressions in prefix form, in infix form, or in some other form. For the evaluator, this means that the syntax of the language being evaluated is determined solely by the procedures that classify and extract pieces of expressions.

Here is the specification of the syntax of our language:
- The only self-evaluating items are numbers and strings:

```scheme
(define (self-evaluating? exp)
  (cond ((number? exp) true)
        ((string? exp) true)
        ((null? exp) true)
        (else false)))
```

- Variables are represented by symbols:

```scheme
(define (variable? exp) (symbol? exp))
```

- Quotations have the form `(quote `*text-of-quotation*`) `::tp-ref:{href="^4-9"}

```scheme
(define (quoted? exp)
  (tagged-list? exp 'quote))

(define (text-of-quotation exp) (cadr exp))
```

`Quoted?` is defined in terms of the procedure `tagged-list?`, which identifies lists beginning with a designated symbol:

```scheme
(define (tagged-list? exp tag)
  (if (pair? exp)
      (eq? (car exp) tag)
      false))
```

- Assignments have the form `(set!`*var value*`)`:

```scheme
(define (assignment? exp)
  (tagged-list? exp 'set!))

(define (assignment-variable exp) (cadr exp))

(define (assignment-value exp) (caddr exp))
```

- Definitions have the form

```scheme
(define var value)
```

or the form

```scheme
(define (var parameter$_{1}$ $\ldots$ parameter$_{n}$)
  body)
```

The latter form (standard procedure definition) is:tp-ref:{href="!sicp-index-82cd9b0b0bbae46e" silent id="index-occ-2322"}:tp-ref:{href="!sicp-index-b2f31311547c6022" silent id="index-occ-2323"} syntactic sugar for

```scheme
(define var
  (lambda (parameter$_{1}$ $\ldots$ parameter$_{n}$)
    body))
```

The corresponding syntax procedures are the following:

```scheme
(define (definition? exp)
  (tagged-list? exp 'define))

(define (definition-variable exp)
  (if (symbol? (cadr exp))
      (cadr exp)
      (caadr exp)))

(define (definition-value exp)
  (if (symbol? (cadr exp))
      (caddr exp)
      (make-lambda (cdadr exp)
                   (cddr exp))))
```

- `Lambda` expressions are lists that begin with the symbol `lambda`:

```scheme
(define (lambda? exp) (tagged-list? exp 'lambda))

(define (lambda-parameters exp) (cadr exp))
(define (lambda-body exp) (cddr exp))

(define (make-lambda parameters body)
  (cons 'lambda (cons parameters body)))
```

We also provide a constructor for `lambda` expressions, which is used by `definition-value`, above::tp-ref:{href="!sicp-index-22b266dc82063f40" silent id="index-occ-2324"}

```scheme
(define (make-lambda parameters body)
  (cons 'lambda (cons parameters body)))
```

- Conditionals begin with `if` and have a predicate, a consequent, and an (optional) alternative. If the expression has no alternative part, we provide `false` as the alternative.:tp-ref:{href="^4-10"}

```scheme
(define (if? exp) (tagged-list? exp 'if))

(define (if-predicate exp) (cadr exp))

(define (if-consequent exp) (caddr exp))

(define (if-alternative exp)
  (if (not (null? (cdddr exp)))
      (cadddr exp)
      'false))

(define (make-if predicate consequent alternative)
  (list 'if predicate consequent alternative))
```

We also provide a constructor for `if` expressions, to be used by `cond->if` to transform `cond` expressions into `if` expressions::tp-ref:{href="!sicp-index-91972c68dfcf538d" silent id="index-occ-2325"}

```scheme
(define (make-if predicate consequent alternative)
  (list 'if predicate consequent alternative))
```

- `Begin` packages a sequence of expressions into a single expression. We include syntax operations on `begin` expressions to extract the actual sequence from the `begin` expression, as well as selectors that return the first expression and the rest of the expressions in the sequence.:tp-ref:{href="^4-11"}

```scheme
(define (begin? exp) (tagged-list? exp 'begin))

(define (begin-actions exp) (cdr exp))

(define (last-exp? seq) (null? (cdr seq)))
(define (first-exp seq) (car seq))
(define (rest-exps seq) (cdr seq))
```

We also include a constructor `sequence->exp` (for use by `cond->if`) that transforms a sequence into a single expression, using `begin` if necessary:

```scheme
(define (sequence->exp seq)
  (cond ((null? seq) seq)
        ((last-exp? seq) (first-exp seq))
        (else (make-begin seq))))

(define (make-begin seq) (cons 'begin seq))
```

- A procedure application is any compound expression that is not one of the above expression types. The `car` of the expression is the operator, and the `cdr` is the list of operands:

```scheme
(define (application? exp) (pair? exp))
(define (operator exp) (car exp))
(define (operands exp) (cdr exp))

(define (no-operands? ops) (null? ops))
(define (first-operand ops) (car ops))
(define (rest-operands ops) (cdr ops))
```

#### Derived expressions {.unnumbered}

Some special forms in our language can be defined in terms of expressions involving:tp-ref:{href="!sicp-index-d5a510878a752b91" silent id="index-occ-2326" data-index-range="start"}:tp-ref:{href="!sicp-index-f1d46f4d7c198b87" silent id="index-occ-2327" data-index-range="start"}:tp-ref:{href="!sicp-index-9a6366f886192850" silent id="index-occ-2328" data-index-range="start"}:tp-ref:{href="!sicp-index-7a1d4f635c165972" silent id="index-occ-2329"} other special forms, rather than being implemented directly. One example is `cond`, which can be implemented as a nest of `if` expressions. For example, we can reduce the problem of evaluating the expression

```scheme
(cond ((> x 0) x)
      ((= x 0) (display 'zero) 0)
      (else (- x)))
```

to the problem of evaluating the following expression involving `if` and `begin` expressions:

```scheme
(if (> x 0)
    x
    (if (= x 0)
        (begin (display 'zero)
               0)
        (- x)))
```

Implementing the evaluation of `cond` in this way simplifies the evaluator because it reduces the number of special forms for which the evaluation process must be explicitly specified.

We include syntax procedures that extract the parts of a `cond`expression, and a procedure `cond->if` that transforms `cond` expressions into `if` expressions. A case analysis begins with `cond` and has a list of predicate-action clauses. A clause is an `else` clause if its predicate is the symbol `else`.:tp-ref:{href="^4-12"}

```scheme
(define (cond? exp) (tagged-list? exp 'cond))

(define (cond-clauses exp) (cdr exp))

(define (cond-else-clause? clause)
  (eq? (cond-predicate clause) 'else))

(define (cond-predicate clause) (car clause))

(define (cond-actions clause) (cdr clause))

(define (cond->if exp)
  (expand-clauses (cond-clauses exp)))

(define (expand-clauses clauses)
  (if (null? clauses)
      'false                          ; no else clause
      (let ((first (car clauses))
            (rest (cdr clauses)))
        (if (cond-else-clause? first)
            (if (null? rest)
                (sequence->exp (cond-actions first))
                (error "ELSE clause isn't last - - COND->IF"
                       clauses))
            (make-if (cond-predicate first)
                     (sequence->exp (cond-actions first))
                     (expand-clauses rest))))))
```

Expressions (such as `cond`) that we choose to implement as syntactic transformations are called *derived expressions*. `Let` expressions are also derived expressions (see exercise 4.6).:tp-ref:{href="^4-13"}:tp-ref:{href="!sicp-index-479f56ee42e9bf76" silent id="index-occ-2335" data-index-range="end"}:tp-ref:{href="!sicp-index-43aa93be5e933bf6" silent id="index-occ-2336" data-index-range="end"}:tp-ref:{href="!sicp-index-d5a510878a752b91" silent id="index-occ-2337" data-index-range="end"}:tp-ref:{href="!sicp-index-f1d46f4d7c198b87" silent id="index-occ-2338" data-index-range="end"}:tp-ref:{href="!sicp-index-9a6366f886192850" silent id="index-occ-2339" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-4-2" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-2.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-3" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-3.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-4" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-4.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-5" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-5.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-6" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-6.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-7" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-7.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-8" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-8.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-9" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-9.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-10" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-10.md"}
:::



::::: tp-note {ref="4-9" number="9" id="note-4-9"}
As mentioned in section 2.3.1, the evaluator sees a quoted expression as a list beginning with `quote`, even if the expression is typed with the quotation mark. For example, the expression `'a` would be seen by the evaluator as `(quote a)`. See exercise 2.55.
:::::

::::: tp-note {ref="4-10" number="10" id="note-4-10"}
The value of an `if` expression when the predicate is false and there is no alternative is unspecified in Scheme; we have chosen here to make it false. We will support the use of the variables `true` and `false` in expressions to be evaluated by binding them in the global environment. See section 4.1.4.
:::::

::::: tp-note {ref="4-11" number="11" id="note-4-11"}
These selectors for a list of expressions—and the corresponding ones for a list of operands—are not intended as a data abstraction. They are introduced as mnemonic names for the basic list operations in order to make it easier to understand the explicit-control evaluator in section 5.4.
:::::

::::: tp-note {ref="4-12" number="12" id="note-4-12"}
The value of a `cond` expression when all the predicates are false and there is no `else` clause is unspecified in Scheme; we have chosen here to make it false.
:::::

::::: tp-note {ref="4-13" number="13" id="note-4-13"}
Practical Lisp systems provide a mechanism that allows a user to add new derived expressions and specify their implementation as syntactic transformations without modifying the evaluator. Such a user-defined transformation is called a:tp-ref:{href="!sicp-index-91c4089f425aac9a" silent id="index-occ-2330"} *macro*. Although it is easy to add an elementary mechanism for defining macros, the resulting language has subtle name-conflict problems. There has been much research on mechanisms for macro definition that do not cause these difficulties. See,:tp-ref:{href="!sicp-index-12351b11eb4da25b" silent id="index-occ-2331"}  for example, :tp-ref:{href="@KOH86" label="Kohlbecker 1986"},:tp-ref:{href="!sicp-index-773ffda27e228e46" silent id="index-occ-2332"}:tp-ref:{href="!sicp-index-69aa4d1fd1d618b8" silent id="index-occ-2333"} :tp-ref:{href="@CLI91" label="Clinger and Rees 1991"}, and:tp-ref:{href="!sicp-index-01a78a63864d8220" silent id="index-occ-2334"} :tp-ref:{href="@HAN91" label="Hanson 1991"}.
:::::

### Evaluator Data Structures {#4.1.3-evaluator-data-structures}

In addition to defining the external syntax of expressions, the evaluator implementation must also define the data structures that the evaluator manipulates internally, as part of the execution of a program, such as the representation of procedures and environments and the representation of true and false.

#### Testing of predicates:tp-ref:{href="!sicp-index-9b100e5886434ec4" silent id="index-occ-2364"} {.unnumbered}

For conditionals, we accept anything to be true that is not the explicit `false` object.:tp-ref:{href="!sicp-index-14031c2b746e2d48" silent id="index-occ-2365"}:tp-ref:{href="!sicp-index-19ab6bae85bea7ca" silent id="index-occ-2366"}

```scheme
(define (true? x)
  (not (eq? x false)))

(define (false? x)
  (eq? x false))
```

#### Representing procedures {.unnumbered}

To handle primitives, we assume that we have available the following:tp-ref:{href="!sicp-index-ab91d0c7f4dfcbbc" silent id="index-occ-2367"} procedures:
- `(apply-primitive-procedure`*proc args*`)`:tp-ref:{href="!sicp-index-ab5bc62c1181be1a" silent id="index-occ-2368"}
applies the given primitive procedure to the argument values in the list *args* and returns the result of the application.
- `(primitive-procedure?`*proc*`)`:tp-ref:{href="!sicp-index-c6bebcdba49679d4" silent id="index-occ-2369"}
tests whether *proc* is a primitive procedure.
These mechanisms for handling primitives are further described in section 4.1.4.

Compound procedures are constructed from parameters, procedure bodies, and environments using the constructor `make-procedure`::tp-ref:{href="!sicp-index-dcd6d27461caf52f" silent id="index-occ-2370"}:tp-ref:{href="!sicp-index-cf4d701ae5935438" silent id="index-occ-2371"}:tp-ref:{href="!sicp-index-fb93de441fb04c88" silent id="index-occ-2372"}:tp-ref:{href="!sicp-index-f8a2596f366af8dc" silent id="index-occ-2373"}:tp-ref:{href="!sicp-index-cbe359a4c1fd3128" silent id="index-occ-2374"}

```scheme
(define (make-procedure parameters body env)
  (list 'procedure parameters body env))

(define (compound-procedure? p)
  (tagged-list? p 'procedure))

(define (procedure-parameters p) (cadr p))
(define (procedure-body p) (caddr p))
(define (procedure-environment p) (cadddr p))
```

#### Operations on Environments {.unnumbered}

The evaluator needs operations for:tp-ref:{href="!sicp-index-b627f00b585a1e14" silent id="index-occ-2375"}:tp-ref:{href="!sicp-index-14591d691b7be58e" silent id="index-occ-2376"} manipulating environments. As explained in section 3.2, an environment is a sequence of frames, where each frame is a table of bindings that associate variables with their corresponding values. We use the following operations for manipulating environments:
- `(lookup-variable-value `*var env*`)`:tp-ref:{href="!sicp-index-e39e958a1685ccc1" silent id="index-occ-2377"}

returns the value that is bound to the symbol *var* in the environment *env*, or signals an error if the variable is unbound.

- `(extend-environment `*variables values base-env*`)`:tp-ref:{href="!sicp-index-495ddc8f95431a3f" silent id="index-occ-2378"}

returns a new environment, consisting of a new frame in which the symbols in the list *variables* are bound to the corresponding elements in the list *values*, where the enclosing environment is the environment *base-env*.

- `(define-variable! `*var value env*`)`:tp-ref:{href="!sicp-index-c6f7679ae709e548" silent id="index-occ-2379"}

adds to the first frame in the environment *env* a new binding that associates the variable *var* with the value *value*.

- `(set-variable-value! `*var value env*`)`:tp-ref:{href="!sicp-index-890d0b7a38beb3bb" silent id="index-occ-2380"}

changes the binding of the variable *var* in the environment *env* so that the variable is now bound to the value *value*, or signals an error if the variable is unbound.

To implement these operations we:tp-ref:{href="!sicp-index-49a16c03f7b522b2" silent id="index-occ-2381" data-index-range="start"} represent an environment as a list of frames. The enclosing environment of an environment is the `cdr` of the list. The empty environment is simply the empty list.:tp-ref:{href="!sicp-index-3318c101a7650fa5" silent id="index-occ-2382"}:tp-ref:{href="!sicp-index-711481cd727efe9a" silent id="index-occ-2383"}:tp-ref:{href="!sicp-index-4382384882ff4075" silent id="index-occ-2384"}

```scheme
(define (enclosing-environment env) (cdr env))

(define (first-frame env) (car env))

(define the-empty-environment '())
```

Each frame of an environment is represented as a pair of lists: a list of the variables bound in that frame and a list of the associated values.:tp-ref:{href="^4-14"}:tp-ref:{href="!sicp-index-02cd27c76761a82a" silent id="index-occ-2385"}:tp-ref:{href="!sicp-index-e37ecc4be711b406" silent id="index-occ-2386"}:tp-ref:{href="!sicp-index-e931b2032eaca6f8" silent id="index-occ-2387"}

```scheme
(define (make-frame variables values)
  (cons variables values))

(define (frame-variables frame) (car frame))
(define (frame-values frame) (cdr frame))

(define (add-binding-to-frame! var val frame)
  (set-car! frame (cons var (car frame)))
  (set-cdr! frame (cons val (cdr frame))))
```

To extend an environment by a new frame that associates variables with values, we make a frame consisting of the list of variables and the list of values, and we adjoin this to the environment. We signal an error if the number of variables does not match the number of values.:tp-ref:{href="!sicp-index-2eae3cafbf22154b" silent id="index-occ-2388"}

```scheme
(define (extend-environment vars vals base-env)
  (if (= (length vars) (length vals))
      (cons (make-frame vars vals) base-env)
      (if (< (length vars) (length vals))
          (error "Too many arguments supplied" vars vals)
          (error "Too few arguments supplied" vars vals))))
```

To look up a variable in an environment, we scan the list of variables in the first frame. If we find the desired variable, we return the corresponding element in the list of values. If we do not find the variable in the current frame, we search the enclosing environment, and so on. If we reach the empty environment, we signal an "unbound variable" error.:tp-ref:{href="!sicp-index-6baaa5f59b686444" silent id="index-occ-2389"}

```scheme
(define (lookup-variable-value var env)
  (define (env-loop env)
    (define (scan vars vals)
      (cond ((null? vars)
             (env-loop (enclosing-environment env)))
            ((eq? var (car vars))
             (car vals))
            (else (scan (cdr vars) (cdr vals)))))
    (if (eq? env the-empty-environment)
        (error "Unbound variable" var)
        (let ((frame (first-frame env)))
          (scan (frame-variables frame)
                (frame-values frame)))))
  (env-loop env))
```

To set a variable to a new value in a specified environment, we scan for the variable, just as in `lookup-variable-value`, and change the corresponding value when we find it.:tp-ref:{href="!sicp-index-9b99fbefb5f106a8" silent id="index-occ-2390"}

```scheme
(define (set-variable-value! var val env)
  (define (env-loop env)
    (define (scan vars vals)
      (cond ((null? vars)
             (env-loop (enclosing-environment env)))
            ((eq? var (car vars))
             (set-car! vals val))
            (else (scan (cdr vars) (cdr vals)))))
    (if (eq? env the-empty-environment)
        (error "Unbound variable - - SET!" var)
        (let ((frame (first-frame env)))
          (scan (frame-variables frame)
                (frame-values frame)))))
  (env-loop env))
```

To define a variable, we search the first frame for a binding for the variable, and change the binding if it exists (just as in `set-variable-value!`. If no such binding exists, we adjoin one to the first frame.

```scheme
(define (define-variable! var val env)
  (let ((frame (first-frame env)))
    (define (scan vars vals)
      (cond ((null? vars)
             (add-binding-to-frame! var val frame))
            ((eq? var (car vars))
             (set-car! vals val))
            (else (scan (cdr vars) (cdr vals)))))
    (scan (frame-variables frame)
          (frame-values frame))))
```

The method described here is only one of many plausible ways to represent environments. Since we used:tp-ref:{href="!sicp-index-d4d2bd55b6292449" silent id="index-occ-2391"} data abstraction to isolate the rest of the evaluator from the detailed choice of representation, we could change the environment representation if we wanted to. (See exercise 4.11.) In a production-quality Lisp system, the speed of the evaluator's environment operations—especially that of variable lookup—has a major impact on the performance of the system. The representation described here, although conceptually simple, is not efficient and would not ordinarily be used in a production system.:tp-ref:{href="^4-15"}:tp-ref:{href="!sicp-index-49a16c03f7b522b2" silent id="index-occ-2394" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-4-11" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-11.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-12" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-12.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-13" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-13.md"}
:::




:strong:` `{id="sicp-exercise-4-14" data-sicp-exercise data-numbering="exercise"}
a. JavaScript's specification requires an implementation to signal a runtime error upon an attempt to access the value of a name before its declaration is evaluated (see the end of section 3.2.4). To achieve this behavior in the evaluator,:tp-ref:{href="!sicp-index-6fcff2818820fcc3" silent id="index-occ-2395"} change `lookup_symbol_value` to signal an error if the value it finds is `"*unassigned*"`.
b. Similarly, we must not assign a new value to a variable if we have not evaluated its `let` declaration yet. Change the evaluation of assignment such that assignment to a variable declared with `let` signals an error in this case.


::::: tp-note {ref="4-14" number="14" id="note-4-14"}
Frames are not really a data  abstraction in the following code: `set-variable-value!` and `define-variable!` use `set-car!` to directly modify the values in a frame.  The purpose of the frame procedures is to make the environment-manipulation procedures easy to read.
:::::

::::: tp-note {ref="4-15" number="15" id="note-4-15"}
The drawback of this representation (as well as the variant in exercise 4.11) is that the evaluator may have to search through many frames in order to find the binding for a given variable. (Such an approach is referred to as:tp-ref:{href="!sicp-index-5435dad18f1daa44" silent id="index-occ-2392"}:tp-ref:{href="!sicp-index-ac6ec5f5aecfe848" silent id="index-occ-2393"} *deep binding*.) One way to avoid this inefficiency is to make use of a strategy called *lexical addressing*, which will be discussed in section 5.5.6.
:::::

### Running the Evaluator as a Program:tp-ref:{href="!sicp-index-4d8dece9f342abfa" silent id="index-occ-2396" data-index-range="start"} {#4.1.4-running-the-evaluator-as-a-program}

Given the evaluator, we have in our hands a description (expressed in Lisp) of the process by which Lisp expressions are evaluated. One advantage of expressing the evaluator as a program is that we can run the program. This gives us, running within Lisp, a working model of how Lisp itself evaluates expressions. This can serve as a framework for experimenting with evaluation rules, as we shall do later in this chapter.

Our evaluator program reduces expressions ultimately to the application of:tp-ref:{href="!sicp-index-b1aaaa7519ff54c4" silent id="index-occ-2397" data-index-range="start"} primitive procedures. Therefore, all that we need to run the evaluator is to create a mechanism that calls on the underlying Lisp system to model the application of primitive procedures.

There must be a binding for each primitive procedure name and operator, so that when `eval` evaluates the operator of an application of a primitive, it will find an object to pass to `apply`. We thus set up a:tp-ref:{href="!sicp-index-dea52f7955605c81" silent id="index-occ-2398"}:tp-ref:{href="!sicp-index-145efebb4e57ee10" silent id="index-occ-2399"} global environment that associates unique objects with the names of the primitive procedures that can appear in the expressions we will be evaluating.:tp-ref:{href="!sicp-index-262469d42d683951" silent id="index-occ-2400"} The global environment also includes bindings for the symbols:tp-ref:{href="!sicp-index-9ed340322c5cb069" silent id="index-occ-2401"} `true` and `false`, so that they can be used as constants in expressions to be evaluated.:tp-ref:{href="!sicp-index-bb5a803d892b18d0" silent id="index-occ-2402"}



:tp-ref:{href="!sicp-index-b0838c2c4a435ec9" silent id="index-occ-2403"}

```scheme
(define (setup-environment)
  (let ((initial-env
         (extend-environment (primitive-procedure-names)
                             (primitive-procedure-objects)
                             the-empty-environment)))
    (define-variable! 'true true initial-env)
    (define-variable! 'false false initial-env)
    initial-env))
```

```scheme
(define the-global-environment (setup-environment))
```

It does not matter how we represent the primitive procedure objects, so long as `apply` can identify and apply them by using the procedures `primitive-procedure?` and `apply-primitive-procedure`. We have chosen to represent a primitive procedure as a list beginning with the symbol `primitive` and containing a procedure in the underlying Lisp that implements that primitive.

```scheme
(define (primitive-procedure? proc)
  (tagged-list? proc 'primitive))

(define (primitive-implementation proc) (cadr proc))
```

`Setup-environment` will get the primitive names and implementation procedures from a list::tp-ref:{href="^4-16"}:tp-ref:{href="!sicp-index-e7895fa4fb4357a7" silent id="index-occ-2404"}:tp-ref:{href="!sicp-index-37a1ce80cb77628a" silent id="index-occ-2405"}

```scheme
(define primitive-procedures
  (list (list 'car car)
        (list 'cdr cdr)
        (list 'cons cons)
        (list 'null? null?)
        (list 'display display)
        (list 'read read)
        (list '+ +)
        (list '- -)
        (list '* *)
;;      more primitives
        ))

(define (primitive-procedure-names)
  (map car
       primitive-procedures))

(define (primitive-procedure-objects)
  (map (lambda (proc) (list 'primitive (cadr proc)))
       primitive-procedures))
```

To apply a primitive procedure, we simply apply the implementation procedure to the arguments, using the underlying Lisp system::tp-ref:{href="^4-17"}:tp-ref:{href="!sicp-index-ab5bc62c1181be1a" silent id="index-occ-2406"}



:tp-ref:{href="!sicp-index-cb5cb8e1787c9a20" silent id="index-occ-2407" data-index-range="end"}

```scheme
(define (apply-primitive-procedure proc args)
  (apply-in-underlying-scheme
   (primitive-implementation proc) args))
```

For convenience in running the metacircular evaluator, we provide a:tp-ref:{href="!sicp-index-1fe218cdf15de7e0" silent id="index-occ-2408"}:tp-ref:{href="!sicp-index-34cb497432169d70" silent id="index-occ-2409"} *driver loop* that models the read-eval-print loop of the underlying Lisp system. It prints a:tp-ref:{href="!sicp-index-e088af5cbafcb6bc" silent id="index-occ-2410"} *prompt*, reads an input expression, evaluates this expression in the global environment, and prints the result. We precede each printed result by an *output prompt* so as to distinguish the value of the expression from other output that may be printed.:tp-ref:{href="^4-18"}

```scheme
(define input-prompt ";;; M-Eval input:\n")
(define output-prompt ";;; M-Eval value:\n")

(define (driver-loop)
  (prompt-for-input input-prompt)
  (let ((input (read)))
    (if (null? input)
      'EVALUATOR-TERMINATED
      (let ((output (eval input the-global-environment)))
        (announce-output output-prompt)
        (user-print output)
        (driver-loop)))))

(define (prompt-for-input string)
  (newline) (display string))

(define (announce-output string)
  (newline) (display string))
```

The function:tp-ref:{href="!sicp-index-4db3429e071b731a" silent id="index-occ-2415"}:tp-ref:{href="!sicp-index-0b17505a9182510c" silent id="index-occ-2416"} `prompt` returns `null` when the user cancels the input. We use a special printing procedure `user-print`, to avoid printing the environment part of a compound procedure, which may be a very long list (or may even contain cycles).:tp-ref:{href="!sicp-index-db4aa2c236b7b2c1" silent id="index-occ-2417"}

```scheme
(define (user-print object)
  (if (compound-procedure? object)
      (display (list 'compound-procedure
                     (procedure-parameters object)
                     (procedure-body object)
                     '<-procedure-env->))
      (display object)))
```

Now all we need to do to run the evaluator is to initialize the global environment and start the driver loop. Here is a sample interaction:

```scheme
(define the-global-environment (setup-environment))
(driver-loop)
```

```scheme
;;; M-Eval input:
```

::: tp-scheme {mode="simple" id="example-093" title="Example 93" filename="example-093.scm" src="examples/example-093.scm" tracer query="(m-run '(define (append x y) (if (null? x) y (cons (car x) (append (cdr x) y)))))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; M-Eval value:
ok
```

</details>

```scheme
;;; M-Eval input:
```

::: tp-scheme {mode="simple" id="example-094" title="Example 94" filename="example-094.scm" src="examples/example-094.scm" tracer query="(m-run '(append '(a b c) '(d e f)))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; M-Eval value:
(a b c d e f)
```

</details>


:strong:` `{id="sicp-exercise-4-15" data-sicp-exercise data-numbering="exercise"} Eva Lu Ator and Louis Reasoner are each experimenting with the metacircular evaluator. Eva types in the definition of `map`, and runs some test programs that use it. They work fine. Louis, in contrast, has installed the system version of `map` as a primitive for the metacircular evaluator. When he tries it, things go terribly wrong. Explain why Louis's `map` fails even though Eva's works.
:tp-ref:{href="!sicp-index-4d8dece9f342abfa" silent id="index-occ-2418" data-index-range="end"}

::::: tp-note {ref="4-16" number="16" id="note-4-16"}
Any procedure defined in the underlying Lisp can be used as a primitive for the metacircular evaluator. The name of a primitive installed in the evaluator need not be the same as the name of its implementation in the underlying Lisp; the names are the same here because the metacircular evaluator implements Scheme itself. Thus, for example, we could put `(list 'first car)` or `(list 'square (lambda (x) (* x x)))` in the list of `primitive-procedures`.
:::::

::::: tp-note {ref="4-17" number="17" id="note-4-17"}
`Apply-in-underlying-scheme` is the `apply` procedure we have used in earlier chapters. The metacircular evaluator's `apply` procedure (section 4.1.1) models the working of this primitive. Having two different things called `apply` leads to a technical problem in running the metacircular evaluator, because defining the metacircular evaluator's `apply` will mask the definition of the primitive. One way around this is to rename the metacircular `apply` to avoid conflict with the name of the primitive procedure. We have assumed instead that we have saved a reference to the underlying `apply` by doing 

```scheme
(define apply-in-underlying-scheme apply)
```

 before defining the metacircular `apply`. This allows us to access the original version of `apply` under a different name.
:::::

::::: tp-note {ref="4-18" number="18" id="note-4-18"}
The primitive procedure:tp-ref:{href="!sicp-index-8a2d0b87e8c712cc" silent id="index-occ-2411"}:tp-ref:{href="!sicp-index-5120b96e76ae51fa" silent id="index-occ-2412"} `read` waits for input from the user, and returns the next complete expression that is typed. For example, if the user types `(+ 23 x)`, `read` returns a three-element list containing the symbol `+`, the number 23, and the symbol `x`.:tp-ref:{href="!sicp-index-5ece01592187503e" silent id="index-occ-2413"}:tp-ref:{href="!sicp-index-ea148e36eb881bd0" silent id="index-occ-2414"}  If the user types `'x`, `read` returns a two-element list containing the symbol `quote` and the symbol `x`.
:::::

### Data as Programs:tp-ref:{href="!sicp-index-4dac243e74ca6151" silent id="index-occ-2419" data-index-range="start"}:tp-ref:{href="!sicp-index-4b6fdd7bb5b7522a" silent id="index-occ-2420" data-index-range="start"} {#4.1.5-data-as-programs}



:::::::: figure {id="sicp-figure-4-2" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch4-Z-G-2.svg)

::::::: figcaption
The factorial program, viewed as an abstract machine.
:::::::
::::::::



In thinking about a Lisp program that evaluates Lisp expressions, an analogy might be helpful. One operational view of the meaning of a program is that a:tp-ref:{href="!sicp-index-1d7c93970e137909" silent id="index-occ-2421"} program is a description of an abstract (perhaps infinitely large) machine. For example, consider the familiar program to compute factorials:

```scheme
(define (factorial n)
   (if (= n 1)
       1
       (* (factorial (- n 1)) n)))
```

We may regard this program as the description of a:tp-ref:{href="!sicp-index-8f5aaa4d4a26c60d" silent id="index-occ-2422"} machine containing parts that decrement, multiply, and test for equality, together with a two-position switch and another factorial machine. (The factorial machine is infinite because it contains another factorial machine within it.) Figure 4.2 is a flow diagram for the factorial machine, showing how the parts are wired together.

In a similar way, we can regard the evaluator as a very special:tp-ref:{href="!sicp-index-f392bca27e44177a" silent id="index-occ-2423"} machine that takes as input a description of a machine. Given this input, the evaluator configures itself to emulate the machine described. For example, if we feed our evaluator the definition of `factorial`, as shown in figure 4.3, the evaluator will be able to compute factorials.



:::::::: figure {id="sicp-figure-4-3" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch4-Z-G-3.svg)

::::::: figcaption
The evaluator emulating a factorial machine.
:::::::
::::::::



From this perspective, our evaluator is seen to be a:tp-ref:{href="!sicp-index-1b69a9ad651a55c3" silent id="index-occ-2424"}:tp-ref:{href="!sicp-index-ebf0928f0c5ab8d3" silent id="index-occ-2425"} *universal machine*. It mimics other machines when these are described as Lisp programs.:tp-ref:{href="^4-19"} This is striking. Try to imagine an analogous evaluator for electrical circuits. This would be a circuit that takes as input a signal encoding the plans for some other circuit, such as a filter. Given this input, the circuit evaluator would then behave like a filter with the same description. Such a universal electrical circuit is almost unimaginably complex. It is remarkable that the program evaluator is a rather simple program.:tp-ref:{href="^4-20"}

Another striking aspect of the evaluator is that it acts as a bridge between the data objects that are manipulated by our programming language and the programming language itself. Imagine that the evaluator program (implemented in Lisp) is running, and that a user is typing expressions to the evaluator and observing the results. From the perspective of the user, an input expression such as `(* x x)` is an expression in the programming language, which the evaluator should execute. From the perspective of the evaluator, however, the expression is simply a list (in this case, a list of three symbols: `*`, `x`, and `x`) that is to be manipulated according to a well-defined set of rules.

That the user's programs are the evaluator's data need not be a source of confusion. In fact, it is sometimes convenient to ignore this distinction, and to give the user the ability to explicitly evaluate a data object as a Lisp expression, by making `eval` available for use in programs. Many Lisp dialects provide a:tp-ref:{href="!sicp-index-bfe306e7fd4aca50" silent id="index-occ-2435"}:tp-ref:{href="!sicp-index-ab7fcc1be3899a81" silent id="index-occ-2436"} primitive `eval` procedure that takes as arguments an expression and an environment and evaluates the expression relative to the environment.:tp-ref:{href="^4-21"} Thus,

```scheme
(eval '(* 5 5) user-initial-environment)
```

and

```scheme
(eval (cons '* (list 5 5)) user-initial-environment)
```

will both return 25.:tp-ref:{href="^4-22"}:tp-ref:{href="!sicp-index-4dac243e74ca6151" silent id="index-occ-2443" data-index-range="end"}:tp-ref:{href="!sicp-index-4b6fdd7bb5b7522a" silent id="index-occ-2444" data-index-range="end"}


:strong:` `{id="sicp-exercise-4-16" data-sicp-exercise data-numbering="exercise"} Given a one-argument procedure`p` and an object `a`, `p` is said to "halt" on `a` if evaluating the expression `(p a)` returns a value (as opposed to terminating with an error message or running forever).:tp-ref:{href="!sicp-index-1d179d02ff34e9cb" silent id="index-occ-2445"} Show that it is impossible to write a procedure`halts?` that correctly determines whether `p` halts on `a` for any procedure`p` and object `a`. Use the following reasoning: If you had such a procedure`halts?`, you could implement the following program:

```scheme
(define (run-forever) (run-forever))

(define (try p)
   (if (halts? p p)
      (run-forever)
      'halted))
```

Now consider evaluating the expression `(try try)` and show that any possible outcome (either halting or running forever) violates the intended behavior of `halts?`.:tp-ref:{href="^4-23"}
:tp-ref:{href="!sicp-index-4d18309d032debec" silent id="index-occ-2450" data-index-range="end"}

::::: tp-note {ref="4-19" number="19" id="note-4-19"}
The fact that the machines are described in Lisp is inessential. If we give our evaluator a Lisp program that behaves as an evaluator for some other language, say C, the Lisp evaluator will emulate the C evaluator, which in turn can emulate any machine described as a C program. Similarly, writing a Lisp evaluator in C produces a C program that can execute any Lisp program. The deep idea here is that any evaluator can emulate any other. Thus, the notion of "what can in principle be computed" (ignoring practicalities of time and memory required) is independent of the language or the computer, and instead reflects an underlying notion of:tp-ref:{href="!sicp-index-4f5a0539453c6c94" silent id="index-occ-2426"} *computability*. This was first demonstrated in a clear way by:tp-ref:{href="!sicp-index-5898cbcb16789a40" silent id="index-occ-2427"}  Alan M. Turing (1912–1954), whose 1936 paper laid the foundations for theoretical:tp-ref:{href="!sicp-index-41810f9932183807" silent id="index-occ-2428"}  computer science. In the paper, Turing presented a simple computational model—now known as a:tp-ref:{href="!sicp-index-140f7530dd38d2f4" silent id="index-occ-2429"} *Turing machine*—and argued that any "effective process" can be formulated as a program for such a machine. (This argument is known as the:tp-ref:{href="!sicp-index-9186c77216734820" silent id="index-occ-2430"} *Church–Turing thesis*.) Turing then implemented a universal machine, i.e., a Turing machine that behaves as an evaluator for Turing-machine programs. He used this framework to demonstrate that there are well-posed problems that cannot be computed by Turing machines (see exercise 4.16), and so by implication cannot be formulated as "effective processes." Turing went on to make fundamental contributions to practical computer science as well. For example, he invented the idea of:tp-ref:{href="!sicp-index-fcf4c7043208a00e" silent id="index-occ-2431"}  structuring programs using general-purpose subroutines. See:tp-ref:{href="!sicp-index-ef737ba71f543137" silent id="index-occ-2432"} :tp-ref:{href="@HOD83" label="Hodges 1983"} for a biography of Turing.
:::::

::::: tp-note {ref="4-20" number="20" id="note-4-20"}
Some people find it counterintuitive that an evaluator, which is implemented by a relatively simple procedure, can emulate programs that are more complex than the evaluator itself. The existence of a universal evaluator machine is a deep and wonderful property of computation.:tp-ref:{href="!sicp-index-9956365522430949" silent id="index-occ-2433"} *Recursion theory*, a branch of mathematical logic, is concerned with logical limits of computation.:tp-ref:{href="!sicp-index-1c051c69e0dbf818" silent id="index-occ-2434"}  Douglas Hofstadter's beautiful book *Gödel, Escher, Bach* (:tp-ref:{href="@SICP-BIB-53" label="1979"}) explores some of these ideas.
:::::

::::: tp-note {ref="4-21" number="21" id="note-4-21"}
Warning::tp-ref:{href="!sicp-index-a65af24988a9bb87" silent id="index-occ-2437"}  This `eval` primitive is not identical to the `eval` procedure we implemented in section 4.1.1, because it uses *actual* Scheme environments rather than the sample environment structures we built in section 4.1.3. These actual environments cannot be manipulated by the user as ordinary lists; they must be accessed via `eval` or other special operations. Similarly, the:tp-ref:{href="!sicp-index-80a318d7296bdd64" silent id="index-occ-2438"} `apply` primitive we saw earlier is not identical to the metacircular `apply`, because it uses actual Scheme procedures rather than the procedure objects we constructed in sections 4.1.3 and 4.1.4.
:::::

::::: tp-note {ref="4-22" number="22" id="note-4-22"}
The MIT:tp-ref:{href="!sicp-index-8ec0bf54059f1a9d" silent id="index-occ-2439"}:tp-ref:{href="!sicp-index-ed64f86ca9b3d8ca" silent id="index-occ-2440"}:tp-ref:{href="!sicp-index-a972dc629df61fc4" silent id="index-occ-2441"}:tp-ref:{href="!sicp-index-b4669a5e62cc526e" silent id="index-occ-2442"}  implementation of Scheme includes `eval`, as well as a symbol `user-initial-environment` that is bound to the initial environment in which the user's input expressions are evaluated.
:::::

::::: tp-note {ref="4-23" number="23" id="note-4-23"}
Although we stipulated that `halts?` is given a procedure object, notice that this reasoning still applies even if `halts?` can gain access to the procedure's text and its environment.:tp-ref:{href="!sicp-index-5898cbcb16789a40" silent id="index-occ-2446"}  This is Turing's celebrated:tp-ref:{href="!sicp-index-84aa1edd50416cee" silent id="index-occ-2447"} *Halting Theorem*, which gave the first clear example of a:tp-ref:{href="!sicp-index-5289a718fde4970d" silent id="index-occ-2448"}:tp-ref:{href="!sicp-index-4f5a0539453c6c94" silent id="index-occ-2449"} *noncomputable* problem, i.e., a well-posed task that cannot be carried out as a computational procedure.
:::::

### Internal Definitions:tp-ref:{href="!sicp-index-3ff8a7acf61a77f3" silent id="index-occ-2451" data-index-range="start"}:tp-ref:{href="!sicp-index-5a27e667ebf9c2f0" silent id="index-occ-2452" data-index-range="start"}:tp-ref:{href="!sicp-index-061014cc9648cdc1" silent id="index-occ-2453"} {#4.1.6-internal-definitions}

Our environment model of evaluation and our metacircular evaluator execute definitions in sequence, extending the environment frame one definition at a time. This is particularly convenient for interactive program development, in which the programmer needs to freely mix the application of procedures definition procedures. However, if we think carefully about the internal definitions used to implement block structure (introduced in section 1.1.8), we will find that name-by-name extension of the environment may not be the best way to define local variables.

Consider a procedure with internal definitions, such as

```scheme
(define (f x)
   (define (even? n)
      (if (= n 0)
          true
          (odd? (- n 1))))
   (define (odd? n)
      (if (= n 0)
          false
          (even? (- n 1))))
   $\langle$ rest of body of$\rangle$ f)
```

Our intention here is that the name `odd?` in the body of the procedure `even?` should refer to the procedure `odd?` that is defined after `even?`. The scope of the name `odd?` is the entire body of `f`, not just the portion of the body of `f` starting at the point where the `define` for `odd?` occurs. Indeed, when we consider that `odd?` is itself defined in terms of `even?`—so that `even?` and `odd?` are mutually recursive procedures—we see that the only satisfactory interpretation of the two `define`s is to regard them as if the names `even?` and `odd?` were being added to the environment simultaneously. More generally, in block structure, the scope of a local name is the entire procedure body in which the `define` is evaluated.

As it happens, our interpreter will evaluate calls to `f` correctly, but for an "accidental" reason: Since the definitions of the internal procedures come first, no calls to these procedures will be evaluated until all of them have been defined. Hence, `odd?` will have been defined by the time `even?` is executed. In fact, our sequential evaluation mechanism will give the same result as a mechanism that directly implements simultaneous definition for any procedure in which the:tp-ref:{href="!sicp-index-dc8e88d600e0e1f7" silent id="index-occ-2454"} internal definitions come first in a body and evaluation of the value expressions for the defined variables doesn't actually use any of the defined variables. (For an example of a procedure that doesn't obey these restrictions, so that sequential definition isn't equivalent to simultaneous definition, see exercise 4.20.):tp-ref:{href="^4-24"}

There is, however, a simple way to treat definitions so that internally defined names have truly simultaneous scope—just create all local variables that will be in the current environment before evaluating any of the value expressions. One way to do this is by a syntax transformation on `lambda` expressions. Before evaluating the body of a `lambda` expression, we:tp-ref:{href="!sicp-index-4f5e9b8ff1569c1e" silent id="index-occ-2455"}:tp-ref:{href="!sicp-index-f406408828e55c02" silent id="index-occ-2456"} "scan out" and eliminate all the internal definitions in the body. The internally defined variables will be created with a `let` and then set to their values by assignment. For example, the procedure

```scheme
(lambda vars
   (define u e1)
   (define v e2)
   e3)
```

would be transformed into

```scheme
(lambda vars
   (let ((u '*unassigned*)
         (v '*unassigned*))
      (set! u e1)
      (set! v e2)
      e3))
```

where `*unassigned*` is a special symbol that causes looking up a variable to signal an error if an attempt is made to use the value of the not-yet-assigned variable.

An alternative strategy for scanning out internal definitions is shown in exercise 4.19. Unlike the transformation shown above, this enforces the restriction that the defined variables' values can be evaluated without using any of the variables' values.:tp-ref:{href="^4-25"}:tp-ref:{href="!sicp-index-5a27e667ebf9c2f0" silent id="index-occ-2458" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-4-17" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-17.md"}
:::




:strong:` `{id="sicp-exercise-4-18" data-sicp-exercise data-numbering="exercise"} Draw diagrams of the environment in effect when evaluating the expression *e3* in the procedure in the text, comparing how this will be structured when definitions are interpreted sequentially with how it will be structured if definitions are scanned out as described. Why is there an extra frame in the transformed program? Explain why this difference in environment structure can never make a difference in the behavior of a correct program. Design a way to make the interpreter implement the "simultaneous" scope rule for internal definitions without constructing the extra frame.



:strong:` `{id="sicp-exercise-4-19" data-sicp-exercise data-numbering="exercise"} Consider an alternative strategy for scanning out definitions that translates the example in the text to

```scheme
(lambda vars
   (let ((u '*unassigned*)
         (v '*unassigned*))
      (let ((a e1)
            (b e2))
         (set! u a)
   (set! v b))
   e3))
```

Here `a` and `b` are meant to represent new variable names, created by the interpreter, that do not appear in the user's program. Consider the:tp-ref:{href="!sicp-index-72f7e406fff022d3" silent id="index-occ-2461"} `solve` procedure from section 3.5.4:

```scheme
(define (solve f y0 dt)
(define y (integral (delay dy) y0 dt))
(define dy (stream-map f y))
      y)
```

Will this procedure work if internal definitions are scanned out as shown in this exercise? What if they are scanned out as shown in the text? Explain.



:strong:` `{id="sicp-exercise-4-20" data-sicp-exercise data-numbering="exercise"} Ben Bitdiddle, Alyssa P. Hacker, and Eva Lu Ator are arguing about the desired result of evaluating the expression

```scheme
(let ((a 1))
   (define (f x)
      (define b (+ a x))
      (define a 5)
      (+ a b))
   (f 10))
```

Ben asserts that the result should be obtained using the sequential rule for `define`: `b` is defined to be 11, then `a` is defined to be 5, so the result is 16. Alyssa objects that mutual recursion requires the simultaneous scope rule for internal procedure definitions, and that it is unreasonable to treat procedure names differently from other names. Thus, she argues for the mechanism implemented in exercise 4.17. This would lead to `a` being unassigned at the time that the value for `b` is to be computed. Hence, in Alyssa's view the procedure should produce an error. Eva has a third opinion. She says that if the definitions of `a` and `b` are truly meant to be simultaneous, then the value 5 for `a` should be used in evaluating `b`. Hence, in Eva's view `a` should be 5, `b` should be 15, and the result should be 20. Which (if any) of these viewpoints do you support? Can you devise a way to implement internal definitions so that they behave as Eva prefers?:tp-ref:{href="^4-26"}


::: tp-scheme-playground-question {id="sicp-exercise-4-21" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-21.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-4-22" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-22.md"}
:::

:tp-ref:{href="!sicp-index-3ff8a7acf61a77f3" silent id="index-occ-2470" data-index-range="end"}:tp-ref:{href="!sicp-index-1acba62d142b6231" silent id="index-occ-2471" data-index-range="end"}:tp-ref:{href="!sicp-index-4cbac78e8d7fb94c" silent id="index-occ-2472" data-index-range="end"}

::::: tp-note {ref="4-24" number="24" id="note-4-24"}
Wanting programs to not depend on this evaluation mechanism is the reason for the "management is not responsible" remark in footnote 29 of chapter 1. By insisting that internal definitions come first and do not use each other while the definitions are being evaluated, the IEEE standard for Scheme leaves implementors some choice in the mechanism used to evaluate these definitions. The choice of one evaluation rule rather than another here may seem like a small issue, affecting only the interpretation of "badly formed" programs. However, we will see in section 5.5.6 that moving to a model of simultaneous scoping for internal definitions avoids some nasty difficulties that would otherwise arise in implementing a compiler.
:::::

::::: tp-note {ref="4-25" number="25" id="note-4-25"}
The IEEE standard for Scheme allows for different implementation strategies by specifying that it is up to the programmer to obey this restriction, not up to the implementation to enforce it. Some Scheme implementations, including:tp-ref:{href="!sicp-index-7bf6dbed4b9987ad" silent id="index-occ-2457"}  MIT Scheme, use the transformation shown above. Thus, some programs that don't obey this restriction will in fact run in such implementations.
:::::

::::: tp-note {ref="4-26" number="26" id="note-4-26"}
The MIT implementors of Scheme support Alyssa on the following grounds: Eva is in principle correct—the definitions should be regarded as simultaneous. But it seems difficult to implement a general, efficient mechanism that does what Eva requires. In the absence of such a mechanism, it is better to generate an error in the difficult cases of simultaneous definitions (Alyssa's notion) than to produce an incorrect answer (as Ben would have it).
:::::

::::: tp-note {ref="4-27" number="27" id="note-4-27"}
This example illustrates a programming trick for formulating recursive procedures without using `define`. The most general trick of this sort is the:tp-ref:{href="!sicp-index-360a35fc7b3a9096" silent id="index-occ-2467"} :latexmath:`Y`*operator*, which can be used to give a "pure :latexmath:`\lambda`-calculus" implementation of recursion. (See:tp-ref:{href="!sicp-index-37c937bec4900c67" silent id="index-occ-2468"}:tp-ref:{href="!sicp-index-14ce0b1ad9289a3b" silent id="index-occ-2469"} :tp-ref:{href="@STO77" label="Stoy 1977"} for details on the lambda calculus, and :tp-ref:{href="@GAB88" label="Gabriel 1988"} for an exposition of the :latexmath:`Y` operator in Scheme.)
:::::

### Separating Syntactic Analysis from Execution:tp-ref:{href="!sicp-index-1eedd22fe88e7e51" silent id="index-occ-2473" data-index-range="start"}:tp-ref:{href="!sicp-index-de0ae734b15b18c1" silent id="index-occ-2474" data-index-range="start"}:tp-ref:{href="!sicp-index-53b730ec918c78c7" silent id="index-occ-2475" data-index-range="start"} {#4.1.7-separating-syntactic-analysis-from-execution}

The evaluator implemented above is simple, but it is very:tp-ref:{href="!sicp-index-accbde534c5b19f5" silent id="index-occ-2476"}:tp-ref:{href="!sicp-index-b210d513d52f1a46" silent id="index-occ-2477"} inefficient, because the syntactic analysis of expressions is interleaved with their execution. Thus if a program is executed many times, its syntax is analyzed many times. Consider, for example, evaluating `(factorial 4)` using the following definition of `factorial`:

```scheme
(define (factorial n)
  (if (= n 1)
      1
      (* (factorial (- n 1)) n)))
```

Each time `factorial` is called, the evaluator must determine that the body is an `if` expression and extract the predicate. Only then can it evaluate the predicate and dispatch on its value. Each time it evaluates the expression `(* (factorial (- n 1)) n)`, or the subexpressions `(factorial (- n 1))` and `(- n 1)`, the evaluator must perform the case analysis in `eval` to determine that the expression is an application, and must extract its operator and operands. This analysis is expensive. Performing it repeatedly is wasteful.

We can transform the evaluator to be significantly more efficient by arranging things so that syntactic analysis is performed only once.:tp-ref:{href="^4-28"} We split `eval`, which takes an expression and an environment, into two parts. The procedure`analyze` takes only the expression. It performs the syntactic analysis and returns a new procedure, the:tp-ref:{href="!sicp-index-b46e4c758970858d" silent id="index-occ-2482"} *execution procedure*, that encapsulates the work to be done in executing the analyzed expression. The execution procedure takes an environment as its argument and completes the evaluation. This saves work because `analyze` will be called only once on an expression, while the execution procedure may be called many times.

With the separation into analysis and execution, `eval` now becomes:tp-ref:{href="!sicp-index-d9a416c0a19913b1" silent id="index-occ-2483"}

```scheme
(define (eval exp env)
  ((analyze exp) env))
```

The result of calling `analyze` is the execution procedure to be applied to the environment. The `analyze`procedure is the same case analysis as performed by the original `eval` of section 4.1.1, except that the procedures to which we dispatch perform only analysis, not full evaluation::tp-ref:{href="!sicp-index-3b330e9978995fbb" silent id="index-occ-2484"}



:tp-ref:{href="!sicp-index-30cfa6dd5da45c99" silent id="index-occ-2485" data-index-range="start"}

```scheme
(define (analyze exp)
      (cond ((self-evaluating? exp) 
            (analyze-self-evaluating exp))
            ((quoted? exp) (analyze-quoted exp))
            ((variable? exp) (analyze-variable exp))
            ((assignment? exp) (analyze-assignment exp))
            ((definition? exp) (analyze-definition exp))
            ((if? exp) (analyze-if exp))
            ((lambda? exp) (analyze-lambda exp))
            ((begin? exp) (analyze-sequence (begin-actions exp)))
            ((cond? exp) (analyze (cond->if exp)))
            ((application? exp) (analyze-application exp))
            (else
            (error "Unknown expression type - - ANALYZE" exp))))
```

Here is the simplest syntactic analysis procedure, which handles self-evaluating expressions. It returns an execution procedure that ignores its environment argument and just returns the expression:

```scheme
(define (analyze-self-evaluating exp)
  (lambda (env) exp))
```

For a quoted expression, we can gain a little efficiency by extracting the text of the quotation only once, in the analysis phase, rather than in the execution phase.

```scheme
(define (analyze-quoted exp)
  (let ((qval (text-of-quotation exp)))
    (lambda (env) qval)))
```

Looking up a variable value must still be done in the execution phase, since this depends upon knowing the environment.:tp-ref:{href="^4-29"}

```scheme
(define (analyze-variable exp)
  (lambda (env) (lookup-variable-value exp env)))
```

`Analyze-assignment` must defer actually setting the variable until the execution, when the environment has been supplied. However, the fact that the `assignment-value` expression can be analyzed (recursively) during analysis is a major gain in efficiency, because the `assignment-value` expression will now be analyzed only once. The same holds true for definitions.

```scheme
(define (analyze-assignment exp)
  (let ((var (assignment-variable exp))
        (vproc (analyze (assignment-value exp))))
    (lambda (env)
      (set-variable-value! var (vproc env) env)
      'ok)))

(define (analyze-definition exp)
  (let ((var (definition-variable exp))
        (vproc (analyze (definition-value exp))))
    (lambda (env)
      (define-variable! var (vproc env) env)
      'ok)))
```

For `if` expressions, we extract and analyze the predicate, consequent, and alternative at analysis time.

```scheme
(define (analyze-if exp)
  (let ((pproc (analyze (if-predicate exp)))
        (cproc (analyze (if-consequent exp)))
        (aproc (analyze (if-alternative exp))))
    (lambda (env)
      (if (true? (pproc env))
          (cproc env)
          (aproc env)))))
```

Analyzing a `lambda` expression also achieves a major gain in efficiency: We analyze the `lambda` body only once, even though procedures resulting from evaluation of the `lambda` may be applied many times.

```scheme
(define (analyze-lambda exp)
  (let ((vars (lambda-parameters exp))
        (bproc (analyze-sequence (lambda-body exp))))
  (lambda (env) (make-procedure vars bproc env))))
```

Analysis of a sequence of expressions (as in a `begin` or the body of a `lambda` expression) is more involved.:tp-ref:{href="^4-30"} Each expression in the sequence is analyzed, yielding an execution procedure. These execution procedures are combined to produce an execution procedure that takes an environment as argument and sequentially calls each individual execution procedure with the environment as argument.

```scheme
(define (analyze-sequence exps)
  (define (sequentially proc1 proc2)
    (lambda (env) (proc1 env) (proc2 env)))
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

To analyze an application, we analyze the operator and operands and construct an execution procedure that calls the operator execution function (to obtain the actual procedure to be applied) and the operand execution procedures (to obtain the actual arguments). We then pass these to `execute-application`, which is the analog of `apply` in section 4.1.1. `Execute-application` differs from `apply` in that the procedure body for a compound procedure has already been analyzed, so there is no need to do further analysis. Instead, we just call the execution procedure for the body on the extended environment.:tp-ref:{href="!sicp-index-85f41c371c9e29e3" silent id="index-occ-2486"}

```scheme
(define (analyze-application exp)
  (let ((fproc (analyze (operator exp)))
        (aprocs (map analyze (operands exp))))
    (lambda (env)
      (execute-application (fproc env)
                           (map (lambda (aproc) (aproc env))
                                aprocs)))))

(define (execute-application proc args)
  (cond ((primitive-procedure? proc)
         (apply-primitive-procedure proc args))
        ((compound-procedure? proc)
         ((procedure-body proc)
          (extend-environment (procedure-parameters proc)
                              args
                              (procedure-environment proc))))
        (else
         (error
          "Unknown procedure type - - EXECUTE-APPLICATION"
          proc))))
```

Our new evaluator uses the same data structures, syntax procedures, and run-time support procedures as in sections 4.1.2,  4.1.3, and 4.1.4.:tp-ref:{href="!sicp-index-30cfa6dd5da45c99" silent id="index-occ-2487" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-4-23" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-23.md"}
:::




:strong:` `{id="sicp-exercise-4-24" data-sicp-exercise data-numbering="exercise"} Alyssa P. Hacker doesn't understand why:tp-ref:{href="!sicp-index-30cfa6dd5da45c99" silent id="index-occ-2489"} `analyze-sequence` needs to be so complicated. All the other analysis procedures are straightforward transformations of the corresponding evaluation procedures (or `eval` clauses) in section 4.1.1. She expected `analyze-sequence` to look like this:

```scheme
(define (analyze-sequence exps)
  (define (execute-sequence procs env)
      (cond ((null? (cdr procs)) ((car procs) env))
            (else ((car procs) env)
                  (execute-sequence (cdr procs) env))))
  (let ((procs (map analyze exps)))
    (if (null? procs)
        (error "Empty sequence - - ANALYZE"))
        (lambda (env) (execute-sequence procs env))))
```

Eva Lu Ator explains to Alyssa that the version in the text does more of the work of evaluating a sequence at analysis time. Alyssa's sequence-execution procedure, rather than having the calls to the individual execution procedures built in, loops through the procedures in order to call them: In effect, although the individual expressions in the sequence have been analyzed, the sequence itself has not been.

Compare the two versions of `analyze-sequence`. For example, consider the common case (typical of procedure bodies) where the sequence has just one expression. What work will the execution procedure produced by Alyssa's program do? What about the execution procedure produced by the program in the text above? How do the two versions compare for a sequence with two expressions?


::: tp-scheme-playground-question {id="sicp-exercise-4-25" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-4-25.md"}
:::

:tp-ref:{href="!sicp-index-1eedd22fe88e7e51" silent id="index-occ-2490" data-index-range="end"}:tp-ref:{href="!sicp-index-de0ae734b15b18c1" silent id="index-occ-2491" data-index-range="end"}:tp-ref:{href="!sicp-index-53b730ec918c78c7" silent id="index-occ-2492" data-index-range="end"}

::::: tp-note {ref="4-28" number="28" id="note-4-28"}
This technique is an integral part of the compilation process, which we shall discuss in chapter 5. Jonathan Rees wrote a Scheme interpreter like this in about 1982 for the T project:tp-ref:{href="!sicp-index-69aa4d1fd1d618b8" silent id="index-occ-2478"}:tp-ref:{href="!sicp-index-25a258e2259b4273" silent id="index-occ-2479"}  (:tp-ref:{href="@REE82" label="Rees and Adams 1982"}).:tp-ref:{href="!sicp-index-38449f50ad45706a" silent id="index-occ-2480"}  Marc :tp-ref:{href="@FEE86" label="Feeley 1986"} (see also:tp-ref:{href="!sicp-index-d76009dec94f5e9f" silent id="index-occ-2481"} :tp-ref:{href="@FEE87" label="Feeley and Lapalme 1987"}) independently invented this technique in his master's thesis.
:::::

::::: tp-note {ref="4-29" number="29" id="note-4-29"}
There is, however, an important part of the  variable search  that *can* be done as part of the syntactic analysis. As we will show in section 5.5.6, one can determine the position in the environment structure where the value of the variable will be found, thus obviating the need to scan the environment for the entry that matches the variable.
:::::

::::: tp-note {ref="4-30" number="30" id="note-4-30"}
See exercise 4.24 for some insight into the processing of sequences.
:::::



::: tp-index {ref="sicp-index-4d18309d032debec" title="metacircular evaluator for JavaScript" sort-key="metacircular evaluator for JavaScript"}
:::

::: tp-index {ref="sicp-index-73f9e01b1595c1e7" title="metacircular evaluator" sort-key="metacircular evaluator"}
:::

::: tp-index {ref="sicp-index-88767ba6756ef682" title="metacircular" sort-key="metacircular" parent="sicp-index-2b2f7345c598c4b9"}
:::

::: tp-index {ref="sicp-index-2b2f7345c598c4b9" title="evaluator" sort-key="evaluator" see-also='[{"ref":"sicp-index-9111d820b0d345b5","label":"interpreter"}]'}
:::

::: tp-index {ref="sicp-index-281623d28e66ef37" title="metacircular evaluator and" sort-key="metacircular evaluator and" parent="sicp-index-c247a98a15b673fc"}
:::

::: tp-index {ref="sicp-index-c247a98a15b673fc" title="environment model of evaluation" sort-key="environment model of evaluation"}
:::

::: tp-index {ref="sicp-index-a48585aa5b8d83e0" title="environment model of evaluation in" sort-key="environment model of evaluation in" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-982ca3d94ffe9b17" title="eval–apply cycle" sort-key="eval" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-4f632ec11ccfb91c" title="metacircular evaluator for Scheme" sort-key="metacircular evaluator for Scheme"}
:::

::: tp-index {ref="sicp-index-94e7e7e5bba38728" title="job of" sort-key="job of" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-575cfc9cf0cc25b9" title="data abstraction in" sort-key="data abstraction in" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-61c43a7dcc01f6bf" title="eval and apply" sort-key="eval" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-1324b71c0d60f46f" title="evaluate and apply" sort-key="evaluate" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-4574413282b28695" title="component representation" sort-key="component representation" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-d4d2bd55b6292449" title="data abstraction in" sort-key="data abstraction in" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-70716689fc6acd5e" title="in metacircular evaluator" sort-key="in metacircular evaluator" parent="sicp-index-8d0ffe13077dd2d8"}
:::

::: tp-index {ref="sicp-index-8d0ffe13077dd2d8" title="abstract syntax" sort-key="abstract syntax"}
:::

::: tp-index {ref="sicp-index-e8508c12cf0d1a40" title="self-evaluating" sort-key="self evaluating" parent="sicp-index-557a1a72e73767f6"}
:::

::: tp-index {ref="sicp-index-557a1a72e73767f6" title="expression" sort-key="expression" see-also='[{"ref":"sicp-index-887c5f6149441de8","label":"compound expression"},{"ref":"sicp-index-06ff093518314c5f","label":"primitive expression"}]'}
:::

::: tp-index {ref="sicp-index-2d966ce391b605b8" title="self-evaluating expression" sort-key="self evaluating expression"}
:::

::: tp-index {ref="sicp-index-8e84fe54b46f34e3" title="evaluate (metacircular)" sort-key="evaluate"}
:::

::: tp-index {ref="sicp-index-23ff10d32de705fd" title="case analysis vs." sort-key="case analysis vs." parent="sicp-index-9f456fff09104e1e"}
:::

::: tp-index {ref="sicp-index-9f456fff09104e1e" title="data-directed programming" sort-key="data directed programming"}
:::

::: tp-index {ref="sicp-index-a40cb053ad27433a" title="data-directed programming vs." sort-key="data directed programming vs." parent="sicp-index-95f91740759dc728"}
:::

::: tp-index {ref="sicp-index-95f91740759dc728" title="case analysis" sort-key="case analysis" see-also='[{"ref":"sicp-index-2eec40d75f15dab3","label":"conditional expression"}]'}
:::

::: tp-index {ref="sicp-index-759c5a6052281dce" title="representing names in metacircular evaluator" sort-key="in representing" parent="sicp-index-c46a7ab6da73fc5b"}
:::

::: tp-index {ref="sicp-index-c46a7ab6da73fc5b" title="symbol(s)" sort-key="symbol(s)"}
:::

::: tp-index {ref="sicp-index-ab5bc62c1181be1a" title="apply_primitive_function" sort-key="apply primitive function"}
:::

::: tp-index {ref="sicp-index-c87e8416e0fe2735" title="apply (metacircular)" sort-key="apply"}
:::

::: tp-index {ref="sicp-index-355639008ab54ccd" title="higher-order procedures in" sort-key="higher order procedures in" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-e8fedcec26ad4c10" title="in metacircular evaluator" sort-key="in metacircular evaluator" parent="sicp-index-fd19fdd469d78def"}
:::

::: tp-index {ref="sicp-index-fd19fdd469d78def" title="higher-order procedures" sort-key="higher order procedures"}
:::

::: tp-index {ref="sicp-index-622bd3c112c7df7e" title="list_of_values" sort-key="list of values"}
:::

::: tp-index {ref="sicp-index-9887cba43cdf0b26" title="eval_conditional (metacircular)" sort-key="eval conditional"}
:::

::: tp-index {ref="sicp-index-14031c2b746e2d48" title="is_truthy" sort-key="is truthy"}
:::

::: tp-index {ref="sicp-index-6634e3ed49885c97" title="truthiness" sort-key="truthiness"}
:::

::: tp-index {ref="sicp-index-8f00709ef7163378" title="implemented language vs. implementation language" sort-key="implemented language vs. implementation language" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-d0e881e74b673e23" title="consciousness, expansion of" sort-key="consciousness, expansion of"}
:::

::: tp-index {ref="sicp-index-c8e040fecc7a84ce" title="eval_assignment" sort-key="eval assignment"}
:::

::: tp-index {ref="sicp-index-ef2051db7ca5fc87" title="in metacircular evaluator" sort-key="metacircular" parent="sicp-index-0259c3451d6b408c"}
:::

::: tp-index {ref="sicp-index-0259c3451d6b408c" title="order of evaluation" sort-key="order of evaluation"}
:::

::: tp-index {ref="sicp-index-2a2c10d53e44c907" title="order of operand evaluation" sort-key="order of operand evaluation" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-54b303b099239643" title="syntax of evaluated language" sort-key="syntax of evaluated language" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-cab9f4271302386c" title="parsing JavaScript" sort-key="parsing JavaScript"}
:::

::: tp-index {ref="sicp-index-361e62d4bf53daf1" title="symbolic differentiation and" sort-key="symbolic differentiation and" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-4a40eeae7f71e681" title="data abstraction" sort-key="data abstraction" see-also='[{"ref":"sicp-index-73f9e01b1595c1e7","label":"metacircular evaluator"}]'}
:::

::: tp-index {ref="sicp-index-82cd9b0b0bbae46e" title="define" sort-key="define" parent="sicp-index-5f7a6a5865e59bdd"}
:::

::: tp-index {ref="sicp-index-5f7a6a5865e59bdd" title="syntactic sugar" sort-key="syntactic sugar"}
:::

::: tp-index {ref="sicp-index-b2f31311547c6022" title="syntactic sugar" sort-key="syntactic sugar" parent="sicp-index-0e5940838735f865"}
:::

::: tp-index {ref="sicp-index-0e5940838735f865" title="define" sort-key="define"}
:::

::: tp-index {ref="sicp-index-22b266dc82063f40" title="make-lambda" sort-key="make-lambda"}
:::

::: tp-index {ref="sicp-index-91972c68dfcf538d" title="make-if" sort-key="make-if"}
:::

::: tp-index {ref="sicp-index-d5a510878a752b91" title="derived expressions" sort-key="derived expressions" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-f1d46f4d7c198b87" title="special forms as derived expressions" sort-key="special forms as derived expressions" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-9a6366f886192850" title="derived expressions in evaluator" sort-key="derived expressions in evaluator"}
:::

::: tp-index {ref="sicp-index-7a1d4f635c165972" title="as derived expression in evaluator" sort-key="derived" parent="sicp-index-12cea9739e8e67c1"}
:::

::: tp-index {ref="sicp-index-12cea9739e8e67c1" title="special form" sort-key="special form"}
:::

::: tp-index {ref="sicp-index-91c4089f425aac9a" title="macro" sort-key="macro"}
:::

::: tp-index {ref="sicp-index-12351b11eb4da25b" title="Kohlbecker, Eugene Edmund, Jr." sort-key="Kohlbecker, Eugene Edmund, Jr."}
:::

::: tp-index {ref="sicp-index-773ffda27e228e46" title="Clinger, William" sort-key="Clinger, William"}
:::

::: tp-index {ref="sicp-index-69aa4d1fd1d618b8" title="Rees, Jonathan A." sort-key="Rees, Jonathan A."}
:::

::: tp-index {ref="sicp-index-01a78a63864d8220" title="Hanson, Christopher P." sort-key="Hanson, Christopher P."}
:::

::: tp-index {ref="sicp-index-479f56ee42e9bf76" title="expression representation" sort-key="expression representation" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-43aa93be5e933bf6" title="syntax of evaluated language" sort-key="syntax of evaluated language" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-aa915efb4da4f6db" title="combinations (procedure applications)" sort-key="combinations (procedure applications)" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-40adf04156c27018" title="in metacircular evaluator" sort-key="in metacircular evaluator" parent="sicp-index-9f456fff09104e1e"}
:::

::: tp-index {ref="sicp-index-7b6f84084fab3a62" title="data-directed eval" sort-key="data directed eval" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-c73d463e39462dd9" title="data-directed" sort-key="data directed" parent="sicp-index-ec7032760316b0d0"}
:::

::: tp-index {ref="sicp-index-ec7032760316b0d0" title="eval (metacircular)" sort-key="eval"}
:::

::: tp-index {ref="sicp-index-c9496dd9d0ff1f44" title="special forms (additional)" sort-key="special forms (additional)" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-3a39299511429e1a" title="with no subexpressions" sort-key="with no subexpressions" parent="sicp-index-4dac3a0298c9ecaf"}
:::

::: tp-index {ref="sicp-index-4dac3a0298c9ecaf" title="and" sort-key="and"}
:::

::: tp-index {ref="sicp-index-6ed313f2f9608b80" title="with no subexpressions" sort-key="with no subexpressions" parent="sicp-index-3b3c995787e91a59"}
:::

::: tp-index {ref="sicp-index-3b3c995787e91a59" title="or" sort-key="or"}
:::

::: tp-index {ref="sicp-index-84298d479db46250" title="additional clause syntax" sort-key="additional clause syntax" parent="sicp-index-dacf877f24ae8282"}
:::

::: tp-index {ref="sicp-index-dacf877f24ae8282" title="cond" sort-key="cond"}
:::

::: tp-index {ref="sicp-index-14dc90c013a3bfa8" title="additional syntax" sort-key="additional syntax" parent="sicp-index-75af683629e68495"}
:::

::: tp-index {ref="sicp-index-75af683629e68495" title="clause, of acond" sort-key="clause, of acond"}
:::

::: tp-index {ref="sicp-index-d027a3a0652d7af1" title="let*" sort-key="let*"}
:::

::: tp-index {ref="sicp-index-037ce91532d35f46" title="let*" sort-key="let*" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-47051f00fd7aa158" title="special forms (those marked ns are not in the IEEE Scheme standard)" sort-key="special forms (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-cc7a0cddd5090511" title="named" sort-key="named" parent="sicp-index-c7090a5213767b71"}
:::

::: tp-index {ref="sicp-index-c7090a5213767b71" title="let" sort-key="let"}
:::

::: tp-index {ref="sicp-index-2e0120d7aac69ec1" title="named let (special form)" sort-key="named let (special form)"}
:::

::: tp-index {ref="sicp-index-2154807718101941" title="named let" sort-key="named let" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-f9b0a3c9a190464b" title="with named let" sort-key="with named let" parent="sicp-index-d1a9adb7f322dd07"}
:::

::: tp-index {ref="sicp-index-d1a9adb7f322dd07" title="fib" sort-key="fib"}
:::

::: tp-index {ref="sicp-index-51801ed1c74188fe" title="implementing in metacircular evaluator" sort-key="implementing in metacircular evaluator" parent="sicp-index-48b8a3dd61c58e39"}
:::

::: tp-index {ref="sicp-index-48b8a3dd61c58e39" title="looping constructs" sort-key="looping constructs" see-also='[{"ref":"while loop","label":"while loop"}]'}
:::

::: tp-index {ref="sicp-index-9b100e5886434ec4" title="representation of true and false" sort-key="representation of true and false" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-19ab6bae85bea7ca" title="is_falsy" sort-key="is falsy"}
:::

::: tp-index {ref="sicp-index-ab91d0c7f4dfcbbc" title="representation of procedures" sort-key="representation of procedures" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-c6bebcdba49679d4" title="is_primitive_function" sort-key="is primitive function"}
:::

::: tp-index {ref="sicp-index-dcd6d27461caf52f" title="make_function" sort-key="make function"}
:::

::: tp-index {ref="sicp-index-cf4d701ae5935438" title="is_compound_function" sort-key="is compound function"}
:::

::: tp-index {ref="sicp-index-fb93de441fb04c88" title="function_parameters" sort-key="function parameters"}
:::

::: tp-index {ref="sicp-index-f8a2596f366af8dc" title="function_body" sort-key="function body"}
:::

::: tp-index {ref="sicp-index-cbe359a4c1fd3128" title="function_environment" sort-key="function environment"}
:::

::: tp-index {ref="sicp-index-b627f00b585a1e14" title="environment operations" sort-key="environment operations" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-14591d691b7be58e" title="in environment operations" sort-key="in environment operations" parent="sicp-index-c46a7ab6da73fc5b"}
:::

::: tp-index {ref="sicp-index-e39e958a1685ccc1" title="lookup-variable-value" sort-key="lookup-variable-value"}
:::

::: tp-index {ref="sicp-index-495ddc8f95431a3f" title="extend-environment" sort-key="extend-environment"}
:::

::: tp-index {ref="sicp-index-c6f7679ae709e548" title="define-variable!" sort-key="define-variable!"}
:::

::: tp-index {ref="sicp-index-890d0b7a38beb3bb" title="set-variable-value!" sort-key="set-variable-value!"}
:::

::: tp-index {ref="sicp-index-49a16c03f7b522b2" title="representation of environments" sort-key="representation of environments" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-3318c101a7650fa5" title="enclosing_environment" sort-key="enclosing environment"}
:::

::: tp-index {ref="sicp-index-711481cd727efe9a" title="first_frame" sort-key="first frame"}
:::

::: tp-index {ref="sicp-index-4382384882ff4075" title="the_empty_environment" sort-key="the empty environment"}
:::

::: tp-index {ref="sicp-index-02cd27c76761a82a" title="make_frame" sort-key="make frame"}
:::

::: tp-index {ref="sicp-index-e37ecc4be711b406" title="frame_symbols" sort-key="frame symbols"}
:::

::: tp-index {ref="sicp-index-e931b2032eaca6f8" title="frame_values" sort-key="frame values"}
:::

::: tp-index {ref="sicp-index-2eae3cafbf22154b" title="extend_environment" sort-key="extend environment"}
:::

::: tp-index {ref="sicp-index-6baaa5f59b686444" title="lookup_symbol_value" sort-key="lookup symbol value"}
:::

::: tp-index {ref="sicp-index-9b99fbefb5f106a8" title="assign_symbol_value" sort-key="assign symbol value"}
:::

::: tp-index {ref="sicp-index-5435dad18f1daa44" title="deep binding" sort-key="deep binding"}
:::

::: tp-index {ref="sicp-index-ac6ec5f5aecfe848" title="deep" sort-key="deep" parent="sicp-index-6a91276ac650c224"}
:::

::: tp-index {ref="sicp-index-6a91276ac650c224" title="binding" sort-key="binding"}
:::

::: tp-index {ref="sicp-index-6fcff2818820fcc3" title="for scanned-out declarations" sort-key="for scanned out declarations" parent="sicp-index-6baaa5f59b686444"}
:::

::: tp-index {ref="sicp-index-4d8dece9f342abfa" title="running" sort-key="running" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-b1aaaa7519ff54c4" title="primitive procedures" sort-key="primitive procedures" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-dea52f7955605c81" title="global environment" sort-key="global environment" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-145efebb4e57ee10" title="in metacircular evaluator" sort-key="metacircular" parent="sicp-index-6db88f3ee39be624"}
:::

::: tp-index {ref="sicp-index-6db88f3ee39be624" title="global environment" sort-key="global environment"}
:::

::: tp-index {ref="sicp-index-262469d42d683951" title="in global environment" sort-key="in global environment" parent="sicp-index-c46a7ab6da73fc5b"}
:::

::: tp-index {ref="sicp-index-9ed340322c5cb069" title="true and false" sort-key="true and false" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-bb5a803d892b18d0" title="setup_environment" sort-key="setup environment"}
:::

::: tp-index {ref="sicp-index-b0838c2c4a435ec9" title="the_global_environment" sort-key="the global environment"}
:::

::: tp-index {ref="sicp-index-e7895fa4fb4357a7" title="primitive_function_symbols" sort-key="primitive function symbols"}
:::

::: tp-index {ref="sicp-index-37a1ce80cb77628a" title="primitive_function_objects" sort-key="primitive function objects"}
:::

::: tp-index {ref="sicp-index-cb5cb8e1787c9a20" title="primitive procedures" sort-key="primitive procedures" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-1fe218cdf15de7e0" title="driver loop" sort-key="driver loop" parent="sicp-index-4f632ec11ccfb91c"}
:::

::: tp-index {ref="sicp-index-34cb497432169d70" title="in metacircular evaluator" sort-key="metacircular" parent="sicp-index-c290f7d49c1903d6"}
:::

::: tp-index {ref="sicp-index-c290f7d49c1903d6" title="driver loop" sort-key="driver loop"}
:::

::: tp-index {ref="sicp-index-e088af5cbafcb6bc" title="prompts" sort-key="prompts"}
:::

::: tp-index {ref="sicp-index-8a2d0b87e8c712cc" title="read" sort-key="read"}
:::

::: tp-index {ref="sicp-index-5120b96e76ae51fa" title="read" sort-key="read" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-e889631f03229221" title="primitive procedures (those marked ns are not in the IEEE Scheme standard)" sort-key="primitive procedures (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-5ece01592187503e" title="read and" sort-key="read" parent="sicp-index-40780c83d021ff5d"}
:::

::: tp-index {ref="sicp-index-40780c83d021ff5d" title="' (single quote)" sort-key="'"}
:::

::: tp-index {ref="sicp-index-ea148e36eb881bd0" title="read and" sort-key="read" parent="sicp-index-5c34694efb134bae"}
:::

::: tp-index {ref="sicp-index-5c34694efb134bae" title="quote" sort-key="quote"}
:::

::: tp-index {ref="sicp-index-4db3429e071b731a" title="prompt (primitive function)" sort-key="prompt"}
:::

::: tp-index {ref="sicp-index-0b17505a9182510c" title="prompt (ns)" sort-key="prompt" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-db4aa2c236b7b2c1" title="user_print" sort-key="user print"}
:::

::: tp-index {ref="sicp-index-4dac243e74ca6151" title="as data" sort-key="data" parent="sicp-index-b0750ac040fba850"}
:::

::: tp-index {ref="sicp-index-b0750ac040fba850" title="program" sort-key="program"}
:::

::: tp-index {ref="sicp-index-4b6fdd7bb5b7522a" title="as program" sort-key="program" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-1d7c93970e137909" title="as abstract machine" sort-key="abstract" parent="sicp-index-b0750ac040fba850"}
:::

::: tp-index {ref="sicp-index-8f5aaa4d4a26c60d" title="as an abstract machine" sort-key="as an abstract machine" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-57b3d915dafe4c1d" title="factorial" sort-key="factorial" see-also='[{"ref":"sicp-index-57b3d915dafe4c1d","label":"factorial"}]'}
:::

::: tp-index {ref="sicp-index-f392bca27e44177a" title="as abstract machine" sort-key="abstract" parent="sicp-index-2b2f7345c598c4b9"}
:::

::: tp-index {ref="sicp-index-1b69a9ad651a55c3" title="as universal machine" sort-key="universal" parent="sicp-index-2b2f7345c598c4b9"}
:::

::: tp-index {ref="sicp-index-ebf0928f0c5ab8d3" title="universal machine" sort-key="universal machine"}
:::

::: tp-index {ref="sicp-index-4f5a0539453c6c94" title="computability" sort-key="computability"}
:::

::: tp-index {ref="sicp-index-5898cbcb16789a40" title="Turing, Alan M." sort-key="Turing, Alan M."}
:::

::: tp-index {ref="sicp-index-41810f9932183807" title="computer science" sort-key="computer science"}
:::

::: tp-index {ref="sicp-index-140f7530dd38d2f4" title="Turing machine" sort-key="Turing machine"}
:::

::: tp-index {ref="sicp-index-9186c77216734820" title="Church–Turing thesis" sort-key="Church–Turing thesis"}
:::

::: tp-index {ref="sicp-index-fcf4c7043208a00e" title="structured with subroutines" sort-key="structured with subroutines" parent="sicp-index-b0750ac040fba850"}
:::

::: tp-index {ref="sicp-index-ef737ba71f543137" title="Hodges, Andrew" sort-key="Hodges, Andrew"}
:::

::: tp-index {ref="sicp-index-9956365522430949" title="recursion theory" sort-key="recursion theory"}
:::

::: tp-index {ref="sicp-index-1c051c69e0dbf818" title="Hofstadter, Douglas R." sort-key="Hofstadter, Douglas R."}
:::

::: tp-index {ref="sicp-index-bfe306e7fd4aca50" title="eval" sort-key="eval"}
:::

::: tp-index {ref="sicp-index-ab7fcc1be3899a81" title="eval (ns)" sort-key="eval" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-a65af24988a9bb87" title="primitive eval vs." sort-key="primitive eval vs." parent="sicp-index-ec7032760316b0d0"}
:::

::: tp-index {ref="sicp-index-80a318d7296bdd64" title="primitive apply vs." sort-key="primitive apply vs." parent="sicp-index-c87e8416e0fe2735"}
:::

::: tp-index {ref="sicp-index-8ec0bf54059f1a9d" title="eval" sort-key="eval" parent="sicp-index-22307e4abf1b8ad1"}
:::

::: tp-index {ref="sicp-index-22307e4abf1b8ad1" title="MIT Scheme" sort-key="MIT Scheme"}
:::

::: tp-index {ref="sicp-index-ed64f86ca9b3d8ca" title="user-initial-environment" sort-key="user-initial-environment" parent="sicp-index-22307e4abf1b8ad1"}
:::

::: tp-index {ref="sicp-index-a972dc629df61fc4" title="MIT Scheme" sort-key="MIT Scheme" parent="sicp-index-bfe306e7fd4aca50"}
:::

::: tp-index {ref="sicp-index-b4669a5e62cc526e" title="user-initial-environment (MIT Scheme)" sort-key="user-initial-environment"}
:::

::: tp-index {ref="sicp-index-1d179d02ff34e9cb" title="halting problem" sort-key="halting problem"}
:::

::: tp-index {ref="sicp-index-84aa1edd50416cee" title="Halting Theorem" sort-key="Halting Theorem"}
:::

::: tp-index {ref="sicp-index-5289a718fde4970d" title="noncomputable" sort-key="noncomputable"}
:::

::: tp-index {ref="sicp-index-3ff8a7acf61a77f3" title="block structure" sort-key="block structure"}
:::

::: tp-index {ref="sicp-index-5a27e667ebf9c2f0" title="scope of name" sort-key="scope of name" parent="sicp-index-5127cc331aba67f7"}
:::

::: tp-index {ref="sicp-index-5127cc331aba67f7" title="internal definition" sort-key="internal definition"}
:::

::: tp-index {ref="sicp-index-061014cc9648cdc1" title="internal define" sort-key="internal define" parent="sicp-index-31740f0adac86a5f"}
:::

::: tp-index {ref="sicp-index-31740f0adac86a5f" title="scope of a variable" sort-key="scope of a variable"}
:::

::: tp-index {ref="sicp-index-dc8e88d600e0e1f7" title="restrictions on" sort-key="restrictions on" parent="sicp-index-5127cc331aba67f7"}
:::

::: tp-index {ref="sicp-index-4f5e9b8ff1569c1e" title="scanning out internal definitions" sort-key="scanning out internal definitions"}
:::

::: tp-index {ref="sicp-index-f406408828e55c02" title="scanning out" sort-key="scanning out" parent="sicp-index-5127cc331aba67f7"}
:::

::: tp-index {ref="sicp-index-7bf6dbed4b9987ad" title="internal definitions" sort-key="internal definitions" parent="sicp-index-22307e4abf1b8ad1"}
:::

::: tp-index {ref="sicp-index-1e559e7ad3c3cc99" title="for scanned-out definitions" sort-key="for scanned out definitions" parent="sicp-index-e39e958a1685ccc1"}
:::

::: tp-index {ref="sicp-index-916c85788607ea1c" title="scan-out-defines" sort-key="scan-out-defines"}
:::

::: tp-index {ref="sicp-index-72f7e406fff022d3" title="with scanned-out definitions" sort-key="scan" parent="sicp-index-6b83d63000a250df"}
:::

::: tp-index {ref="sicp-index-6b83d63000a250df" title="solve differential equation" sort-key="solve"}
:::

::: tp-index {ref="sicp-index-1bb814dfa48021cd" title="letrec" sort-key="letrec"}
:::

::: tp-index {ref="sicp-index-609a6f2ba5633550" title="letrec" sort-key="letrec" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-635b994ec2cc8d80" title="with letrec" sort-key="letrec" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-23f73bcc7d2ffb50" title="specifying without define" sort-key="specifying without define" parent="sicp-index-42fcc3fc45423ff4"}
:::

::: tp-index {ref="sicp-index-42fcc3fc45423ff4" title="recursive procedure" sort-key="recursive procedure"}
:::

::: tp-index {ref="sicp-index-617281abbedf35a6" title="without letrec or define" sort-key="letrec" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-360a35fc7b3a9096" title="Y operator" sort-key="Y"}
:::

::: tp-index {ref="sicp-index-37c937bec4900c67" title="Stoy, Joseph E." sort-key="Stoy, Joseph E."}
:::

::: tp-index {ref="sicp-index-14ce0b1ad9289a3b" title="Gabriel, Richard P." sort-key="Gabriel, Richard P."}
:::

::: tp-index {ref="sicp-index-1acba62d142b6231" title="scope of name" sort-key="scope of name" parent="sicp-index-31feb913010c8f59"}
:::

::: tp-index {ref="sicp-index-31feb913010c8f59" title="internal declaration" sort-key="internal declaration"}
:::

::: tp-index {ref="sicp-index-4cbac78e8d7fb94c" title="internal declaration" sort-key="internal declaration" parent="sicp-index-fa17e8987e51210c"}
:::

::: tp-index {ref="sicp-index-fa17e8987e51210c" title="scope of a name" sort-key="scope of a name" see-also='[{"ref":"sicp-index-0c32dde05b5b9540","label":"lexical scoping"}]'}
:::

::: tp-index {ref="sicp-index-1eedd22fe88e7e51" title="in metacircular evaluator" sort-key="in metacircular evaluator" parent="sicp-index-b6ebba08406eec87"}
:::

::: tp-index {ref="sicp-index-b6ebba08406eec87" title="syntactic analysis, separated from execution" sort-key="syntactic analysis, separated from execution"}
:::

::: tp-index {ref="sicp-index-de0ae734b15b18c1" title="analyzing evaluator" sort-key="analyzing evaluator"}
:::

::: tp-index {ref="sicp-index-53b730ec918c78c7" title="analyzing version" sort-key="analyzing version" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-accbde534c5b19f5" title="efficiency of" sort-key="efficiency of" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-b210d513d52f1a46" title="of evaluation" sort-key="evaluation" parent="sicp-index-2815eedcf11e2237"}
:::

::: tp-index {ref="sicp-index-2815eedcf11e2237" title="efficiency" sort-key="efficiency" see-also='[{"ref":"sicp-index-5cd78eed86fb1159","label":"order of growth"}]'}
:::

::: tp-index {ref="sicp-index-25a258e2259b4273" title="Adams, Norman I., IV" sort-key="Adams, Norman I., IV"}
:::

::: tp-index {ref="sicp-index-38449f50ad45706a" title="Feeley, Marc" sort-key="Feeley, Marc"}
:::

::: tp-index {ref="sicp-index-d76009dec94f5e9f" title="Lapalme, Guy" sort-key="Lapalme, Guy"}
:::

::: tp-index {ref="sicp-index-b46e4c758970858d" title="in analyzing evaluator" sort-key="in analyzing evaluator" parent="sicp-index-27f81ddf8a35d48d"}
:::

::: tp-index {ref="sicp-index-27f81ddf8a35d48d" title="execution procedure" sort-key="execution procedure"}
:::

::: tp-index {ref="sicp-index-d9a416c0a19913b1" title="analyzing version" sort-key="analyzing version" parent="sicp-index-8e84fe54b46f34e3"}
:::

::: tp-index {ref="sicp-index-3b330e9978995fbb" title="metacircular" sort-key="metacircular" parent="sicp-index-4d6ff9a770d7bded"}
:::

::: tp-index {ref="sicp-index-4d6ff9a770d7bded" title="analyze" sort-key="analyze"}
:::

::: tp-index {ref="sicp-index-30cfa6dd5da45c99" title="metacircular" sort-key="metacircular" parent="sicp-index-0dbaf2cd712d9873"}
:::

::: tp-index {ref="sicp-index-0dbaf2cd712d9873" title="analyze_..." sort-key="analyze ..."}
:::

::: tp-index {ref="sicp-index-85f41c371c9e29e3" title="metacircular" sort-key="metacircular" parent="sicp-index-5d9d8064fba37207"}
:::

::: tp-index {ref="sicp-index-5d9d8064fba37207" title="execute-application" sort-key="execute-application"}
:::

::: tp-index {ref="sicp-index-09b8f456fa9e22dd" title="let" sort-key="let" parent="sicp-index-de0ae734b15b18c1"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="KOH86" label="Kohlbecker 1986" id="bib-koh86"}
Kohlbecker, Eugene Edmund, Jr. 1986. Syntactic extensions in the programming language Lisp. Ph.D. thesis, Indiana University.
:::

::: tp-biblio {ref="CLI91" label="Clinger 1991" id="bib-cli91"}
Clinger, William, and Jonathan Rees. 1991. Macros that work. In *Proceedings of the 1991 ACM Conference on Principles of Programming Languages,* pp. 155–162.
:::

::: tp-biblio {ref="HAN91" label="Hanson 1991" id="bib-han91"}
Hanson, Christopher P. 1991. A syntactic closures macro facility. *Lisp Pointers,* 4(4):9–16.
:::

::: tp-biblio {ref="HOD83" label="Hodges 1983" id="bib-hod83"}
Hodges, Andrew. 1983. *Alan Turing: The Enigma.* New York: Simon and Schuster.
:::

::: tp-biblio {ref="SICP-BIB-53" label="Hofstadter 1979" id="bib-sicp-bib-53"}
Hofstadter, Douglas R. 1979. *Gödel, Escher, Bach: An Eternal Golden Braid.* New York: Basic Books.
:::

::: tp-biblio {ref="STO77" label="Stoy 1977" id="bib-sto77"}
Stoy, Joseph E. 1977. *Denotational Semantics.* Cambridge, MA: MIT Press.
:::

::: tp-biblio {ref="GAB88" label="Gabriel 1988" id="bib-gab88"}
Gabriel, Richard P. 1988. The Why of *Y*. *Lisp Pointers* 2(2):15–25.
:::

::: tp-biblio {ref="REE82" label="Rees 1982" id="bib-ree82"}
Rees, Jonathan A., and Norman I. Adams IV. 1982. T: A dialect of Lisp or, lambda: The ultimate software tool. In *Conference Record of the 1982 ACM Symposium on Lisp and Functional Programming,* pp. 114–122.
:::

::: tp-biblio {ref="FEE86" label="Feeley 1986" id="bib-fee86"}
Feeley, Marc. 1986. Deux approches à l'implantation du language Scheme. Masters thesis, Université de Montréal.
:::

::: tp-biblio {ref="FEE87" label="Feeley 1987" id="bib-fee87"}
Feeley, Marc and Guy Lapalme. 1987. Using closures for code generation. *Journal of Computer Languages* 12(1):47–66.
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
