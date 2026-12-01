---
exerciseNumbering:
  enabled: true
  start: 31
  prefix: "5."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [5, 5]
figureNumbering:
  enabled: true
  start: 17
  prefix: "5."
math: latexmath
---

## Compilation:tp-ref:{href="!sicp-index-a229eab070dffef0" silent id="index-occ-3370" data-index-range="start"} {#5.5-compilation}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 534](original/sicp.pdf#page=534)

The explicit-control evaluator of section 5.4 is a register machine whose controller interprets Scheme programs. In this section we will see how to run Scheme programs on a register machine whose controller is not a Scheme interpreter.

The explicit-control evaluator machine is:tp-ref:{href="!sicp-index-6619efb210fe13a3" silent id="index-occ-3371"}:tp-ref:{href="!sicp-index-e7c778d51efb46c2" silent id="index-occ-3372"} universal—it can carry out any computational process that can be described in Scheme. The evaluator's controller orchestrates the use of its data paths to perform the desired computation. Thus, the evaluator's data paths are universal: They are sufficient to perform any computation we desire, given an appropriate controller.:tp-ref:{href="^5-31"}

Commercial:tp-ref:{href="!sicp-index-fd0ea68c05af1dfc" silent id="index-occ-3373"}:tp-ref:{href="!sicp-index-750443401cbfb9c6" silent id="index-occ-3374"} general-purpose computers are register machines organized around a collection of registers and operations that constitute an efficient and convenient universal set of data paths. The controller for a general-purpose machine is an interpreter for a register-machine language like the one we have been using. This language is called the:tp-ref:{href="!sicp-index-dbed656f4f9a7597" silent id="index-occ-3375"} *native language* of the machine, or simply:tp-ref:{href="!sicp-index-8c10fecab3606e53" silent id="index-occ-3376"} *machine language*. Programs written in machine language are sequences of instructions that use the machine's data paths. For example, the:tp-ref:{href="!sicp-index-89663750c5f488f7" silent id="index-occ-3377"} explicit-control evaluator's instruction sequence can be thought of as a machine-language program for a general-purpose computer rather than as the controller for a specialized interpreter machine.:tp-ref:{href="!sicp-index-8187e7a6fe1d705b" silent id="index-occ-3378" data-index-range="start"}:tp-ref:{href="!sicp-index-e43e37afbdf89150" silent id="index-occ-3379" data-index-range="start"}

There are two common strategies for bridging the gap between higher-level languages and register-machine languages. The explicit-control evaluator illustrates the strategy of interpretation. An interpreter written in the native language of a machine configures the machine to execute programs written in a language (called the:tp-ref:{href="!sicp-index-8a568b1254d1bc03" silent id="index-occ-3380"} *source language*) that may differ from the native language of the machine performing the evaluation. The primitive procedures of the source language are implemented as a library of subroutines written in the native language of the given machine. A program to be interpreted (called the:tp-ref:{href="!sicp-index-0b69d722b81d0314" silent id="index-occ-3381"} *source program*) is represented as a data structure. The interpreter traverses this data structure, analyzing the source program. As it does so, it simulates the intended behavior of the source program by calling appropriate primitive subroutines from the library.

In this section, we explore the alternative strategy of * compilation*. A compiler for a given source language and machine translates a source program into an equivalent program (called the:tp-ref:{href="!sicp-index-ff89b121e1c07a5a" silent id="index-occ-3382"} *object program*) written in the machine's native language. The compiler that we implement in this section translates programs written in Scheme into sequences of instructions to be executed using the explicit-control evaluator machine's data paths.:tp-ref:{href="^5-32"}

Compared with interpretation, compilation can provide a great increase in the efficiency of program execution, as we will explain below in the overview of the compiler. On the other hand, an interpreter provides a more powerful environment for interactive program development and debugging, because the source program being executed is available at run time to be examined and modified. In addition, because the entire library of primitives is present, new programs can be constructed and added to the system during debugging.

In view of the complementary advantages of compilation and interpretation, modern program-development environments pursue a mixed strategy. Lisp interpreters are generally organized so that interpreted procedures and compiled procedures can call each other. This enables a programmer to compile those parts of a program that are assumed to be debugged, thus gaining the efficiency advantage of compilation, while retaining the interpretive mode of execution for those parts of the program that are in the flux of interactive development and debugging. In section 5.5.7, after we have implemented the compiler, we will show how to interface it with our interpreter to produce an integrated interpreter-compiler development system.:tp-ref:{href="!sicp-index-8187e7a6fe1d705b" silent id="index-occ-3385" data-index-range="end"}:tp-ref:{href="!sicp-index-e43e37afbdf89150" silent id="index-occ-3386" data-index-range="end"}:tp-ref:{href="!sicp-index-a229eab070dffef0" silent id="index-occ-3387" data-index-range="end"}

#### An overview of the compiler:tp-ref:{href="!sicp-index-380c27ce73850f3f" silent id="index-occ-3388" data-index-range="start"}:tp-ref:{href="!sicp-index-c51669737d8e34d7" silent id="index-occ-3389" data-index-range="start"} {.unnumbered}

Our compiler is much like our interpreter, both in its structure and in the function it performs. Accordingly, the mechanisms used by the compiler for analyzing expressions will be similar to those used by the interpreter. Moreover, to make it easy to interface compiled and interpreted code, we will design the compiler to generate code that obeys the same conventions of:tp-ref:{href="!sicp-index-25a6756f28104ffc" silent id="index-occ-3390"} register usage as the interpreter: The environment will be kept in the `env` register, argument lists will be accumulated in `argl`, a procedure to be applied will be in `proc`, procedures will return their answers in `val`, and the location to which a procedure should return will be kept in `continue`. In general, the compiler translates a source program into an object program that performs essentially the same register operations as would the interpreter in evaluating the same source program.:tp-ref:{href="!sicp-index-d01305cacb2d04ef" silent id="index-occ-3391" data-index-range="start"}

This description suggests a strategy for implementing a rudimentary compiler: We traverse the expression in the same way the interpreter does. When we encounter a register instruction that the interpreter would perform in evaluating the expression, we do not execute the instruction but instead accumulate it into a sequence. The resulting sequence of instructions will be the object code. Observe the:tp-ref:{href="!sicp-index-7a4e8230e9638c0b" silent id="index-occ-3392"} efficiency advantage of compilation over interpretation. Each time the interpreter evaluates an expression—for example, `(f 84 96)`—it performs the work of classifying the expression (discovering that this is a procedure application) and testing for the end of the operand list (discovering that there are two operands). With a compiler, the expression is analyzed only once, when the instruction sequence is generated at compile time. The object code produced by the compiler contains only the instructions that evaluate the operator and the two operands, assemble the argument list, and apply the procedure (in `proc`) to the arguments (in `argl`).

This is the same kind of optimization we implemented in the:tp-ref:{href="!sicp-index-dd0bbf5dffb59d7c" silent id="index-occ-3393"} analyzing evaluator of section 4.1.7. But there are further opportunities to gain efficiency in compiled code. As the interpreter runs, it follows a process that must be applicable to any expression in the language. In contrast, a given segment of compiled code is meant to execute some particular expression. This can make a big difference, for example in the use of the stack to save registers. When the interpreter evaluates an expression, it must be prepared for any contingency. Before evaluating a subexpression, the interpreter saves all registers that will be needed later, because the subexpression might require an arbitrary evaluation. A compiler, on the other hand, can exploit the structure of the particular expression it is processing to generate code that avoids unnecessary stack operations.

As a case in point, consider the combination `(f 84 96)`. Before the interpreter evaluates the operator of the combination, it prepares for this evaluation by saving the registers containing the operands and the environment, whose values will be needed later. The interpreter then evaluates the operator to obtain the result in `val`, restores the saved registers, and finally moves the result from `val` to `proc`. However, in the particular expression we are dealing with, the operator is the symbol `f`, whose evaluation is accomplished by the machine operation `lookup-variable-value`, which does not alter any registers. The compiler that we implement in this section will take advantage of this fact and generate code that evaluates the operator using the instruction

```scheme
(assign proc (op lookup-variable-value) (const f) (reg env))
```

This code not only avoids the unnecessary saves and restores but also assigns the value of the lookup directly to `proc`, whereas the interpreter would obtain the result in `val` and then move this to `proc`.

A compiler can also optimize access to the environment. Having analyzed the code, the compiler can in many cases know in which frame a particular variable will be located and access that frame directly, rather than performing the `lookup-variable-value` search. We will discuss how to implement such variable access in section 5.5.6. Until then, however, we will focus on the kind of register and stack optimizations described above. There are many other optimizations that can be performed by a compiler, such as coding primitive operations "in line" instead of using a general `apply` mechanism (see exercise 5.38); but we will not emphasize these here. Our main goal in this section is to illustrate the compilation process in a simplified (but still interesting) context.:tp-ref:{href="!sicp-index-d01305cacb2d04ef" silent id="index-occ-3394" data-index-range="end"}:tp-ref:{href="!sicp-index-c51669737d8e34d7" silent id="index-occ-3395" data-index-range="end"}

::::: tp-note {ref="5-31" number="31" id="note-5-31"}
This is a theoretical statement. We are not claiming that the evaluator's data paths are a particularly convenient or efficient set of data paths for a general-purpose computer. For example, they are not very good for implementing high-performance floating-point calculations or calculations that intensively manipulate bit vectors.
:::::

::::: tp-note {ref="5-32" number="32" id="note-5-32"}
Actually, the machine that runs compiled code can be simpler than the interpreter machine, because we:tp-ref:{href="!sicp-index-25a6756f28104ffc" silent id="index-occ-3383"}  won't use the `exp` and `unev` registers. The interpreter used these to hold pieces of unevaluated  expressions.  With the compiler, however, these  expressions  get built into the compiled code that the register machine will run. For the same reason,:tp-ref:{href="!sicp-index-f77c5495975b8bce" silent id="index-occ-3384"}  we don't need the machine operations that deal with  expression  syntax. But compiled code will use a few additional machine operations (to represent compiled procedure objects) that didn't appear in the explicit-control evaluator machine.
:::::

### Structure of the Compiler:tp-ref:{href="!sicp-index-bc092859a14f1b83" silent id="index-occ-3396" data-index-range="start"} {#5.5.1-structure-of-the-compiler}

In section 4.1.7 we modified our original metacircular interpreter to separate:tp-ref:{href="!sicp-index-dd0bbf5dffb59d7c" silent id="index-occ-3397"} analysis from execution. We analyzed each expression to produce an execution procedure that took an environment as argument and performed the required operations. In our compiler, we will do essentially the same analysis. Instead of producing execution procedures, however, we will generate sequences of instructions to be run by our register machine.

The procedure`compile` is the top-level dispatch in the compiler. It corresponds to the `eval`procedure of section 4.1.1, the `analyze`procedure of section 4.1.7, and the `eval-dispatch` entry point of the explicit-control-evaluator in section 5.4.1. The compiler, like the interpreters, uses the:tp-ref:{href="!sicp-index-ca35a0978c986775" silent id="index-occ-3398"} expression-syntax procedures defined in section 4.1.2.:tp-ref:{href="^5-33"}`Compile` performs a case analysis on the syntactic type of the expression to be compiled. For each type of expression, it dispatches to a specialized:tp-ref:{href="!sicp-index-1f4d24bd563e2f75" silent id="index-occ-3399"} *code generator*::tp-ref:{href="!sicp-index-02f18bd4984a3274" silent id="index-occ-3400"}

```scheme
(define (compile exp target linkage)
  (cond ((self-evaluating? exp)
         (compile-self-evaluating exp target linkage))
        ((quoted? exp) (compile-quoted exp target linkage))
        ((variable? exp)
         (compile-variable exp target linkage))
        ((assignment? exp)
         (compile-assignment exp target linkage))
        ((definition? exp)
         (compile-definition exp target linkage))
        ((if? exp) (compile-if exp target linkage))
        ((lambda? exp) (compile-lambda exp target linkage))
        ((begin? exp)
         (compile-sequence (begin-actions exp)
                           target
                           linkage))
        ((cond? exp) (compile (cond->if exp) target linkage))
                               ((application? exp)
                                (compile-application exp target linkage))
                               (else
                                (error "Unknown expression type - - COMPILE" exp))))
```

#### Targets and linkages {.unnumbered}

`Compile` and the code generators that it calls take two:tp-ref:{href="!sicp-index-5940a2700f36b340" silent id="index-occ-3401"} arguments in addition to the expression to compile. There is a:tp-ref:{href="!sicp-index-2528142c96c90faf" silent id="index-occ-3402"} *target*, which specifies the register in which the compiled code is to return the value of the expression. There is also a:tp-ref:{href="!sicp-index-6c44efbcad43bc35" silent id="index-occ-3403"} *linkage descriptor*, which describes how the code resulting from the compilation of the expression should proceed when it has finished its execution. The linkage descriptor can require the code to do one of the following three things:
- proceed to the next instruction in sequence (this is specified by the linkage descriptor:tp-ref:{href="!sicp-index-962986c726a65ba0" silent id="index-occ-3404"} `next`),
- return from the procedure being compiled (this is specified by the linkage descriptor:tp-ref:{href="!sicp-index-7726bd5b7a00aaa9" silent id="index-occ-3405"} `return`), or
- jump to a named entry point (this is specified by using the designated label as the linkage descriptor).

For example, compiling the expression `5` (which is self-evaluating) with a target of the `val` register and a linkage of `next` should produce the instruction

```scheme
(assign val (const 5))
```

Compiling the same expression with a linkage of `return` should produce the instructions

```scheme
(assign val (const 5))
(goto (reg continue))
```

In the first case, execution will continue with the next instruction in the sequence. In the second case, we will return from a procedure call. In both cases, the value of the expression will be placed into the target `val` register.

#### Instruction sequences and stack usage:tp-ref:{href="!sicp-index-aaab1509f21d5a4b" silent id="index-occ-3406" data-index-range="start"} {.unnumbered}

Each code generator returns an:tp-ref:{href="!sicp-index-4a8a0133794a4802" silent id="index-occ-3407"} *instruction sequence* containing the object code it has generated for the expression. Code generation for a compound expression is accomplished by combining the output from simpler code generators for component expressions, just as evaluation of a compound expression is accomplished by evaluating the component expressions.

The simplest method for combining instruction sequences is a procedure called:tp-ref:{href="!sicp-index-98a6a46565d7f5f1" silent id="index-occ-3408"} `append-instruction-sequences`. It takes as arguments any number of instruction sequences that are to be executed sequentially; it appends them and returns the combined sequence. That is, if :latexmath:`seq_1` and :latexmath:`seq_2` are sequences of instructions, then evaluating

(append-instruction-sequences :latexmath:`seq_1` :latexmath:`seq_2`)

produces the sequence

:latexmath:`seq_1` :latexmath:`seq_2`

Whenever registers might need to be saved, the compiler's code generators use:tp-ref:{href="!sicp-index-071f5348f91af04b" silent id="index-occ-3409"} `preserving`, which is a more subtle method for combining instruction sequences. `Preserving` takes three arguments: a set of registers and two instruction sequences that are to be executed sequentially. It appends the sequences in such a way that the contents of each register in the set is preserved over the execution of the first sequence, if this is needed for the execution of the second sequence. That is, if the first sequence modifies the register and the second sequence actually needs the register's original contents, then `preserving` wraps a `save` and a `restore` of the register around the first sequence before appending the sequences. Otherwise, `preserving` simply returns the appended instruction sequences. Thus, for example,

(preserving (list :latexmath:`reg_1` :latexmath:`reg_2`) :latexmath:`seq_1` :latexmath:`seq_2`)

produces one of the following four sequences of instructions, depending on how *seq*:latexmath:`_1` and *seq*:latexmath:`_2` use *reg*:latexmath:`_1` and *reg*:latexmath:`_2`:



```latexmath
\begin{array}{l|l|l|l} \textit{seq}_1 & \texttt{(save}\ \textit{reg}_1\texttt{)} & \texttt{(save}\ \textit{reg}_2\texttt{)} & \texttt{(save}\ \textit{reg}_2\texttt{)} \\ \textit{seq}_2 & \textit{seq}_1 & \textit{seq}_1 & \texttt{(save}\ \textit{reg}_1\texttt{)} \\ & \texttt{(restore}\ \textit{reg}_1\texttt{)} & \texttt{(restore}\ \textit{reg}_2\texttt{)} & \textit{seq}_1 \\ & \textit{seq}_2 & \textit{seq}_2 & \texttt{(restore}\ \textit{reg}_1\texttt{)} \\ & & & \texttt{(restore}\ \textit{reg}_2\texttt{)} \\ & & & \textit{seq}_2 \end{array}
```



By using `preserving` to combine instruction sequences the compiler avoids unnecessary:tp-ref:{href="!sicp-index-4602611cacc79e59" silent id="index-occ-3410"} stack operations. This also isolates the details of whether or not to generate `save` and `restore` instructions within the `preserving`procedure, separating them from the concerns that arise in writing each of the individual code generators. In fact no `save` or `restore` instructions are explicitly produced by the code generators.

In principle, we could represent an instruction sequence simply as a list of instructions. `Append-instruction-sequences` could then combine instruction sequences by performing an ordinary list `append`. However, `preserving` would then be a complex operation, because it would have to analyze each instruction sequence to determine how the sequence uses its registers. `Preserving` would be inefficient as well as complex, because it would have to analyze each of its instruction sequence arguments, even though these sequences might themselves have been constructed by calls to `preserving`, in which case their parts would have already been analyzed. To avoid such repetitious analysis we will associate with each instruction sequence some information about its register use. When we construct a basic instruction sequence we will provide this information explicitly, and the procedures that combine instruction sequences will derive register-use information for the combined sequence from the information associated with the sequences being combined.

An instruction sequence will contain three pieces of information:
- the set of registers that must be initialized before the instructions in the sequence are executed (these registers are said to be *needed* by the sequence),
- the set of registers whose values are modified by the instructions in the sequence, and
- the actual instructions (also called *statements*) in the sequence.
We will represent an instruction sequence as a list of its three parts. The constructor for instruction sequences is thus:tp-ref:{href="!sicp-index-c95aee37836ec6d8" silent id="index-occ-3411"}

```scheme
(define (make-instruction-sequence needs modifies statements)
  (list needs modifies statements))
```

For example, the two-instruction sequence that looks up the value of the variable `x` in the current environment, assigns the result to `val`, and then returns, requires registers `env` and `continue` to have been initialized, and modifies register `val`. This sequence would therefore be constructed as

```scheme
(make-instruction-sequence '(env continue) '(val)
      '((assign val
            (op lookup-variable-value) (const x) (reg env))
      (goto (reg continue))))
```

The procedures for combining instruction sequences are shown in section 5.5.4.:tp-ref:{href="!sicp-index-aaab1509f21d5a4b" silent id="index-occ-3412" data-index-range="end"}:tp-ref:{href="!sicp-index-5d25ce39024bfdb3" silent id="index-occ-3413" data-index-range="end"}


:strong:` `{id="sicp-exercise-5-31" data-sicp-exercise data-numbering="exercise"} In evaluating a:tp-ref:{href="!sicp-index-4602611cacc79e59" silent id="index-occ-3414"}:tp-ref:{href="!sicp-index-071f5348f91af04b" silent id="index-occ-3415"} procedure application, the explicit-control evaluator always saves and restores the `env` register around the evaluation of the operator, saves and restores `env` around the evaluation of each operand (except the final one), saves and restores `argl` around the evaluation of each operand, and saves and restores `proc` around the evaluation of the operand sequence. For each of the following combinations, say which of these `save` and `restore` operations are superfluous and thus could be eliminated by the compiler's `preserving` mechanism:

```scheme
(f 'x 'y)

      ((f) 'x 'y)

      (f (g 'x) y)

      (f (g 'x) 'y)
```


::: tp-scheme-playground-question {id="sicp-exercise-5-32" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-32.md"}
:::



::::: tp-note {ref="5-33" number="33" id="note-5-33"}
Notice, however, that our compiler is a Scheme program, and the syntax procedures that it uses to manipulate expressions are the actual Scheme procedures used with the metacircular evaluator. For the explicit-control evaluator, in contrast, we assumed that equivalent syntax operations were available as operations for the register machine. (Of course, when we simulated the register machine in Scheme, we used the actual Scheme procedures in our register machine simulation.)
:::::

### Compiling Expressions {#5.5.2-compiling-expressions}

In this section and the next we implement the code generators to which the `compile`procedure dispatches.

#### Compiling linkage code {.unnumbered}

In general, the output of each code generator will end with instructions—generated by the:tp-ref:{href="!sicp-index-15b42b1d5d1a9155" silent id="index-occ-3418"} procedure`compile-linkage`—that implement the required linkage. If the linkage is `return` then we must generate the instruction `(goto (reg continue))`. This needs the `continue` register and does not modify any registers. If the linkage is `next`, then we needn't include any additional instructions. Otherwise, the linkage is a label, and we generate a `goto` to that label, an instruction that does not need or modify any registers.:tp-ref:{href="^5-34"}:tp-ref:{href="!sicp-index-98998dd28846a0a1" silent id="index-occ-3425"}

```scheme
(define (compile-linkage linkage)
  (cond ((eq? linkage 'return)
         (make-instruction-sequence '(continue) '()
          '((goto (reg continue)))))
        ((eq? linkage 'next)
         (empty-instruction-sequence))
        (else
         (make-instruction-sequence '() '()
          `((goto (label ,linkage)))))))
```

The linkage code is appended to an instruction sequence by `preserving` the `continue` register, since a `return` linkage will require the `continue` register: If the given instruction sequence modifies `continue` and the linkage code needs it, `continue` will be saved and restored.:tp-ref:{href="!sicp-index-e27ddd151e159306" silent id="index-occ-3426"}

```scheme
(define (end-with-linkage linkage instruction-sequence)
  (preserving '(continue)
   instruction-sequence
   (compile-linkage linkage)))
```

#### Compiling simple expressions {.unnumbered}

The code generators for:tp-ref:{href="!sicp-index-ce145bc70e05da09" silent id="index-occ-3427"}:tp-ref:{href="!sicp-index-20d858c04e0d49bf" silent id="index-occ-3428"} self-evaluating expressions, quotations, and variables construct instruction sequences that assign the required value to the target register and then proceed as specified by the linkage descriptor.:tp-ref:{href="!sicp-index-e4f284facca385a4" silent id="index-occ-3429"}:tp-ref:{href="!sicp-index-82531a4a97f70d3c" silent id="index-occ-3430"}

```scheme
(define (compile-self-evaluating exp target linkage)
  (end-with-linkage linkage
   (make-instruction-sequence '() (list target)
    `((assign ,target (const ,exp))))))

(define (compile-quoted exp target linkage)
  (end-with-linkage linkage
   (make-instruction-sequence '() (list target)
    `((assign ,target (const ,(text-of-quotation exp)))))))

(define (compile-variable exp target linkage)
  (end-with-linkage linkage
   (make-instruction-sequence '(env) (list target)
    `((assign ,target
              (op lookup-variable-value)
              (const ,exp)
              (reg env))))))
```

All these assignment instructions modify the target register, and the one that looks up a variable needs the `env` register.

Assignments and:tp-ref:{href="!sicp-index-03f39d54552e1d70" silent id="index-occ-3431"}:tp-ref:{href="!sicp-index-a861eb3b8b917d62" silent id="index-occ-3432"} definitions are handled much as they are in the interpreter. We recursively generate code that computes the value to be assigned to the variable, and append to it a two-instruction sequence that actually sets or defines the variable and assigns the value of the whole expression (the symbol `ok`) to the target register. The recursive compilation has target `val` and linkage `next` so that the code will put its result into `val` and continue with the code that is appended after it. The appending is done preserving `env`, since the environment is needed for setting or defining the variable and the code for the variable value could be the compilation of a complex expression that might modify the registers in arbitrary ways.:tp-ref:{href="!sicp-index-b5b2ab7d8cc499bb" silent id="index-occ-3433"}:tp-ref:{href="!sicp-index-0ce2fb0da3eb7522" silent id="index-occ-3434"}

```scheme
(define (compile-assignment exp target linkage)
  (let ((var (assignment-variable exp))
        (get-value-code
         (compile (assignment-value exp) 'val 'next)))
    (end-with-linkage linkage
     (preserving '(env)
      get-value-code
      (make-instruction-sequence '(env val) (list target)
       `((perform (op set-variable-value!)
                  (const ,var)
                  (reg val)
                  (reg env))
         (assign ,target (const ok))))))))

(define (compile-definition exp target linkage)
  (let ((var (definition-variable exp))
        (get-value-code
         (compile (definition-value exp) 'val 'next)))
    (end-with-linkage linkage
     (preserving '(env)
      get-value-code
      (make-instruction-sequence '(env val) (list target)
       `((perform (op define-variable!)
                  (const ,var)
                  (reg val)
                  (reg env))
         (assign ,target (const ok))))))))
```

The appended two-instruction sequence requires `env` and `val` and modifies the target. Note that although we preserve `env` for this sequence, we do not preserve `val`, because the `get-value-code` is designed to explicitly place its result in `val` for use by this sequence. (In fact, if we did preserve `val`, we would have a bug, because this would cause the previous contents of `val` to be restored right after the `get-value-code` is run.)

#### Compiling conditional expressions {.unnumbered}

The code for:tp-ref:{href="!sicp-index-7a5c992957fd8c17" silent id="index-occ-3435"} an `if expression` compiled with a given target and linkage has the form

:latexmath:`\langle compilation\ of\ predicate,\ target` val:latexmath:`,\ linkage` next:latexmath:`\rangle` (test (op false?) (reg val)) (branch (label false-branch)) true-branch :latexmath:`\langle compilation\ of\ consequent\ with\ given\ target\ and\ given\ linkage or` after-if:latexmath:`\rangle` false-branch :latexmath:`\langle compilation\ of\ alternative\ with\ given\ target\ and\ linkage\rangle` after-if

To generate this code, we compile the predicate, consequent, and alternative, and combine the resulting code with instructions to test the predicate result and with newly generated labels to mark the true and false branches and the end of the conditional.:tp-ref:{href="^5-35"} In this arrangement of code, we must branch around the true branch if the test is false. The only slight complication is in how the linkage for the true branch should be handled. If the linkage for the conditional is `return` or a label, then the true and false branches will both use this same linkage. If the linkage is `next`, the true branch ends with a jump around the code for the false branch to the label at the end of the conditional.:tp-ref:{href="!sicp-index-180b5d47b620444e" silent id="index-occ-3439"}

```scheme
(define (compile-if exp target linkage)
  (let ((t-branch (make-label 'true-branch))
        (f-branch (make-label 'false-branch))
        (after-if (make-label 'after-if)))
    (let ((consequent-linkage
           (if (eq? linkage 'next) after-if linkage)))
      (let ((p-code (compile (if-predicate exp) 'val 'next))
            (c-code
             (compile
              (if-consequent exp) target consequent-linkage))
            (a-code
             (compile (if-alternative exp) target linkage)))
        (preserving '(env continue)
         p-code
         (append-instruction-sequences
          (make-instruction-sequence '(val) '()
           `((test (op false?) (reg val))
             (branch (label ,f-branch))))
          (parallel-instruction-sequences
           (append-instruction-sequences t-branch c-code)
           (append-instruction-sequences f-branch a-code))
          after-if))))))
```

`Env` is preserved around the predicate code because it could be needed by the true and false branches, and `continue` is preserved because it could be needed by the linkage code in those branches. The code for the true and false branches (which are not executed sequentially) is appended using a special combiner `parallel-instruction-sequences` described in section 5.5.4.

Note that `cond` is a derived expression, so all that the compiler needs to do to handle it is to apply the `cond->if` transformer (from section 4.1.2) and compile the resulting `if` expression.

#### Compiling sequences {.unnumbered}

The compilation of:tp-ref:{href="!sicp-index-6b83b2087a6ea297" silent id="index-occ-3440"} sequences (from procedure bodies or explicit `begin` expressions) parallels their evaluation. Each expression of the sequence is compiled—the last expression with the linkage specified for the sequence, and the other expressions with linkage `next` (to execute the rest of the sequence). The instruction sequences for the individual expressions are appended to form a single instruction sequence, such that `env` (needed for the rest of the sequence) and `continue` (possibly needed for the linkage at the end of the sequence) are preserved.:tp-ref:{href="!sicp-index-e127492eb21014bc" silent id="index-occ-3441"}

```scheme
(define (compile-sequence seq target linkage)
  (if (last-exp? seq)
      (compile (first-exp seq) target linkage)
      (preserving '(env continue)
       (compile (first-exp seq) target 'next)
       (compile-sequence (rest-exps seq) target linkage))))
```

#### Compiling `lambda` expressions {.unnumbered}

Lambda expressions:tp-ref:{href="!sicp-index-cd8ea961cf6d0935" silent id="index-occ-3442"} construct procedures. The object code for a lambda expression must have the form

:latexmath:`\langle construct\ procedure\ object\ and\ assign\ it\ to\ target\ register\rangle` :latexmath:`\langle linkage\rangle`

When we compile the lambda expression, we also generate the code for the procedure body. Although the body won't be executed at the time of procedure construction, it is convenient to insert it into the object code right after the code for the `lambda`. If the linkage for the lambda expression is a label or `return`, this is fine. But if the linkage is `next`, we will need to skip around the code for the procedure body by using a linkage that jumps to a label that is inserted after the body. The object code thus has the form

:latexmath:`\langle construct\ procedure\ object\ and\ assign\ it\ to\ target\ register\rangle` :latexmath:`\langle code\ for\ given\ linkage\rangle\ or` (goto (label after-lambda)) :latexmath:`\langle compilation\ of\ procedure\ body\rangle` after-lambda

`Compile-lambda` generates the code for constructing the procedure object followed by the code for the procedure body. The procedure object will be constructed at run time by combining the current environment (the environment at the point of definition) with the entry point to the compiled procedure body (a newly generated label).:tp-ref:{href="^5-36"}:tp-ref:{href="!sicp-index-5f535b0844c1a3e3" silent id="index-occ-3447"}

```scheme
(define (compile-lambda exp target linkage)
  (let ((proc-entry (make-label 'entry))
        (after-lambda (make-label 'after-lambda)))
    (let ((lambda-linkage
           (if (eq? linkage 'next) after-lambda linkage)))
      (append-instruction-sequences
       (tack-on-instruction-sequence
        (end-with-linkage lambda-linkage
         (make-instruction-sequence '(env) (list target)
          `((assign ,target
                    (op make-compiled-procedure)
                    (label ,proc-entry)
                    (reg env)))))
        (compile-lambda-body exp proc-entry))
       after-lambda))))
```

`Compile-lambda` uses the special combiner `tack-on-instruction-sequence` (section 5.5.4) rather than `append-instruction-sequences` to append the procedure body to the lambda expression code, because the body is not part of the sequence of instructions that will be executed when the combined sequence is entered; rather, it is in the sequence only because that was a convenient place to put it.

`Compile-lambda-body` constructs the code for the body of the procedure. This code begins with a label for the entry point. Next come instructions that will cause the runtime evaluation environment to switch to the correct environment for evaluating the procedure body—namely, the definition environment of the procedure, extended to include the bindings of the formal parameters to the arguments with which the procedure is called. After this comes the code for the sequence of expressions that makes up the procedure body. The sequence is compiled with linkage return and target `val` so that it will end by returning from the procedure with the procedure result in `val`.:tp-ref:{href="!sicp-index-0ee3d296cf0db5d9" silent id="index-occ-3448"}

```scheme
(define (compile-lambda-body exp proc-entry)
  (let ((formals (lambda-parameters exp)))
    (append-instruction-sequences
     (make-instruction-sequence '(env proc argl) '(env)
      `(,proc-entry
        (assign env (op compiled-procedure-env) (reg proc))
        (assign env
                (op extend-environment)
                (const ,formals)
                (reg argl)
                (reg env))))
     (compile-sequence (lambda-body exp) 'val 'return))))
```

::::: tp-note {ref="5-34" number="34" id="note-5-34"}
This procedure uses a feature of Lisp called:tp-ref:{href="!sicp-index-26c707c51324dfe6" silent id="index-occ-3419"}:tp-ref:{href="!sicp-index-543239442e91b006" silent id="index-occ-3420"}:tp-ref:{href="!sicp-index-d719126231e12a41" silent id="index-occ-3421"}:tp-ref:{href="!sicp-index-ef511dc71bc5cfb1" silent id="index-occ-3422"}:tp-ref:{href="!sicp-index-3fda1ac2684fd085" silent id="index-occ-3423"}:tp-ref:{href="!sicp-index-4cd83cef90ffc831" silent id="index-occ-3424"} *backquote* (or *quasiquote*) that is handy for constructing lists. Preceding a list with a backquote symbol is much like quoting it, except that anything in the list that is flagged with a comma is evaluated. 



 For example, if the value of `linkage` is the symbol `branch25`, then the expression ``((goto (label ,linkage)))` evaluates to the list `((goto (label branch25)))`. Similarly, if the value of `x` is the list `(a b c)`, then ``(1 2 ,x)` evaluates to the list `(1 2 a)`.
:::::

::::: tp-note {ref="5-35" number="35" id="note-5-35"}
We can't just use the labels `true-branch`,`false-branch`, and `after-if` as shown above, because there might be more than one `if` in the program.:tp-ref:{href="!sicp-index-a4499d2253703313" silent id="index-occ-3436"}  The compiler uses the procedure`make-label` to generate labels. `Make-label` takes a symbol as argument and returns a new symbol that begins with the given symbol. For example, successive calls to `(make-label 'a)` would return `a1`, `a2`, and so on. `Make-label`:tp-ref:{href="!sicp-index-4ada22517c462f3e" silent id="index-occ-3437"} can be implemented similarly to the generation of unique variable names in the query language, as follows::tp-ref:{href="!sicp-index-4a5f80b59e931ca7" silent id="index-occ-3438"}

```scheme
(define label-counter 0)

(define (new-label-number)
  (set! label-counter (+ 1 label-counter))
  label-counter)

(define (make-label name)
  (string->symbol
    (string-append (symbol->string name)
                   (number->string (new-label-number)))))
```
:::::

::::: tp-note {ref="5-36" number="36" id="note-5-36"}
We need machine operations to implement a data structure for representing compiled procedures, analogous to the structure for compound procedures described in section 4.1.3::tp-ref:{href="!sicp-index-41339d4a5f3bfaac" silent id="index-occ-3443"}:tp-ref:{href="!sicp-index-df76b5ee77484bb2" silent id="index-occ-3444"}:tp-ref:{href="!sicp-index-b8374e982720f0c7" silent id="index-occ-3445"}:tp-ref:{href="!sicp-index-53824ee74d843940" silent id="index-occ-3446"} 

```scheme
(define (make-compiled-procedure entry env)
  (list 'compiled-procedure entry env))

(define (compiled-procedure? proc)
  (tagged-list? proc 'compiled-procedure))

(define (compiled-procedure-entry c-proc) (cadr c-proc))

(define (compiled-procedure-env c-proc) (caddr c-proc))
```
:::::

### Compiling Combinations:tp-ref:{href="!sicp-index-be6ba29c1366bc96" silent id="index-occ-3449" data-index-range="start"}:tp-ref:{href="!sicp-index-f0682e7a654681bd" silent id="index-occ-3450" data-index-range="start"} {#5.5.3-compiling-combinations}

The essence of the compilation process is the compilation of procedure applications. The code for a combination compiled with a given target and linkage has the form

:latexmath:`\langle compilation\ of\ operator,\ target` proc:latexmath:`,\ linkage` next:latexmath:`\rangle` :latexmath:`\langle evaluate\ operands\ and\ construct\ argument\ list\ in` argl:latexmath:`\rangle` :latexmath:`\langle compilation\ of\ procedure\ call\ with\ given\ target\ and\ linkage\rangle`

The registers `env`, `proc`, and `argl` may have to be saved and restored during evaluation of the operator and operands. Note that this is the only place in the compiler where a target other than `val` is specified.

The required code is generated by `compile-application`. This recursively compiles the operator, to produce code that puts the procedure to be applied into `proc`, and compiles the operands, to produce code that evaluates the individual operands of the application. The instruction sequences for the operands are combined (by `construct-arglist`) with code that constructs the list of arguments in `argl`, and the resulting argument-list code is combined with the procedure code and the code that performs the procedure call (produced by `compile-procedure-call`). In appending the code sequences, the `env` register must be preserved around the evaluation of the operator (since evaluating the operator might modify `env`, which will be needed to evaluate the operands), and the `proc` register must be preserved around the construction of the argument list (since evaluating the operands might modify `proc`, which will be needed for the actual procedure application). `Continue` must also be preserved throughout, since it is needed for the linkage in the procedure call.:tp-ref:{href="!sicp-index-6ea4f25adf5ce02f" silent id="index-occ-3451"}

```scheme
(define (compile-application exp target linkage)
  (let ((proc-code (compile (operator exp) 'proc 'next))
        (operand-codes
         (map (lambda (operand) (compile operand 'val 'next))
              (operands exp))))
    (preserving '(env continue)
     proc-code
     (preserving '(proc continue)
      (construct-arglist operand-codes)
      (compile-procedure-call target linkage)))))
```

The code to construct the argument list will evaluate each operand into `val` and then `cons` that value onto the argument list being accumulated in `argl`. Since we `cons` the arguments onto `argl` in sequence, we must start with the last argument and end with the first, so that the arguments will appear in order from first to last in the resulting list. Rather than waste an instruction by initializing `argl` to the empty list to set up for this sequence of evaluations, we make the first code sequence construct the initial `argl`. The general form of the argument-list construction is thus as follows:

:latexmath:`\langle compilation\ of\ last\ operand,\ targeted\ to` val:latexmath:`\rangle` (assign argl (op list) (reg val)) :latexmath:`\langle compilation\ of\ next\ operand,\ targeted\ to` val:latexmath:`\rangle` (assign argl (op cons) (reg val) (reg argl)) :latexmath:`\ldots` :latexmath:`\langle compilation\ of\ first\ operand,\ targeted\ to` val:latexmath:`\rangle` (assign argl (op cons) (reg val) (reg argl))

`Argl` must be preserved around each operand evaluation except the first (so that arguments accumulated so far won't be lost), and `env` must be preserved around each operand evaluation except the last (for use by subsequent operand evaluations).

Compiling this argument code is a bit tricky, because of the special treatment of the first operand to be evaluated and the need to preserve `argl` and `env` in different places. The `construct-arglist`procedure takes as arguments the code that evaluates the individual operands. If there are no operands at all, it simply emits the instruction

```scheme
(assign argl (const ()))
```

Otherwise, `construct-arglist` creates code that initializes `argl` with the last argument, and appends code that evaluates the rest of the arguments and adjoins them to `argl` in succession. In order to process the arguments from last to first, we must reverse the list of operand code sequences from the order supplied by `compile-application`.:tp-ref:{href="!sicp-index-a6322b090a20c4b0" silent id="index-occ-3452"}

```scheme
(define (construct-arglist operand-codes)
  (let ((operand-codes (reverse operand-codes)))
    (if (null? operand-codes)
        (make-instruction-sequence '() '(argl)
         '((assign argl (const ()))))
        (let ((code-to-get-last-arg
               (append-instruction-sequences
                (car operand-codes)
                (make-instruction-sequence '(val) '(argl)
                 '((assign argl (op list) (reg val)))))))
          (if (null? (cdr operand-codes))
              code-to-get-last-arg
              (preserving '(env)
               code-to-get-last-arg
               (code-to-get-rest-args
                (cdr operand-codes))))))))

(define (code-to-get-rest-args operand-codes)
  (let ((code-for-next-arg
         (preserving '(argl)
          (car operand-codes)
          (make-instruction-sequence '(val argl) '(argl)
           '((assign argl
              (op cons) (reg val) (reg argl)))))))
    (if (null? (cdr operand-codes))
        code-for-next-arg
        (preserving '(env)
         code-for-next-arg
         (code-to-get-rest-args (cdr operand-codes))))))
```

#### Applying procedures {.unnumbered}

After evaluating the elements of a combination, the compiled code must apply the procedure in `proc` to the arguments in `argl`. The code performs essentially the same dispatch as the `apply`procedure in the metacircular evaluator of section 4.1.1 or the `apply-dispatch` entry point in the explicit-control evaluator of section 5.4.1. It checks whether the procedure to be applied is a primitive procedure or a compiled procedure. For a primitive procedure, it uses `apply-primitive-procedure`; we will see shortly how it handles compiled procedures. The procedure-application code has the following form:

(test (op primitive-procedure?) (reg proc)) (branch (label primitive-branch)) compiled-branch :latexmath:`\langle code\ to\ apply\ compiled\ procedure\ with\ given\ target\ and\ appropriate\ linkage\rangle` primitive-branch (assign :latexmath:`\langle target\rangle` (op apply-primitive-procedure) (reg proc) (reg argl)) :latexmath:`\langle linkage \rangle` after-call

Observe that the compiled branch must skip around the primitive branch. Therefore, if the linkage for the original procedure call was `next`, the compound branch must use a linkage that jumps to a label that is inserted after the primitive branch. (This is similar to the linkage used for the true branch in `compile-if`.):tp-ref:{href="!sicp-index-1022f185ec33f152" silent id="index-occ-3453"}

```scheme
(define (compile-procedure-call target linkage)
  (let ((primitive-branch (make-label 'primitive-branch))
        (compiled-branch (make-label 'compiled-branch))
        (after-call (make-label 'after-call)))
    (let ((compiled-linkage
           (if (eq? linkage 'next) after-call linkage)))
      (append-instruction-sequences
       (make-instruction-sequence '(proc) '()
        `((test (op primitive-procedure?) (reg proc))
          (branch (label ,primitive-branch))))
       (parallel-instruction-sequences
        (append-instruction-sequences
         compiled-branch
         (compile-proc-appl target compiled-linkage))
        (append-instruction-sequences
         primitive-branch
         (end-with-linkage linkage
          (make-instruction-sequence '(proc argl)
                                     (list target)
           `((assign ,target
                     (op apply-primitive-procedure)
                     (reg proc)
                     (reg argl)))))))
       after-call))))
```

The primitive and compound branches, like the true and false branches in `compile-if`, are appended using `parallel-instruction-sequences` rather than the ordinary `append-instruction-sequences`, because they will not be executed sequentially.

#### Applying compiled procedures {.unnumbered}

The code that handles procedure application is the most subtle part of the compiler, even though the instruction sequences it generates are very short. A compiled procedure (as constructed by `compile-lambda`) has an entry point, which is a label that designates where the code for the procedure starts. The code at this entry point computes a result in `val`and returns by executing the instruction `(goto (reg continue))`.

Thus, we might expect the code for a compiled-procedure application (to be generated by `compile-proc-appl`) with a given target and linkage to look like this if the linkage is a label:

(assign continue (label proc-return)) (assign val (op compiled-procedure-entry) (reg proc)) (goto (reg val)) proc-return (assign :latexmath:`target` (reg val)) ; included if target is not val (goto (label :latexmath:`\langle linkage\rangle`)) ; linkage code

or like this if the linkage is `return`.

(save continue) (assign continue (label proc-return)) (assign val (op compiled-procedure-entry) (reg proc)) (goto (reg val)) proc-return (assign :latexmath:`\langle target\rangle` (reg val)) ; included if target is not val (restore continue) (goto (reg continue)) ; linkage code

This code sets up `continue` so that the procedure will return to a label `proc-return` and jumps to the procedure's entry point. The code at `proc-return` transfers the procedure's result from `val` to the target register (if necessary) and then jumps to the location specified by the linkage. (The linkage is always `return` or a label, because `compile-procedure-call` replaces a `next` linkage for the compound-procedure branch by an `after-call` label.)

In fact, if the target is not `val`, that is exactly the code our compiler will generate.:tp-ref:{href="^5-37"} Usually, however, the target is `val` (the only time the compiler specifies a different register is when targeting the evaluation of an operator to `proc`), so the procedure result is put directly into the target register and there is no need to return to a special location that copies it. Instead we simplify the code by setting up `continue` so that the procedure will "return" directly to the place specified by the caller's linkage:

:latexmath:`\langle set\ up` continue :latexmath:`for\ linkage\rangle` (assign val (op compiled-procedure-entry) (reg proc)) (goto (reg val))

If the linkage is a label, we set up `continue` so that the procedure will return to that label. (That is, the `(goto (reg continue))` the procedure ends with becomes equivalent to the `(goto (label linkage))` at `proc-return` above.)

```scheme
(assign continue (label linkage))
      (assign val (op compiled-procedure-entry) (reg proc))
      (goto (reg val))
```

If the linkage is `return`, we don't need to set up `continue` at all: It already holds the desired location. (That is, the `(goto (reg continue))` the procedure ends with goes directly to the place where the `(goto (reg continue))` at `proc-return` would have gone.)

```scheme
(assign val (op compiled-procedure-entry) (reg proc))
      (goto (reg val))
```

With this implementation of the `return` linkage, the compiler generates:tp-ref:{href="!sicp-index-43e9904c0295bc2a" silent id="index-occ-3454"}:tp-ref:{href="!sicp-index-a7cd4cd8ba82c079" silent id="index-occ-3455"}:tp-ref:{href="!sicp-index-93bcc239d5619d81" silent id="index-occ-3456"} tail-recursive code. Calling a procedure as the final step in a procedure body does a direct transfer, without saving any information on the stack.

Suppose instead that we had handled the case of a procedure call with a linkage of return and a target of `val` in the same way as for a non-`val` target. This would destroy tail recursion. Our system would still give the same value for any expression. But each time we called a procedure, we would save `continue` and return after the call to undo the (useless) save. These extra saves would accumulate during a nest of procedure calls.:tp-ref:{href="^5-38"}

`Compile-proc-appl` generates the above procedure-application code by considering four cases, depending on whether the target for the call is `val` and whether the linkage is `return`. Observe that the instruction sequences are declared to modify all the registers, since executing the procedure body can change the registers in arbitrary ways.:tp-ref:{href="^5-39"} Also note that the code sequence for the case with target `val` and linkage `return` is declared to need `continue`: Even though `continue` is not explicitly used in the two-instruction sequence, we must be sure that `continue` will have the correct value when we enter the compiled procedure.:tp-ref:{href="!sicp-index-6e3035c857af368d" silent id="index-occ-3467"}



:tp-ref:{href="!sicp-index-be6ba29c1366bc96" silent id="index-occ-3468" data-index-range="end"}:tp-ref:{href="!sicp-index-f0682e7a654681bd" silent id="index-occ-3469" data-index-range="end"}

```scheme
(define (compile-proc-appl target linkage)
      (cond ((and (eq? target 'val) (not (eq? linkage 'return)))
            (make-instruction-sequence '(proc) all-regs
            `((assign continue (label ,linkage))
            (assign val (op compiled-procedure-entry)
            (reg proc))
            (goto (reg val)))))
            ((and (not (eq? target 'val))
            (not (eq? linkage 'return)))
            (let ((proc-return (make-label 'proc-return)))
            (make-instruction-sequence '(proc) all-regs
            `((assign continue (label ,proc-return))
            (assign val (op compiled-procedure-entry)
            (reg proc))
            (goto (reg val))
            ,proc-return
            (assign ,target (reg val))
            (goto (label ,linkage))))))
            ((and (eq? target 'val) (eq? linkage 'return))
            (make-instruction-sequence '(proc continue) all-regs
            '((assign val (op compiled-procedure-entry)
            (reg proc))
            (goto (reg val)))))
            ((and (not (eq? target 'val)) (eq? linkage 'return))
            (error "return linkage, target not val - - COMPILE"
            target))))
```

::::: tp-note {ref="5-37" number="37" id="note-5-37"}
Actually, we signal an error when the target is not `val` and the linkage is `return`,  since the only place we request `return`linkages  is in compiling procedures, and our convention is that procedures return their values in `val`.
:::::

::::: tp-note {ref="5-38" number="38" id="note-5-38"}
Making a:tp-ref:{href="!sicp-index-83ed04956fb4804a" silent id="index-occ-3457"}  compiler generate tail-recursive  code might seem like a straightforward idea. But  However, compilers for common languages, including C and Pascal, do not always do this, and therefore these languages cannot represent iterative processes in terms of procedure call alone. The difficulty with:tp-ref:{href="!sicp-index-92accd704b12bafc" silent id="index-occ-3458"}:tp-ref:{href="!sicp-index-16dce216382f1f7c" silent id="index-occ-3459"}:tp-ref:{href="!sicp-index-9e4ffea4baa56502" silent id="index-occ-3460"}  tail recursion in these languages is that their implementations use the stack to store procedure arguments and local variables as well as return addresses. The  Scheme  implementations described in this book store arguments and variables in memory to be garbage-collected. The reason for using the stack for variables and arguments is that it avoids the need for garbage collection in languages that would not otherwise require it, and is generally believed to be more efficient. Sophisticated Lisp compilers can, in fact, use the stack for arguments without destroying tail recursion. (See:tp-ref:{href="!sicp-index-01a78a63864d8220" silent id="index-occ-3461"} :tp-ref:{href="@HAN90" label="Hanson 1990"} for a description.) There is also some debate about whether stack allocation is actually more efficient than garbage collection in the first place, but the details seem to hinge on fine points of computer architecture. (See:tp-ref:{href="!sicp-index-7a59dda993d3a852" silent id="index-occ-3462"} :tp-ref:{href="@APP87" label="Appel 1987"} and:tp-ref:{href="!sicp-index-66137a243ddd09d5" silent id="index-occ-3463"}:tp-ref:{href="!sicp-index-c370b73d16694168" silent id="index-occ-3464"} :tp-ref:{href="@MIL94" label="Miller and Rozas 1994"} for opposing views on this issue.)
:::::

::::: tp-note {ref="5-39" number="39" id="note-5-39"}
The variable:tp-ref:{href="!sicp-index-25a6756f28104ffc" silent id="index-occ-3465"}`all-regs` is bound to the list of names of all the registers::tp-ref:{href="!sicp-index-5f7c27dbdcc06452" silent id="index-occ-3466"} 

```scheme
(define all-regs '(env proc val argl continue))
```
:::::

### Combining Instruction Sequences:tp-ref:{href="!sicp-index-aaab1509f21d5a4b" silent id="index-occ-3470" data-index-range="start"} {#5.5.4-combining-instruction-sequences}

This section describes the details on how instruction sequences are represented and combined. Recall from section 5.5.1 that an instruction sequence is represented as a list of the registers needed, the registers modified, and the actual instructions. We will also consider a label (symbol) to be a degenerate case of an instruction sequence, which doesn't need or modify any registers. So to determine the registers needed and modified by instruction sequences we use the selectors:tp-ref:{href="!sicp-index-1730a947c7c72fba" silent id="index-occ-3471"}:tp-ref:{href="!sicp-index-4624ffcedb5c7eb0" silent id="index-occ-3472"}:tp-ref:{href="!sicp-index-84e34d9575654d59" silent id="index-occ-3473"}

```scheme
(define (registers-needed s)
  (if (symbol? s) '() (car s)))

 (define (registers-modified s)
   (if (symbol? s) '() (cadr s)))

(define (statements s)
  (if (symbol? s) (list s) (caddr s)))
```

and to determine whether a given sequence needs or modifies a given register we use the predicates:tp-ref:{href="!sicp-index-ac6bd95df6ee41e7" silent id="index-occ-3474"}:tp-ref:{href="!sicp-index-39e5b92cbd376953" silent id="index-occ-3475"}

```scheme
(define (needs-register? seq reg)
  (memq reg (registers-needed seq)))

(define (modifies-register? seq reg)
  (memq reg (registers-modified seq)))
```

In terms of these predicates and selectors, we can implement the various instruction sequence combiners used throughout the compiler.

The basic combiner is `append-instruction-sequences`. This takes as arguments an arbitrary number of instruction sequences that are to be executed sequentially and returns an instruction sequence whose statements are the statements of all the sequences appended together. The subtle point is to determine the registers that are needed and modified by the resulting sequence. It modifies those registers that are modified by any of the sequences; it needs those registers that must be initialized before the first sequence can be run (the registers needed by the first sequence), together with those registers needed by any of the other sequences that are not initialized (modified) by sequences preceding it.

The sequences are appended two at a time by `append-2-sequences`. This is given two instruction sequences `seq1` and `seq2` and returns the instruction sequence whose statements are the statements of `seq1` followed by the statements of `seq2`, whose modified registers are those registers that are modified by either `seq1` or `seq2`, and whose needed registers are the registers needed by `seq1` together with those registers needed by `seq2` that are not modified by `seq1`. (In terms of set operations, the new set of needed registers is the union of the set of registers needed by `seq1` with the set difference of the registers needed by `seq2` and the registers modified by `seq1`.) Thus, `append-instruction-sequences` is implemented as follows::tp-ref:{href="!sicp-index-98a6a46565d7f5f1" silent id="index-occ-3476"}

```scheme
(define (append-instruction-sequences . seqs)
  (define (append-2-sequences seq1 seq2)
    (make-instruction-sequence
     (list-union (registers-needed seq1)
                 (list-difference (registers-needed seq2)
                                  (registers-modified seq1)))
     (list-union (registers-modified seq1)
                 (registers-modified seq2))
     (append (statements seq1) (statements seq2))))
  (define (append-seq-list seqs)
    (if (null? seqs)
        (empty-instruction-sequence)
        (append-2-sequences (car seqs)
                            (append-seq-list (cdr seqs)))))
  (append-seq-list seqs))
```

This procedure uses some simple operations for manipulating sets represented as lists, similar to the (unordered) set representation described in section 2.3.3::tp-ref:{href="!sicp-index-46193f21395509fd" silent id="index-occ-3477"}:tp-ref:{href="!sicp-index-0365c29a44b257fb" silent id="index-occ-3478"}

```scheme
(define (list-union s1 s2)
  (cond ((null? s1) s2)
        ((memq (car s1) s2) (list-union (cdr s1) s2))
        (else (cons (car s1) (list-union (cdr s1) s2)))))

(define (list-difference s1 s2)
  (cond ((null? s1) '())
        ((memq (car s1) s2) (list-difference (cdr s1) s2))
        (else (cons (car s1)
                    (list-difference (cdr s1) s2)))))
```

`Preserving`, the second major instruction sequence combiner, takes a list of registers `regs` and two instruction sequences `seq1` and `seq2` that are to be executed sequentially. It returns an instruction sequence whose statements are the statements of `seq1` followed by the statements of `seq2`, with appropriate `save` and `restore` instructions around `seq1` to protect the registers in `regs` that are modified by `seq1` but needed by `seq2`. To accomplish this, `preserving` first creates a sequence that has the required `save`s followed by the statements of `seq1` followed by the required `restore`s. This sequence needs the registers being saved and restored in addition to the registers needed by `seq1`, and modifies the registers modified by `seq1` except for the ones being saved and restored. This augmented sequence and `seq2` are then appended in the usual way. The following procedure implements this strategy recursively, walking down the list of registers to be preserved::tp-ref:{href="^5-40"}:tp-ref:{href="!sicp-index-071f5348f91af04b" silent id="index-occ-3480"}

```scheme
(define (preserving regs seq1 seq2)
  (if (null? regs)
      (append-instruction-sequences seq1 seq2)
      (let ((first-reg (car regs)))
        (if (and (needs-register? seq2 first-reg)
                 (modifies-register? seq1 first-reg))
            (preserving (cdr regs)
             (make-instruction-sequence
              (list-union (list first-reg)
                          (registers-needed seq1))
              (list-difference (registers-modified seq1)
                               (list first-reg))
              (append `((save ,first-reg))
                      (statements seq1)
                      `((restore ,first-reg))))
             seq2)
            (preserving (cdr regs) seq1 seq2)))))
```

Another sequence combiner, `tack-on-instruction-sequence`, is used by `compile-lambda` to append a procedure body to another sequence. Because the procedure body is not "in line" to be executed as part of the combined sequence, its register use has no impact on the register use of the sequence in which it is embedded. We thus ignore the procedure body's sets of needed and modified registers when we tack it onto the other sequence.:tp-ref:{href="!sicp-index-543f246c40c06de1" silent id="index-occ-3481"}

```scheme
(define (tack-on-instruction-sequence seq body-seq)
  (make-instruction-sequence
   (registers-needed seq)
   (registers-modified seq)
   (append (statements seq) (statements body-seq))))
```

`Compile-if` and `compile-procedure-call` use a special combiner called `parallel-instruction-sequences` to append the two alternative branches that follow a test. The two branches will never be executed sequentially; for any particular evaluation of the test, one branch or the other will be entered. Because of this, the registers needed by the second branch are still needed by the combined sequence, even if these are modified by the first branch.:tp-ref:{href="!sicp-index-fc0719d3f1ce8e40" silent id="index-occ-3482"}



:tp-ref:{href="!sicp-index-aaab1509f21d5a4b" silent id="index-occ-3483" data-index-range="end"}

```scheme
(define (parallel-instruction-sequences seq1 seq2)
  (make-instruction-sequence
   (list-union (registers-needed seq1)
               (registers-needed seq2))
   (list-union (registers-modified seq1)
               (registers-modified seq2))
   (append (statements seq1) (statements seq2))))
```

::::: tp-note {ref="5-40" number="40" id="note-5-40"}
Note that `preserving` calls `append` with three:tp-ref:{href="!sicp-index-5f24270b2e14afb4" silent id="index-occ-3479"}  arguments. Though the definition of `append` shown in this book accepts only two arguments, Scheme standardly provides an `append` procedure that takes an arbitrary number of arguments.
:::::

### An Example of Compiled Code:tp-ref:{href="!sicp-index-8bb9fbed08ba9770" silent id="index-occ-3484" data-index-range="start"}:tp-ref:{href="!sicp-index-95f3068428ff5b16" silent id="index-occ-3485" data-index-range="start"} {#5.5.5-an-example-of-compiled-code}

Now that we have seen all the elements of the compiler, let us examine an example of compiled code to see how things fit together. We will compile the definition of a recursive `factorial`procedure by calling `compile`:

```scheme
(compile
 '(define (factorial n)
    (if (= n 1)
        1
        (* (factorial (- n 1)) n)))
 'val
 'next)
```

We have specified that the value of the `define` expression should be placed in the `val` register. We don't care what the compiled code does after executing the `define`, so our choice of `next` as the linkage descriptor is arbitrary.

`Compile` determines that the expression is a definition, so it calls `compile-definition` to compile code to compute the value to be assigned (targeted to `val`), followed by code to install the definition, followed by code to put the value of the `define` (which is the symbol `ok`) into the target register, followed finally by the linkage code. `Env` is preserved around the computation of the value, because it is needed in order to install the definition. Because the linkage is `next`, there is no linkage code in this case. The skeleton of the compiled code is thus

:latexmath:`\langle save` env :latexmath:`if\ modified\ by\ code\ to\ compute\ value\rangle` :latexmath:`\langle compilation\ of\ definition\ value, target` val:latexmath:`, linkage` next:latexmath:`\rangle` :latexmath:`\langle restore` env :latexmath:`if\ saved\ above\rangle` (perform (op define-variable!) (const factorial) (reg val) (reg env)) (assign val (const ok))

The expression that is to be compiled to produce the value for the variable`factorial` is a `lambda` expression whose value is the procedure that computes factorials. `Compile` handles this by calling `compile-lambda`, which compiles the procedure body, labels it as a new entry point, and generates the instruction that will combine the procedure body at the new entry point with the runtime environment and assign the result to `val`. The sequence then skips around the compiled procedure code, which is inserted at this point. The procedure code itself begins by extending the procedure's definition environment by a frame that binds the formal parameter `n` to the procedure argument. Then comes the actual procedure body. Since this code for the value of the variable doesn't modify the `env` register, the optional `save` and `restore` shown above aren't generated. (The procedure code at `entry2` isn't executed at this point, so its use of `env` is irrelevant.) Therefore, the skeleton for the compiled code becomes

(assign val (op make-compiled-procedure) (label entry2) (reg env)) (goto (label after-lambda1)) entry2 (assign env (op compiled-procedure-env) (reg proc)) (assign env (op extend-environment) (const (n)) (reg argl) (reg env)) :latexmath:`\langle compilation\ of\ procedure\ body\rangle` after-lambda1 (perform (op define-variable!) (const factorial) (reg val) (reg env)) (assign val (const ok))

A procedure body is always compiled (by `compile-lambda-body`)as a sequence with target `val` and linkage `return`. The sequence in this case consists of a single `if` expression:

```scheme
(if (= n 1)
    1
    (* (factorial (- n 1)) n))
```

`Compile-if` generates code that first computes the predicate (targeted to `val`), then checks the result and branches around the true branch if the predicate is false. `Env` and `continue` are preserved around the predicate code, since they may be needed for the rest of the `if` expression. Since the `if` expression is the final expression (and only expression) in the sequence making up the procedure body, its target is `val` and its linkage is `return`, so the true and false branches are both compiled with target `val` and linkage `return`. (That is, the value of the conditional, which is the value computed by either of its branches, is the value of the procedure.)

:latexmath:`\langle save` continue, env :latexmath:`if\ modified\ by\ predicate\ and\ needed\ by\ branches\rangle` :latexmath:`\langle compilation\ of\ predicate, target` val:latexmath:`,\ linkage` next:latexmath:`\rangle` :latexmath:`\langle restore` continue, env :latexmath:`if\ saved\ above\rangle` (test (op false?) (reg val)) (branch (label false-branch4)) true-branch5 :latexmath:`\langle compilation\ of\ true\ branch, target` val:latexmath:`,\ linkage` return:latexmath:`\rangle` false-branch4 :latexmath:`\langle compilation\ of\ false\ branch, target` val:latexmath:`,\ linkage` return:latexmath:`\rangle` after-if3

The predicate `(= n 1)` is a procedure call. This looks up the operator (the symbol `=`) and places this value in `proc`. It then assembles the arguments `1` and the value of `n` into `argl`. Then it tests whether `proc` contains a primitive or a compound procedure, and dispatches to a primitive branch or a compound branch accordingly. Both branches resume at the `after-call` label. The requirements to preserve registers around the evaluation of the operator and operands don't result in any saving of registers, because in this case those evaluations don't modify the registers in question.

```scheme
(assign proc
          (op lookup-variable-value) (const =) (reg env))
  (assign val (const 1))
  (assign argl (op list) (reg val))
  (assign val (op lookup-variable-value) (const n) (reg env))
  (assign argl (op cons) (reg val) (reg argl))
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-branch17))
compiled-branch16
  (assign continue (label after-call15))
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-branch17
  (assign val (op apply-primitive-procedure)
              (reg proc)
              (reg argl))
after-call15
```

The true branch, which is the constant 1, compiles (with target `val` and linkage `return`) to

```scheme
(assign val (const 1))
(goto (reg continue))
```

The code for the false branch is another procedure call, where the procedure is the value of the symbol `*`, and the arguments are `n` and the result of another procedure call (a call to `factorial`). Each of these calls sets up `proc` and `argl` and its own primitive and compound branches. Figure 5.17 shows the complete compilation of the definition of the `factorial`procedure. Notice that the possible `save` and `restore` of `continue` and `env` around the predicate, shown above, are in fact generated, because these registers are modified by the procedure call in the predicate and needed for the procedure call and the `return` linkage in the branches.



:::::::: figure {id="sicp-figure-5-17" data-sicp-figure data-numbering="figure"}
```scheme
;; construct the procedure and skip over code for the procedure body
  (assign val
          (op make-compiled-procedure) (label entry2) (reg env))
  (goto (label after-lambda1))

entry2     ; calls to factorial will enter here
  (assign env (op compiled-procedure-env) (reg proc))
  (assign env
         (op extend-environment) (const (n)) (reg argl) (reg env))
;; begin actual procedure body
  (save continue)
  (save env)

;; compute (= n 1)
  (assign proc (op lookup-variable-value) (const =) (reg env))
  (assign val (const 1))
  (assign argl (op list) (reg val))
  (assign val (op lookup-variable-value) (const n) (reg env))
  (assign argl (op cons) (reg val) (reg argl))
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-branch17))
compiled-branch16
  (assign continue (label after-call15))
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-branch17
  (assign val (op apply-primitive-procedure) (reg proc) (reg argl))

  after-call15   ; val now contains result of (= n 1)
  (restore env)
  (restore continue)
  (test (op false?) (reg val))
  (branch (label false-branch4))
true-branch5  ; return 1
  (assign val (const 1))
  (goto (reg continue))

false-branch4
;; compute and return (* (factorial (- n 1)) n)
  (assign proc (op lookup-variable-value) (const *) (reg env))
  (save continue)
  (save proc)   ; save * procedure
  (assign val (op lookup-variable-value) (const n) (reg env))
  (assign argl (op list) (reg val))
  (save argl)   ; save partial argument list for *

;; compute (factorial (- n 1)), which is the other argument for *
  (assign proc
          (op lookup-variable-value) (const factorial) (reg env))
  (save proc)  ; save factorial procedure
```

::::::: figcaption
Compilation of the declaration of the `factorial`procedure (continued on next page).
:::::::
::::::::





:::::::: figure {id="sicp-figure-5-17-2" data-sicp-figure data-numbering="figure" data-number="17"}
```scheme
;; compute (- n 1), which is the argument for factorial
  (assign proc (op lookup-variable-value) (const -) (reg env))
  (assign val (const 1))
  (assign argl (op list) (reg val))
  (assign val (op lookup-variable-value) (const n) (reg env))
  (assign argl (op cons) (reg val) (reg argl))
  (test (op primitive-procedure?) (reg proc))
  (branch label primitive-branch8))
compiled-branch7
  (assign continue (label after-call6))
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-branch8
  (assign val (op apply-primitive-procedure) (reg proc) (reg argl))

after-call6   ; val now contains result of (- n 1)
  (assign argl (op list) (reg val))
  (restore proc) ; restore factorial
;; apply factorial
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-branch11))
compiled-branch10
  (assign continue (label after-call9))
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-branch11
  (assign val (op apply-primitive-procedure) (reg proc) (reg argl))

after-call9      ; val now contains result of (factorial (- n 1))
  (restore argl) ; restore partial argument list for *
  (assign argl (op cons) (reg val) (reg argl))
  (restore proc) ; restore *
  (restore continue)
  ;; apply * and return its value
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-branch14))
compiled-branch13
;; note that a compound procedure here is called tail-recursively
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-branch14
  (assign val (op apply-primitive-procedure) (reg proc) (reg argl))
  (goto (reg continue))
after-call12
after-if3
after-lambda1
;; assign the procedure to the variable factorial
  (perform
  (op define-variable!) (const factorial) (reg val) (reg env))
  (assign val (const ok))
```

::::::: figcaption
(continued)
:::::::
::::::::

:tp-ref:{href="!sicp-index-db940723620570f6" silent id="index-occ-3486" data-index-range="end"}


:strong:` `{id="sicp-exercise-5-33" data-sicp-exercise data-numbering="exercise"} Consider the following declaration of a factorial procedure, which is slightly different from the one given above:

```scheme
(define (factorial-alt n)
  (if (= n 1)
      1
      (* n (factorial-alt (- n 1)))))
```

Compile this procedure and compare the resulting code with that produced for `factorial`. Explain any differences you find. Does either program execute more efficiently than the other?



:strong:` `{id="sicp-exercise-5-34" data-sicp-exercise data-numbering="exercise"} Compile the:tp-ref:{href="!sicp-index-84b26694dca1b6bd" silent id="index-occ-3487"}:tp-ref:{href="!sicp-index-3960d7f979186031" silent id="index-occ-3488"} iterative factorial procedure

```scheme
(define (factorial n)
  (define (iter product counter)
    (if (> counter n)
        product
        (iter (* counter product)
        (+ counter 1))))
  (iter 1 1))
```

Annotate the resulting code, showing the essential difference between the code for iterative and recursive versions of `factorial` that makes one process build up stack space and the other run in constant stack space.



:strong:` `{id="sicp-exercise-5-35" data-sicp-exercise data-numbering="exercise"} What expression was compiled to produce the code shown in figure 5.18?




:::::::: figure {id="sicp-figure-5-18" data-sicp-figure data-numbering="figure"}
```scheme
(assign val (op make-compiled-procedure) label entry16)
                                           (reg env))
  (goto (label after-lambda15))
entry16
  (assign env (op compiled-procedure-env) (reg proc))
  (assign env
    (op extend-environment) (const (x)) (reg argl) (reg env))
  (assign proc (op lookup-variable-value) (const +) (reg env))
  (save continue)
  (save proc)
  (save env)
  (assign proc (op lookup-variable-value) (const g) (reg env))
  (save proc)
  (assign proc (op lookup-variable-value) (const +) (reg env))
  (assign val (const 2))
  (assign argl (op list) (reg val))
  (assign val (op lookup-variable-value) (const x) (reg env))
  (assign argl (op cons) (reg val) (reg argl))
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-branch19))
compiled-branch18
  (assign continue (label after-call17))
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-branch19
  (assign val (op apply-primitive-procedure) (reg proc) (reg argl))
after-call17
  (assign argl (op list) (reg val))
  (restore proc)
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-branch22))
compiled-branch21
  (assign continue (label after-call20))
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-branch22
  (assign val (op apply-primitive-procedure) (reg proc) (reg argl))
```

::::::: figcaption
An example of compiler output (continued on next page). See exercise 5.35.
:::::::
::::::::





:::::::: figure {id="sicp-figure-5-18-2" data-sicp-figure data-numbering="figure" data-number="18"}
```scheme
after-call20
  (assign argl (op list), (reg val))
  (restore env)
  (assign val (op lookup-variable-value) (const x) (reg env))
  (assign argl (op cons) (reg val) (reg argl))
  (restore proc)
  (restore continue)
  (test (op primitive-procedure?) (reg proc))
  (branch label primitive-branch25))
compiled-branch24
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-branch25
  (assign val (op apply-primitive-procedure) (reg proc) (reg argl))
  (goto (reg continue))
after-call23
after-lambda15
  (perform (op define-variable!) (const f) (reg val) (reg env))
  (assign val (const ok))
```

::::::: figcaption
(continued)
:::::::
::::::::

:tp-ref:{href="!sicp-index-95f3068428ff5b16" silent id="index-occ-3489" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-5-36" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-36.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-37" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-37.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-38" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-38.md"}
:::



::::: tp-note {ref="5-41" number="41" id="note-5-41"}
We have used the same symbol `+` here to denote both the source-language procedure and the machine operation. In general there will not be a one-to-one correspondence between primitives of the source language and primitives of the machine.
:::::

::::: tp-note {ref="5-42" number="42" id="note-5-42"}
Making the primitives into reserved words is in general a bad idea, since a user cannot then rebind these names to different procedures. Moreover, if we add reserved words to a compiler that is in use, existing programs that define procedures with these names will stop working. See exercise 5.44 for ideas on how to avoid this problem.
:::::

### Lexical Addressing:tp-ref:{href="!sicp-index-60aff0287ec49ef9" silent id="index-occ-3497" data-index-range="start"}:tp-ref:{href="!sicp-index-a5d69ca6abb0c381" silent id="index-occ-3498" data-index-range="start"} {#5.5.6-lexical-addressing}

One of the most common optimizations performed by compilers is the optimization of variable lookup. Our compiler, as we have implemented it so far, generates code that uses the `lookup-variable-value` operation of the evaluator machine. This searches for a variable by comparing it with each variable that is currently bound, working frame by frame outward through the runtime environment. This search can be expensive if the frames are deeply nested or if there are many variables. For example, consider the problem of looking up the value of `x` while evaluating the expression `(* x y z)` in an application of the procedure that is returned by

```scheme
(let ((x 3) (y 4))
  (lambda (a b c d e)
    (let ((y (* a b x))
          (z (+ c d x)))
      (* x y z))))
```

Since a `let` expression is just syntactic sugar for a `lambda` combination, this expression is equivalent to

```scheme
((lambda (x y)
   (lambda (a b c d e)
     ((lambda (y z) (* x y z))
      (* a b x)
      (+ c d x))))
  3
  4)
```

Each time `lookup-variable-value` searches for `x`, it must determine that the symbol `x` is not `eq?` to `y` or `z` (in the first frame), nor to `a`, `b`, `c`, `d`, or `e` (in the second frame). We will assume, for the moment, that our programs do not use `define`—that variables are bound only with `lambda`. Because our language is:tp-ref:{href="!sicp-index-b41459a6656f03e1" silent id="index-occ-3499"} lexically scoped, the runtime environment for any expression will have a structure that parallels the lexical structure of the program in which the expression appears.:tp-ref:{href="^5-43"} Thus, the compiler can know, when it analyzes the above expression, that each time the procedure is applied the variable `x` in `(* x y z)` will be found two frames out from the current frame and will be the first variable in that frame.

We can exploit this fact by inventing a new kind of variable-lookup operation, `lexical-address-lookup`, that takes as arguments an environment and a:tp-ref:{href="!sicp-index-e3cd47a54d218c11" silent id="index-occ-3500"} *lexical address* that consists of two numbers: a *frame number*, which specifies how many frames to pass over, and a *displacement number*, which specifies how many variables to pass over in that frame.:tp-ref:{href="!sicp-index-9854aca94d34b82b" silent id="index-occ-3501"} `Lexical-address-lookup` will produce the value of the variable stored at that lexical address relative to the current environment. If we add the `lexical-address-lookup` operation to our machine, we can make the compiler generate code that references variables using this operation, rather than `lookup-variable-value`. Similarly, our compiled code can use a new:tp-ref:{href="!sicp-index-1840c19779e8a5b9" silent id="index-occ-3502"} `lexical-address-set!` operation instead of `set-variable-value!`.

In order to generate such code, the compiler must be able to determine the lexical address of a variable it is about to compile a reference to. The lexical address of a variable in a program depends on where one is in the code. For example, in the following program, the address of `x` in expression :latexmath:`e_1` is (2,0)—two frames back and the first variable in the frame. At that point `y` is at address (0,0) and `c` is at address (1,2). In expression :latexmath:`e_2`, `x` is at (1,0), `y` is at (1,1), and `c` is at (0,2).

```scheme
((lambda (x y)
   (lambda (a b c d e)
     ((lambda (y z) e1)
        e2
        (+ c d x))))
 3
 4)
```

One way for the compiler to produce code that uses lexical addressing is to maintain a data structure called a:tp-ref:{href="!sicp-index-078b58455a130d8b" silent id="index-occ-3503"} *compile-time environment*. This keeps track of which variables will be at which positions in which frames in the runtime environment when a particular variable-access operation is executed. The compile-time environment is a list of frames, each containing a list of variables. (There will of course be no values bound to the variables, since values are not computed at compile time.) The compile-time environment becomes an additional argument to `compile` and is passed along to each code generator. The top-level call to `compile` uses an empty compile-time environment. When a `lambda` body is compiled, `compile-lambda-body` extends the compile-time environment by a frame containing the procedure's parameters, so that the sequence making up the body is compiled with that extended environment. At each point in the compilation, `compile-variable` and `compile-assignment` use the compile-time environment in order to generate the appropriate lexical addresses.

Exercises 5.39 through 5.43 describe how to complete this sketch of the lexical-addressing strategy in order to incorporate lexical lookup into the compiler. Exercise 5.44 describes another use for the compile-time environment.:tp-ref:{href="!sicp-index-3a6b4368800e5aa3" silent id="index-occ-3504" data-index-range="end"}:tp-ref:{href="!sicp-index-a5d69ca6abb0c381" silent id="index-occ-3505" data-index-range="end"}

::: tp-scheme-playground-question {id="sicp-exercise-5-39" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-39.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-40" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-40.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-41" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-41.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-42" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-42.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-43" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-43.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-44" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-44.md"}
:::



::::: tp-note {ref="5-43" number="43" id="note-5-43"}
This is not true if we allow internal definitions, unless we scan them out. See exercise 5.43.
:::::

::::: tp-note {ref="5-44" number="44" id="note-5-44"}
This is the modification to variable lookup required if we implement the:tp-ref:{href="!sicp-index-d3c26ec8714107a7" silent id="index-occ-3508"}:tp-ref:{href="!sicp-index-4adb6a2af76e309d" silent id="index-occ-3509"}  scanning method to eliminate internal definitions (exercise 5.43). We will need to eliminate these definitions in order for lexical addressing to work.
:::::

::::: tp-note {ref="5-45" number="45" id="note-5-45"}
Lexical addresses cannot be used to access variables in the global environment, because these names can be defined and redefined interactively at any time. With internal definitions scanned out, as in exercise 5.43, the only definitions the compiler sees are those at top level, which act on the global environment. Compilation of a definition does not cause the defined name to be entered in the compile-time environment.
:::::

### Interfacing Compiled Code to the Evaluator:tp-ref:{href="!sicp-index-d9f113555ad4f715" silent id="index-occ-3518" data-index-range="start"}:tp-ref:{href="!sicp-index-11beb27fd8a047e3" silent id="index-occ-3519" data-index-range="start"}:tp-ref:{href="!sicp-index-ef91c3a4423003cd" silent id="index-occ-3520" data-index-range="start"} {#5.5.7-interfacing-compiled-code-to-the-evaluator}

We have not yet explained how to load compiled code into the evaluator machine or how to run it. We will assume that the explicit-control-evaluator machine has been defined as in section 5.4.4, with the additional operations specified in footnote 36 (section 5.5.2). We will implement a procedure:tp-ref:{href="!sicp-index-21fa1fe154a9caea" silent id="index-occ-3521"}`compile-and-go` that compiles a Scheme expression, loads the resulting object code into the evaluator machine, and causes the machine to run the code in the evaluator global environment, print the result, and enter the evaluator's driver loop. We will also modify the evaluator so that interpreted expressions can call compiled procedures as well as interpreted ones. We can then put a compiled procedure into the machine and use the evaluator to call it:

::: tp-scheme {mode="simple" id="example-114" title="Example 114" filename="example-114.scm" src="examples/example-114.scm" query="(machine-value '(define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n))) #t #f #t)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; EC-Eval value:
ok
```

</details>

```scheme
;;; EC-Eval input:
```

::: tp-scheme {mode="simple" id="example-115" title="Example 115" filename="example-115.scm" src="examples/example-115.scm" query="(machine-value '(factorial 5) #f #f #t)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
;;; EC-Eval value:
120
```

</details>

To allow the evaluator to handle compiled procedures (for example, to evaluate the call to `factorial` above), we need to change the code at `apply-dispatch` (section 5.4.1) so that it recognizes compiled procedures (as distinct from compound or primitive procedures) and transfers control directly to the entry point of the compiled code::tp-ref:{href="^5-46"}:tp-ref:{href="!sicp-index-42a489ef252ad019" silent id="index-occ-3522"}:tp-ref:{href="!sicp-index-43d7f4692012b296" silent id="index-occ-3523"}

```scheme
apply-dispatch
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-apply))
  (test (op compound-procedure?) (reg proc))  
  (branch (label compound-apply))
  (test (op compiled-procedure?) (reg proc))  
  (branch (label compiled-apply))
  (goto (label unknown-procedure-type))

compiled-apply
  (restore continue)
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
```

Note the restore of `continue` at `compiled-apply`. Recall that the evaluator was arranged so that at `apply-dispatch`, the continuation would be at the top of the stack. The compiled code entry point, on the other hand, expects the continuation to be in `continue`, so `continue` must be restored before the compiled code is executed.

To enable us to run some compiled code when we start the evaluator machine, we add a `branch` instruction at the beginning of the evaluator machine, which causes the machine to go to a new entry point if the `flag` register is set.:tp-ref:{href="^5-47"}

(branch (label external-entry)) ; branches if flag is set read-eval-print-loop (perform (op initialize-stack)) :latexmath:`\ldots`

`External-entry` assumes that the machine is started with `val` containing the location of an instruction sequence that puts a result into `val` and ends with `(goto (reg continue))`. Starting at this entry point jumps to the location designated by `val`, but first assigns `continue` so that execution will return to `print-result`, which prints the value in `val` and then goes to the beginning of the evaluator's read-eval-print loop.:tp-ref:{href="^5-48"}:tp-ref:{href="!sicp-index-e082bd58ae8d8880" silent id="index-occ-3526"}



:tp-ref:{href="!sicp-index-ef91c3a4423003cd" silent id="index-occ-3527" data-index-range="end"}

```scheme
external-entry
  (perform (op initialize-stack))
  (assign env (op get-global-environment))
  (assign continue (label print-result))
  (goto (reg val))
```

Now we can use the following procedure to compile a procedure definition, execute the compiled code, and run the read-eval-print loop so we can try the procedure. Because we want the compiled code to return to the location in `continue` with its result in `val`, we compile the expression with a target of `val` and a linkage of `return`. In order to transform the object code produced by the compiler into executable instructions for the evaluator register machine, we use the procedure`assemble` from the register-machine simulator (section 5.2.2). We then initialize the `val` register to point to the list of instructions, set the `flag` so that the evaluator will go to `external-entry`, and start the evaluator.:tp-ref:{href="!sicp-index-21fa1fe154a9caea" silent id="index-occ-3528"}

```scheme
(define (compile-and-go expression)
  (let ((instructions
        (assemble (statements
                   (compile expression 'val 'return))
                  eceval)))
    (set! the-global-environment (setup-environment))
    (set-register-contents! eceval 'val instructions)
    (set-register-contents! eceval 'flag true)
    (start eceval)))
```

If we have set up:tp-ref:{href="!sicp-index-63b7eddfa023e80e" silent id="index-occ-3529"} stack monitoring, as at the end of section 5.4.4, we can examine the stack usage of compiled code:

::: tp-scheme {mode="simple" id="example-116" title="Example 116" filename="example-116.scm" src="examples/example-116.scm" query="(machine-value '(define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n))) #t #t #t)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(total-pushes = 0 maximum-depth = 0)
;;; EC-Eval value:
ok
```

</details>

```scheme
;;; EC-Eval input:
```

::: tp-scheme {mode="simple" id="example-117" title="Example 117" filename="example-117.scm" src="examples/example-117.scm" query="(machine-value '(factorial 5) #f #t #t)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(total-pushes = 31 maximum-depth = 14)
;;; EC-Eval value:
120
```

</details>

Compare:tp-ref:{href="!sicp-index-c51669737d8e34d7" silent id="index-occ-3530"} this example with the evaluation of `(factorial 5)` using the interpreted version of the same procedure, shown at the end of section 5.4.4. The interpreted version required 144 pushes and a maximum stack depth of 28. This illustrates the optimization that results from our compilation strategy.

#### Interpretation and compilation:tp-ref:{href="!sicp-index-e43e37afbdf89150" silent id="index-occ-3531"}:tp-ref:{href="!sicp-index-8187e7a6fe1d705b" silent id="index-occ-3532"} {.unnumbered}

With the programs in this section, we can now experiment with the alternative execution strategies of interpretation and compilation.:tp-ref:{href="^5-49"} An interpreter raises the machine to the level of the user program; a compiler lowers the user program to the level of the machine language. We can regard the Scheme language (or any programming language) as a coherent family of abstractions erected on the machine language. Interpreters are good for interactive program development and debugging because the steps of program execution are organized in terms of these abstractions, and are therefore more intelligible to the programmer. Compiled code can execute faster, because the steps of program execution are organized in terms of the machine language, and the compiler is free to make optimizations that cut across the higher-level abstractions.:tp-ref:{href="^5-50"}

The alternatives of interpretation and compilation also lead to different strategies for:tp-ref:{href="!sicp-index-63f73d63d8443427" silent id="index-occ-3538"} porting languages to new computers. Suppose that we wish to implement Lisp for a new machine. One strategy is to begin with the explicit-control evaluator of section 5.4 and translate its instructions to instructions for the new machine. A different strategy is to begin with the compiler and change the code generators so that they generate code for the new machine. The second strategy allows us to run any Lisp program on the new machine by first compiling it with the compiler running on our original Lisp system, and linking it with a compiled version of the runtime library.:tp-ref:{href="^5-51"} Better yet, we can compile the compiler itself, and run this on the new machine to compile other Lisp programs.:tp-ref:{href="^5-52"} Or we can compile one of the interpreters of section 4.1 to produce an interpreter that runs on the new machine.


:strong:` `{id="sicp-exercise-5-45" data-sicp-exercise data-numbering="exercise"} By:tp-ref:{href="!sicp-index-63b7eddfa023e80e" silent id="index-occ-3539"}:tp-ref:{href="!sicp-index-fa28ec1044c05a39" silent id="index-occ-3540"} comparing the stack operations used by compiled code to the stack operations used by the evaluator for the same computation, we can determine the extent to which the compiler optimizes use of the stack, both in speed (reducing the total number of stack operations) and in space (reducing the maximum stack depth). Comparing this optimized stack use to the performance of a special-purpose machine for the same computation gives some indication of the quality of the compiler.
a. Exercise 5.27 asked you to determine, as a function of :latexmath:`n`, the number of pushes and the maximum stack depth needed by the evaluator to compute :latexmath:`n!` using the recursive factorial procedure given above. Exercise 5.14 asked you to do the same measurements for the special-purpose factorial machine shown in figure 5.11. Now perform the same analysis using the compiled `factorial`procedure.

Take the ratio of the number of pushes in the compiled version to the number of pushes in the interpreted version, and do the same for the maximum stack depth. Since the number of operations and the stack depth used to compute :latexmath:`n!` are linear in :latexmath:`n`, these ratios should approach constants as :latexmath:`n` becomes large. What are these constants? Similarly, find the ratios of the stack usage in the special-purpose machine to the usage in the interpreted version.

Compare the ratios for special-purpose versus interpreted code to the ratios for compiled versus interpreted code. You should find that the special-purpose machine is much more efficient than the compiled code, since the hand-tailored controller code should be much better than what is produced by our rudimentary general-purpose compiler.

b. Can you suggest improvements to the compiler that would help it generate code that would come closer in performance to the hand-tailored version?



:strong:` `{id="sicp-exercise-5-46" data-sicp-exercise data-numbering="exercise"} Carry out an analysis like the one in exercise 5.45 to determine the effectiveness of compiling the tree-recursive:tp-ref:{href="!sicp-index-63b7eddfa023e80e" silent id="index-occ-3541"}:tp-ref:{href="!sicp-index-f65d908ba10f3935" silent id="index-occ-3542"} Fibonacci procedure

```scheme
(define (fib n)
  (if (< n 2)
      n
      (+ (fib (- n 1)) (fib (- n 2)))))
```

compared to the effectiveness of using the special-purpose Fibonacci machine of figure 5.13. (For measurement of the interpreted performance, see exercise 5.29.) For Fibonacci, the time resource used is not linear in :latexmath:`n`; hence the ratios of stack operations will not approach a limiting value that is independent of :latexmath:`n`.


::: tp-scheme-playground-question {id="sicp-exercise-5-47" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-47.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-48" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-48.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-49" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-49.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-50" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-50.md"}
:::




:strong:` `{id="sicp-exercise-5-51" data-sicp-exercise data-numbering="exercise"} Develop a rudimentary implementation of Scheme in:tp-ref:{href="!sicp-index-8527ad2b902e54e6" silent id="index-occ-3545"} C (or some other low-level language of your choice) by translating the explicit-control evaluator of section 5.4 into C. In order to run this code you will need to also provide appropriate storage-allocation routines and other runtime support.


::: tp-scheme-playground-question {id="sicp-exercise-5-52" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-52.md"}
:::

:tp-ref:{href="!sicp-index-d9f113555ad4f715" silent id="index-occ-3549" data-index-range="end"}:tp-ref:{href="!sicp-index-11beb27fd8a047e3" silent id="index-occ-3550" data-index-range="end"}:tp-ref:{href="!sicp-index-380c27ce73850f3f" silent id="index-occ-3551" data-index-range="end"}

::::: tp-note {ref="5-46" number="46" id="note-5-46"}
Of course, compiled procedures as well as interpreted procedures are compound (nonprimitive). For compatibility with the terminology used in the explicit-control evaluator, in this section we will use "compound" to mean interpreted (as opposed to compiled).
:::::

::::: tp-note {ref="5-47" number="47" id="note-5-47"}
Now that the evaluator machine starts with a `branch`, we must always initialize the `flag` register before starting the evaluator machine. To start the machine at its ordinary  read-eval-print  loop, we could use:tp-ref:{href="!sicp-index-8bac599a2bfd5e54" silent id="index-occ-3524"} 

```scheme
(define (start-eceval)
  (set! the-global-environment (setup-environment))
  (set-register-contents! eceval 'flag false)
  (start eceval))
```
:::::

::::: tp-note {ref="5-48" number="48" id="note-5-48"}
Since a compiled procedure is an object that the system may try to print, we also modify the system print operation `user-print` (from section 4.1.4) so that it will not attempt to print the components of a compiled procedure::tp-ref:{href="!sicp-index-5d31404cc359457a" silent id="index-occ-3525"}

```scheme
(define (user-print object)
        (cond ((compound-procedure? object)
              (display (list 'compound-procedure
              (procedure-parameters object)
              (procedure-body object)
              '<procedure-env>)))
              ((compiled-procedure? object)
              (display '<compiled-procedure>))
              (else (display object))))
```
:::::

::::: tp-note {ref="5-49" number="49" id="note-5-49"}
We can do even better by extending the compiler to allow compiled code to call interpreted procedures. See exercise 5.47.
:::::

::::: tp-note {ref="5-50" number="50" id="note-5-50"}
Independent of the strategy of execution, we incur significant overhead if we insist that:tp-ref:{href="!sicp-index-1588dc5fdd5e1df0" silent id="index-occ-3533"}  errors encountered in execution of a user program be detected and signaled, rather than being allowed to kill the system or produce wrong answers. For example, an out-of-bounds array reference can be detected by checking the validity of the reference before performing it. The overhead of checking, however, can be many times the cost of the array reference itself, and a programmer should weigh speed against safety in determining whether such a check is desirable. A good compiler should be able to produce code with such checks, should avoid redundant checks, and should allow programmers to control the extent and type of error checking in the compiled code. 



 Compilers for popular languages, such as:tp-ref:{href="!sicp-index-0129c16a28d9e4bd" silent id="index-occ-3534"}  C and C++, put hardly any error-checking operations into running code, so as to make things run as fast as possible. As a result, it falls to programmers to explicitly provide error checking. Unfortunately, people often neglect to do this, even in critical applications where speed is not a constraint. Their programs lead fast and dangerous lives. For example, the notorious:tp-ref:{href="!sicp-index-1f49d5278501f755" silent id="index-occ-3535"} "Worm" that paralyzed the Internet in 1988 exploited the:tp-ref:{href="!sicp-index-307635e0bcc6970e" silent id="index-occ-3536"}  UNIX:latexmath:`^{\textrm{TM}}` operating system's failure to check whether the input buffer has overflowed in the finger daemon. (See:tp-ref:{href="!sicp-index-13794c434a78be02" silent id="index-occ-3537"} :tp-ref:{href="@SPA89" label="Spafford 1989"}.)
:::::

::::: tp-note {ref="5-51" number="51" id="note-5-51"}
Of course, with either the interpretation or the compilation strategy we must also implement for the new machine storage allocation, input and output, and all the various operations that we took as "primitive" in our discussion of the evaluator and compiler. One strategy for minimizing work here is to write as many of these operations as possible in Lisp and then compile them for the new machine. Ultimately, everything reduces to a small kernel (such as garbage collection and the mechanism for applying actual machine primitives) that is hand-coded for the new machine.
:::::

::::: tp-note {ref="5-52" number="52" id="note-5-52"}
This strategy leads to amusing tests of correctness of the compiler, such as checking whether the compilation of a program on the new machine, using the compiled compiler, is identical with the compilation of the program on the original Lisp system. Tracking down the source of differences is fun but often frustrating, because the results are extremely sensitive to minuscule details.
:::::



::: tp-index {ref="sicp-index-a229eab070dffef0" title="compiler" sort-key="compiler"}
:::

::: tp-index {ref="sicp-index-6619efb210fe13a3" title="explicit-control evaluator as" sort-key="explicit control evaluator as" parent="sicp-index-ebf0928f0c5ab8d3"}
:::

::: tp-index {ref="sicp-index-ebf0928f0c5ab8d3" title="universal machine" sort-key="universal machine"}
:::

::: tp-index {ref="sicp-index-e7c778d51efb46c2" title="as universal machine" sort-key="universal" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-a26308192b858b8a" title="explicit-control evaluator for JavaScript" sort-key="explicit control evaluator for JavaScript"}
:::

::: tp-index {ref="sicp-index-fd0ea68c05af1dfc" title="general-purpose computer as" sort-key="general purpose computer as" parent="sicp-index-ebf0928f0c5ab8d3"}
:::

::: tp-index {ref="sicp-index-750443401cbfb9c6" title="general-purpose computer, as universal machine" sort-key="general purpose computer, as universal machine"}
:::

::: tp-index {ref="sicp-index-dbed656f4f9a7597" title="native language of machine" sort-key="native language of machine"}
:::

::: tp-index {ref="sicp-index-8c10fecab3606e53" title="machine language" sort-key="machine language"}
:::

::: tp-index {ref="sicp-index-89663750c5f488f7" title="as machine-language program" sort-key="machine" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-8187e7a6fe1d705b" title="interpreter vs." sort-key="interpreter vs." parent="sicp-index-a229eab070dffef0"}
:::

::: tp-index {ref="sicp-index-e43e37afbdf89150" title="compiler vs." sort-key="compiler vs." parent="sicp-index-9111d820b0d345b5"}
:::

::: tp-index {ref="sicp-index-9111d820b0d345b5" title="interpreter" sort-key="interpreter" see-also='[{"ref":"sicp-index-2b2f7345c598c4b9","label":"evaluator"}]'}
:::

::: tp-index {ref="sicp-index-8a568b1254d1bc03" title="source language" sort-key="source language"}
:::

::: tp-index {ref="sicp-index-0b69d722b81d0314" title="source program" sort-key="source program"}
:::

::: tp-index {ref="sicp-index-ff89b121e1c07a5a" title="object program" sort-key="object program"}
:::

::: tp-index {ref="sicp-index-25a6756f28104ffc" title="register use" sort-key="register use" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-380c27ce73850f3f" title="compiler for JavaScript" sort-key="compiler for JavaScript" see-also='[{"ref":"sicp-index-1f4d24bd563e2f75","label":"code generator"},{"ref":"sicp-index-078b58455a130d8b","label":"compile-time environment"},{"ref":"sicp-index-aaab1509f21d5a4b","label":"instruction sequence"},{"ref":"sicp-index-6c44efbcad43bc35","label":"linkage descriptor"},{"ref":"sicp-index-2528142c96c90faf","label":"target register"}]'}
:::

::: tp-index {ref="sicp-index-f77c5495975b8bce" title="machine-operation use" sort-key="machine operation use" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-c51669737d8e34d7" title="explicit-control evaluator vs." sort-key="explicit control evaluator vs." parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-d01305cacb2d04ef" title="efficiency" sort-key="efficiency" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-7a4e8230e9638c0b" title="of compilation" sort-key="compilation" parent="sicp-index-2815eedcf11e2237"}
:::

::: tp-index {ref="sicp-index-2815eedcf11e2237" title="efficiency" sort-key="efficiency" see-also='[{"ref":"sicp-index-5cd78eed86fb1159","label":"order of growth"}]'}
:::

::: tp-index {ref="sicp-index-dd0bbf5dffb59d7c" title="analyzing evaluator vs." sort-key="analyzing evaluator vs." parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-bc092859a14f1b83" title="structure of" sort-key="structure of" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-ca35a0978c986775" title="expression-syntax procedures" sort-key="expression syntax procedures" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-1f4d24bd563e2f75" title="code generator" sort-key="code generator"}
:::

::: tp-index {ref="sicp-index-02f18bd4984a3274" title="compile" sort-key="compile"}
:::

::: tp-index {ref="sicp-index-5940a2700f36b340" title="arguments of" sort-key="arguments of" parent="sicp-index-1f4d24bd563e2f75"}
:::

::: tp-index {ref="sicp-index-2528142c96c90faf" title="target register" sort-key="target register"}
:::

::: tp-index {ref="sicp-index-6c44efbcad43bc35" title="linkage descriptor" sort-key="linkage descriptor"}
:::

::: tp-index {ref="sicp-index-962986c726a65ba0" title="next (linkage descriptor)" sort-key="next"}
:::

::: tp-index {ref="sicp-index-7726bd5b7a00aaa9" title="return (linkage descriptor)" sort-key="return"}
:::

::: tp-index {ref="sicp-index-aaab1509f21d5a4b" title="instruction sequence" sort-key="instruction sequence"}
:::

::: tp-index {ref="sicp-index-4a8a0133794a4802" title="value of" sort-key="value of" parent="sicp-index-1f4d24bd563e2f75"}
:::

::: tp-index {ref="sicp-index-98a6a46565d7f5f1" title="append_instruction_sequences" sort-key="append instruction sequences"}
:::

::: tp-index {ref="sicp-index-071f5348f91af04b" title="preserving" sort-key="preserving"}
:::

::: tp-index {ref="sicp-index-4602611cacc79e59" title="stack usage" sort-key="stack usage" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-c95aee37836ec6d8" title="make_instruction_sequence" sort-key="make instruction sequence"}
:::

::: tp-index {ref="sicp-index-5d25ce39024bfdb3" title="structure of" sort-key="structure of" parent="sicp-index-c8bf181bd6c6c7f4"}
:::

::: tp-index {ref="sicp-index-c8bf181bd6c6c7f4" title="compiler for Scheme" sort-key="compiler for Scheme"}
:::

::: tp-index {ref="sicp-index-e7277e390a111ffd" title="optimizations (additional)" sort-key="optimizations (additional)" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-15b42b1d5d1a9155" title="linkage code" sort-key="linkage code" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-26c707c51324dfe6" title="backquote with" sort-key="backquote with" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-76bc25d6f2ecb7f2" title="list(s)" sort-key="list(s)" see-also='[{"ref":"sicp-index-1b63c9b31dc67c1a","label":"list structure"}]'}
:::

::: tp-index {ref="sicp-index-543239442e91b006" title="backquote" sort-key="backquote"}
:::

::: tp-index {ref="sicp-index-d719126231e12a41" title="quasiquote" sort-key="quasiquote"}
:::

::: tp-index {ref="sicp-index-ef511dc71bc5cfb1" title="` (backquote)" sort-key="`"}
:::

::: tp-index {ref="sicp-index-3fda1ac2684fd085" title=", (comma, used with backquote)" sort-key=","}
:::

::: tp-index {ref="sicp-index-4cd83cef90ffc831" title="comma, used with backquote" sort-key="comma, used with backquote"}
:::

::: tp-index {ref="sicp-index-98998dd28846a0a1" title="compile_linkage" sort-key="compile linkage"}
:::

::: tp-index {ref="sicp-index-e27ddd151e159306" title="end_with_linkage" sort-key="end with linkage"}
:::

::: tp-index {ref="sicp-index-ce145bc70e05da09" title="literals" sort-key="literals" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-20d858c04e0d49bf" title="names" sort-key="names" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-e4f284facca385a4" title="compile_literal" sort-key="compile literal"}
:::

::: tp-index {ref="sicp-index-82531a4a97f70d3c" title="compile_name" sort-key="compile name"}
:::

::: tp-index {ref="sicp-index-03f39d54552e1d70" title="assignments" sort-key="assignments" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-a861eb3b8b917d62" title="declarations" sort-key="declarations" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-b5b2ab7d8cc499bb" title="compile_assignment" sort-key="compile assignment"}
:::

::: tp-index {ref="sicp-index-0ce2fb0da3eb7522" title="compile_declaration" sort-key="compile declaration"}
:::

::: tp-index {ref="sicp-index-7a5c992957fd8c17" title="conditionals" sort-key="conditionals" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-a4499d2253703313" title="label generation" sort-key="label generation" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-4ada22517c462f3e" title="primitive procedures for" sort-key="primitive procedures for" parent="sicp-index-8fb74a008efda934"}
:::

::: tp-index {ref="sicp-index-8fb74a008efda934" title="character strings" sort-key="character strings"}
:::

::: tp-index {ref="sicp-index-4a5f80b59e931ca7" title="make_label" sort-key="make label"}
:::

::: tp-index {ref="sicp-index-180b5d47b620444e" title="compile_conditional" sort-key="compile conditional"}
:::

::: tp-index {ref="sicp-index-6b83b2087a6ea297" title="sequences of statements" sort-key="sequences of statements" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-e127492eb21014bc" title="compile_sequence" sort-key="compile sequence"}
:::

::: tp-index {ref="sicp-index-cd8ea961cf6d0935" title="lambda expressions" sort-key="lambda expressions" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-41339d4a5f3bfaac" title="make_compiled_function" sort-key="make compiled function"}
:::

::: tp-index {ref="sicp-index-df76b5ee77484bb2" title="is_compiled_function" sort-key="is compiled function"}
:::

::: tp-index {ref="sicp-index-b8374e982720f0c7" title="compiled_function_entry" sort-key="compiled function entry"}
:::

::: tp-index {ref="sicp-index-53824ee74d843940" title="compiled_function_env" sort-key="compiled function env"}
:::

::: tp-index {ref="sicp-index-5f535b0844c1a3e3" title="compile_lambda_expression" sort-key="compile lambda expression"}
:::

::: tp-index {ref="sicp-index-0ee3d296cf0db5d9" title="compile_lambda_body" sort-key="compile lambda body"}
:::

::: tp-index {ref="sicp-index-be6ba29c1366bc96" title="procedure applications" sort-key="procedure applications" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-f0682e7a654681bd" title="combinations" sort-key="combinations" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-6ea4f25adf5ce02f" title="compile_application" sort-key="compile application"}
:::

::: tp-index {ref="sicp-index-a6322b090a20c4b0" title="construct_arglist" sort-key="construct arglist"}
:::

::: tp-index {ref="sicp-index-1022f185ec33f152" title="compile_function_call" sort-key="compile function call"}
:::

::: tp-index {ref="sicp-index-43e9904c0295bc2a" title="tail recursion and" sort-key="tail recursion and" parent="sicp-index-b7ffd8b457603297"}
:::

::: tp-index {ref="sicp-index-b7ffd8b457603297" title="return statement" sort-key="return statement"}
:::

::: tp-index {ref="sicp-index-a7cd4cd8ba82c079" title="tail-recursive code generated by" sort-key="tail recursive code generated by" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-93bcc239d5619d81" title="compiler and" sort-key="compiler and" parent="sicp-index-fdb9a362148f51df"}
:::

::: tp-index {ref="sicp-index-fdb9a362148f51df" title="tail recursion" sort-key="tail recursion"}
:::

::: tp-index {ref="sicp-index-83ed04956fb4804a" title="tail recursion, stack allocation, and garbage-collection" sort-key="tail recursion, stack allocation, and garbage collection" parent="sicp-index-a229eab070dffef0"}
:::

::: tp-index {ref="sicp-index-92accd704b12bafc" title="garbage collection and" sort-key="garbage collection and" parent="sicp-index-fdb9a362148f51df"}
:::

::: tp-index {ref="sicp-index-16dce216382f1f7c" title="tail recursion and" sort-key="tail recursion and" parent="sicp-index-94528392c78e9bce"}
:::

::: tp-index {ref="sicp-index-94528392c78e9bce" title="garbage collection" sort-key="garbage collection"}
:::

::: tp-index {ref="sicp-index-9e4ffea4baa56502" title="stack allocation and tail recursion" sort-key="stack allocation and tail recursion"}
:::

::: tp-index {ref="sicp-index-01a78a63864d8220" title="Hanson, Christopher P." sort-key="Hanson, Christopher P."}
:::

::: tp-index {ref="sicp-index-7a59dda993d3a852" title="Appel, Andrew W." sort-key="Appel, Andrew W."}
:::

::: tp-index {ref="sicp-index-66137a243ddd09d5" title="Miller, James S." sort-key="Miller, James S."}
:::

::: tp-index {ref="sicp-index-c370b73d16694168" title="Rozas, Guillermo Juan" sort-key="Rozas, Guillermo Juan"}
:::

::: tp-index {ref="sicp-index-5f7c27dbdcc06452" title="all_regs (compiler)" sort-key="all regs"}
:::

::: tp-index {ref="sicp-index-6e3035c857af368d" title="compile_fun_appl" sort-key="compile fun appl"}
:::

::: tp-index {ref="sicp-index-1730a947c7c72fba" title="registers_needed" sort-key="registers needed"}
:::

::: tp-index {ref="sicp-index-4624ffcedb5c7eb0" title="registers_modified" sort-key="registers modified"}
:::

::: tp-index {ref="sicp-index-84e34d9575654d59" title="instructions" sort-key="instructions"}
:::

::: tp-index {ref="sicp-index-ac6bd95df6ee41e7" title="needs_register" sort-key="needs register"}
:::

::: tp-index {ref="sicp-index-39e5b92cbd376953" title="modifies_register" sort-key="modifies register"}
:::

::: tp-index {ref="sicp-index-46193f21395509fd" title="list_union" sort-key="list union"}
:::

::: tp-index {ref="sicp-index-0365c29a44b257fb" title="list_difference" sort-key="list difference"}
:::

::: tp-index {ref="sicp-index-5f24270b2e14afb4" title="with arbitrary number of arguments" sort-key="arbitrary" parent="sicp-index-bb4736ae3e84d59e"}
:::

::: tp-index {ref="sicp-index-bb4736ae3e84d59e" title="append" sort-key="append"}
:::

::: tp-index {ref="sicp-index-543f246c40c06de1" title="tack_on_instruction_sequence" sort-key="tack on instruction sequence"}
:::

::: tp-index {ref="sicp-index-fc0719d3f1ce8e40" title="parallel_instruction_sequences" sort-key="parallel instruction sequences"}
:::

::: tp-index {ref="sicp-index-8bb9fbed08ba9770" title="example compilation" sort-key="example compilation" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-95f3068428ff5b16" title="compilation of" sort-key="compilation of" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-57b3d915dafe4c1d" title="factorial" sort-key="factorial" see-also='[{"ref":"sicp-index-57b3d915dafe4c1d","label":"factorial"}]'}
:::

::: tp-index {ref="sicp-index-db940723620570f6" title="example compilation" sort-key="example compilation" parent="sicp-index-c8bf181bd6c6c7f4"}
:::

::: tp-index {ref="sicp-index-84b26694dca1b6bd" title="recursive process vs." sort-key="recursive process vs." parent="sicp-index-b89d42c750ee33b6"}
:::

::: tp-index {ref="sicp-index-b89d42c750ee33b6" title="iterative process" sort-key="iterative process"}
:::

::: tp-index {ref="sicp-index-3960d7f979186031" title="iterative process vs." sort-key="iterative process vs." parent="sicp-index-38ca1ef1ff3af7f4"}
:::

::: tp-index {ref="sicp-index-38ca1ef1ff3af7f4" title="recursive process" sort-key="recursive process"}
:::

::: tp-index {ref="sicp-index-c90a5053b412f747" title="in compiler" sort-key="in compiler" parent="sicp-index-0259c3451d6b408c"}
:::

::: tp-index {ref="sicp-index-0259c3451d6b408c" title="order of evaluation" sort-key="order of evaluation"}
:::

::: tp-index {ref="sicp-index-1a43c1902c6e4c61" title="order of operand evaluation" sort-key="order of operand evaluation" parent="sicp-index-c8bf181bd6c6c7f4"}
:::

::: tp-index {ref="sicp-index-cb77c4e7ee6e70e6" title="open coding of primitives" sort-key="open coding of primitives" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-0a656af43371efe6" title="open coding of primitives" sort-key="open coding of primitives"}
:::

::: tp-index {ref="sicp-index-66172c1e0b2f09e7" title="reserved words" sort-key="reserved words"}
:::

::: tp-index {ref="sicp-index-60aff0287ec49ef9" title="lexical addressing" sort-key="lexical addressing" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-a5d69ca6abb0c381" title="lexical addressing" sort-key="lexical addressing"}
:::

::: tp-index {ref="sicp-index-b41459a6656f03e1" title="environment structure and" sort-key="environment structure and" parent="sicp-index-0c32dde05b5b9540"}
:::

::: tp-index {ref="sicp-index-0c32dde05b5b9540" title="lexical scoping" sort-key="lexical scoping" see-also='[{"ref":"sicp-index-fa17e8987e51210c","label":"scope of a name"}]'}
:::

::: tp-index {ref="sicp-index-e3cd47a54d218c11" title="lexical address" sort-key="lexical address" parent="sicp-index-a5d69ca6abb0c381"}
:::

::: tp-index {ref="sicp-index-9854aca94d34b82b" title="lexical_address_lookup" sort-key="lexical address lookup"}
:::

::: tp-index {ref="sicp-index-1840c19779e8a5b9" title="lexical_address_assign" sort-key="lexical address assign"}
:::

::: tp-index {ref="sicp-index-078b58455a130d8b" title="compile-time environment" sort-key="compile time environment"}
:::

::: tp-index {ref="sicp-index-3a6b4368800e5aa3" title="lexical addressing" sort-key="lexical addressing" parent="sicp-index-c8bf181bd6c6c7f4"}
:::

::: tp-index {ref="sicp-index-d3c26ec8714107a7" title="in compiler" sort-key="compiler" parent="sicp-index-4f5e9b8ff1569c1e"}
:::

::: tp-index {ref="sicp-index-4f5e9b8ff1569c1e" title="scanning out internal definitions" sort-key="scanning out internal definitions"}
:::

::: tp-index {ref="sicp-index-4adb6a2af76e309d" title="scanning out internal definitions" sort-key="scanning out internal definitions" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-db5b45db08517611" title="scanning out internal definitions" sort-key="scanning out internal definitions" parent="sicp-index-c8bf181bd6c6c7f4"}
:::

::: tp-index {ref="sicp-index-cf77026b0b45220f" title="open-coding of primitives" sort-key="open coding of primitives" parent="sicp-index-c8bf181bd6c6c7f4"}
:::

::: tp-index {ref="sicp-index-ae566cd70fe5c186" title="open-coding of primitives" sort-key="open coding of primitives"}
:::

::: tp-index {ref="sicp-index-1922971b4938c83d" title="open-coding and" sort-key="open coding and" parent="sicp-index-078b58455a130d8b"}
:::

::: tp-index {ref="sicp-index-d9f113555ad4f715" title="interfacing to evaluator" sort-key="interfacing to evaluator" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-11beb27fd8a047e3" title="running compiled code" sort-key="running compiled code" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-ef91c3a4423003cd" title="modified for compiled code" sort-key="modified for compiled code" parent="sicp-index-a26308192b858b8a"}
:::

::: tp-index {ref="sicp-index-21fa1fe154a9caea" title="compile_and_go" sort-key="compile and go"}
:::

::: tp-index {ref="sicp-index-42a489ef252ad019" title="modified for compiled code" sort-key="modified for compiled code" parent="sicp-index-eb521a220e255ab3"}
:::

::: tp-index {ref="sicp-index-eb521a220e255ab3" title="apply_dispatch" sort-key="apply dispatch"}
:::

::: tp-index {ref="sicp-index-43d7f4692012b296" title="compiled_apply" sort-key="compiled apply"}
:::

::: tp-index {ref="sicp-index-8bac599a2bfd5e54" title="start_eceval" sort-key="start eceval"}
:::

::: tp-index {ref="sicp-index-5d31404cc359457a" title="modified for compiled code" sort-key="modified for compiled code" parent="sicp-index-db4aa2c236b7b2c1"}
:::

::: tp-index {ref="sicp-index-db4aa2c236b7b2c1" title="user_print" sort-key="user print"}
:::

::: tp-index {ref="sicp-index-e082bd58ae8d8880" title="external_entry" sort-key="external entry"}
:::

::: tp-index {ref="sicp-index-63b7eddfa023e80e" title="monitoring performance (stack use) of compiled code" sort-key="monitoring performance (stack use) of compiled code" parent="sicp-index-380c27ce73850f3f"}
:::

::: tp-index {ref="sicp-index-1588dc5fdd5e1df0" title="in compiled code" sort-key="in compiled code" parent="sicp-index-a5fd348dddd7d279"}
:::

::: tp-index {ref="sicp-index-a5fd348dddd7d279" title="error handling" sort-key="error handling"}
:::

::: tp-index {ref="sicp-index-0129c16a28d9e4bd" title="error handling" sort-key="error handling" parent="sicp-index-2ad97e2df8049650"}
:::

::: tp-index {ref="sicp-index-2ad97e2df8049650" title="C" sort-key="C"}
:::

::: tp-index {ref="sicp-index-1f49d5278501f755" title="Internet Worm" sort-key="Internet Worm"}
:::

::: tp-index {ref="sicp-index-307635e0bcc6970e" title="UNIX" sort-key="UNIX"}
:::

::: tp-index {ref="sicp-index-13794c434a78be02" title="Spafford, Eugene H." sort-key="Spafford, Eugene H."}
:::

::: tp-index {ref="sicp-index-63f73d63d8443427" title="porting a language" sort-key="porting a language"}
:::

::: tp-index {ref="sicp-index-fa28ec1044c05a39" title="stack usage, compiled" sort-key="stack usage, compiled" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-f65d908ba10f3935" title="stack usage, compiled" sort-key="stack usage, compiled" parent="sicp-index-d1a9adb7f322dd07"}
:::

::: tp-index {ref="sicp-index-d1a9adb7f322dd07" title="fib" sort-key="fib"}
:::

::: tp-index {ref="sicp-index-89112e154769f572" title="compile_and_run" sort-key="compile and run"}
:::

::: tp-index {ref="sicp-index-f9798758afae4d9d" title="compilation of" sort-key="compilation of" parent="sicp-index-4d18309d032debec"}
:::

::: tp-index {ref="sicp-index-4d18309d032debec" title="metacircular evaluator for JavaScript" sort-key="metacircular evaluator for JavaScript"}
:::

::: tp-index {ref="sicp-index-8527ad2b902e54e6" title="JavaScript interpreter written in" sort-key="JavaScript interpreter written in" parent="sicp-index-2ad97e2df8049650"}
:::

::: tp-index {ref="sicp-index-ada038126e673caf" title="compiling JavaScript into" sort-key="compiling JavaScript into" parent="sicp-index-2ad97e2df8049650"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="HAN90" label="Hanson 1990" id="bib-han90"}
Hanson, Christopher P. 1990. Efficient stack allocation for tail-recursive languages. In *Proceedings of ACM Conference on Lisp and Functional Programming,* pp. 106–118.
:::

::: tp-biblio {ref="APP87" label="Appel 1987" id="bib-app87"}
Appel, Andrew W. 1987. Garbage collection can be faster than stack allocation. *Information Processing Letters* 25(4):275–279.
:::

::: tp-biblio {ref="MIL94" label="Miller 1994" id="bib-mil94"}
Miller, James S., and Guillermo J. Rozas. 1994. Garbage collection is fast, but a stack is faster. Memo 1462, MIT Artificial Intelligence Laboratory.
:::

::: tp-biblio {ref="SPA89" label="Spafford 1989" id="bib-spa89"}
Spafford, Eugene H. 1989. The Internet Worm: Crisis and aftermath. *Communications of the ACM* 32(6):678–688.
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
