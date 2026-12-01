---
exerciseNumbering:
  enabled: true
  start: 23
  prefix: "5."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [5, 4]
figureNumbering:
  enabled: true
  start: 16
  prefix: "5."
math: latexmath
---

## The Explicit-Control Evaluator {#5.4-the-explicit-control-evaluator}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 518](original/sicp.pdf#page=518)



:::::::: figure {id="sicp-figure-5-16" data-sicp-figure data-numbering="figure"}
![](docs/img_original/chip.png)

::::::: figcaption
A silicon-chip implementation of an evaluator for Scheme.
:::::::
::::::::

:tp-ref:{href="!sicp-index-a26308192b858b8a" silent id="index-occ-3265" data-index-range="start"}

In section 5.1 we saw how to transform simple Scheme programs into descriptions of register machines. We will now perform this transformation on a more complex program, the metacircular evaluator of sections 4.1.1–4.1.4, which shows how the behavior of a Scheme interpreter can be described in terms of the procedures `eval` and `apply`. The *explicit-control evaluator* that we develop in this section shows how the underlying procedure-calling and argument-passing mechanisms used in the evaluation process can be described in terms of operations on registers and stacks. In addition, the explicit-control evaluator can serve as an implementation of a Scheme interpreter, written in a language that is very similar to the native machine language of conventional computers. The evaluator can be executed by the register-machine simulator of section 5.2. Alternatively, it can be used as a starting point for building a machine-language implementation of a Scheme evaluator, or even a:tp-ref:{href="!sicp-index-394d47b8c1ab6845" silent id="index-occ-3266"}:tp-ref:{href="!sicp-index-37fa4b669a4ec035" silent id="index-occ-3267"}:tp-ref:{href="!sicp-index-3bdacfb502abd016" silent id="index-occ-3268"}:tp-ref:{href="!sicp-index-23ac87ee37d7d665" silent id="index-occ-3269"} special-purpose machine for evaluating Scheme expressions. Figure 5.16 shows such a hardware implementation: a silicon chip that acts as an evaluator for Scheme. The chip designers started with the data-path and controller specifications for a register machine similar to the evaluator described in this section and used design automation programs to construct the integrated-circuit layout.:tp-ref:{href="^5-18"}

#### Registers and operations:tp-ref:{href="!sicp-index-f0f9cde1196300d4" silent id="index-occ-3271" data-index-range="start"}:tp-ref:{href="!sicp-index-ebf6d53da9e80dba" silent id="index-occ-3272"} {.unnumbered}

In designing the explicit-control evaluator, we must specify the operations to be used in our register machine. We described the metacircular evaluator in terms of abstract syntax, using procedures such as `quoted?` and `make-procedure`. In implementing the register machine, we could expand these procedures into sequences of elementary list-structure memory operations, and implement these operations on our register machine. However, this would make our evaluator very long, obscuring the basic structure with details. To clarify the presentation, we will include as primitive operations of the register machine the syntax procedures given in section 4.1.2 and the procedures for representing environments and other runtime data given in sections 4.1.3 and 4.1.4. In order to completely specify an evaluator that could be programmed in a low-level machine language or implemented in hardware, we would replace these operations by more elementary operations, using the list-structure implementation we described in section 5.3.

Our Scheme evaluator register machine includes a stack and seven registers::tp-ref:{href="!sicp-index-5242ac8f60da13a9" silent id="index-occ-3273"}:tp-ref:{href="!sicp-index-fddd3853c0556b44" silent id="index-occ-3274"} `exp`,:tp-ref:{href="!sicp-index-b357b8659e89a816" silent id="index-occ-3275"} `env`,:tp-ref:{href="!sicp-index-5655d09724a2a9e8" silent id="index-occ-3276"} `val`,:tp-ref:{href="!sicp-index-95d726a2809f5e6a" silent id="index-occ-3277"} `continue`,:tp-ref:{href="!sicp-index-d390a43579ce42eb" silent id="index-occ-3278"} `proc`,:tp-ref:{href="!sicp-index-8fbb96ab8db9b686" silent id="index-occ-3279"} `argl`, and:tp-ref:{href="!sicp-index-b66ffecd39086151" silent id="index-occ-3280"} `unev`. `Exp` is used to hold the expression to be evaluated, and `env` contains the environment in which the evaluation is to be performed. At the end of an evaluation, `val` contains the value obtained by evaluating the expression in the designated environment. The `continue` register is used to implement recursion, as explained in section 5.1.4. (The evaluator needs to call itself recursively, since evaluating an expression requires evaluating its subexpressions.) The registers `proc`, `argl`, and `unev` are used in evaluating function applications.

We will not provide a data-path diagram to show how the registers and operations of the evaluator are connected, nor will we give the complete list of machine operations. These are implicit in the evaluator's controller, which will be presented in detail.:tp-ref:{href="!sicp-index-f0f9cde1196300d4" silent id="index-occ-3281" data-index-range="end"}

::::: tp-note {ref="5-18" number="18" id="note-5-18"}
See:tp-ref:{href="!sicp-index-330320157682b979" silent id="index-occ-3270"} :tp-ref:{href="@BAT82" label="Batali et al. 1982"} for more information on the chip and the method by which it was designed.
:::::

### The Core of the Explicit-Control Evaluator:tp-ref:{href="!sicp-index-84989c2a870122a5" silent id="index-occ-3282" data-index-range="start"} {#5.4.1-the-core-of-the-explicit-control-evaluator}

The central element in the evaluator is the sequence of instructions beginning at `eval-dispatch`. This corresponds to the `eval`procedure of the metacircular evaluator described in section 4.1.1. When the controller starts at `eval-dispatch`, it evaluates the expression specified by `exp` in the environment specified by `env`. When evaluation is complete, the controller will go to the entry point stored in `continue`, and the `val` register will hold the value of the expression. As with the metacircular `eval`, the structure of `eval-dispatch` is a case analysis on the syntactic type of the expression to be evaluated.:tp-ref:{href="^5-19"}:tp-ref:{href="!sicp-index-6c480ad470cb6dcc" silent id="index-occ-3283"}

```scheme
eval-dispatch
(test (op self-evaluating?) (reg exp))
(branch (label ev-self-eval))
(test (op variable?) (reg exp))
(branch (label ev-variable))
(test (op quoted?) (reg exp))
(branch (label ev-quoted))
(test (op assignment?) (reg exp))
(branch (label ev-assignment))
(test (op definition?) (reg exp))
(branch (label ev-definition))
(test (op if?) (reg exp))
(branch (label ev-if))
(test (op lambda?) (reg exp))
(branch (label ev-lambda))
(test (op begin?) (reg exp))
(branch (label ev-begin))
(test (op application?) (reg exp))
(branch (label ev-application))
(goto (label unknown-expression-type))
```

#### Evaluating simple expressions:tp-ref:{href="!sicp-index-c871a6d3f28f4b03" silent id="index-occ-3284" data-index-range="start"} {.unnumbered}

Numbers and strings (which are self-evaluating), variables, quotations, and `lambda` expressions have no subexpressions to be evaluated. For these, the evaluator simply places the correct value in the `val` register and continues execution at the entry point specified by `continue`. Evaluation of simple expressions is performed by the following controller code::tp-ref:{href="!sicp-index-9dc8610e7d2fa106" silent id="index-occ-3285"}:tp-ref:{href="!sicp-index-5abe76475b02f207" silent id="index-occ-3286"}:tp-ref:{href="!sicp-index-9b62726f711888c3" silent id="index-occ-3287"}

```scheme
ev-self-eval
(assign val (reg exp))
(goto (reg continue))
ev-variable
(assign val (op lookup-variable-value) (reg exp) (reg env))
(goto (reg continue))
ev-quoted
(assign val (op text-of-quotation) (reg exp))
(goto (reg continue))
ev-lambda
(assign unev (op lambda-parameters) (reg exp))
(assign exp (op lambda-body) (reg exp))
(assign val (op make-procedure)
(reg unev) (reg exp) (reg env))
(goto (reg continue))
```

Observe how `ev-lambda` uses the `unev` and `exp` registers to hold the parameters and body of the lambda expression so that they can be passed to the `make-procedure` operation, along with the environment in `env`.:tp-ref:{href="!sicp-index-c871a6d3f28f4b03" silent id="index-occ-3288" data-index-range="end"}

#### Evaluating procedure applications:tp-ref:{href="!sicp-index-f4a6cc82a386b895" silent id="index-occ-3289" data-index-range="start"}:tp-ref:{href="!sicp-index-ef2ed1127963bc9d" silent id="index-occ-3290" data-index-range="start"} {.unnumbered}

A procedure application is specified by a combination containing an operator and operands. The operator is a subexpression whose value is a procedure, and the operands are subexpressions whose values are the arguments to which the procedure should be applied. The metacircular `eval` handles applications by calling itself recursively to evaluate each element of the combination, and then passing the results to `apply`, which performs the actual procedure application. The explicit-control evaluator does the same thing; these recursive calls are implemented by `goto` instructions, together with:tp-ref:{href="!sicp-index-c66a9d4bdb640c59" silent id="index-occ-3291"} use of the stack to save registers that will be restored after the recursive call returns. Before each call we will be careful to identify which registers must be saved (because their values will be needed later).:tp-ref:{href="^5-20"}

We begin the evaluation of an application by evaluating the operator to produce a procedure, which will later be applied to the evaluated operands. To evaluate the operator, we move it to the `exp` register and go to `eval-dispatch`. The environment in the `env` register is already the correct one in which to evaluate the operator. However, we save `env` because we will need it later to evaluate the operands. We also extract the operands into `unev` and save this on the stack. We set up `continue` so that `eval-dispatch` will resume at `ev-appl-did-operator` after the operator has been evaluated. First, however, we save the old value of `continue`, which tells the controller where to continue after the application.:tp-ref:{href="!sicp-index-b1c2fec87866a458" silent id="index-occ-3294"}:tp-ref:{href="!sicp-index-f79255bde74e03a7" silent id="index-occ-3295"}



:tp-ref:{href="!sicp-index-24075d1295a11d30" silent id="index-occ-3296" data-index-range="start"}

```scheme
ev-application
  (save continue)
  (save env)
  (assign unev (op operands) (reg exp))
  (save unev)
  (assign exp (op operator) (reg exp))
  (assign continue (label ev-appl-did-operator))
  (goto (label eval-dispatch))
```

Upon returning from evaluating the operator subexpression, we proceed to evaluate the operands of the combination and to accumulate the resulting arguments in a list, held in `argl`. First we restore the unevaluated operands and the environment. We initialize `argl` to an empty list. Then we assign to the `proc` register the procedure that was produced by evaluating the operator. If there are no operands, we go directly to `apply-dispatch`. Otherwise we save `proc` on the stack and start the argument-evaluation loop::tp-ref:{href="^5-21"}

```scheme
ev-appl-did-operator
  (restore unev)                  ; the operands
  (restore env)
  (assign argl (op empty-arglist))
  (assign proc (reg val))         ; the operator
  (test (op no-operands?) (reg unev))
  (branch (label apply-dispatch))
  (save proc)
```

Each cycle of the argument-evaluation loop evaluates an operand from the list in `unev` and accumulates the result into `argl`. To evaluate an operand, we place it in the `exp` register and go to `eval-dispatch`, after setting `continue` so that execution will resume with the argument-accumulation phase. But first we save the arguments accumulated so far (held in `argl`), the environment (held in `env`), and the remaining operands to be evaluated (held in `unev`). A special case is made for the evaluation of the last operand which is handled at `ev-appl-last-arg`.

```scheme
ev-appl-operand-loop
  (save argl)
  (assign exp (op first-operand) (reg unev))
  (test (op last-operand?) (reg unev))
  (branch (label ev-appl-last-arg))
  (save env)
  (save unev)
  (assign continue (label ev-appl-accumulate-arg))
  (goto (label eval-dispatch))
```

When an operand has been evaluated, the value is accumulated into the list held in `argl`. The operand is then removed from the list of unevaluated operands in `unev`, and the argument-evaluation loop continues.

```scheme
ev-appl-accumulate-arg
  (restore unev)
  (restore env)
  (restore argl)
  (assign argl (op adjoin-arg) (reg val) (reg argl))
  (assign unev (op rest-operands) (reg unev))
  (goto (label ev-appl-operand-loop))
```

Evaluation of the last argument is handled differently. There is no need to save the environment or the list of unevaluated operands before going to `eval-dispatch`, since they will not be required after the last operand is evaluated. Thus, we return from the evaluation to a special entry point `ev-appl-accum-last-arg`, which restores the argument list, accumulates the new argument, restores the saved procedure, and goes off to perform the application.:tp-ref:{href="^5-22"}

```scheme
ev-appl-last-arg
  (assign continue (label ev-appl-accum-last-arg))
  (goto (label eval-dispatch))
ev-appl-accum-last-arg
  (restore argl)
  (assign argl (op adjoin-arg) (reg val) (reg argl))
  (restore proc)
  (goto (label apply-dispatch))
```

The details of the argument-evaluation loop determine the:tp-ref:{href="!sicp-index-9e44357b8051c4e0" silent id="index-occ-3302"} order in which the interpreter evaluates the operands of a combination (e.g., left to right or right to left—see exercise 3.8). This order is not determined by the metacircular evaluator, which inherits its control structure from the underlying Scheme in which it is implemented.:tp-ref:{href="^5-23"} Because the `first-operand` selector (used in `ev-appl-operand-loop` to extract successive operands from `unev`) is implemented as `car` and the `rest-operands` selector is implemented as `cdr`, the explicit-control evaluator will evaluate the operands of a combination in left-to-right order.:tp-ref:{href="!sicp-index-24075d1295a11d30" silent id="index-occ-3303" data-index-range="end"}

#### Procedure application {.unnumbered}

The entry point `apply-dispatch` corresponds to the `apply` procedure of the metacircular evaluator. By the time we get to `apply-dispatch`, the `proc` register contains the procedure to apply and `argl` contains the list of evaluated arguments to which it must be applied. The saved value of `continue` (originally passed to `eval-dispatch` and saved at `ev-application`), which tells where to return with the result of the procedure application, is on the stack. When the application is complete, the controller transfers to the entry point specified by the saved `continue`, with the result of the application in `val`. As with the metacircular `apply`, there are two cases to consider. Either the procedure to be applied is a primitive or it is a compound procedure.:tp-ref:{href="!sicp-index-eb521a220e255ab3" silent id="index-occ-3304"}

```scheme
apply-dispatch
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-apply))
  (test (op compound-procedure?) (reg proc))  
  (branch (label compound-apply))
  (goto (label unknown-procedure-type))
```

We assume that each:tp-ref:{href="!sicp-index-76aa65f60d24fb0b" silent id="index-occ-3305"} primitive is implemented so as to obtain its arguments from `argl` and place its result in `val`. To specify how the machine handles primitives, we would have to provide a sequence of controller instructions to implement each primitive and arrange for `primitive-apply` to dispatch to the instructions for the primitive identified by the contents of `proc`. Since we are interested in the structure of the evaluation process rather than the details of the primitives, we will instead just use an `apply-primitive-procedure` operation that applies the procedure in proc to the arguments in `argl`. For the purpose of simulating the evaluator with the simulator of section 5.2 we use the procedure `apply-primitive-procedure`, which calls on the underlying Scheme system to perform the application, just as we did for the metacircular evaluator in section 4.1.4. After computing the value of the primitive application, we restore `continue` and go to the designated entry point.:tp-ref:{href="!sicp-index-dd44de523c63a7b0" silent id="index-occ-3306"}



:tp-ref:{href="!sicp-index-1bdf0fe565526a6a" silent id="index-occ-3307"}

```scheme
primitive-apply
  (assign val (op apply-primitive-procedure)
              (reg proc)
              (reg argl))
  (restore continue)
  (goto (reg continue))
```

To apply a compound procedure, we proceed just as with the metacircular evaluator. We construct a frame that binds the procedure's parameters to the arguments, use this frame to extend the environment carried by the procedure, and evaluate in this extended environment the sequence of expressions that forms the body of the procedure. `Ev-sequence`, described below in section 5.4.2, handles the evaluation of the sequence.:tp-ref:{href="!sicp-index-6c5986262f0cbd5c" silent id="index-occ-3308"}

```scheme
compound-apply
  (assign unev (op procedure-parameters) (reg proc))
  (assign env (op procedure-environment) (reg proc))
  (assign env (op extend-environment)
              (reg unev) (reg argl) (reg env))
  (assign unev (op procedure-body) (reg proc))
  (goto (label ev-sequence))
```

`Compound-apply` is the only place in the interpreter where the `env` register is ever assigned a new value. Just as in the metacircular evaluator, the new environment is constructed from the environment carried by the procedure, together with the argument list and the corresponding list of variables to be bound.:tp-ref:{href="!sicp-index-f4a6cc82a386b895" silent id="index-occ-3309" data-index-range="end"}:tp-ref:{href="!sicp-index-ef2ed1127963bc9d" silent id="index-occ-3310" data-index-range="end"}

::::: tp-note {ref="5-19" number="19" id="note-5-19"}
In our controller, the dispatch is written as a sequence of `test` and `branch` instructions. Alternatively, it could have been written in a data-directed style (and in a real system it probably would have been) to avoid the need to perform sequential tests and to facilitate the definition of new expression types.  A machine designed to run Lisp would probably include a `dispatch-on-type` instruction that would efficiently execute such data-directed dispatches.
:::::

::::: tp-note {ref="5-20" number="20" id="note-5-20"}
This is an important but subtle point in translating algorithms from a procedural language, such as Lisp, to a register-machine language. As an alternative to saving only what is needed, we could save all the registers (except `val`) before each recursive call. This is called a:tp-ref:{href="!sicp-index-f2cc482d7a3e6e53" silent id="index-occ-3292"}:tp-ref:{href="!sicp-index-4ac10d6954b6eb8d" silent id="index-occ-3293"} *framed-stack* discipline. This would work but might save more registers than necessary; this could be an important consideration in a system where stack operations are expensive. Saving registers whose contents will not be needed later may also hold on to useless data that could otherwise be garbage-collected, freeing space to be reused.
:::::

::::: tp-note {ref="5-21" number="21" id="note-5-21"}
We add to the evaluator data-structure procedures in section 4.1.3 the following two procedures for manipulating argument lists::tp-ref:{href="!sicp-index-9344766cbf55f6ab" silent id="index-occ-3297"}:tp-ref:{href="!sicp-index-5db8cc4c711e98d5" silent id="index-occ-3298"} 

```scheme
(define (empty-arglist) '())

(define (adjoin-arg arg arglist)
  (append arglist (list arg)))
```

 We also use an additional syntax procedure to test for the last operand in a combination::tp-ref:{href="!sicp-index-4e8eedaadc512c09" silent id="index-occ-3299"} 

```scheme
(define (last-operand? ops)
(null? (cdr ops)))
```
:::::

::::: tp-note {ref="5-22" number="22" id="note-5-22"}
The optimization of treating the last operand specially is known as:tp-ref:{href="!sicp-index-92428f1d53e274f7" silent id="index-occ-3300"} *evlis tail recursion* (see:tp-ref:{href="!sicp-index-0e40f14e03524d12" silent id="index-occ-3301"} :tp-ref:{href="@WAN80" label="Wand 1980"}). We could be somewhat more efficient in the argument evaluation loop if we made evaluation of the first operand a special case too. This would permit us to postpone initializing `argl` until after evaluating the first operand, so as to avoid saving `argl` in this case. The compiler in section 5.5 performs this optimization. (Compare the `construct-arglist` procedure of section 5.5.3.)
:::::

::::: tp-note {ref="5-23" number="23" id="note-5-23"}
The order of operand evaluation in the metacircular evaluator is determined by the order of evaluation of the arguments to `cons` in the procedure `list-of-values` of section 4.1.1 (see exercise ??).
:::::

### Sequence Evaluation and Tail Recursion {#5.4.2-sequence-evaluation-and-tail-recursion}

The portion of the explicit-control evaluator at `ev-sequence` is analogous to the metacircular evaluator's `eval-sequence` procedure. It handles sequences of expressions in procedure bodies or in explicit `begin` expressions.

Explicit`begin` expressions are evaluated by placing the sequence of expressions to be evaluated in `unev`, saving `continue` on the stack, and jumping to `ev-sequence`.:tp-ref:{href="!sicp-index-e8165df986f303c6" silent id="index-occ-3311"}

```scheme
ev-begin
  (assign unev (op begin-actions) (reg exp))
  (save continue)
  (goto (label ev-sequence))
```

The implicit sequences in procedure bodies are handled by jumping to `ev-sequence` from `compound-apply`, at which point `continue` is already on the stack, having been saved at `ev-application`.

The entries at `ev-sequence` and `ev-sequence-continue` form a loop that successively evaluates each expression in a sequence. The list of unevaluated expressions is kept in `unev`. Before evaluating each expression, we check to see if there are additional expressions to be evaluated in the sequence. If so, we save the rest of the unevaluated expressions (held in `unev`) and the environment in which these must be evaluated (held in `env`) and call `eval-dispatch` to evaluate the expression. The two saved registers are restored upon the return from this evaluation, at `ev-sequence-continue`.

The final expression in the sequence is handled differently, at the entry point `ev-sequence-last-exp`. Since there are no more expressions to be evaluated after this one, we need not save `unev` or `env` before going to `eval-dispatch`. expression, so after the evaluation of the last expression there is nothing left to do except continue at the entry point currently held on the stack (which was saved by `ev-application` or `ev-begin`.) Rather than setting up `continue` to arrange for `eval-dispatch` to return here and then restoring `continue` from the stack and continuing at that entry point, we restore `continue` from the stack before going to `eval-dispatch`, so that `eval-dispatch` will continue at that entry point after evaluating the expression.:tp-ref:{href="!sicp-index-9dcbf7d0d4a05c24" silent id="index-occ-3312"}

```scheme
ev-sequence
  (assign exp (op first-exp) (reg unev))
  (test (op last-exp?) (reg unev))
  (branch (label ev-sequence-last-exp))
  (save unev)
  (save env)
  (assign continue (label ev-sequence-continue))
  (goto (label eval-dispatch))
ev-sequence-continue
  (restore env)
  (restore unev)
  (assign unev (op rest-exps) (reg unev))
  (goto (label ev-sequence))
ev-sequence-last-exp
  (restore continue)
  (goto (label eval-dispatch))
```

#### Tail Recursion:tp-ref:{href="!sicp-index-95f66ac931ecabf8" silent id="index-occ-3313" data-index-range="start"}:tp-ref:{href="!sicp-index-0ae61088a4ca60ea" silent id="index-occ-3314"} {.unnumbered}

In chapter 1 we said that the process described by a procedure such as

```scheme
(define (sqrt-iter guess x)
  (if (good-enough? guess x)
      guess
      (sqrt-iter (improve guess x)
                 x)))
```

is an iterative process. Even though the procedure is syntactically recursive (defined in terms of itself), it is not logically necessary for an evaluator to save information in passing from one call to `sqrt-iter` to the next.:tp-ref:{href="^5-24"} An evaluator that can execute a procedure such as `sqrt-iter` without requiring increasing storage as the procedure continues to call itself is called a:tp-ref:{href="!sicp-index-e7724a15ab28d5c1" silent id="index-occ-3315"}:tp-ref:{href="!sicp-index-045964364de0588b" silent id="index-occ-3316"}:tp-ref:{href="!sicp-index-d34d1ef5296f53b7" silent id="index-occ-3317"}:tp-ref:{href="!sicp-index-43e9904c0295bc2a" silent id="index-occ-3318"} *tail-recursive* evaluator.

The metacircular implementation of the evaluator in chapter 4 does not specify whether the evaluator is tail-recursive, because that evaluator inherits its mechanism for saving state from the underlying Scheme. With the explicit-control evaluator, however, we can trace through the evaluation process to see when procedure calls cause a net accumulation of information on the stack.

Our evaluator is tail-recursive, because in order to evaluate the final expression of a sequence we transfer directly to `eval-dispatch` without saving any information on the stack. Hence, evaluating the final expression in a sequence—even if it is a procedure call (as in `sqrt-iter`, where the `if` expression, which is the last expression in the procedure body, reduces to a call to `sqrt-iter`)—will not cause any information to be accumulated on the stack. If we did not think to take advantage of the fact that it was unnecessary to save information in this case, we might have implemented `eval-sequence` by treating all the expressions in a sequence in the same way—saving the registers, evaluating the expression, returning to restore the registers, and repeating this until all the expressions have been evaluated::tp-ref:{href="^5-25"}:tp-ref:{href="!sicp-index-48b2b8b37be42e48" silent id="index-occ-3319"}

```scheme
ev-sequence
  (test (op no-more-exps?) (reg unev))
  (branch (label ev-sequence-end))
  (assign exp (op first-exp) (reg unev))
  (save unev)
  (save env)
  (assign continue (label ev-sequence-continue))
  (goto (label eval-dispatch))
ev-sequence-continue
  (restore env)
  (restore unev)
  (assign unev (op rest-exps) (reg unev))
  (goto (label ev-sequence))
ev-sequence-end
  (restore continue)
  (goto (reg continue))
```

This may seem like a minor change to our previous code for evaluation of a sequence: The only difference is that we go through the save-restore cycle for the last expression in a sequence as well as for the others. The interpreter will still give the same value for any expression. But this change is fatal to the tail-recursive implementation, because we must now come back after evaluating the final expression in a sequence in order to undo the (useless) register saves. These extra saves will accumulate during a nest of procedure calls. Consequently, processes such as `sqrt-iter` will require space proportional to the number of iterations rather than requiring constant space. This difference can be significant. For example,:tp-ref:{href="!sicp-index-e2331800791dc8e8" silent id="index-occ-3320"} with tail recursion, an infinite loop can be expressed using only the procedure-call mechanism:

```scheme
(define (count n)
  (newline)
  (display n)
  (count (+ n 1)))
```

Without tail recursion, such a procedure would eventually run out of stack space, and expressing a true iteration would require some control mechanism other than procedure call.

::::: tp-note {ref="5-24" number="24" id="note-5-24"}
We saw in section 5.1 how to implement such a process with a register machine that had no stack; the state of the process was stored in a fixed set of registers.
:::::

::::: tp-note {ref="5-25" number="25" id="note-5-25"}
We can define `no-more-exps?` as follows: 

```scheme
(define (no-more-exps? seq) (null? seq))
```
:::::

### Conditionals, Assignments and Definitions {#5.4.3-conditionals%2C-assignments-and-definitions}

As with the metacircular evaluator, special syntactic forms are handled by selectively evaluating fragments of the expression. For an `if` expression, we must evaluate the predicate and decide, based on the value of predicate, whether to evaluate the consequent or the alternative.

Before evaluating the predicate, we save the `if` expression itself so that we can later extract the consequent or alternative. We also save the environment, which we will need later in order to evaluate the consequent or the alternative, and we save `continue`, which we will need later in order to return to the evaluation of the expression that is waiting for the value of the `if`.

```scheme
ev-if
(save exp)                    ; save expression for later
(save env)
(save continue)
(assign continue (label ev-if-decide))
(assign exp (op if-predicate) (reg exp))
(goto (label eval-dispatch))  ; evaluate the predicate
```

When we return from evaluating the predicate, we test whether it was true or false and, depending on the result, place either the consequent or the alternative in `exp` before going to `eval-dispatch`. Notice that restoring `env` and `continue` here sets up `eval-dispatch` to have the correct environment and to continue at the right place to receive the value of the `if` expression.

```scheme
ev-if-decide
(restore continue)
(restore env)
(restore exp)
(test (op true?) (reg val))
(branch (label ev-if-consequent))
ev-if-alternative
(assign exp (op if-alternative) (reg exp))
(goto (label eval-dispatch))
ev-if-consequent
(assign exp (op if-consequent) (reg exp))
(goto (label eval-dispatch))
```

#### Assignments and definitions {.unnumbered}

Assignments:tp-ref:{href="!sicp-index-269f7754471994c0" silent id="index-occ-3321"} are handled by `ev-assignment`, which is reached from `eval-dispatch` with the assignment expression in `exp`. The code at `ev-assignment` first evaluates the value part of the expression and then installs the new value in the environment. `Set-variable-value!` is assumed to be available as a machine operation.:tp-ref:{href="!sicp-index-730714c12dec3d00" silent id="index-occ-3322"}

```scheme
ev-assignment
(assign unev (op assignment-variable) (reg exp))
(save unev)                   ; save variable for later
(assign exp (op assignment-value) (reg exp))
(save env)
(save continue)
(assign continue (label ev-assignment-1))
(goto (label eval-dispatch))  ; evaluate the assignment value
ev-assignment-1
(restore continue)
(restore env)
(restore unev)
(perform
(op set-variable-value!) (reg unev) (reg val) (reg env))
(assign val (const ok))
(goto (reg continue))
```

Definitions are handled in a similar way::tp-ref:{href="!sicp-index-4594dbea26f2a50e" silent id="index-occ-3323"}:tp-ref:{href="!sicp-index-b86542f1fa84baa5" silent id="index-occ-3324"}

```scheme
ev-definition
(assign unev (op definition-variable) (reg exp))
(save unev)                   ; save variable for later
(assign exp (op definition-value) (reg exp))
(save env)
(save continue)
(assign continue (label ev-definition-1))
(goto (label eval-dispatch))  ; evaluate the definition value
ev-definition-1
(restore continue)
(restore env)
(restore unev)
(perform
(op define-variable!) (reg unev) (reg val) (reg env))
(assign val (const ok))
(goto (reg continue))
```

::: tp-scheme-playground-question {id="sicp-exercise-5-23" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-23.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-24" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-24.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-25" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-25.md"}
:::



::::: tp-note {ref="5-26" number="26" id="note-5-26"}
This isn't really cheating. In an actual implementation built from scratch, we would use our explicit-control evaluator to interpret a Scheme program that performs source-level transformations `like cond->if` in a syntax phase that runs before execution.
:::::

### Running the Evaluator:tp-ref:{href="!sicp-index-ee7c4e022a979915" silent id="index-occ-3331" data-index-range="start"} {#5.4.4-running-the-evaluator}

With the implementation of the explicit-control evaluator we come to the end of a development, begun in chapter 1, in which we have explored successively more precise:tp-ref:{href="!sicp-index-7911eaa7ba91890e" silent id="index-occ-3332"}:tp-ref:{href="!sicp-index-6462ad8e370a3a2c" silent id="index-occ-3333"} models of the evaluation process. We started with the relatively informal substitution model, then extended this in chapter 3 to the environment model, which enabled us to deal with state and change. In the metacircular evaluator of chapter 4, we used Scheme itself as a language for making more explicit the environment structure constructed during evaluation of an expression. Now, with register machines, we have taken a close look at the evaluator's mechanisms for storage management, argument passing, and control. At each new level of description, we have had to raise issues and resolve ambiguities that were not apparent at the previous, less precise treatment of evaluation. To understand the behavior of the explicit-control evaluator, we can simulate it and monitor its performance.

We will install a:tp-ref:{href="!sicp-index-4e16c2eb828f7b3e" silent id="index-occ-3334"}:tp-ref:{href="!sicp-index-dc5e4f900fd3f982" silent id="index-occ-3335"} driver loop in our evaluator machine. This plays the role of the `driver-loop`procedure of section 4.1.4. The evaluator will repeatedly print a prompt, read an expression, evaluate the expression by going to `eval-dispatch`, and print the result. The following instructions form the beginning of the explicit-control evaluator's controller sequence::tp-ref:{href="^5-27"}:tp-ref:{href="!sicp-index-dacd3bc07a53aa6b" silent id="index-occ-3338"}:tp-ref:{href="!sicp-index-339a19e2f1fa7ff0" silent id="index-occ-3339"}:tp-ref:{href="!sicp-index-bc5f64b1f9d9f409" silent id="index-occ-3340"}

```scheme
read-eval-print-loop
      (perform (op initialize-stack))
      (perform
      (op prompt-for-input) (const ";;; EC-Eval input:"))
      (assign exp (op read))
      (assign env (op get-global-environment))
      (assign continue (label print-result))
      (goto (label eval-dispatch))
      print-result
      (perform
      (op announce-output) (const ";;; EC-Eval value:"))
      (perform (op user-print) (reg val))
      (goto (label read-eval-print-loop))
```

When we encounter an:tp-ref:{href="!sicp-index-d845de48f42d53b9" silent id="index-occ-3341"}:tp-ref:{href="!sicp-index-20bd9063f3e0bf64" silent id="index-occ-3342"} error in a procedure (such as the "unknown procedure type error" indicated at `apply-dispatch`), we print an error message and return to the driver loop.:tp-ref:{href="^5-28"}:tp-ref:{href="!sicp-index-a086b523d03c50db" silent id="index-occ-3343"}:tp-ref:{href="!sicp-index-52cd613e2466c662" silent id="index-occ-3344"}:tp-ref:{href="!sicp-index-9a8a1090e976317f" silent id="index-occ-3345"}

```scheme
unknown-expression-type
      (assign val (const unknown-expression-type-error))
      (goto (label signal-error))

      unknown-procedure-type
      (restore continue)    ; clean up stack (from apply-dispatch)
      (assign val (const unknown-procedure-type-error))
      (goto (label signal-error))

      signal-error
      (perform (op user-print) (reg val))
      (goto (label read-eval-print-loop))
```

For the purposes of the simulation, we initialize the stack each time through the driver loop, since it might not be empty after an error (such as an undefined variable) interrupts an evaluation.:tp-ref:{href="^5-29"}:tp-ref:{href="!sicp-index-0ba1e2dc3cdf3fe4" silent id="index-occ-3346" data-index-range="end"}

If we combine all the code fragments presented in sections 5.4.1–5.4.4, we can create an:tp-ref:{href="!sicp-index-34905b618b345945" silent id="index-occ-3347"} evaluator machine model that we can run using the register-machine simulator of section 5.2.:tp-ref:{href="!sicp-index-bbad99c4487d222e" silent id="index-occ-3348"}

(define eceval (make-machine '(exp env val proc argl continue unev) eceval-operations '( read-eval-print-loop :latexmath:`\langle`entire machine controller as given above:latexmath:`\rangle` )))

We must define Scheme procedures to simulate the operations used as primitives by the evaluator. These are the same procedures we used for the metacircular evaluator in section 4.1, together with the few additional ones defined in footnotes throughout section 5.4.

```scheme
(define eceval-operations
  (list (list 'self-evaluating? self-evaluating)
        complete list of operations for eceval machine))
```

Finally, we can initialize the global environment and run the evaluator::tp-ref:{href="!sicp-index-b0838c2c4a435ec9" silent id="index-occ-3349"}

::: tp-scheme {mode="simple" id="example-112" title="Example 112" filename="example-112.scm" src="examples/example-112.scm" query="(begin (ec-input '(define (append x y) (if (null? x) y (cons (car x) (append (cdr x) y))))) (ec-input '(append '(a b c) '(d e f))))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; EC-Eval input:
(define (append x y)
(if (null? x)
y
(cons (car x)
    (append (cdr x) y))))
;;; EC-Eval value:
ok

;;; EC-Eval input:
(append '(a b c) '(d e f))
;;; EC-Eval value:
(a b c d e f)
```

</details>

Of course, evaluating expressions in this way will take much longer than if we had directly typed them into Scheme, because of the multiple levels of simulation involved. Our expressions are evaluated by the explicit-control-evaluator machine, which is being simulated by a Scheme program, which is itself being evaluated by the Scheme interpreter.:tp-ref:{href="!sicp-index-ee7c4e022a979915" silent id="index-occ-3350" data-index-range="end"}

#### Monitoring the performance of the evaluator:tp-ref:{href="!sicp-index-3bf349ca55e94ae8" silent id="index-occ-3351" data-index-range="start"} {.unnumbered}

Simulation can be a powerful tool to guide the implementation of evaluators.:tp-ref:{href="!sicp-index-94382456855f5e83" silent id="index-occ-3352"} Simulations make it easy not only to explore variations of the register-machine design but also to monitor the performance of the simulated evaluator. For example, one important factor in performance is how efficiently the evaluator uses the stack. We can observe the number of stack operations required to evaluate various expressions by defining the evaluator register machine with the version of the simulator that collects statistics on stack use (section 5.2.4), and adding an instruction at the evaluator's `print-result` entry point to print the statistics::tp-ref:{href="!sicp-index-4dd08bfd960a319b" silent id="index-occ-3353"}

print-result (perform (op print-stack-statistics)); added instruction (perform (op announce-output) (const "EC-Eval value:")) :latexmath:`\ldots` ; same as before

Interactions with the evaluator now look like this:

```text
;;; EC-Eval input:
(define (factorial n)
(if (= n 1)
1
(* (factorial (- n 1)) n)))
(total-pushes = 3 maximum-depth = 3)
;;; EC-Eval value:
ok

;;; EC-Eval input:
(factorial 5)
(total-pushes = 144 maximum-depth = 28)
;;; EC-Eval value:
120
```

Note that the driver loop of the evaluator reinitializes the stack at the start of each interaction, so that the statistics printed will refer only to stack operations used to evaluate the previous expression.


:strong:` `{id="sicp-exercise-5-26" data-sicp-exercise data-numbering="exercise"} Use the monitored stack to explore the:tp-ref:{href="!sicp-index-aed93cd952271440" silent id="index-occ-3354"}:tp-ref:{href="!sicp-index-95f66ac931ecabf8" silent id="index-occ-3355"} tail-recursive property of the evaluator (section 5.4.2). Start the evaluator and define the:tp-ref:{href="!sicp-index-bff5c49422dd5442" silent id="index-occ-3356"} iterative `factorial`procedure from section 1.2.1:

```scheme
(define (factorial n)
      (define (iter product counter)
      (if (> counter n)
            product
            (iter (* counter product)
            (+ counter 1))))
      (iter 1 1))
```

Run the procedure with some small values of :latexmath:`n`. Record the maximum stack depth and the number of pushes required to compute :latexmath:`n!` for each of these values.
a. You will find that the maximum depth required to evaluate :latexmath:`n!` is independent of :latexmath:`n`. What is that depth?
b. Determine from your data a formula in terms of :latexmath:`n` for the total number of push operations used in evaluating :latexmath:`n!` for any :latexmath:`n \geq 1`. Note that the number of operations used is a linear function of :latexmath:`n` and is thus determined by two constants.



:strong:` `{id="sicp-exercise-5-27" data-sicp-exercise data-numbering="exercise"} For comparison with exercise 5.26, explore the behavior of the following procedure for computing:tp-ref:{href="!sicp-index-bff5c49422dd5442" silent id="index-occ-3357"} factorials recursively:

```scheme
(define (factorial n)
      (if (= n 1)
      1
      (* (factorial (- n 1)) n)))
```

By running this procedure with the monitored stack, determine, as a function of :latexmath:`n`, the maximum depth of the stack and the total number of pushes used in evaluating :latexmath:`n!` for :latexmath:`n \geq 1`. (Again, these functions will be linear.) Summarize your experiments by filling in the following table with the appropriate expressions in terms of :latexmath:`n`:

> ::: tp-latex
> :::: script {type="tp/latex"}
> \begin{center}
> \smallskip
> \begin{tabular}{l|l|l}
> & Maximum depth & Number of pushes \\ \hline
> Recursive factorial & & \\ \hline
> Iterative factorial & & \\ \hline
> \end{tabular}
> \smallskip
> \end{center}
> ::::
> :::

The maximum depth is a measure of the amount of space used by the evaluator in carrying out the computation, and the number of pushes correlates well with the time required.


::: tp-scheme-playground-question {id="sicp-exercise-5-28" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-28.md"}
:::




:strong:` `{id="sicp-exercise-5-29" data-sicp-exercise data-numbering="exercise"} Monitor the stack operations in the tree-recursive:tp-ref:{href="!sicp-index-ab5ac2b04b762a08" silent id="index-occ-3360"} Fibonacci computation::tp-ref:{href="!sicp-index-b2ba69fdb092e8d2" silent id="index-occ-3361"}

```scheme
(define (fib n)
      (if (< n 2)
      n
      (+ (fib (- n 1)) (fib (- n 2)))))
```

a. Give a formula in terms of $n$ for the maximum depth of the stack required to compute ${\textrm{Fib}}(n)$ for $n \geq 2$. Hint: In section 1.2.2 we argued that the space used by this process grows linearly with $n$.
b. Give a formula for the total number of pushes used to compute ${\textrm{Fib}}(n)$ for $n \geq 2$. You should find that the number of pushes (which correlates well with the time used) grows exponentially with $n$. Hint: Let $S(n)$ be the number of pushes used in computing ${\textrm{Fib}}(n)$. You should be able to argue that there is a formula that expresses $S(n)$ in terms of $S(n-1)$, $S(n-2)$, and some fixed "overhead" constant $k$ that is independent of $n$. Give the formula, and say what $k$ is. Then show that $S(n)$ can be expressed as $a {\textrm{Fib}}(n+1) + b$ and give the values of $a$ and $b$.
:tp-ref:{href="!sicp-index-3bf349ca55e94ae8" silent id="index-occ-3362" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-5-30" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-30.md"}
:::

:tp-ref:{href="!sicp-index-a26308192b858b8a" silent id="index-occ-3369" data-index-range="end"}

::::: tp-note {ref="5-27" number="27" id="note-5-27"}
We assume here that `read` and the various printing operations are available as primitive machine operations, which is useful for our simulation, but completely unrealistic in practice. These are actually extremely complex operations. In practice, they would be implemented using low-level input-output operations such as transferring single characters to and from a device. 



 To support the `get-global-environment` operation we define:tp-ref:{href="!sicp-index-5f9d0f80084d232c" silent id="index-occ-3336"}:tp-ref:{href="!sicp-index-82eaaa8e6e83e17a" silent id="index-occ-3337"} 

```scheme
(define the-global-environment (setup-environment))

	    (define (get-global-environment)
	    the-global-environment)
```
:::::

::::: tp-note {ref="5-28" number="28" id="note-5-28"}
There are other errors that we would like the interpreter to handle, but these are not so simple. See exercise 5.30.
:::::

::::: tp-note {ref="5-29" number="29" id="note-5-29"}
We could perform the stack initialization only after errors, but doing it in the driver loop will be convenient for monitoring the evaluator's performance, as described below.
:::::

::::: tp-note {ref="5-30" number="30" id="note-5-30"}
Regrettably, this is the normal state of affairs in:tp-ref:{href="!sicp-index-0129c16a28d9e4bd" silent id="index-occ-3365"}  conventional compiler-based language systems such as C.:tp-ref:{href="!sicp-index-307635e0bcc6970e" silent id="index-occ-3366"}  In UNIX:latexmath:`^{\textrm{TM}}` the system "dumps core," and in:tp-ref:{href="!sicp-index-e470c758619c2700" silent id="index-occ-3367"}  DOS/Windows:latexmath:`^{\textrm{TM}}` it becomes catatonic. The:tp-ref:{href="!sicp-index-071575203a3c5c0d" silent id="index-occ-3368"}  Macintosh:latexmath:`^{\textrm{TM}}` displays a picture of an exploding bomb and offers you the opportunity to reboot the computer—if you're lucky.
:::::



::: tp-index {ref="sicp-index-a26308192b858b8a" title="explicit-control evaluator for JavaScript" sort-key="explicit control evaluator for JavaScript"}
:::

::: tp-index {ref="sicp-index-394d47b8c1ab6845" title="Scheme chip" sort-key="Scheme chip"}
:::

::: tp-index {ref="sicp-index-37fa4b669a4ec035" title="integrated-circuit implementation of Scheme" sort-key="integrated circuit implementation of Scheme"}
:::

::: tp-index {ref="sicp-index-3bdacfb502abd016" title="chip implementation of Scheme" sort-key="chip implementation of Scheme"}
:::

::: tp-index {ref="sicp-index-23ac87ee37d7d665" title="integrated-circuit implementation of" sort-key="integrated circuit implementation of" parent="sicp-index-23d392b91288cef9"}
:::

::: tp-index {ref="sicp-index-23d392b91288cef9" title="Scheme" sort-key="Scheme"}
:::

::: tp-index {ref="sicp-index-330320157682b979" title="Batali, John Dean" sort-key="Batali, John Dean"}
:::

::: tp-index {ref="sicp-index-f0f9cde1196300d4" title="data paths" sort-key="data paths" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-ebf6d53da9e80dba" title="operations" sort-key="operations" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-5242ac8f60da13a9" title="registers" sort-key="registers" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-fddd3853c0556b44" title="comp register" sort-key="comp"}
:::

::: tp-index {ref="sicp-index-b357b8659e89a816" title="env register" sort-key="env"}
:::

::: tp-index {ref="sicp-index-5655d09724a2a9e8" title="val register" sort-key="val"}
:::

::: tp-index {ref="sicp-index-95d726a2809f5e6a" title="in explicit-control evaluator" sort-key="explicit" parent="sicp-index-007f3969c837b817"}
:::

::: tp-index {ref="sicp-index-007f3969c837b817" title="continue register" sort-key="continue"}
:::

::: tp-index {ref="sicp-index-d390a43579ce42eb" title="fun register" sort-key="fun"}
:::

::: tp-index {ref="sicp-index-8fbb96ab8db9b686" title="argl register" sort-key="argl"}
:::

::: tp-index {ref="sicp-index-b66ffecd39086151" title="unev register" sort-key="unev"}
:::

::: tp-index {ref="sicp-index-84989c2a870122a5" title="controller" sort-key="controller" parent="sicp-index-184c6a1e4f6ab964"}
:::

::: tp-index {ref="sicp-index-184c6a1e4f6ab964" title="explicit-control evaluator for Scheme" sort-key="explicit control evaluator for Scheme"}
:::

::: tp-index {ref="sicp-index-6c480ad470cb6dcc" title="eval_dispatch" sort-key="eval dispatch"}
:::

::: tp-index {ref="sicp-index-c871a6d3f28f4b03" title="expressions with no subexpressions to evaluate" sort-key="expressions with no subexpressions to evaluate" parent="sicp-index-184c6a1e4f6ab964"}
:::

::: tp-index {ref="sicp-index-9dc8610e7d2fa106" title="ev_literal" sort-key="ev literal"}
:::

::: tp-index {ref="sicp-index-5abe76475b02f207" title="ev_name" sort-key="ev name"}
:::

::: tp-index {ref="sicp-index-9b62726f711888c3" title="ev_lambda" sort-key="ev lambda"}
:::

::: tp-index {ref="sicp-index-f4a6cc82a386b895" title="procedure application" sort-key="procedure application" parent="sicp-index-184c6a1e4f6ab964"}
:::

::: tp-index {ref="sicp-index-ef2ed1127963bc9d" title="combinations" sort-key="combinations" parent="sicp-index-184c6a1e4f6ab964"}
:::

::: tp-index {ref="sicp-index-c66a9d4bdb640c59" title="stack usage" sort-key="stack usage" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-f2cc482d7a3e6e53" title="framed-stack discipline" sort-key="framed stack discipline"}
:::

::: tp-index {ref="sicp-index-4ac10d6954b6eb8d" title="framed" sort-key="framed" parent="sicp-index-330740803fbcad84"}
:::

::: tp-index {ref="sicp-index-330740803fbcad84" title="stack" sort-key="stack"}
:::

::: tp-index {ref="sicp-index-b1c2fec87866a458" title="ev_operator_combination" sort-key="ev operator combination"}
:::

::: tp-index {ref="sicp-index-f79255bde74e03a7" title="ev_application" sort-key="ev application"}
:::

::: tp-index {ref="sicp-index-24075d1295a11d30" title="operand evaluation" sort-key="operand evaluation" parent="sicp-index-184c6a1e4f6ab964"}
:::

::: tp-index {ref="sicp-index-9344766cbf55f6ab" title="empty_arglist" sort-key="empty arglist"}
:::

::: tp-index {ref="sicp-index-5db8cc4c711e98d5" title="adjoin_arg" sort-key="adjoin arg"}
:::

::: tp-index {ref="sicp-index-4e8eedaadc512c09" title="is_last_argument_expression" sort-key="is last argument expression"}
:::

::: tp-index {ref="sicp-index-92428f1d53e274f7" title="evlis tail recursion" sort-key="evlis tail recursion"}
:::

::: tp-index {ref="sicp-index-0e40f14e03524d12" title="Wand, Mitchell" sort-key="Wand, Mitchell"}
:::

::: tp-index {ref="sicp-index-9e44357b8051c4e0" title="in explicit-control evaluator" sort-key="in explicit control evaluator" parent="sicp-index-0259c3451d6b408c"}
:::

::: tp-index {ref="sicp-index-0259c3451d6b408c" title="order of evaluation" sort-key="order of evaluation"}
:::

::: tp-index {ref="sicp-index-eb521a220e255ab3" title="apply_dispatch" sort-key="apply dispatch"}
:::

::: tp-index {ref="sicp-index-76aa65f60d24fb0b" title="primitive procedures" sort-key="primitive procedures" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-dd44de523c63a7b0" title="primitive_apply" sort-key="primitive apply"}
:::

::: tp-index {ref="sicp-index-1bdf0fe565526a6a" title="compound procedures" sort-key="compound procedures" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-6c5986262f0cbd5c" title="compound_apply" sort-key="compound apply"}
:::

::: tp-index {ref="sicp-index-e8165df986f303c6" title="ev_sequence_start" sort-key="ev sequence start"}
:::

::: tp-index {ref="sicp-index-9dcbf7d0d4a05c24" title="ev_sequence" sort-key="ev sequence"}
:::

::: tp-index {ref="sicp-index-95f66ac931ecabf8" title="explicit-control evaluator and" sort-key="explicit control evaluator and" parent="sicp-index-fdb9a362148f51df"}
:::

::: tp-index {ref="sicp-index-fdb9a362148f51df" title="tail recursion" sort-key="tail recursion"}
:::

::: tp-index {ref="sicp-index-0ae61088a4ca60ea" title="handling in explicit-control evaluator" sort-key="handling in explicit control evaluator" parent="sicp-index-b7ffd8b457603297"}
:::

::: tp-index {ref="sicp-index-b7ffd8b457603297" title="return statement" sort-key="return statement"}
:::

::: tp-index {ref="sicp-index-e7724a15ab28d5c1" title="tail-recursive evaluator" sort-key="tail recursive evaluator"}
:::

::: tp-index {ref="sicp-index-045964364de0588b" title="tail recursion and" sort-key="tail recursion and" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-4d18309d032debec" title="metacircular evaluator for JavaScript" sort-key="metacircular evaluator for JavaScript"}
:::

::: tp-index {ref="sicp-index-d34d1ef5296f53b7" title="metacircular evaluator and" sort-key="metacircular evaluator and" parent="sicp-index-fdb9a362148f51df"}
:::

::: tp-index {ref="sicp-index-43e9904c0295bc2a" title="tail recursion and" sort-key="tail recursion and" parent="sicp-index-b7ffd8b457603297"}
:::

::: tp-index {ref="sicp-index-48b2b8b37be42e48" title="without tail recursion" sort-key="without tail recursion" parent="sicp-index-38ab4fad11e16aa4"}
:::

::: tp-index {ref="sicp-index-38ab4fad11e16aa4" title="ev-sequence" sort-key="ev-sequence"}
:::

::: tp-index {ref="sicp-index-e2331800791dc8e8" title="implemented by procedure call" sort-key="implemented by procedure call" parent="sicp-index-b89d42c750ee33b6"}
:::

::: tp-index {ref="sicp-index-b89d42c750ee33b6" title="iterative process" sort-key="iterative process"}
:::

::: tp-index {ref="sicp-index-269f7754471994c0" title="assignments" sort-key="assignments" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-730714c12dec3d00" title="ev_assignment" sort-key="ev assignment"}
:::

::: tp-index {ref="sicp-index-4594dbea26f2a50e" title="ev_function_declaration" sort-key="ev function declaration"}
:::

::: tp-index {ref="sicp-index-b86542f1fa84baa5" title="ev_declaration" sort-key="ev declaration"}
:::

::: tp-index {ref="sicp-index-5ae47e7cfcbdaa95" title="adding to explicit-control evaluator" sort-key="adding to explicit control evaluator" parent="sicp-index-639683ea401d1db2"}
:::

::: tp-index {ref="sicp-index-639683ea401d1db2" title="derived component" sort-key="derived component"}
:::

::: tp-index {ref="sicp-index-b003e28c0369fb99" title="derived expressions" sort-key="derived expressions" parent="sicp-index-184c6a1e4f6ab964"}
:::

::: tp-index {ref="sicp-index-b631262fc430592b" title="special forms (additional)" sort-key="special forms (additional)" parent="sicp-index-184c6a1e4f6ab964"}
:::

::: tp-index {ref="sicp-index-85d689070acc2cde" title="syntactic forms (additional)" sort-key="syntactic forms (additional)" parent="sicp-index-184c6a1e4f6ab964"}
:::

::: tp-index {ref="sicp-index-3e4c3a64be11e3cc" title="normal-order evaluation" sort-key="normal order evaluation" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-8e39bce06944a5dc" title="in explicit-control evaluator" sort-key="explicit" parent="sicp-index-22cd22372047a3b5"}
:::

::: tp-index {ref="sicp-index-22cd22372047a3b5" title="normal-order evaluation" sort-key="normal order evaluation"}
:::

::: tp-index {ref="sicp-index-ee7c4e022a979915" title="running" sort-key="running" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-7911eaa7ba91890e" title="models of evaluation" sort-key="models of evaluation"}
:::

::: tp-index {ref="sicp-index-6462ad8e370a3a2c" title="models of" sort-key="models of" parent="sicp-index-62b0e242bdd22644"}
:::

::: tp-index {ref="sicp-index-62b0e242bdd22644" title="evaluation" sort-key="evaluation"}
:::

::: tp-index {ref="sicp-index-4e16c2eb828f7b3e" title="driver loop" sort-key="driver loop" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-dc5e4f900fd3f982" title="in explicit-control evaluator" sort-key="explicit" parent="sicp-index-c290f7d49c1903d6"}
:::

::: tp-index {ref="sicp-index-c290f7d49c1903d6" title="driver loop" sort-key="driver loop"}
:::

::: tp-index {ref="sicp-index-5f9d0f80084d232c" title="the-global-environment" sort-key="the-global-environment"}
:::

::: tp-index {ref="sicp-index-82eaaa8e6e83e17a" title="get-global-environment" sort-key="get-global-environment"}
:::

::: tp-index {ref="sicp-index-dacd3bc07a53aa6b" title="explicit-control evaluator" sort-key="explicit control evaluator" parent="sicp-index-e088af5cbafcb6bc"}
:::

::: tp-index {ref="sicp-index-e088af5cbafcb6bc" title="prompts" sort-key="prompts"}
:::

::: tp-index {ref="sicp-index-339a19e2f1fa7ff0" title="read_evaluate_print_loop" sort-key="read evaluate print loop"}
:::

::: tp-index {ref="sicp-index-bc5f64b1f9d9f409" title="print_result" sort-key="print result"}
:::

::: tp-index {ref="sicp-index-d845de48f42d53b9" title="in explicit-control evaluator" sort-key="in explicit control evaluator" parent="sicp-index-a5fd348dddd7d279"}
:::

::: tp-index {ref="sicp-index-a5fd348dddd7d279" title="error handling" sort-key="error handling"}
:::

::: tp-index {ref="sicp-index-20bd9063f3e0bf64" title="error handling" sort-key="error handling" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-a086b523d03c50db" title="unknown_component_type" sort-key="unknown component type"}
:::

::: tp-index {ref="sicp-index-52cd613e2466c662" title="unknown_function_type" sort-key="unknown function type"}
:::

::: tp-index {ref="sicp-index-9a8a1090e976317f" title="signal_error" sort-key="signal error"}
:::

::: tp-index {ref="sicp-index-0ba1e2dc3cdf3fe4" title="controller" sort-key="controller" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-34905b618b345945" title="machine model" sort-key="machine model" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-bbad99c4487d222e" title="eceval" sort-key="eceval"}
:::

::: tp-index {ref="sicp-index-b0838c2c4a435ec9" title="the_global_environment" sort-key="the global environment"}
:::

::: tp-index {ref="sicp-index-3bf349ca55e94ae8" title="monitoring performance (stack use)" sort-key="monitoring performance (stack use)" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-94382456855f5e83" title="as machine-design tool" sort-key="machine" parent="sicp-index-f1f604fc141a8b4c"}
:::

::: tp-index {ref="sicp-index-f1f604fc141a8b4c" title="simulation" sort-key="simulation"}
:::

::: tp-index {ref="sicp-index-4dd08bfd960a319b" title="monitored-stack version" sort-key="monitored stack version" parent="sicp-index-bc5f64b1f9d9f409"}
:::

::: tp-index {ref="sicp-index-aed93cd952271440" title="tail recursion" sort-key="tail recursion" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-bff5c49422dd5442" title="stack usage, interpreted" sort-key="stack usage, interpreted" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-57b3d915dafe4c1d" title="factorial" sort-key="factorial" see-also='[{"ref":"sicp-index-57b3d915dafe4c1d","label":"factorial"}]'}
:::

::: tp-index {ref="sicp-index-ab5ac2b04b762a08" title="stack usage, interpreted" sort-key="stack usage, interpreted" parent="sicp-index-d1a9adb7f322dd07"}
:::

::: tp-index {ref="sicp-index-d1a9adb7f322dd07" title="fib" sort-key="fib"}
:::

::: tp-index {ref="sicp-index-b2ba69fdb092e8d2" title="tree-recursive version" sort-key="tree recursive version" parent="sicp-index-d1a9adb7f322dd07"}
:::

::: tp-index {ref="sicp-index-0129c16a28d9e4bd" title="error handling" sort-key="error handling" parent="sicp-index-2ad97e2df8049650"}
:::

::: tp-index {ref="sicp-index-2ad97e2df8049650" title="C" sort-key="C"}
:::

::: tp-index {ref="sicp-index-307635e0bcc6970e" title="UNIX" sort-key="UNIX"}
:::

::: tp-index {ref="sicp-index-e470c758619c2700" title="DOS/Windows" sort-key="DOS/Windows"}
:::

::: tp-index {ref="sicp-index-071575203a3c5c0d" title="Macintosh" sort-key="Macintosh"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="BAT82" label="Batali 1982" id="bib-bat82"}
Batali, John, Neil Mayle, Howard Shrobe, Gerald Jay Sussman, and Daniel Weise. 1982. The Scheme-81 architecture—System and chip. In *Proceedings of the MIT Conference on Advanced Research in VLSI,* edited by Paul Penfield, Jr. Dedham, MA: Artech House.
:::

::: tp-biblio {ref="WAN80" label="Wand 1980" id="bib-wan80"}
Wand, Mitchell. 1980. Continuation-based program transformation strategies. *Journal of the ACM* 27(1):164–180.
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
