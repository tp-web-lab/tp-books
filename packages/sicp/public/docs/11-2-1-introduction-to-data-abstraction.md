---
exerciseNumbering:
  enabled: true
  start: 1
  prefix: "2."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [2, 1]
figureNumbering:
  enabled: true
  start: 1
  prefix: "2."
math: latexmath
---

## Introduction to Data Abstraction {#2.1-introduction-to-data-abstraction}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 102](original/sicp.pdf#page=102)

In section 1.1.8, we noted that a procedure used as an element in creating a more complex procedure could be regarded not only as a collection of particular operations but also as a procedural abstraction. That is, the details of how the procedure was implemented could be suppressed, and the particular procedure itself could be replaced by any other procedure with the same overall behavior. In other words, we could make an abstraction that would separate the way the procedure would be used from the details of how the procedure would be implemented in terms of more primitive procedures. The analogous notion for compound data is called:tp-ref:{href="!sicp-index-4a40eeae7f71e681" silent id="index-occ-0693"} *data abstraction*. Data abstraction is a methodology that enables us to isolate how a compound data object is used from the details of how it is constructed from more primitive data objects.

The basic idea of data abstraction is to structure the programs that are to use compound data objects so that they operate on:tp-ref:{href="!sicp-index-2e5d1f55fccaa777" silent id="index-occ-0694"}:tp-ref:{href="!sicp-index-72b95b75f7d8a8aa" silent id="index-occ-0695"} "abstract data." That is, our programs should use data in such a way as to make no assumptions about the data that are not strictly necessary for performing the task at hand. At the same time, a:tp-ref:{href="!sicp-index-c98baefee92d7d5f" silent id="index-occ-0696"}:tp-ref:{href="!sicp-index-69d4b99b58c0ca45" silent id="index-occ-0697"} "concrete" data representation is defined independent of the programs that use the data. The interface between these two parts of our system will be a set of procedures, called:tp-ref:{href="!sicp-index-8bf34a96bab355d6" silent id="index-occ-0698"} *selectors* and:tp-ref:{href="!sicp-index-e54538fd7f04141a" silent id="index-occ-0699"} *constructors*, that implement the abstract data in terms of the concrete representation. To illustrate this technique, we will consider how to design a set of procedures for manipulating rational numbers.

### Example: Arithmetic Operations for Rational Numbers {#2.1.1-example%3A-arithmetic-operations-for-rational-numbers}

Suppose we want to do:tp-ref:{href="!sicp-index-b782b143eb1b132f" silent id="index-occ-0700" data-index-range="start"}:tp-ref:{href="!sicp-index-f8c24e858606173c" silent id="index-occ-0701" data-index-range="start"}:tp-ref:{href="!sicp-index-0dacf3d609584dbb" silent id="index-occ-0702" data-index-range="start"} arithmetic with rational numbers. We want to be able to add, subtract, multiply, and divide them and to test whether two rational numbers are equal.

Let us begin by assuming that we already have a way of constructing a rational number from a numerator and a denominator. We also assume that, given a rational number, we have a way of extracting (or selecting) its numerator and its denominator. Let us further assume that the constructor and selectors are available as procedures:
- `(make-rat n d)`:tp-ref:{href="!sicp-index-d850e86822b7b83d" silent id="index-occ-0703"} returns the rational number whose numerator is the integer :latexmath:`n` and whose denominator is the integer :latexmath:`d`.
- `(numer x)`:tp-ref:{href="!sicp-index-c0de50de6ebfa03a" silent id="index-occ-0704"} returns the numerator of the rational number :latexmath:`x`.
- `(denom x)`:tp-ref:{href="!sicp-index-d82128eb6a8cc458" silent id="index-occ-0705"} returns the denominator of the rational number :latexmath:`x`.

We are using here a powerful strategy of synthesis::tp-ref:{href="!sicp-index-862f8dfeebacd0ba" silent id="index-occ-0706"} *wishful thinking*. We haven't yet said how a rational number is represented, or how the procedures`numer`, `denom`, and `make-rat` should be implemented. Even so, if we did have these three procedures, we could then add, subtract, multiply, divide, and test equality by using the following relations:



```latexmath
\begin{array}{rll}
\dfrac{n_{1}}{d_{1}}+\dfrac{n_{2}}{d_{2}}
&=&\dfrac{n_{1}d_{2}+n_{2}d_{1}}{d_{1}d_{2}}\\[15pt]
\dfrac{n_{1}}{d_{1}}-\dfrac{n_{2}}{d_{2}}
&=&\dfrac{n_{1}d_{2}-n_{2}d_{1}}{d_{1}d_{2}}\\[15pt]
\dfrac{n_{1}}{d_{1}}\cdot\dfrac{n_{2}}{d_{2}}
&=&\dfrac{n_{1}n_{2}}{d_{1}d_{2}}\\[15pt]
\dfrac{n_{1}/d_{1}}{n_{2}/d_{2}}
&=&\dfrac{n_{1}d_{2}}{d_{1}n_{2}}\\[15pt]
\dfrac{n_{1}}{d_{1}}
&=&\dfrac{n_{2}}{d_{2}}\ \quad \textrm{if and only if}\ \ \ n_{1}d_{2}\ =\ n_{2}d_{1}
\end{array}
```



We can express these rules as procedures::tp-ref:{href="!sicp-index-7ad7e9e671dc7c36" silent id="index-occ-0707"}:tp-ref:{href="!sicp-index-367261f6dad01edb" silent id="index-occ-0708"}:tp-ref:{href="!sicp-index-67262c311eabe757" silent id="index-occ-0709"}:tp-ref:{href="!sicp-index-3be04eb2d4c54850" silent id="index-occ-0710"}:tp-ref:{href="!sicp-index-ca4f21d3469ba306" silent id="index-occ-0711"}

```scheme
(define (add-rat x y)
  (make-rat (+ (* (numer x) (denom y))
               (* (numer y) (denom x)))
            (* (denom x) (denom y))))

(define (sub-rat x y)
  (make-rat (- (* (numer x) (denom y))
               (* (numer y) (denom x)))
            (* (denom x) (denom y))))

(define (mul-rat x y)
  (make-rat (* (numer x) (numer y))
            (* (denom x) (denom y))))

(define (div-rat x y)
  (make-rat (* (numer x) (denom y))
            (* (denom x) (numer y))))

(define (equal-rat? x y)
  (= (* (numer x) (denom y))
     (* (numer y) (denom x))))
```

Now we have the operations on rational numbers defined in terms of the selector and constructor procedures`numer`, `denom`, and `make-rat`. But we haven't yet defined these. What we need is some way to glue together a numerator and a denominator to form a rational number.

#### Pairs {.unnumbered}

To enable us to implement the concrete level of our data abstraction, our language provides a compound structure called a:tp-ref:{href="!sicp-index-c8c1c7968a4df47c" silent id="index-occ-0712"} *pair*, which can be constructed with the primitive procedure:tp-ref:{href="!sicp-index-036b6b832e24b74d" silent id="index-occ-0713"}:tp-ref:{href="!sicp-index-30caa691b6965cf7" silent id="index-occ-0714"}`cons`. This procedure takes two arguments and returns a compound data object that contains the two arguments as parts. Given a pair, we can extract the parts using the primitive procedures:tp-ref:{href="!sicp-index-0e4da0b714698886" silent id="index-occ-0715"}:tp-ref:{href="!sicp-index-1bfc0c270bf34729" silent id="index-occ-0716"}`car` and:tp-ref:{href="!sicp-index-a3f2dea41167d79b" silent id="index-occ-0717"}:tp-ref:{href="!sicp-index-b4df4e49e9f4a4d2" silent id="index-occ-0718"} `cdr`.:tp-ref:{href="^2-2"} Thus, we can use `cons`,`car`, and `cdr` as follows:

```scheme
(define x (cons 1 2))
```

::: tp-scheme {mode="simple" id="example-025" title="Example 25" filename="example-025.scm" src="examples/example-025.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
1
2
```

</details>

Notice that a pair is a data object that can be given a name and manipulated, just like a primitive data object. Moreover, `cons` can be used to form pairs whose elements are pairs, and so on:

```scheme
(define x (cons 1 2))

(define y (cons 3 4))

(define z (cons x y))
```

::: tp-scheme {mode="simple" id="example-026" title="Example 26" filename="example-026.scm" src="examples/example-026.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
1
3
```

</details>

In section 2.2 we will see how this ability to combine pairs means that pairs can be used as general-purpose building blocks to create all sorts of complex data structures. The single compound-data primitive *pair*, implemented by the procedures`cons`,`car`, and `cdr`, is the only glue we need. Data objects constructed from pairs are called:tp-ref:{href="!sicp-index-1b63c9b31dc67c1a" silent id="index-occ-0724"}:tp-ref:{href="!sicp-index-6f4c58939d57ed91" silent id="index-occ-0725"} *list-structured* data.

#### Representing rational numbers {.unnumbered}

Pairs offer a natural way to complete the:tp-ref:{href="!sicp-index-35498ea92f837341" silent id="index-occ-0726"} rational-number system. Simply represent a rational number as a pair of two integers: a numerator and a denominator. Then `make-rat`,`numer`, and `denom` are readily implemented as follows::tp-ref:{href="^2-3"}:tp-ref:{href="!sicp-index-d850e86822b7b83d" silent id="index-occ-0727"}:tp-ref:{href="!sicp-index-c0de50de6ebfa03a" silent id="index-occ-0728"}:tp-ref:{href="!sicp-index-d82128eb6a8cc458" silent id="index-occ-0729"}

```scheme
(define (make-rat n d) (cons n d))

(define (numer x) (car x))

(define (denom x) (cdr x))
```

Also, in order to display the results of our computations, we can:tp-ref:{href="!sicp-index-d96e8c09c4cdfea6" silent id="index-occ-0730"} print rational numbers by printing the numerator, a slash, and the denominator::tp-ref:{href="^2-4"}:tp-ref:{href="!sicp-index-a58862d0061e0409" silent id="index-occ-0736"}

```scheme
(define (print-rat x)
  (newline)
  (display (numer x))
  (display "/")
  (display (denom x)))
```

Now we can try our rational-number procedures:

::: tp-scheme {mode="simple" id="example-027" title="Example 27" filename="example-027.scm" src="examples/example-027.scm" tracer query="(print-rat one-half)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
1/2
```

</details>

```scheme
(define one-third (make-rat 1 3))
```

::: tp-scheme {mode="simple" id="example-028" title="Example 28" filename="example-028.scm" src="examples/example-028.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
5/6
1/6
6/9
```

</details>

As the final example shows, our rational-number implementation does not:tp-ref:{href="!sicp-index-3637b1c4b76476d9" silent id="index-occ-0737"}:tp-ref:{href="!sicp-index-0fb2073303911233" silent id="index-occ-0738"} reduce rational numbers to lowest terms. We can remedy this by changing `make-rat`. If we have a `gcd`procedure like the one in section 1.2.5 that produces:tp-ref:{href="!sicp-index-ab4ebe6adb34b059" silent id="index-occ-0739"} the greatest common divisor of two integers, we can use `gcd` to reduce the numerator and the denominator to lowest terms before constructing the pair::tp-ref:{href="!sicp-index-a7bb3ecb85b981d6" silent id="index-occ-0740"}

```scheme
(define (make-rat n d)
  (let ((g (gcd n d)))
    (cons (/ n g) (/ d g))))
```

Now we have

::: tp-scheme {mode="simple" id="example-029" title="Example 29" filename="example-029.scm" src="examples/example-029.scm" tracer query="(print-rat (add-rat one-third one-third))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
2/3
```

</details>

as desired. This modification was accomplished by changing the constructor `make-rat` without changing any of the procedures (such as `add-rat` and `mul-rat`) that implement the actual operations.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-1" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-1.md"}
:::

:tp-ref:{href="!sicp-index-b782b143eb1b132f" silent id="index-occ-0741" data-index-range="end"}:tp-ref:{href="!sicp-index-f8c24e858606173c" silent id="index-occ-0742" data-index-range="end"}:tp-ref:{href="!sicp-index-0dacf3d609584dbb" silent id="index-occ-0743" data-index-range="end"}

::::: tp-note {ref="2-2" number="2" id="note-2-2"}
The name:tp-ref:{href="!sicp-index-55efd1a5b81746f1" silent id="index-occ-0719"} `cons` stands for "construct." The names:tp-ref:{href="!sicp-index-ea002570dd62ce64" silent id="index-occ-0720"} `car` and:tp-ref:{href="!sicp-index-036f857cdd2b079e" silent id="index-occ-0721"} `cdr` derive from the original implementation of Lisp on the:tp-ref:{href="!sicp-index-b2ca0956f3e5da80" silent id="index-occ-0722"}:tp-ref:{href="!sicp-index-e95732cf445247c1" silent id="index-occ-0723"}  IBM 704. That machine had an addressing scheme that allowed one to reference the "address" and "decrement" parts of a memory location. `Car` stands for "Contents of Address part of Register" and `cdr` (pronounced "could-er") stands for "Contents of Decrement part of Register."
:::::

::::: tp-note {ref="2-3" number="3" id="note-2-3"}
Another way to define the selectors and constructor is 

```scheme
(define make-rat cons)
(define numer car)
(define denom cdr)
```

 The first definition associates the name `make-rat` with the value of the expression `cons`, which is the primitive procedure that constructs pairs. Thus `make-rat` and `cons` are names for the same primitive constructor. 

 Defining selectors and constructors in this way is efficient: Instead of `make-rat`*calling*`cons`,`make-rat`*is*`cons`, so there is only one procedure called, not two, when `make-rat` is called. On the other hand, doing this defeats debugging aids that trace procedure calls or put breakpoints on procedure calls: You may want to watch `make-rat` being called, but you certainly don't want to watch every call to `cons`.



 We have chosen not to use this style of definition in this book.
:::::

::::: tp-note {ref="2-4" number="4" id="note-2-4"}
`Display` is the Scheme primitive for:tp-ref:{href="!sicp-index-5ec89746e2def3a3" silent id="index-occ-0731"}:tp-ref:{href="!sicp-index-9d0e7ed4bd5ac8b7" silent id="index-occ-0732"}:tp-ref:{href="!sicp-index-b4b66fdf5095d1a5" silent id="index-occ-0733"}  printing data. The Scheme primitive:tp-ref:{href="!sicp-index-f97861c64388bd24" silent id="index-occ-0734"}:tp-ref:{href="!sicp-index-11e903c1ce4d63f4" silent id="index-occ-0735"} `newline` starts a new line for printing. Neither of these procedures returns a useful value, so in the uses of `print-rat` below, we show only what `print-rat` prints, not what the interpreter prints as the value returned by `print-rat`.
:::::

### Abstraction Barriers:tp-ref:{href="!sicp-index-1e27f94fb61852de" silent id="index-occ-0744" data-index-range="start"} {#2.1.2-abstraction-barriers}

Before continuing with more examples of compound data and data abstraction, let us consider some of the issues raised by the rational-number example. We defined the rational-number operations in terms of a constructor `make-rat` and selectors `numer` and `denom`. In general, the underlying idea of data abstraction is to identify for each type of data object a basic set of operations in terms of which all manipulations of data objects of that type will be expressed, and then to use only those operations in manipulating the data.



:::::::: figure {id="sicp-figure-2-1" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-6.svg)

::::::: figcaption
Data-abstraction barriers in the rational-number package.
:::::::
::::::::



We can envision the structure of the rational-number system as shown in figure 2.1. The horizontal lines represent *abstraction barriers* that isolate different "levels" of the system. At each level, the barrier separates the programs (above) that use the data abstraction from the programs (below) that implement the data abstraction. Programs that use rational numbers manipulate them solely in terms of the procedures supplied "for public use" by the rational-number package: `add-rat`,`sub-rat`,`mul-rat`,`div-rat`, and `equal-rat?`. These, in turn, are implemented solely in terms of the:tp-ref:{href="!sicp-index-a3c22cc3e18a6e76" silent id="index-occ-0745"} constructor and:tp-ref:{href="!sicp-index-40c178e2998c58e3" silent id="index-occ-0746"} selectors `make-rat`,`numer`, and `denom`, which themselves are implemented in terms of pairs. The details of how pairs are implemented are irrelevant to the rest of the rational-number package so long as pairs can be manipulated by the use of `cons`,`car`, and `cdr`. In effect, procedures at each level are the interfaces that define the abstraction barriers and connect the different levels.

This simple idea has many advantages. One advantage is that it makes programs much easier to maintain and to modify. Any complex data structure can be represented in a variety of ways with the primitive data structures provided by a programming language. Of course, the choice of representation influences the programs that operate on it; thus, if the representation were to be changed at some later time, all such programs might have to be modified accordingly. This task could be time-consuming and expensive in the case of large programs unless the dependence on the representation were to be confined by design to a very few program modules.

For example, an alternate way to address the problem of:tp-ref:{href="!sicp-index-3637b1c4b76476d9" silent id="index-occ-0747"}:tp-ref:{href="!sicp-index-0fb2073303911233" silent id="index-occ-0748"}:tp-ref:{href="!sicp-index-d850e86822b7b83d" silent id="index-occ-0749"}:tp-ref:{href="!sicp-index-4f16e0f64568eeef" silent id="index-occ-0750"}:tp-ref:{href="!sicp-index-5a2c486b3748b58a" silent id="index-occ-0751"} reducing rational numbers to lowest terms is to perform the reduction whenever we access the parts of a rational number, rather than when we construct it. This leads to different constructor and selector procedures:

```scheme
(define (make-rat n d)
  (cons n d))

(define (numer x)
  (let ((g (gcd (car x) (cdr x))))
    (/ (car x) g)))

(define (denom x)
  (let ((g (gcd (car x) (cdr x))))
    (/ (cdr x) g)))
```

The difference between this implementation and the previous one lies in when we compute the `gcd`. If in our typical use of rational numbers we access the numerators and denominators of the same rational numbers many times, it would be preferable to compute the `gcd` when the rational numbers are constructed. If not, we may be better off waiting until access time to compute the `gcd`. In any case, when we change from one representation to the other, the procedures`add-rat`,`sub-rat`, and so on do not have to be modified at all.

Constraining the dependence on the representation to a few interface procedures helps us design programs as well as modify them, because it allows us to maintain the flexibility to consider alternate implementations. To continue with our simple example, suppose we are designing a rational-number package and we can't decide initially whether to perform the `gcd` at construction time or at selection time. The data-abstraction methodology gives us a way to defer that decision without losing the ability to make progress on the rest of the system.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-2" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-2.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-3" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-3.md"}
:::

:tp-ref:{href="!sicp-index-1e27f94fb61852de" silent id="index-occ-0761" data-index-range="end"}

### What Is Meant by Data?:tp-ref:{href="!sicp-index-fafc43b84fa00f5f" silent id="index-occ-0762" data-index-range="start"} {#2.1.3-what-is-meant-by-data%3F}

We began the rational-number implementation in section 2.1.1 by implementing the rational-number operations `add-rat`,`sub-rat`, and so on in terms of three unspecified procedures:`make-rat`,`numer`, and `denom`. At that point, we could think of the operations as being defined in terms of data objects—numerators, denominators, and rational numbers—whose behavior was specified by the latter three procedures.

But exactly what is meant by *data*? It is not enough to say "whatever is implemented by the given selectors and constructors." Clearly, not every arbitrary set of three procedures can serve as an appropriate basis for the rational-number implementation. We need to guarantee that,:tp-ref:{href="!sicp-index-0b01058e67d8d667" silent id="index-occ-0763"}:tp-ref:{href="!sicp-index-de23ccf445874a99" silent id="index-occ-0764"}:tp-ref:{href="!sicp-index-28ba8c40ca0f43ce" silent id="index-occ-0765"} if we construct a rational number `x` from a pair of integers `n` and `d`, then extracting the `numer` and the `denom` of `x` and dividing them should yield the same result as dividing `n` by `d`. In other words, `make-rat`,`numer`, and `denom` must satisfy the condition that, for any integer `n` and any nonzero integer `d`, if `x` is `(make-rat n d)`, then



```latexmath
\begin{array}{lll}
\dfrac{(\texttt{numer}~\texttt{x})}{(\texttt{denom}~\texttt{x})}
&=&
\dfrac{\texttt{n}}{\texttt{d}}
\end{array}
```



In fact, this is the only condition `make-rat`,`numer`, and `denom` must fulfill in order to form a suitable basis for a rational-number representation. In general, we can think of data as defined by some collection of selectors and constructors, together with specified conditions that these procedures must fulfill in order to be a valid representation.:tp-ref:{href="^2-5"}:tp-ref:{href="!sicp-index-d4c884d81802cbec" silent id="index-occ-0778" data-index-range="start"}:tp-ref:{href="!sicp-index-ba6408a178c7c9f0" silent id="index-occ-0779" data-index-range="start"}

This point of view can serve to define not only "high-level" data objects, such as rational numbers, but lower-level objects as well. Consider the notion of a:tp-ref:{href="!sicp-index-390e0ff1f2cebb5a" silent id="index-occ-0780" data-index-range="start"} pair, which we used in order to define our rational numbers. We never actually said what a pair was, only that the language supplied procedures`cons`,`car`, and `cdr` for operating on pairs. But the only thing we need to know about these three operations is that if we glue two objects together using `cons` we can retrieve the objects using `car` and `cdr`.:tp-ref:{href="!sicp-index-514769f82496af9b" silent id="index-occ-0781"}:tp-ref:{href="!sicp-index-c9c87d63a9f1585e" silent id="index-occ-0782"}:tp-ref:{href="!sicp-index-d0860a82969a5ed8" silent id="index-occ-0783"}:tp-ref:{href="!sicp-index-58cd8c89ceb1ef70" silent id="index-occ-0784"} That is, the operations satisfy the condition that, for any objects `x` and `y`, if `z` is `(cons x y)` then `(car z)` is `x` and `(cdr z)` is `y`. Indeed, we mentioned that these three procedures are included as primitives in our language. However, any triple of procedures that satisfies the above condition can be used as the basis for implementing pairs. This point is illustrated strikingly by the fact that we could implement `cons`,`car`, and `cdr` without using any data structures at all but only using procedures. Here are the definitions::tp-ref:{href="!sicp-index-5630f21169d6bf4a" silent id="index-occ-0785"}:tp-ref:{href="!sicp-index-329a5b3094e1cbc0" silent id="index-occ-0786"}:tp-ref:{href="!sicp-index-9d6975463a41c19c" silent id="index-occ-0787"}

```scheme
(define (cons x y)
  (define (dispatch m)
    (cond ((= m 0) x)
          ((= m 1) y)
          (else (error "Argument not 0 or 1 -- CONS" m))))
  dispatch)

(define (car z) (z 0))

(define (cdr z) (z 1))
```

This use of procedures corresponds to nothing like our intuitive notion of what data should be. Nevertheless, all we need to do to show that this is a valid way to represent pairs is to verify that these procedures satisfy the condition given above.

The subtle point to notice is that the value returned by `(cons x y)` is a procedure—namely the internally defined procedure`dispatch`, which takes one argument and returns either `x` or `y` depending on whether the argument is 0 or 1. Correspondingly, `(car z)` is defined to apply `z` to 0. Hence, if `z` is the procedure formed by `(cons x y)`, then `z` applied to 0 will yield `x`. Thus, we have shown that `(car (cons x y))` yields `x`, as desired. Similarly, `(cdr (cons x y))` applies the procedure returned by `(cons x y)` to 1, which returns `y`. Therefore, this procedural implementation of pairs is a valid implementation, and if we access pairs using only `cons`,`car`, and `cdr` we cannot distinguish this implementation from one that uses "real" data structures.

The point of exhibiting the procedural representation of pairs is not that our language works this way (Scheme, and Lisp systems in general, implement pairs directly, for efficiency reasons) but that it could work this way. The procedural representation, although obscure, is a perfectly adequate way to represent pairs, since it fulfills the only conditions that pairs need to fulfill. This example also demonstrates that the ability to manipulate procedures as objects automatically provides the ability to represent compound data. This may seem a curiosity now, but procedural representations of data will play a central role in our programming repertoire. This style of programming is often called:tp-ref:{href="!sicp-index-0aed9dfbedaafd81" silent id="index-occ-0788"} *message passing*, and we will be using it as a basic tool in chapter 3 when we address the issues of modeling and simulation.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-4" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-4.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-5" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-5.md"}
:::

:tp-ref:{href="!sicp-index-390e0ff1f2cebb5a" silent id="index-occ-0793" data-index-range="end"}

::: tp-scheme-interpreter-question {id="sicp-exercise-2-6" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-6.md"}
:::

:tp-ref:{href="!sicp-index-d4c884d81802cbec" silent id="index-occ-0796" data-index-range="end"}:tp-ref:{href="!sicp-index-ba6408a178c7c9f0" silent id="index-occ-0797" data-index-range="end"}:tp-ref:{href="!sicp-index-fafc43b84fa00f5f" silent id="index-occ-0798" data-index-range="end"}

::::: tp-note {ref="2-5" number="5" id="note-2-5"}
Surprisingly, this idea is very difficult to formulate rigorously. There are two approaches to giving such a formulation. One, pioneered by:tp-ref:{href="!sicp-index-b67a215aeb9ae440" silent id="index-occ-0766"}  C. A. R. :tp-ref:{href="@SICP-BIB-51" label="Hoare (1972)"}, is known as the method of:tp-ref:{href="!sicp-index-e848a610e939354c" silent id="index-occ-0767"}:tp-ref:{href="!sicp-index-6425361ad1402e12" silent id="index-occ-0768"} *abstract models*. It formalizes the "procedures plus conditions" specification as outlined in the rational-number example above. Note that the condition on the rational-number representation was stated in terms of facts about integers (equality and division). In general, abstract models define new kinds of data objects in terms of previously defined types of data objects. Assertions about data objects can therefore be checked by reducing them to assertions about previously defined data objects. Another approach, introduced by:tp-ref:{href="!sicp-index-dd22b1f2a70c7669" silent id="index-occ-0769"}  Zilles at MIT, by:tp-ref:{href="!sicp-index-5553a9e4a492a0a7" silent id="index-occ-0770"}  Goguen,:tp-ref:{href="!sicp-index-c0e1d648c7437b73" silent id="index-occ-0771"}  Thatcher,:tp-ref:{href="!sicp-index-647bb7fd50693c6a" silent id="index-occ-0772"}  Wagner, and:tp-ref:{href="!sicp-index-304b6a50e4dd850d" silent id="index-occ-0773"}  Wright at IBM (see :tp-ref:{href="@THA78" label="Thatcher, Wagner, and Wright 1978"}), and by:tp-ref:{href="!sicp-index-73cb514131a7cc33" silent id="index-occ-0774"}  Guttag at Toronto (see :tp-ref:{href="@GUT77" label="Guttag 1977"}), is called:tp-ref:{href="!sicp-index-fbdc47467b93b57e" silent id="index-occ-0775"}:tp-ref:{href="!sicp-index-2df5c42bab80a014" silent id="index-occ-0776"} *algebraic specification*. It regards the "procedures" as elements of an abstract algebraic system whose behavior is specified by axioms that correspond to our "conditions," and uses the techniques of abstract algebra to check assertions about data objects. Both methods are surveyed in the paper by:tp-ref:{href="!sicp-index-c370f47c3b301cae" silent id="index-occ-0777"}  :tp-ref:{href="@SICP-BIB-68" label="Liskov and Zilles (1975)"}.
:::::

### Extended Exercise: Interval Arithmetic:tp-ref:{href="!sicp-index-ac82ac230cbdf6a0" silent id="index-occ-0799" data-index-range="start"}:tp-ref:{href="!sicp-index-0c4c71746f1eaeed" silent id="index-occ-0800" data-index-range="start"} {#2.1.4-extended-exercise%3A-interval-arithmetic}

Alyssa P. Hacker is designing a system to help people solve engineering problems. One feature she wants to provide in her system is the ability to manipulate inexact quantities (such as measured parameters of physical devices) with known precision, so that when computations are done with such approximate quantities the results will be numbers of known precision.

Electrical engineers will be using Alyssa's system to compute electrical quantities. It is sometimes necessary for them to compute the value of a parallel equivalent resistance :latexmath:`R_{p}` of two resistors :latexmath:`R_{1}` and :latexmath:`R_{2}`:tp-ref:{href="!sicp-index-73a681f6c2aa3a0a" silent id="index-occ-0801"} using the formula



```latexmath
\begin{array}{lll}
R_{p} & = & \dfrac{1}{1/R_{1}+1/R_{2}}
\end{array}
```



Resistance values are usually known only up to some:tp-ref:{href="!sicp-index-3fa56bffa2445ae6" silent id="index-occ-0802"} tolerance guaranteed by the manufacturer of the resistor. For example, if you buy a resistor labeled "6.8 ohms with 10% tolerance" you can only be sure that the resistor has a resistance between :latexmath:`6.8-0.68=6.12` and :latexmath:`6.8+0.68=7.48` ohms. Thus, if you have a 6.8-ohm 10% resistor in parallel with a 4.7-ohm 5% resistor, the resistance of the combination can range from about 2.58 ohms (if the two resistors are at the lower bounds) to about 2.97 ohms (if the two resistors are at the upper bounds).

Alyssa's idea is to implement "interval arithmetic" as a set of arithmetic operations for combining "intervals" (objects that represent the range of possible values of an inexact quantity). The result of adding, subtracting, multiplying, or dividing two intervals is itself an interval, representing the range of the result.

Alyssa postulates the existence of an abstract object called an "interval" that has two endpoints: a lower bound and an upper bound. She also presumes that, given the endpoints of an interval, she can construct the interval using the data constructor:tp-ref:{href="!sicp-index-404572e2f30567ab" silent id="index-occ-0803"} `make-interval`. Alyssa first writes a procedure for adding two intervals. She reasons that the minimum value the sum could be is the sum of the two lower bounds and the maximum value it could be is the sum of the two upper bounds::tp-ref:{href="!sicp-index-365a33ed68232003" silent id="index-occ-0804"}

```scheme
(define (add-interval x y)
  (make-interval (+ (lower-bound x) (lower-bound y))
                 (+ (upper-bound x) (upper-bound y))))
```

Alyssa also works out the product of two intervals by finding the minimum and the maximum of the products of the bounds and using them as the bounds of the resulting interval.:tp-ref:{href="!sicp-index-78b3e5e31d21cf47" silent id="index-occ-0805"}:tp-ref:{href="!sicp-index-4273c7222ced91b4" silent id="index-occ-0806"} (`Min` and:tp-ref:{href="!sicp-index-fef2436ff74b836b" silent id="index-occ-0807"}:tp-ref:{href="!sicp-index-7189cdb4364d3e3d" silent id="index-occ-0808"} `max` are primitives that find the minimum or maximum of any number of arguments.):tp-ref:{href="!sicp-index-8ba8f097f68a41bf" silent id="index-occ-0809"}

```scheme
(define (mul-interval x y)
  (let ((p1 (* (lower-bound x) (lower-bound y)))
        (p2 (* (lower-bound x) (upper-bound y)))
        (p3 (* (upper-bound x) (lower-bound y)))
        (p4 (* (upper-bound x) (upper-bound y))))
    (make-interval (min p1 p2 p3 p4)
                   (max p1 p2 p3 p4))))
```

To divide two intervals, Alyssa multiplies the first by the reciprocal of the second. Note that the bounds of the reciprocal interval are the reciprocal of the upper bound and the reciprocal of the lower bound, in that order.:tp-ref:{href="!sicp-index-c40a5eac9f4c4b91" silent id="index-occ-0810"}

```scheme
(define (div-interval x y)
  (mul-interval x 
                (make-interval (/ 1.0 (upper-bound y))
                               (/ 1.0 (lower-bound y)))))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-2-7" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-7.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-8" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-8.md"}
:::




:strong:` `{id="sicp-exercise-2-9" data-sicp-exercise data-numbering="exercise"} The:tp-ref:{href="!sicp-index-840b79047eaae398" silent id="index-occ-0815"} *width* of an interval is half of the difference between its upper and lower bounds. The width is a measure of the uncertainty of the number specified by the interval. For some arithmetic operations the width of the result of combining two intervals is a function only of the widths of the argument intervals, whereas for others the width of the combination is not a function of the widths of the argument intervals. Show that the width of the sum (or difference) of two intervals is a function only of the widths of the intervals being added (or subtracted). Give examples to show that this is not true for multiplication or division.


::: tp-scheme-interpreter-question {id="sicp-exercise-2-10" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-10.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-11" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-11.md"}
:::



After debugging her program, Alyssa shows it to a potential user, who complains that her program solves the wrong problem. He wants a program that can deal with numbers represented as a center value and an additive tolerance; for example, he wants to work with intervals such as :latexmath:`3.5\pm 0.15` rather than :latexmath:`[3.35, 3.65]`. Alyssa returns to her desk and fixes this problem by supplying an alternate constructor and alternate selectors::tp-ref:{href="!sicp-index-d48c4e3d0e57e05f" silent id="index-occ-0818"}:tp-ref:{href="!sicp-index-e85dfe1dedcd2d3f" silent id="index-occ-0819"}:tp-ref:{href="!sicp-index-84678452e1f2f4ca" silent id="index-occ-0820"}

```scheme
(define (make-center-width c w)
  (make-interval (- c w) (+ c w)))

(define (center i)
  (/ (+ (lower-bound i) (upper-bound i)) 2))

(define (width i)
  (/ (- (upper-bound i) (lower-bound i)) 2))
```

Unfortunately, most of Alyssa's users are engineers. Real engineering situations usually involve measurements with only a small uncertainty, measured as the ratio of the width of the interval to the midpoint of the interval. Engineers usually specify percentage tolerances on the parameters of devices, as in the resistor specifications given earlier.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-12" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-12.md"}
:::




:strong:` `{id="sicp-exercise-2-13" data-sicp-exercise data-numbering="exercise"} Show that under the assumption of small percentage tolerances there is a simple formula for the approximate percentage tolerance of the product of two intervals in terms of the tolerances of the factors. You may simplify the problem by assuming that all numbers are positive.


After considerable work, Alyssa P. Hacker delivers her finished system. Several years later, after she has forgotten all about it, she gets a frenzied call from an irate user, Lem E. Tweakit. It seems that Lem has noticed that the:tp-ref:{href="!sicp-index-73a681f6c2aa3a0a" silent id="index-occ-0822"} formula for parallel resistors can be written in two algebraically equivalent ways:



```latexmath
\dfrac{R_{1}R_{2}}{R_{1}+R_{2}}
```



and



```latexmath
\dfrac{1}{1/R_{1}+1/R_{2}}
```



He has written the following two programs, each of which computes the parallel-resistors formula differently:

```scheme
(define (par1 r1 r2)
  (div-interval (mul-interval r1 r2)
                (add-interval r1 r2)))

(define (par2 r1 r2)
  (let ((one (make-interval 1 1))) 
    (div-interval one
                  (add-interval (div-interval one r1)
                                (div-interval one r2)))))
```

Lem complains that Alyssa's program gives different answers for the two ways of computing. This is a serious complaint.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-14" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-14.md"}
:::




:strong:` `{id="sicp-exercise-2-15" data-sicp-exercise data-numbering="exercise"} Eva Lu Ator, another user, has also noticed the different intervals computed by different but algebraically equivalent expressions. She says that a formula to compute with intervals using Alyssa's system will produce tighter error bounds if it can be written in such a form that no variable that represents an uncertain number is repeated. Thus, she says, `par2` is a "better" program for parallel resistances than `par1`. Is she right? Why?



:strong:` `{id="sicp-exercise-2-16" data-sicp-exercise data-numbering="exercise"} Explain, in general, why equivalent algebraic expressions may lead to different answers. Can you devise an interval-arithmetic package that does not have this shortcoming, or is this task impossible? (Warning: This problem is very difficult.)
:tp-ref:{href="!sicp-index-ac82ac230cbdf6a0" silent id="index-occ-0823" data-index-range="end"}:tp-ref:{href="!sicp-index-0c4c71746f1eaeed" silent id="index-occ-0824" data-index-range="end"}



::: tp-index {ref="sicp-index-4a40eeae7f71e681" title="data abstraction" sort-key="data abstraction" see-also='[{"ref":"sicp-index-73f9e01b1595c1e7","label":"metacircular evaluator"}]'}
:::

::: tp-index {ref="sicp-index-2e5d1f55fccaa777" title="abstract data" sort-key="abstract data" see-also='[{"ref":"sicp-index-4a40eeae7f71e681","label":"data abstraction"}]'}
:::

::: tp-index {ref="sicp-index-72b95b75f7d8a8aa" title="abstract" sort-key="abstract" parent="sicp-index-0bb0bfa71b01a039" see-also='[{"ref":"sicp-index-4a40eeae7f71e681","label":"data abstraction"}]'}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-c98baefee92d7d5f" title="concrete data representation" sort-key="concrete data representation"}
:::

::: tp-index {ref="sicp-index-69d4b99b58c0ca45" title="concrete representation of" sort-key="concrete representation of" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-8bf34a96bab355d6" title="selector" sort-key="selector"}
:::

::: tp-index {ref="sicp-index-e54538fd7f04141a" title="constructor" sort-key="constructor"}
:::

::: tp-index {ref="sicp-index-b782b143eb1b132f" title="on rational numbers" sort-key="on rational numbers" parent="sicp-index-7c3db73b4aef0fba"}
:::

::: tp-index {ref="sicp-index-7c3db73b4aef0fba" title="arithmetic" sort-key="arithmetic"}
:::

::: tp-index {ref="sicp-index-f8c24e858606173c" title="arithmetic operations on" sort-key="arithmetic operations on" parent="sicp-index-f4d892e49eedd420"}
:::

::: tp-index {ref="sicp-index-f4d892e49eedd420" title="rational number(s)" sort-key="rational number(s)"}
:::

::: tp-index {ref="sicp-index-0dacf3d609584dbb" title="rational-number arithmetic" sort-key="rational number arithmetic"}
:::

::: tp-index {ref="sicp-index-d850e86822b7b83d" title="make_rat" sort-key="make rat"}
:::

::: tp-index {ref="sicp-index-c0de50de6ebfa03a" title="numer" sort-key="numer"}
:::

::: tp-index {ref="sicp-index-d82128eb6a8cc458" title="denom" sort-key="denom"}
:::

::: tp-index {ref="sicp-index-862f8dfeebacd0ba" title="wishful thinking" sort-key="wishful thinking"}
:::

::: tp-index {ref="sicp-index-7ad7e9e671dc7c36" title="add_rat" sort-key="add rat"}
:::

::: tp-index {ref="sicp-index-367261f6dad01edb" title="sub_rat" sort-key="sub rat"}
:::

::: tp-index {ref="sicp-index-67262c311eabe757" title="mul_rat" sort-key="mul rat"}
:::

::: tp-index {ref="sicp-index-3be04eb2d4c54850" title="div_rat" sort-key="div rat"}
:::

::: tp-index {ref="sicp-index-ca4f21d3469ba306" title="equal_rat" sort-key="equal rat"}
:::

::: tp-index {ref="sicp-index-c8c1c7968a4df47c" title="pair(s)" sort-key="pair(s)"}
:::

::: tp-index {ref="sicp-index-036b6b832e24b74d" title="pair (ns)" sort-key="pair" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-30caa691b6965cf7" title="pair (primitive function)" sort-key="pair"}
:::

::: tp-index {ref="sicp-index-0e4da0b714698886" title="head (primitive function)" sort-key="head"}
:::

::: tp-index {ref="sicp-index-1bfc0c270bf34729" title="head (ns)" sort-key="head" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-a3f2dea41167d79b" title="tail (primitive function)" sort-key="tail"}
:::

::: tp-index {ref="sicp-index-b4df4e49e9f4a4d2" title="tail (ns)" sort-key="tail" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-55efd1a5b81746f1" title="meaning of the name" sort-key="meaning of the name" parent="sicp-index-8fd6e81e208afa37"}
:::

::: tp-index {ref="sicp-index-8fd6e81e208afa37" title="cons (primitive function)" sort-key="cons"}
:::

::: tp-index {ref="sicp-index-ea002570dd62ce64" title="origin of the name" sort-key="origin of the name" parent="sicp-index-f74dd1b9af219eab"}
:::

::: tp-index {ref="sicp-index-f74dd1b9af219eab" title="car (primitive function)" sort-key="car"}
:::

::: tp-index {ref="sicp-index-036f857cdd2b079e" title="origin of the name" sort-key="origin of the name" parent="sicp-index-6fb5e4b21363f9fd"}
:::

::: tp-index {ref="sicp-index-6fb5e4b21363f9fd" title="cdr (primitive function)" sort-key="cdr"}
:::

::: tp-index {ref="sicp-index-b2ca0956f3e5da80" title="IBM 704" sort-key="IBM 704"}
:::

::: tp-index {ref="sicp-index-e95732cf445247c1" title="original implementation on IBM 704" sort-key="original implementation on IBM 704" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-189978f242316d45" title="Lisp" sort-key="Lisp" see-also='[{"ref":"sicp-index-23d392b91288cef9","label":"Scheme"}]'}
:::

::: tp-index {ref="sicp-index-1b63c9b31dc67c1a" title="list structure" sort-key="list structure" see-also='[{"ref":"sicp-index-76bc25d6f2ecb7f2","label":"list(s)"}]'}
:::

::: tp-index {ref="sicp-index-6f4c58939d57ed91" title="list-structured" sort-key="list structured" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-35498ea92f837341" title="represented as pairs" sort-key="represented as pairs" parent="sicp-index-f4d892e49eedd420"}
:::

::: tp-index {ref="sicp-index-d96e8c09c4cdfea6" title="printing" sort-key="printing" parent="sicp-index-f4d892e49eedd420"}
:::

::: tp-index {ref="sicp-index-5ec89746e2def3a3" title="printing, primitives for" sort-key="printing, primitives for"}
:::

::: tp-index {ref="sicp-index-9d0e7ed4bd5ac8b7" title="display (primitive function)" sort-key="display"}
:::

::: tp-index {ref="sicp-index-b4b66fdf5095d1a5" title="display" sort-key="display" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-e889631f03229221" title="primitive procedures (those marked ns are not in the IEEE Scheme standard)" sort-key="primitive procedures (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-f97861c64388bd24" title="newline (primitive function)" sort-key="newline"}
:::

::: tp-index {ref="sicp-index-11e903c1ce4d63f4" title="newline" sort-key="newline" parent="sicp-index-0a3c0e28031805e8"}
:::

::: tp-index {ref="sicp-index-0a3c0e28031805e8" title="primitive functions (those marked ns are not in the IEEE Scheme standard)" sort-key="primitive functions (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-a58862d0061e0409" title="print_rat" sort-key="print rat"}
:::

::: tp-index {ref="sicp-index-3637b1c4b76476d9" title="reducing to lowest terms" sort-key="reducing to lowest terms" parent="sicp-index-f4d892e49eedd420"}
:::

::: tp-index {ref="sicp-index-0fb2073303911233" title="reducing to lowest terms" sort-key="reducing to lowest terms"}
:::

::: tp-index {ref="sicp-index-ab4ebe6adb34b059" title="used in rational-number arithmetic" sort-key="used-rational" parent="sicp-index-0c09be80a4ecfa09"}
:::

::: tp-index {ref="sicp-index-0c09be80a4ecfa09" title="greatest common divisor" sort-key="greatest common divisor" see-also='[{"ref":"sicp-index-0c39746ee9cf8a3c","label":"gcd"}]'}
:::

::: tp-index {ref="sicp-index-a7bb3ecb85b981d6" title="reducing to lowest terms" sort-key="reducing to lowest terms" parent="sicp-index-d850e86822b7b83d"}
:::

::: tp-index {ref="sicp-index-1e27f94fb61852de" title="abstraction barriers" sort-key="abstraction barriers"}
:::

::: tp-index {ref="sicp-index-a3c22cc3e18a6e76" title="as abstraction barrier" sort-key="as abstraction barrier" parent="sicp-index-e54538fd7f04141a"}
:::

::: tp-index {ref="sicp-index-40c178e2998c58e3" title="as abstraction barrier" sort-key="as abstraction barrier" parent="sicp-index-8bf34a96bab355d6"}
:::

::: tp-index {ref="sicp-index-4f16e0f64568eeef" title="reducing to lowest terms" sort-key="reducing to lowest terms" parent="sicp-index-d82128eb6a8cc458"}
:::

::: tp-index {ref="sicp-index-5a2c486b3748b58a" title="reducing to lowest terms" sort-key="reducing to lowest terms" parent="sicp-index-c0de50de6ebfa03a"}
:::

::: tp-index {ref="sicp-index-2b8ed50bf34e802d" title="represented as pair of points" sort-key="represented as pair of points" parent="sicp-index-96524989699eaef3"}
:::

::: tp-index {ref="sicp-index-96524989699eaef3" title="line segment" sort-key="line segment"}
:::

::: tp-index {ref="sicp-index-3103b09bef05bed7" title="make_segment" sort-key="make segment"}
:::

::: tp-index {ref="sicp-index-92f2f12c1479ea13" title="start_segment" sort-key="start segment"}
:::

::: tp-index {ref="sicp-index-5c86ffbf433271f5" title="end_segment" sort-key="end segment"}
:::

::: tp-index {ref="sicp-index-28de21042a4fa362" title="point, represented as a pair" sort-key="point, represented as a pair"}
:::

::: tp-index {ref="sicp-index-e401b62baa8f2a92" title="make_point" sort-key="make point"}
:::

::: tp-index {ref="sicp-index-5e4b17a96354712d" title="midpoint_segment" sort-key="midpoint segment"}
:::

::: tp-index {ref="sicp-index-44daf75bc76ba9b4" title="print_point" sort-key="print point"}
:::

::: tp-index {ref="sicp-index-6c05932a6fa36e7f" title="rectangle, representing" sort-key="rectangle, representing"}
:::

::: tp-index {ref="sicp-index-fafc43b84fa00f5f" title="meaning of" sort-key="meaning of" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-0b01058e67d8d667" title="axiom for" sort-key="axiom for" parent="sicp-index-d850e86822b7b83d"}
:::

::: tp-index {ref="sicp-index-de23ccf445874a99" title="axiom for" sort-key="axiom for" parent="sicp-index-c0de50de6ebfa03a"}
:::

::: tp-index {ref="sicp-index-28ba8c40ca0f43ce" title="axiom for" sort-key="axiom for" parent="sicp-index-d82128eb6a8cc458"}
:::

::: tp-index {ref="sicp-index-b67a215aeb9ae440" title="Hoare, Charles Antony Richard" sort-key="Hoare, Charles Antony Richard"}
:::

::: tp-index {ref="sicp-index-e848a610e939354c" title="abstract models for" sort-key="abstract models for" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-6425361ad1402e12" title="abstract models for data" sort-key="abstract models for data"}
:::

::: tp-index {ref="sicp-index-dd22b1f2a70c7669" title="Zilles, Stephen N." sort-key="Zilles, Stephen N."}
:::

::: tp-index {ref="sicp-index-5553a9e4a492a0a7" title="Goguen, Joseph" sort-key="Goguen, Joseph"}
:::

::: tp-index {ref="sicp-index-c0e1d648c7437b73" title="Thatcher, James W." sort-key="Thatcher, James W."}
:::

::: tp-index {ref="sicp-index-647bb7fd50693c6a" title="Wagner, Eric G." sort-key="Wagner, Eric G."}
:::

::: tp-index {ref="sicp-index-304b6a50e4dd850d" title="Wright, Jesse B." sort-key="Wright, Jesse B."}
:::

::: tp-index {ref="sicp-index-73cb514131a7cc33" title="Guttag, John Vogel" sort-key="Guttag, John Vogel"}
:::

::: tp-index {ref="sicp-index-fbdc47467b93b57e" title="algebraic specification for" sort-key="algebraic specification for" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-2df5c42bab80a014" title="algebraic specification for data" sort-key="algebraic specification for data"}
:::

::: tp-index {ref="sicp-index-c370f47c3b301cae" title="Liskov, Barbara Huberman" sort-key="Liskov, Barbara Huberman"}
:::

::: tp-index {ref="sicp-index-d4c884d81802cbec" title="procedural representation of" sort-key="procedural representation of" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-ba6408a178c7c9f0" title="procedural representation of data" sort-key="procedural representation of data"}
:::

::: tp-index {ref="sicp-index-390e0ff1f2cebb5a" title="procedural representation of" sort-key="procedural representation of" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-514769f82496af9b" title="axiom for" sort-key="axiom for" parent="sicp-index-30caa691b6965cf7"}
:::

::: tp-index {ref="sicp-index-c9c87d63a9f1585e" title="axiom for" sort-key="axiom for" parent="sicp-index-0e4da0b714698886"}
:::

::: tp-index {ref="sicp-index-d0860a82969a5ed8" title="axiom for" sort-key="axiom for" parent="sicp-index-a3f2dea41167d79b"}
:::

::: tp-index {ref="sicp-index-58cd8c89ceb1ef70" title="axiomatic definition of" sort-key="axiomatic definition of" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-5630f21169d6bf4a" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-30caa691b6965cf7"}
:::

::: tp-index {ref="sicp-index-329a5b3094e1cbc0" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-0e4da0b714698886"}
:::

::: tp-index {ref="sicp-index-9d6975463a41c19c" title="functional implementation of" sort-key="functional implementation of" parent="sicp-index-a3f2dea41167d79b"}
:::

::: tp-index {ref="sicp-index-0aed9dfbedaafd81" title="message passing" sort-key="message passing"}
:::

::: tp-index {ref="sicp-index-db6e6200935d0636" title="procedural implementation of" sort-key="procedural implementation of" parent="sicp-index-6fb5e4b21363f9fd"}
:::

::: tp-index {ref="sicp-index-a7e7312451b1ea23" title="Church numerals" sort-key="Church numerals"}
:::

::: tp-index {ref="sicp-index-3e931544f68e0a0e" title="Church, Alonzo" sort-key="Church, Alonzo"}
:::

::: tp-index {ref="sicp-index-ac82ac230cbdf6a0" title="interval arithmetic" sort-key="interval arithmetic"}
:::

::: tp-index {ref="sicp-index-0c4c71746f1eaeed" title="on intervals" sort-key="on intervals" parent="sicp-index-7c3db73b4aef0fba"}
:::

::: tp-index {ref="sicp-index-73a681f6c2aa3a0a" title="formula for parallel resistors" sort-key="formula for parallel resistors" parent="sicp-index-6e15819d6aae3afe"}
:::

::: tp-index {ref="sicp-index-6e15819d6aae3afe" title="resistance" sort-key="resistance"}
:::

::: tp-index {ref="sicp-index-3fa56bffa2445ae6" title="tolerance of resistors" sort-key="tolerance of resistors" parent="sicp-index-6e15819d6aae3afe"}
:::

::: tp-index {ref="sicp-index-404572e2f30567ab" title="make_interval" sort-key="make interval"}
:::

::: tp-index {ref="sicp-index-365a33ed68232003" title="add_interval" sort-key="add interval"}
:::

::: tp-index {ref="sicp-index-78b3e5e31d21cf47" title="math_min" sort-key="math min" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-4273c7222ced91b4" title="math_min (primitive function)" sort-key="math min"}
:::

::: tp-index {ref="sicp-index-fef2436ff74b836b" title="math_max (primitive function)" sort-key="math max"}
:::

::: tp-index {ref="sicp-index-7189cdb4364d3e3d" title="math_max" sort-key="math max" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-8ba8f097f68a41bf" title="mul_interval" sort-key="mul interval"}
:::

::: tp-index {ref="sicp-index-c40a5eac9f4c4b91" title="div_interval" sort-key="div interval"}
:::

::: tp-index {ref="sicp-index-f76eabfe1f3d1523" title="upper_bound" sort-key="upper bound"}
:::

::: tp-index {ref="sicp-index-f3c4a03a77a432be" title="lower_bound" sort-key="lower bound"}
:::

::: tp-index {ref="sicp-index-3fca7d7877abe946" title="sub_interval" sort-key="sub interval"}
:::

::: tp-index {ref="sicp-index-840b79047eaae398" title="width of an interval" sort-key="width of an interval"}
:::

::: tp-index {ref="sicp-index-2dcdbdcdde576255" title="division by zero" sort-key="division by zero" parent="sicp-index-c40a5eac9f4c4b91"}
:::

::: tp-index {ref="sicp-index-b9b33bdef716474f" title="more efficient version" sort-key="more efficient version" parent="sicp-index-8ba8f097f68a41bf"}
:::

::: tp-index {ref="sicp-index-d48c4e3d0e57e05f" title="make_center_width" sort-key="make center width"}
:::

::: tp-index {ref="sicp-index-e85dfe1dedcd2d3f" title="center" sort-key="center"}
:::

::: tp-index {ref="sicp-index-84678452e1f2f4ca" title="width" sort-key="width"}
:::

::: tp-index {ref="sicp-index-e9e8feaf2bffd8cb" title="make_center_percent" sort-key="make center percent"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="SICP-BIB-51" label="Hoare 1972" id="bib-sicp-bib-51"}
Hoare, C. A. R. 1972. Proof of correctness of data representations. *Acta Informatica* 1(1):271–281.
:::

::: tp-biblio {ref="THA78" label="Thatcher 1978" id="bib-tha78"}
Thatcher, James W., Eric G. Wagner, and Jesse B. Wright. 1978. Data type specification: Parameterization and the power of specification techniques. In *Conference Record of the Tenth Annual ACM Symposium on Theory of Computing*, pp. 119–132.
:::

::: tp-biblio {ref="GUT77" label="Guttag 1977" id="bib-gut77"}
Guttag, John V. 1977. Abstract data types and the development of data structures. *Communications of the ACM* 20(6):397–404.
:::

::: tp-biblio {ref="SICP-BIB-68" label="Liskov 1975" id="bib-sicp-bib-68"}
Liskov, Barbara H., and Stephen N. Zilles. 1975. Specification techniques for data abstractions. *IEEE Transactions on Software Engineering* 1(1):7–19.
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
