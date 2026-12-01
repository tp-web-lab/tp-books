---
exerciseNumbering:
  enabled: true
  start: 29
  prefix: "1."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [1, 3]
math: latexmath
---

## Formulating Abstractions with Higher-Order Procedures {#1.3-formulating-abstractions-with-higher-order-procedures}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 76](original/sicp.pdf#page=76)

We have seen that procedures are, in effect, abstractions that describe compound operations on numbers independent of the particular numbers. For example, when we:tp-ref:{href="!sicp-index-6b75e0b09a690349" silent id="index-occ-0516"}

```scheme
(define (cube x) (* x x x))
```

we are not talking about the cube of a particular number, but rather about a method for obtaining the cube of any number. Of course we could get along without ever defining this procedure, by always writing expressions such as

```scheme
(* 3 3 3)
(* x x x)
(* y y y)
```

and never mentioning `cube` explicitly. This would place us at a serious disadvantage, forcing us to work always at the level of the particular operations that happen to be primitives in the language (multiplication, in this case) rather than in terms of higher-level operations. Our programs would be able to compute cubes, but our language would lack the ability to express the concept of cubing. One of the things we should demand from a powerful programming language is the ability to build abstractions by assigning names to common patterns and then to work in terms of the abstractions directly. Procedures provide this ability. This is why all but the most primitive programming languages include mechanisms for defining procedures.

Yet even in numerical processing we will be severely limited in our ability to create abstractions if we are restricted to procedures whose parameters must be numbers. Often the same programming pattern will be used with a number of different procedures. To express such patterns as concepts, we will need to construct procedures that can accept procedures as arguments or return procedures as values. Procedures that manipulate procedures are called:tp-ref:{href="!sicp-index-fd19fdd469d78def" silent id="index-occ-0517"} *higher-order procedures.* This section shows how higher-order procedures can serve as powerful abstraction mechanisms, vastly increasing the expressive power of our language.

### Procedures as Arguments:tp-ref:{href="!sicp-index-d6703a9569551420" silent id="index-occ-0518" data-index-range="start"}:tp-ref:{href="!sicp-index-1d7bc6d441f0fe67" silent id="index-occ-0519" data-index-range="start"} {#1.3.1-procedures-as-arguments}

Consider the following three procedures. The first computes the sum of the integers from `a` through `b`::tp-ref:{href="!sicp-index-6a1d1df3c833f644" silent id="index-occ-0520"}

```scheme
(define (sum-integers a b)
  (if (> a b)
      0
      (+ a (sum-integers (+ a 1) b))))
```

The second computes the sum of the cubes of the integers in the given range::tp-ref:{href="!sicp-index-ed288da4015dce6e" silent id="index-occ-0521"}

```scheme
(define (sum-cubes a b)
  (if (> a b)
      0
      (+ (cube a) (sum-cubes (+ a 1) b))))
```

The third computes the sum of a sequence of terms in the series



```latexmath
\frac{1}{1\cdot3}+\frac{1}{5\cdot7}+\frac{1}{9\cdot11}+\cdots
```



which converges to :latexmath:`\pi/8` (very slowly)::tp-ref:{href="^1-50"}:tp-ref:{href="!sicp-index-02a6e1279f4787fa" silent id="index-occ-0524"}

```scheme
(define (pi-sum a b)
  (if (> a b)
      0
      (+ (/ 1.0 (* a (+ a 2))) 
         (pi-sum (+ a 4) b))))
```

These three procedures clearly share a common underlying pattern. They are for the most part identical, differing only in the name of the procedure, the function of `a` used to compute the term to be added, and the function that provides the next value of `a`. We could generate each of the procedures by filling in slots in the same template:

(define (:latexmath:`\langle name \rangle` a b) (if (> a b) 0 (+ (:latexmath:`\langle term \rangle` a) (:latexmath:`\langle name \rangle` (:latexmath:`\langle next \rangle` a) b))))

The presence of such a common pattern is strong evidence that there is a useful:tp-ref:{href="!sicp-index-360a0899018ab1fb" silent id="index-occ-0525"} abstraction waiting to be brought to the surface. Indeed, mathematicians long ago identified the abstraction of:tp-ref:{href="!sicp-index-909fe3468121e6fd" silent id="index-occ-0526"}:tp-ref:{href="!sicp-index-d1eb025878b8c868" silent id="index-occ-0527"}:tp-ref:{href="!sicp-index-3d9b38cd490a33dd" silent id="index-occ-0528"}:tp-ref:{href="!sicp-index-3d9b38cd490a33dd" silent id="index-occ-0529"} *summation of a series* and invented "sigma notation," for example



```latexmath
\begin{array}{lll}
\displaystyle\sum_{n=a}^{b}\ f(n)&=&f(a)+\cdots+f(b)
\end{array}
```



to express this concept. The power of sigma notation is that it allows mathematicians to deal with the concept of summation itself rather than only with particular sums—for example, to formulate general results about sums that are independent of the particular series being summed.

Similarly, as program designers, we would like our language to be powerful enough so that we can write a procedure that expresses the concept of summation itself rather than only procedures that compute particular sums. We can do so readily in our procedural language by taking the common template shown above and transforming the "slots" into formal parameters::tp-ref:{href="!sicp-index-28a9b852cc7938ca" silent id="index-occ-0530"}

```scheme
(define (sum term a next b)
  (if (> a b)
      0
      (+ (term a)
         (sum term (next a) next b))))
```

Notice that `sum` takes as its arguments the lower and upper bounds `a` and `b` together with the procedures`term` and `next`. We can use `sum` just as we would any procedure. For example, we can use it (along with a procedure`inc` that increments its argument by 1) to define `sum-cubes`::tp-ref:{href="!sicp-index-ef0875c22305af5a" silent id="index-occ-0531"}:tp-ref:{href="!sicp-index-0de3b0c263ed4219" silent id="index-occ-0532"}

```scheme
(define (inc n) (+ n 1))

(define (sum-cubes a b)
  (sum cube a inc b))
```

Using this, we can compute the sum of the cubes of the integers from 1 to 10:

::: tp-scheme {mode="simple" id="example-013" title="Example 13" filename="example-013.scm" src="examples/example-013.scm" tracer query="(sum-cubes 1 10)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
3025
```

</details>

With the aid of an identity procedure to compute the term, we can define `sum-integers` in terms of `sum`::tp-ref:{href="!sicp-index-3b995965e09e0025" silent id="index-occ-0533"}



:tp-ref:{href="!sicp-index-1f935b55ba0e8992" silent id="index-occ-0534"}

```scheme
(define (identity x) x)
```

```scheme
(define (sum-integers a b)
  (sum identity a inc b))
```

Then we can add up the integers from 1 to 10:

::: tp-scheme {mode="simple" id="example-014" title="Example 14" filename="example-014.scm" src="examples/example-014.scm" tracer query="(sum-integers 1 10)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
55
```

</details>

We can also define `pi-sum` in the same way::tp-ref:{href="^1-51"}:tp-ref:{href="!sicp-index-8b037f6c3cbd5373" silent id="index-occ-0535"}

```scheme
(define (pi-sum a b)
  (define (pi-term x)
    (/ 1.0 (* x (+ x 2))))
  (define (pi-next x)
    (+ x 4))
  (sum pi-term a pi-next b))
```

Using these procedures, we can compute an approximation to :latexmath:`\pi`:

::: tp-scheme {mode="simple" id="example-015" title="Example 15" filename="example-015.scm" src="examples/example-015.scm" query="(* 8 (pi-sum 1 1000))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
3.139592655589783
```

</details>

Once we have `sum`, we can use it as a building block in formulating further concepts. For instance, the:tp-ref:{href="!sicp-index-24ab931a4ec13a7d" silent id="index-occ-0536" data-index-range="start"} definite integral of a function :latexmath:`f` between the limits :latexmath:`a` and :latexmath:`b` can be approximated numerically using the formula



```latexmath
\begin{array}{lll}
\displaystyle\int_{a}^{b}f & = &
\left[\,f\!\left( a+\dfrac{dx}{2} \right)\,+\,f\!\left(a+dx+\dfrac{dx}{2}
\right)\,+\,f\!\left( a+2dx+\dfrac{dx}{2}\right)\,+\,\cdots
\right] dx
\end{array}
```



for small values of :latexmath:`dx`. We can express this directly as a procedure::tp-ref:{href="!sicp-index-ea71fa937bfe17b9" silent id="index-occ-0537"}

```scheme
(define (integral f a b dx)
  (define (add-dx x) (+ x dx))
  (* (sum f (+ a (/ dx 2)) add-dx b)
     dx))
```

::: tp-scheme {mode="simple" id="example-016" title="Example 16" filename="example-016.scm" src="examples/example-016.scm" query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
.24998750000000042
.249999875000001
```

</details>

(The exact value of the integral of `cube` between 0 and 1 is 1/4.)

::: tp-scheme-interpreter-question {id="sicp-exercise-1-29" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-29.md"}
:::

:tp-ref:{href="!sicp-index-24ab931a4ec13a7d" silent id="index-occ-0539" data-index-range="end"}

::: tp-scheme-interpreter-question {id="sicp-exercise-1-30" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-30.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-31" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-31.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-32" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-32.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-33" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-33.md"}
:::

:tp-ref:{href="!sicp-index-d6703a9569551420" silent id="index-occ-0552" data-index-range="end"}:tp-ref:{href="!sicp-index-1d7bc6d441f0fe67" silent id="index-occ-0553" data-index-range="end"}

::::: tp-note {ref="1-50" number="50" id="note-1-50"}
This series,:tp-ref:{href="!sicp-index-6add58ce402d8aa9" silent id="index-occ-0522"}:tp-ref:{href="!sicp-index-706a3563cc298da9" silent id="index-occ-0523"}  usually written in the equivalent form :latexmath:`\frac {\pi}{4} = 1-\frac{1} {3}+\frac{1}{5}-\frac{1}{7}+\cdots`, is due to Leibniz. We'll see how to use this as the basis for some fancy numerical tricks in section 3.5.3.
:::::

::::: tp-note {ref="1-51" number="51" id="note-1-51"}
Notice that we have used block structure (section 1.1.8) to embed the definitions of `pi-next` and `pi-term` within `pi-sum`, since these procedures are unlikely to be useful for any other purpose. We will see how to get rid of them altogether in section 1.3.2.
:::::

::::: tp-note {ref="1-52" number="52" id="note-1-52"}
The intent of exercises 1.31–1.33 is to demonstrate the expressive power that is attained by using an appropriate abstraction to consolidate many seemingly disparate operations. However, though accumulation and filtering are elegant ideas, our hands are somewhat tied in using them at this point since we do not yet have data structures to provide suitable means of combination for these abstractions. We will return to these ideas in section 2.2.3 when we show how to use *sequences* as interfaces for combining filters and accumulators to build even more powerful abstractions. We will see there how these methods really come into their own as a powerful and elegant approach to designing programs.
:::::

::::: tp-note {ref="1-53" number="53" id="note-1-53"}
This formula was discovered by the seventeenth-century English mathematician:tp-ref:{href="!sicp-index-5317b048f9b8cc1e" silent id="index-occ-0544"}  John Wallis.
:::::

### Constructing Procedures using Lambda {#1.3.2-constructing-procedures-using-lambda}

In using `sum` as in section 1.3.1, it seems terribly awkward to have to define trivial procedures such as `pi-term` and `pi-next` just so we can use them as arguments to our higher-order procedure. Rather than define `pi-next` and `pi-term`, it would be more convenient to have a way to directly specify "the procedure that returns its input incremented by 4" and "the procedure that returns the reciprocal of its input times its input plus 2." We can do this by introducing the special form `lambda`, which creates procedures. Using `lambda` we can describe what we want as

```scheme
(lambda (x) (+ x 4))
```

and

```scheme
(lambda (x) (/ 1.0 (* x (+ x 2))))
```

Then our `pi-sum` procedure can be expressed without defining any auxiliary procedures as:tp-ref:{href="!sicp-index-5fea472cd6adc393" silent id="index-occ-0554"}

```scheme
(define (pi-sum a b)
  (sum (lambda (x) (/ 1.0 (* x (+ x 2))))
       a
       (lambda (x) (+ x 4))
       b))
```

Again using `lambda`, we can write the `integral`procedure without having to define the auxiliary procedure`add-dx`::tp-ref:{href="!sicp-index-47b6f6951109d6e2" silent id="index-occ-0555"}

```scheme
(define (integral f a b dx)
  (* (sum f
          (+ a (/ dx 2.0))
          (lambda (x) (+ x dx))
          b)
     dx))
```

In general, `lambda` is used to create:tp-ref:{href="!sicp-index-b6d82287b6fa649b" silent id="index-occ-0556"}:tp-ref:{href="!sicp-index-43e40c3530b2a4f8" silent id="index-occ-0557"}:tp-ref:{href="!sicp-index-b3cfd0549865ff83" silent id="index-occ-0558"}:tp-ref:{href="!sicp-index-1377bff72bb59211" silent id="index-occ-0559" data-index-range="start"}:tp-ref:{href="!sicp-index-0a500906cbc32f3b" silent id="index-occ-0560" data-index-range="start"}:tp-ref:{href="!sicp-index-6a86a9de4c0a9c65" silent id="index-occ-0561"} procedures in the same way as `define`, except that:tp-ref:{href="!sicp-index-8b4bee986229156e" silent id="index-occ-0562"} no name is specified for the procedure:

```scheme
(lambda ($formal-parameters$) $body$)
```

The resulting procedure is just as much a procedure as one that is created using `define`. The only difference is that it has not been associated with any name in the environment. In fact,

```scheme
(define (plus4 x) (+ x 4))
```

is equivalent to:tp-ref:{href="!sicp-index-1377bff72bb59211" silent id="index-occ-0563" data-index-range="end"}:tp-ref:{href="!sicp-index-0a500906cbc32f3b" silent id="index-occ-0564" data-index-range="end"}

```scheme
(define plus4 (lambda (x) (+ x 4)))
```

We can read a `lambda` expression as follows:

```scheme
(         lambda           (x)           (+   x     4))
// read as: ^               ^             ^   ^     ^
//   the procedure of an argument x that adds x and 4
```

Like any expression that has a procedure:tp-ref:{href="!sicp-index-21fa1543ef7da321" silent id="index-occ-0565"}:tp-ref:{href="!sicp-index-cd818000e1c51c8c" silent id="index-occ-0566"} as its value, a `lambda` expression can be used as the function expression in an application combination such as

::: tp-scheme {mode="simple" id="example-017" title="Example 17" filename="example-017.scm" src="examples/example-017.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
12
```

</details>

or, more generally, in any context where we would normally use a procedure name.:tp-ref:{href="^1-54"}

#### Using `let` to create local variables:tp-ref:{href="!sicp-index-1243699589949094" silent id="index-occ-0570" data-index-range="start"} {.unnumbered}

Another use of `lambda` is in creating local variables. We often need local variables in our procedures other than those that have been bound as formal parameters. For example, suppose we wish to compute the function



```latexmath
\begin{array}{lll}
f(x, y)&=&x(1 + x y)^2 +y (1 - y) + (1 + x y)(1 - y)
\end{array}
```



which we could also express as



```latexmath
\begin{array}{rll}
a &=& 1+xy\\
b &=& 1-y\\
f(x, y) &= &x a^2 +y b + a b
\end{array}
```



In writing a procedure to compute :latexmath:`f`, we would like to include as local variables not only :latexmath:`x` and :latexmath:`y` but also the names of intermediate quantities like :latexmath:`a` and :latexmath:`b`. One way to accomplish this is to use an auxiliary procedure to bind the local variables:

```scheme
(define (f x y)
  (define (f-helper a b)
    (+ (* x (square a))
       (* y b)
       (* a b)))
  (f-helper (+ 1 (* x y)) 
            (- 1 y)))
```

Of course, we could use a `lambda` expression to specify an anonymous procedure for binding our local variables. The body of `f` then becomes a single call to that procedure:

```scheme
(define (f x y)
  ((lambda (a b)
     (+ (* x (square a))
        (* y b)
        (* a b)))
   (+ 1 (* x y))
   (- 1 y)))
```

This construct is so useful that there is a special form called `let` to make its use more convenient. Using `let`, the `f` procedure could be written as



:tp-ref:{href="!sicp-index-c7090a5213767b71" silent id="index-occ-0571"}:tp-ref:{href="!sicp-index-e5b39cfc66408f52" silent id="index-occ-0572"}

```scheme
(define (f x y)
  (let ((a (+ 1 (* x y)))
       (b (- 1 y)))
    (+ (* x (square a))
       (* y b)
       (* a b))))
```

The general form of a `let` expression is

```scheme
(let (($\textit{var}_1$ $\textit{exp}_1$)
      ($var_2$ $exp_2$)
      $\vdots$
      ($var_n$ $exp_n$))
   $body$)
```

which can be thought of as saying



```latexmath
\begin{array}{ll}
\text{let}\ &\textit{var}_1\ \text{have the value}\ \textit{exp}_1\ \text{and}\\
&\textit{var}_2\ \text{have the value}\ \textit{exp}_2\ \text{and}\\
&\vdots\\
&\textit{var}_n\ \text{have the value}\ \textit{exp}_n\\
\text{in}\ & \textit{body}
\end{array}
```



The first part of the `let` expression is a list of name-expression pairs. When the `let` is evaluated, each name is associated with the value of the corresponding expression. The body of the `let` is evaluated with these names bound as local variables. The way this happens is that the `let` expression is interpreted as an alternate syntax for

```scheme
((lambda ($var_1$ $\ldots$ $var_n$)
   $body$)
 $exp_1$
 $\vdots$
 $exp_n$)
```

No new mechanism is required in the interpreter in order to provide local variables. A:tp-ref:{href="!sicp-index-cdc98a25314823b1" silent id="index-occ-0573"}:tp-ref:{href="!sicp-index-3cf4f1be0793e158" silent id="index-occ-0574"} `let` expression is simply syntactic sugar for the underlying `lambda` application.:tp-ref:{href="!sicp-index-db744e252c891561" silent id="index-occ-0575"}:tp-ref:{href="!sicp-index-17e17b1b8e7139c2" silent id="index-occ-0576"} We can see from this equivalence that the scope of a variable specified by a `let` expression is the body of the `let`. This implies that:
- `Let` allows one to bind variables as locally as possible to where they are to be used. For example, if the value of `x` is 5, the value of the expression

```scheme
(+ (let ((x 3))
     (+ x (* x 10)))
   x)
```

is 38. Here, the `x` in the body of the `let` is 3, so the value of the `let` expression is 33. On the other hand, the `x` that is the second argument to the outermost `+` is still 5.
- The variables' values are computed outside the `let`. This matters when the expressions that provide the values for the local variables depend upon variables having the same names as the local variables themselves. For example, if the value of `x` is 2, the expression

```scheme
(let ((x 3)
      (y (+ x 2)))
  (* x y))
```

will have the value 12 because, inside the body of the `let`, `x` will be 3 and `y` will be 4 (which is the outer `x` plus 2).

Sometimes we can use internal definitions to get the same effect as with:tp-ref:{href="!sicp-index-ecf8c9f7a98db7e2" silent id="index-occ-0577"}:tp-ref:{href="!sicp-index-8e898b2e5755a5d6" silent id="index-occ-0578"} `let`. For example, we could have defined the procedure `f` above as

```scheme
(define (f x y)
  (define a (+ 1 (* x y)))
  (define b (- 1 y))
  (+ (* x (square a))
     (* y b)
     (* a b)))
```

We prefer, however, to use `let` in situations like this and to use internal `define` only for internal procedures.:tp-ref:{href="^1-55"}:tp-ref:{href="!sicp-index-1243699589949094" silent id="index-occ-0579" data-index-range="end"}


:strong:` `{id="sicp-exercise-1-34" data-sicp-exercise data-numbering="exercise"} Suppose we define the procedure

```scheme
(define (f g)
  (g 2))
```

Then we have

::: tp-scheme {mode="simple" id="example-018" title="Example 18" filename="example-018.scm" src="examples/example-018.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
4
6
```

</details>

What happens if we (perversely) ask the interpreter to evaluate the combination `(f f)`? Explain.


::::: tp-note {ref="1-54" number="54" id="note-1-54"}
It would be clearer and less intimidating to people learning Lisp if a name more obvious than `lambda`, such as `make-procedure`,  were used. But the convention is  firmly entrenched.  The notation is adopted from the:tp-ref:{href="!sicp-index-5ced47af2d4f9ca2" silent id="index-occ-0567"}:tp-ref:{href="!sicp-index-5ced47af2d4f9ca2" silent id="index-occ-0568"} :latexmath:`\lambda` calculus, a mathematical formalism introduced by the mathematical logician:tp-ref:{href="!sicp-index-3e931544f68e0a0e" silent id="index-occ-0569"}  Alonzo :tp-ref:{href="@SICP-BIB-11" label="Church (1941)"}. Church developed the :latexmath:`\lambda` calculus to provide a rigorous foundation for studying the notions of function and function application. The :latexmath:`\lambda` calculus has become a basic tool for mathematical investigations of the semantics of programming languages.
:::::

::::: tp-note {ref="1-55" number="55" id="note-1-55"}
Understanding internal definitions well enough to be sure a program means what we intend it to mean requires a more elaborate model of the evaluation process than we have presented in this chapter. The subtleties do not arise with internal definitions of procedures, however. We will return to this issue in sections 3.2.4 and 4.1.6, after we learn more about the evaluation of blocks.
:::::

### Procedures as General Methods:tp-ref:{href="!sicp-index-8ae85650b2e01a22" silent id="index-occ-0580" data-index-range="start"}:tp-ref:{href="!sicp-index-8d89d53a85d84cbd" silent id="index-occ-0581" data-index-range="start"} {#1.3.3-procedures-as-general-methods}

We introduced compound procedures in section 1.1.4 as a mechanism for abstracting patterns of numerical operations so as to make them independent of the particular numbers involved. With higher-order procedures, such as the `integral`procedure of section 1.3.1, we began to see a more powerful kind of abstraction: procedures used to express general methods of computation, independent of the particular functions involved. In this section we discuss two more elaborate examples—general methods for finding zeros and fixed points of functions—and show how these methods can be expressed directly as procedures.

#### Finding roots of equations by the half-interval method {.unnumbered}

The:tp-ref:{href="!sicp-index-6364798d5be4d581" silent id="index-occ-0582" data-index-range="start"} *half-interval method* is a simple but powerful technique for finding roots of an equation :latexmath:`f(x)=0`, where :latexmath:`f` is a continuous function. The idea is that, if we are given points :latexmath:`a` and :latexmath:`b` such that :latexmath:`f(a) < 0 < f(b)`, then :latexmath:`f` must have at least one zero between :latexmath:`a` and :latexmath:`b`. To locate a zero, let :latexmath:`x` be the average of :latexmath:`a` and :latexmath:`b` and compute :latexmath:`f(x)`. If :latexmath:`f(x) > 0`, then :latexmath:`f` must have a zero between :latexmath:`a` and :latexmath:`x`. If :latexmath:`f(x) < 0`, then :latexmath:`f` must have a zero between :latexmath:`x` and :latexmath:`b`. Continuing in this way, we can identify smaller and smaller intervals on which :latexmath:`f` must have a zero. When we reach a point where the interval is small enough, the process stops. Since the interval of uncertainty is reduced by half at each step of the process, the maximal number of steps required grows as :latexmath:`\Theta(\log( L/T))`, where :latexmath:`L` is the length of the original interval and :latexmath:`T` is the error tolerance (that is, the size of the interval we will consider "small enough"). Here is a procedure that implements this strategy::tp-ref:{href="!sicp-index-f0d9e5f71a7c8bca" silent id="index-occ-0583"}

```scheme
(define (search f neg-point pos-point)
  (let ((midpoint (average neg-point pos-point)))
    (if (close-enough? neg-point pos-point)
        midpoint
        (let ((test-value (f midpoint)))
          (cond ((positive? test-value)
                 (search f neg-point midpoint))
                ((negative? test-value)
                 (search f midpoint pos-point))
                (else midpoint))))))
```

We assume that we are initially given the function :latexmath:`f` together with points at which its values are negative and positive. We first compute the midpoint of the two given points. Next we check to see if the given interval is small enough, and if so we simply return the midpoint as our answer. Otherwise, we compute as a test value the value of :latexmath:`f` at the midpoint. If the test value is positive, then we continue the process with a new interval running from the original negative point to the midpoint. If the test value is negative, we continue with the interval from the midpoint to the positive point. Finally, there is the possibility that the test value is 0, in which case the midpoint is itself the root we are searching for. To test whether the endpoints are "close enough" we can use a procedure similar to the one used in section 1.1.7 for computing square roots::tp-ref:{href="^1-56"}

```scheme
(define (close-enough? x y)
  (< (abs (- x y)) 0.001))
```

`Search` is awkward to use directly, because we can accidentally give it points at which :latexmath:`f`'s values do not have the required sign, in which case we get a wrong answer. Instead we will use `search` via the following procedure, which checks to see which of the endpoints has a negative function value and which has a positive value, and calls the `search`procedure accordingly. If the function has the same sign on the two given points, the half-interval method cannot be used, in which case the procedure signals an error.:tp-ref:{href="^1-57"}

```scheme
(define (half-interval-method f a b)
  (let ((a-value (f a))
        (b-value (f b)))
    (cond ((and (negative? a-value) (positive? b-value))
           (search f a b))
          ((and (negative? b-value) (positive? a-value))
           (search f b a))
          (else
           (error "Values are not of opposite sign" a b)))))
```

The following example uses the:tp-ref:{href="!sicp-index-7d56507a9f859f2f" silent id="index-occ-0587"}:tp-ref:{href="!sicp-index-f501ac24fc8094f6" silent id="index-occ-0588"} half-interval method to approximate :latexmath:`\pi` as the root between 2 and 4 of :latexmath:`\sin\, x = 0`:

```scheme
(half-interval-method sin 2.0 4.0)
```

Here is another example, using the half-interval method to search for a root of the equation :latexmath:`x^3 - 2x - 3 = 0` between 1 and 2:



:tp-ref:{href="!sicp-index-6364798d5be4d581" silent id="index-occ-0589" data-index-range="end"}

```scheme
(half-interval-method (lambda (x) (- (* x x x) (* 2 x) 3))
                      1.0
                      2.0)
```

#### Finding fixed points of functions {.unnumbered}

A number :latexmath:`x` is called a:tp-ref:{href="!sicp-index-f25635b64e7920e6" silent id="index-occ-0590" data-index-range="start"}:tp-ref:{href="!sicp-index-f1830ae9f276aecc" silent id="index-occ-0591" data-index-range="start"} *fixed point* of a function :latexmath:`f` if :latexmath:`x` satisfies the equation :latexmath:`f(x)=x`. For some functions :latexmath:`f` we can locate a fixed point by beginning with an initial guess and applying :latexmath:`f` repeatedly,



```latexmath
\begin{array}{l}
f(x), \ f(f(x)), \ f(f(f(x))), \ \ldots
\end{array}
```



until the value does not change very much. Using this idea, we can devise a procedure`fixed-point` that takes as inputs a function and an initial guess and produces an approximation to a fixed point of the function. We apply the function repeatedly until we find two successive values whose difference is less than some prescribed tolerance::tp-ref:{href="!sicp-index-eb368cbb0e8a4101" silent id="index-occ-0592"}

```scheme
(define tolerance 0.00001)

(define (fixed-point f first-guess)
  (define (close-enough? v1 v2)
    (< (abs (- v1 v2)) tolerance))
  (define (try guess)
    (let ((next (f guess)))
      (if (close-enough? guess next)
          next
          (try next))))
  (try first-guess))
```

For example, we can use this method to approximate the fixed point of the:tp-ref:{href="!sicp-index-5c49a17c0266b922" silent id="index-occ-0593"}:tp-ref:{href="!sicp-index-0885f176026cbea6" silent id="index-occ-0594"}:tp-ref:{href="!sicp-index-d360f720f3544189" silent id="index-occ-0595"}:tp-ref:{href="!sicp-index-c44bd4b4d2026c7d" silent id="index-occ-0596"} cosine function, starting with 1 as an initial approximation::tp-ref:{href="^1-58"}

::: tp-scheme {mode="simple" id="example-019" title="Example 19" filename="example-019.scm" src="examples/example-019.scm" tracer query="(fixed-point cos 1.0)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
0.7390822985224023
```

</details>

Similarly, we can find a solution to the equation :latexmath:`y=\sin y + \cos y`::tp-ref:{href="!sicp-index-818df880e306a29a" silent id="index-occ-0600"}:tp-ref:{href="!sicp-index-929de721384609fd" silent id="index-occ-0601"}

::: tp-scheme {mode="simple" id="example-020" title="Example 20" filename="example-020.scm" src="examples/example-020.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
1.2587315962971173
```

</details>

The fixed-point process is reminiscent of the process we used for finding square roots in section 1.1.7. Both are based on the idea of repeatedly improving a guess until the result satisfies some criterion. In fact, we can readily formulate the:tp-ref:{href="!sicp-index-71cae5c2eef8b374" silent id="index-occ-0602"} square-root computation as a fixed-point search. Computing the square root of some number :latexmath:`x` requires finding a :latexmath:`y` such that :latexmath:`y^2 = x`. Putting this equation into the equivalent form :latexmath:`y = x/y`, we recognize that we are looking for a fixed point of the function:tp-ref:{href="^1-59"}:latexmath:`y \mapsto x/y`, and we can therefore try to compute square roots as:tp-ref:{href="!sicp-index-f32dd176cb1420d8" silent id="index-occ-0605"}

```scheme
(define (sqrt x)
  (fixed-point (lambda (y) (/ x y))
               1.0))
```

Unfortunately, this fixed-point search does not converge. Consider an initial guess :latexmath:`y_1`. The next guess is :latexmath:`y_2 = x/y_1` and the next guess is :latexmath:`y_3 = x/y_2 = x/(x/y_1) = y_1`. This results in an infinite loop in which the two guesses :latexmath:`y_1` and :latexmath:`y_2` repeat over and over, oscillating about the answer.

One way to control such oscillations is to prevent the guesses from changing so much. Since the answer is always between our guess :latexmath:`y` and :latexmath:`x/y`, we can make a new guess that is not as far from :latexmath:`y` as :latexmath:`x/y` by averaging :latexmath:`y` with :latexmath:`x/y`, so that the next guess after :latexmath:`y` is :latexmath:`\frac{1}{2}(y+x/y)` instead of :latexmath:`x/y`. The process of making such a sequence of guesses is simply the process of looking for a fixed point of :latexmath:`y \mapsto \frac{1}{2}(y+x/y)`:

```scheme
(define (sqrt x)
  (fixed-point (lambda (y) (average y (/ x y)))
               1.0))
```

(Note that :latexmath:`y=\frac{1}{2}(y+x/y)` is a simple transformation of the equation :latexmath:`y=x/y`; to derive it, add :latexmath:`y` to both sides of the equation and divide by 2.)

With this modification, the square-root procedure works. In fact, if we unravel the definitions, we can see that the sequence of approximations to the square root generated here is precisely the same as the one generated by our original square-root procedure of section 1.1.7. This approach of averaging successive approximations to a solution, a technique we call:tp-ref:{href="!sicp-index-d68c9904b9dc32ca" silent id="index-occ-0606"} *average damping*, often aids the convergence of fixed-point searches.:tp-ref:{href="!sicp-index-f25635b64e7920e6" silent id="index-occ-0607" data-index-range="end"}:tp-ref:{href="!sicp-index-f1830ae9f276aecc" silent id="index-occ-0608" data-index-range="end"}

::: tp-scheme-interpreter-question {id="sicp-exercise-1-35" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-35.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-36" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-36.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-37" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-37.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-38" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-38.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-39" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-39.md"}
:::

:tp-ref:{href="!sicp-index-8ae85650b2e01a22" silent id="index-occ-0620" data-index-range="end"}:tp-ref:{href="!sicp-index-8d89d53a85d84cbd" silent id="index-occ-0621" data-index-range="end"}

::::: tp-note {ref="1-56" number="56" id="note-1-56"}
We have used 0.001 as a representative "small" number to indicate a tolerance for the acceptable error in a calculation. The appropriate tolerance for a real calculation depends upon the problem to be solved and the limitations of the computer and the algorithm. This is often a very subtle consideration, requiring help from a:tp-ref:{href="!sicp-index-1135bea8d971a6ce" silent id="index-occ-0584"}  numerical analyst or some other kind of magician.
:::::

::::: tp-note {ref="1-57" number="57" id="note-1-57"}
This can be accomplished using:tp-ref:{href="!sicp-index-a4269b5ca4eeb7ec" silent id="index-occ-0585"}:tp-ref:{href="!sicp-index-e9bd352adec8686c" silent id="index-occ-0586"} `error`, which takes as arguments a number of items that are printed as error messages.
:::::

::::: tp-note {ref="1-58" number="58" id="note-1-58"}
Try this during a boring lecture: Set your calculator to:tp-ref:{href="!sicp-index-c8debef626bdc89d" silent id="index-occ-0597"}:tp-ref:{href="!sicp-index-315e1ba4cee769d0" silent id="index-occ-0598"}:tp-ref:{href="!sicp-index-fa2957b5cbb5ae3e" silent id="index-occ-0599"}  radians mode and then repeatedly press the :latexmath:`\cos` button until you obtain the fixed point.
:::::

::::: tp-note {ref="1-59" number="59" id="note-1-59"}
:latexmath:`\mapsto`:tp-ref:{href="!sicp-index-d69f20eee900677f" silent id="index-occ-0603"}:tp-ref:{href="!sicp-index-f0c2a8b09a1e3a90" silent id="index-occ-0604"} (pronounced "maps to") is the mathematician's way of writing `lambda`.:latexmath:`y \mapsto x/y` means `(lambda(y) (/ x y))`, that is, the function whose value at :latexmath:`y` is :latexmath:`x/y`.
:::::

### Procedures as Returned Values:tp-ref:{href="!sicp-index-25e5a4bdb06a680a" silent id="index-occ-0622" data-index-range="start"}:tp-ref:{href="!sicp-index-6ea948b12c12c667" silent id="index-occ-0623" data-index-range="start"} {#1.3.4-procedures-as-returned-values}

The above examples demonstrate how the ability to pass procedures as arguments significantly enhances the expressive power of our programming language. We can achieve even more expressive power by creating procedures whose returned values are themselves procedures.

We can illustrate this idea by looking again at the fixed-point example described at the end of section 1.3.3. We formulated a new version of the square-root procedure as a fixed-point search, starting with the observation that :latexmath:`\sqrt{x}` is a fixed-point of the function :latexmath:`y\mapsto x/y`. Then we used average damping to make the approximations converge. Average damping is a useful general technique in itself. Namely, given a function :latexmath:`f`, we consider the function whose value at :latexmath:`x` is equal to the average of :latexmath:`x` and :latexmath:`f(x)`.

We can express the idea of average damping by means of the following procedure::tp-ref:{href="!sicp-index-b7a0dea0bbd7574e" silent id="index-occ-0624"}

```scheme
(define (average-damp f)
  (lambda (x) (average x (f x))))
```

`Average-damp` is a procedure that takes as its argument a procedure`f` and returns as its value a procedure(produced by the `lambda`) that, when applied to a number `x`, produces the average of `x` and `(f x)`. For example, applying `average-damp` to the `square`procedure produces a procedure whose value at some number :latexmath:`x` is the average of :latexmath:`x` and :latexmath:`x^2`. Applying this resulting procedure to 10 returns the average of 10 and 100, or 55::tp-ref:{href="^1-60"}

::: tp-scheme {mode="simple" id="example-021" title="Example 21" filename="example-021.scm" src="examples/example-021.scm" tracer query="((average-damp square) 10)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
55
```

</details>

Using `average-damp`, we can reformulate the:tp-ref:{href="!sicp-index-71cae5c2eef8b374" silent id="index-occ-0628"} square-root procedure as follows::tp-ref:{href="!sicp-index-f32dd176cb1420d8" silent id="index-occ-0629"}

```scheme
(define (sqrt x)
  (fixed-point (average-damp (lambda (y) (/ x y)))
               1.0))
```

Notice how this formulation makes explicit the three ideas in the method: fixed-point search, average damping, and the function :latexmath:`y\mapsto x/y`. It is instructive to compare this formulation of the square-root method with the original version given in section 1.1.7. Bear in mind that these procedures express the same process, and notice how much clearer the idea becomes when we express the process in terms of these abstractions. In general, there are many ways to formulate a process as a procedure. Experienced programmers know how to choose procedural formulations that are particularly perspicuous, and where useful elements of the process are exposed as separate entities that can be reused in other applications. As a simple example of reuse, notice that the cube root of :latexmath:`x` is a fixed point of the function :latexmath:`y\mapsto x/y^2`, so we can immediately generalize our square-root procedure to one that extracts:tp-ref:{href="!sicp-index-a8782468a1f85970" silent id="index-occ-0630"}:tp-ref:{href="!sicp-index-38d1702f45c51be8" silent id="index-occ-0631"} cube roots::tp-ref:{href="^1-61"}:tp-ref:{href="!sicp-index-befcf782355433f0" silent id="index-occ-0632"}:tp-ref:{href="!sicp-index-befcf782355433f0" silent id="index-occ-0633"}

```scheme
(define (cube-root x)
  (fixed-point (average-damp (lambda (y) (/ x (square y))))
               1.0))
```

#### Newton's method {.unnumbered}

When we first introduced the square-root procedure, in section 1.1.7, we mentioned that this was a special case of:tp-ref:{href="!sicp-index-9e8a8f543f747a5a" silent id="index-occ-0634" data-index-range="start"} *Newton's method*. If :latexmath:`x\mapsto g(x)` is a differentiable function, then a solution of the equation :latexmath:`g(x)=0` is a fixed point of the function :latexmath:`x\mapsto f(x)` where



```latexmath
\begin{array}{lll}
f(x) & = & x - \dfrac{g(x)}{Dg(x)}
\end{array}
```



and :latexmath:`Dg(x)` is the derivative of :latexmath:`g` evaluated at :latexmath:`x`.:tp-ref:{href="!sicp-index-574121a1d39bb8ce" silent id="index-occ-0635"} Newton's method is the use of the fixed-point method we saw above to approximate a solution of the equation by finding a fixed point of the function :latexmath:`f`.:tp-ref:{href="^1-62"} For many functions :latexmath:`g` and for sufficiently good initial guesses for :latexmath:`x`, Newton's method converges very rapidly to a solution of :latexmath:`g(x)=0`.:tp-ref:{href="^1-63"}

In order to implement Newton's method as a procedure, we must first express the idea of:tp-ref:{href="!sicp-index-85078216ecbc181f" silent id="index-occ-0638"}:tp-ref:{href="!sicp-index-7ed254471b023450" silent id="index-occ-0639"}:tp-ref:{href="!sicp-index-a9eeb3316c199fc2" silent id="index-occ-0640"} derivative. Note that "derivative," like average damping, is something that transforms a function into another function. For instance, the derivative of the function :latexmath:`x\mapsto x^3` is the function :latexmath:`x \mapsto 3x^2`. In general, if :latexmath:`g` is a function and :latexmath:`dx` is a small number, then the derivative :latexmath:`Dg` of :latexmath:`g` is the function whose value at any number :latexmath:`x` is given (in the limit of small :latexmath:`dx`) by



```latexmath
\begin{array}{lll}
Dg(x) & = & \dfrac {g(x+dx) - g(x)}{dx}
\end{array}
```



Thus, we can express the idea of derivative (taking :latexmath:`dx` to be, say, 0.00001) as the procedure

```scheme
(define (deriv g)
  (lambda (x)
    (/ (- (g (+ x dx)) (g x))
       dx)))
```

along with the definition

```scheme
(define dx 0.00001)
```

Like:tp-ref:{href="!sicp-index-9bb76b3212dafdbe" silent id="index-occ-0641"} `average-damp`,:tp-ref:{href="!sicp-index-9bb76b3212dafdbe" silent id="index-occ-0642"}`deriv` is a procedure that takes a procedure as argument and returns a procedure as value. For example, to approximate the derivative of :latexmath:`x \mapsto x^3` at 5 (whose exact value is 75) we can evaluate:tp-ref:{href="!sicp-index-6b75e0b09a690349" silent id="index-occ-0643"}

::: tp-scheme {mode="simple" id="example-022" title="Example 22" filename="example-022.scm" src="examples/example-022.scm" tracer query="((deriv cube) 5)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
75.00014999664018
```

</details>

With the aid of `deriv`, we can express Newton's method as a fixed-point process::tp-ref:{href="!sicp-index-c915802bcf4d9cd2" silent id="index-occ-0644"}:tp-ref:{href="!sicp-index-a20617de816f5751" silent id="index-occ-0645"}

```scheme
(define (newton-transform g)
  (lambda (x)
    (- x (/ (g x) ((deriv g) x)))))

(define (newtons-method g guess)
  (fixed-point 
    (newton-transform g) guess))
```

The `newton-transform`procedure expresses the formula at the beginning of this section, and `newtons-method` is readily defined in terms of this. It takes as arguments a procedure that computes the function for which we want to find a zero, together with an initial guess. For instance, to find the square root of :latexmath:`x`, we can use:tp-ref:{href="!sicp-index-9d91b66b5b129b16" silent id="index-occ-0646"} Newton's method to find a zero of the function :latexmath:`y\mapsto y^2-x` starting with an initial guess of 1.:tp-ref:{href="^1-64"} This provides yet another form of the square-root procedure::tp-ref:{href="!sicp-index-4dbac3b4af6afbc6" silent id="index-occ-0647"}:tp-ref:{href="!sicp-index-f32dd176cb1420d8" silent id="index-occ-0648"}



:tp-ref:{href="!sicp-index-9e8a8f543f747a5a" silent id="index-occ-0649" data-index-range="end"}

```scheme
(define (sqrt x)
  (newtons-method (lambda (y) (- (square y) x))
                  1.0))
```

#### Abstractions and first-class procedures {.unnumbered}

We've seen two ways to express the square-root computation as an instance of a more general method, once as a fixed-point search and once using Newton's method. Since Newton's method was itself expressed as a fixed-point process, we actually saw two ways to compute square roots as fixed points. Each method begins with a function and finds a:tp-ref:{href="!sicp-index-f7d1b683c3540867" silent id="index-occ-0650"} fixed point of some transformation of the function. We can express this general idea itself as a procedure::tp-ref:{href="!sicp-index-a3244155002427b6" silent id="index-occ-0651"}

```scheme
(define (fixed-point-of-transform g transform guess)
  (fixed-point (transform g) guess))
```

This very general procedure takes as its arguments a procedure`g` that computes some function, a procedure that transforms `g`, and an initial guess. The returned result is a fixed point of the transformed function.

Using this abstraction, we can recast the first square-root computation:tp-ref:{href="!sicp-index-71cae5c2eef8b374" silent id="index-occ-0652"} from this section (where we look for a fixed point of the average-damped version of :latexmath:`y \mapsto x/y`) as an instance of this general method::tp-ref:{href="!sicp-index-f32dd176cb1420d8" silent id="index-occ-0653"}

```scheme
(define (sqrt x)
  (fixed-point-of-transform (lambda (y) (/ x y))
                            average-damp
                            1.0))
```

Similarly, we can express the second square-root computation from this section (an instance of:tp-ref:{href="!sicp-index-9d91b66b5b129b16" silent id="index-occ-0654"} Newton's method that finds a fixed point of the Newton transform of :latexmath:`y\mapsto y^2-x`) as:tp-ref:{href="!sicp-index-f32dd176cb1420d8" silent id="index-occ-0655"}:tp-ref:{href="!sicp-index-4dbac3b4af6afbc6" silent id="index-occ-0656"}

```scheme
(define (sqrt x)
  (fixed-point-of-transform (lambda (y) (- (square y) x))
                            newton-transform
                            1.0))
```

We began section 1.3 with the observation that compound procedures are a crucial abstraction mechanism, because they permit us to express general methods of computing as explicit elements in our programming language. Now we've seen how higher-order procedures permit us to manipulate these general methods to create further abstractions.

As programmers, we should be alert to opportunities to identify the underlying abstractions in our programs and to build upon them and generalize them to create more powerful abstractions. This is not to say that one should always write programs in the most abstract way possible; expert programmers know how to choose the level of abstraction appropriate to their task. But it is important to be able to think in terms of these abstractions, so that we can be ready to apply them in new contexts. The significance of higher-order procedures is that they enable us to represent these abstractions explicitly as elements in our programming language, so that they can be handled just like other computational elements.

In general, programming languages impose restrictions on the ways in which computational elements can be manipulated. Elements with the fewest restrictions are said to have:tp-ref:{href="!sicp-index-96fc48ffbb32bd62" silent id="index-occ-0657"} *first-class* status. Some of the "rights and privileges" of first-class elements are::tp-ref:{href="^1-65"}
- They may be named by variables.
- They may be passed as arguments to procedures.
- They may be returned as the results of procedures.
- They may be included in data structures.:tp-ref:{href="^1-66"}
Lisp,:tp-ref:{href="!sicp-index-86ecb03dec3bd366" silent id="index-occ-0659"}:tp-ref:{href="!sicp-index-dd7f2f5bff7846ce" silent id="index-occ-0660"} unlike other programming languages, awards procedures full first-class status. This poses challenges for efficient implementation, but the resulting gain in expressive power is enormous.:tp-ref:{href="^1-67"}

::: tp-scheme-interpreter-question {id="sicp-exercise-1-40" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-40.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-41" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-41.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-42" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-42.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-43" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-43.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-44" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-44.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-45" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-45.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-46" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-46.md"}
:::

:tp-ref:{href="!sicp-index-25e5a4bdb06a680a" silent id="index-occ-0676" data-index-range="end"}:tp-ref:{href="!sicp-index-6ea948b12c12c667" silent id="index-occ-0677" data-index-range="end"}

::::: tp-note {ref="1-60" number="60" id="note-1-60"}
Observe that this is a combination whose operator is itself:tp-ref:{href="!sicp-index-1da884fd2b5faf3e" silent id="index-occ-0625"}:tp-ref:{href="!sicp-index-84b9fcfdd9ca107a" silent id="index-occ-0626"}:tp-ref:{href="!sicp-index-c04595baa5038feb" silent id="index-occ-0627"}  a combination. Exercise 1.4 already demonstrated the ability to form such combinations, but that was only a toy example. Here we begin to see the real need for such combinations—when applying a procedure that is obtained as the value returned by a higher-order procedure.
:::::

::::: tp-note {ref="1-61" number="61" id="note-1-61"}
See exercise 1.45 for a further generalization.
:::::

::::: tp-note {ref="1-62" number="62" id="note-1-62"}
Elementary calculus books usually describe Newton's method in terms of the sequence of approximations :latexmath:`x_{n+1}=x_n-g(x_n)/Dg(x_n)`. Having language for talking about processes and using the idea of fixed points simplifies the description of the method.
:::::

::::: tp-note {ref="1-63" number="63" id="note-1-63"}
Newton's method does not always converge to an answer, but it can be shown that in favorable cases each iteration doubles the number-of-digits accuracy of the approximation to the solution. In such cases,:tp-ref:{href="!sicp-index-aac0ef8222fb0563" silent id="index-occ-0636"}:tp-ref:{href="!sicp-index-d0cb46e169f770db" silent id="index-occ-0637"}  Newton's method will converge much more rapidly than the half-interval method.
:::::

::::: tp-note {ref="1-64" number="64" id="note-1-64"}
For finding square roots, Newton's method converges rapidly to the correct solution from any starting point.
:::::

::::: tp-note {ref="1-65" number="65" id="note-1-65"}
The notion of first-class status of programming-language elements is due to the British computer scientist:tp-ref:{href="!sicp-index-57cc7a274ea7a833" silent id="index-occ-0658"}  Christopher Strachey (1916–1975).
:::::

::::: tp-note {ref="1-66" number="66" id="note-1-66"}
We'll see examples of this after we introduce data structures in chapter 2.
:::::

::::: tp-note {ref="1-67" number="67" id="note-1-67"}
The major implementation cost of first-class procedures is that allowing procedures to be returned as values requires reserving storage for a procedure's free variables even while the procedure is not executing.  In the Scheme implementation we will study in section 4.1, these variables are stored in the procedure's  environment.
:::::



::: tp-index {ref="sicp-index-6b75e0b09a690349" title="cube" sort-key="cube"}
:::

::: tp-index {ref="sicp-index-fd19fdd469d78def" title="higher-order procedures" sort-key="higher order procedures"}
:::

::: tp-index {ref="sicp-index-d6703a9569551420" title="procedure as argument" sort-key="procedure as argument" parent="sicp-index-fd19fdd469d78def"}
:::

::: tp-index {ref="sicp-index-1d7bc6d441f0fe67" title="as argument" sort-key="argument" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-42cfa850acddcc82" title="function (Scheme)" sort-key="function (Scheme)"}
:::

::: tp-index {ref="sicp-index-6a1d1df3c833f644" title="sum_integers" sort-key="sum integers"}
:::

::: tp-index {ref="sicp-index-ed288da4015dce6e" title="sum_cubes" sort-key="sum cubes"}
:::

::: tp-index {ref="sicp-index-6add58ce402d8aa9" title="Leibniz's series for" sort-key="Leibniz's series for" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-3b6a7d63f871e788" title="π (pi)" sort-key="pi"}
:::

::: tp-index {ref="sicp-index-706a3563cc298da9" title="series for π" sort-key="series for π" parent="sicp-index-1b97b973edf05516"}
:::

::: tp-index {ref="sicp-index-1b97b973edf05516" title="Leibniz, Baron Gottfried Wilhelm von" sort-key="Leibniz, Baron Gottfried Wilhelm von"}
:::

::: tp-index {ref="sicp-index-02a6e1279f4787fa" title="pi_sum" sort-key="pi sum"}
:::

::: tp-index {ref="sicp-index-360a0899018ab1fb" title="common pattern and" sort-key="common pattern and" parent="sicp-index-eb8122c38b11ff0d"}
:::

::: tp-index {ref="sicp-index-eb8122c38b11ff0d" title="abstraction" sort-key="abstraction" see-also='[{"ref":"sicp-index-4a40eeae7f71e681","label":"data abstraction"},{"ref":"sicp-index-fd19fdd469d78def","label":"higher-order functions"},{"ref":"sicp-index-b94aef7f49d4b31b","label":"means of abstraction"}]'}
:::

::: tp-index {ref="sicp-index-909fe3468121e6fd" title="series, summation of" sort-key="series, summation of"}
:::

::: tp-index {ref="sicp-index-d1eb025878b8c868" title="summation of a series" sort-key="summation of a series"}
:::

::: tp-index {ref="sicp-index-3d9b38cd490a33dd" title="Σ (sigma) notation" sort-key="sigma"}
:::

::: tp-index {ref="sicp-index-28a9b852cc7938ca" title="sum" sort-key="sum"}
:::

::: tp-index {ref="sicp-index-ef0875c22305af5a" title="inc" sort-key="inc"}
:::

::: tp-index {ref="sicp-index-0de3b0c263ed4219" title="with higher-order functions" sort-key="higher" parent="sicp-index-ed288da4015dce6e"}
:::

::: tp-index {ref="sicp-index-3b995965e09e0025" title="identity" sort-key="identity"}
:::

::: tp-index {ref="sicp-index-1f935b55ba0e8992" title="with higher-order functions" sort-key="higher" parent="sicp-index-6a1d1df3c833f644"}
:::

::: tp-index {ref="sicp-index-8b037f6c3cbd5373" title="with higher-order functions" sort-key="higher" parent="sicp-index-02a6e1279f4787fa"}
:::

::: tp-index {ref="sicp-index-24ab931a4ec13a7d" title="definite integral" sort-key="definite integral"}
:::

::: tp-index {ref="sicp-index-ea71fa937bfe17b9" title="integral" sort-key="integral" see-also='[{"ref":"sicp-index-24ab931a4ec13a7d","label":"definite integral"},{"ref":"sicp-index-9f63866501a0bfa7","label":"Monte Carlo integration"}]'}
:::

::: tp-index {ref="sicp-index-95e540698384b845" title="Simpson's Rule for numerical integration" sort-key="Simpson's Rule for numerical integration"}
:::

::: tp-index {ref="sicp-index-53e52dfdd16f5a10" title="iterative version" sort-key="iterative version" parent="sicp-index-28a9b852cc7938ca"}
:::

::: tp-index {ref="sicp-index-27372e529ebc983b" title="product" sort-key="product"}
:::

::: tp-index {ref="sicp-index-04b507d6d7964c5d" title="with higher-order functions" sort-key="with higher order functions" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-57b3d915dafe4c1d" title="factorial" sort-key="factorial" see-also='[{"ref":"sicp-index-57b3d915dafe4c1d","label":"factorial"}]'}
:::

::: tp-index {ref="sicp-index-116102824214c779" title="Wallis's formula for" sort-key="Wallis's formula for" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-5317b048f9b8cc1e" title="Wallis, John" sort-key="Wallis, John"}
:::

::: tp-index {ref="sicp-index-6cd7511e8d67c1ed" title="as accumulation" sort-key="accumulation" parent="sicp-index-28a9b852cc7938ca"}
:::

::: tp-index {ref="sicp-index-6618d5c53e96fada" title="as accumulation" sort-key="accumulation" parent="sicp-index-27372e529ebc983b"}
:::

::: tp-index {ref="sicp-index-81ddc96e01a1955b" title="accumulate" sort-key="accumulate"}
:::

::: tp-index {ref="sicp-index-c5eb0b5908f2fff1" title="filtered_accumulate" sort-key="filtered accumulate"}
:::

::: tp-index {ref="sicp-index-0e1e9caa4953f85a" title="filter" sort-key="filter"}
:::

::: tp-index {ref="sicp-index-b16ddd976c59d187" title="relatively prime" sort-key="relatively prime"}
:::

::: tp-index {ref="sicp-index-5fea472cd6adc393" title="with lambda expression" sort-key="lambda" parent="sicp-index-02a6e1279f4787fa"}
:::

::: tp-index {ref="sicp-index-47b6f6951109d6e2" title="with lambda expression" sort-key="lambda" parent="sicp-index-ea71fa937bfe17b9"}
:::

::: tp-index {ref="sicp-index-b6d82287b6fa649b" title="creating with lambda" sort-key="creating with lambda" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-43e40c3530b2a4f8" title="lambda expression" sort-key="lambda expression"}
:::

::: tp-index {ref="sicp-index-b3cfd0549865ff83" title="lambda expression" sort-key="lambda expression" parent="sicp-index-57f2c80ab4c30609"}
:::

::: tp-index {ref="sicp-index-57f2c80ab4c30609" title="syntactic forms" sort-key="syntactic forms"}
:::

::: tp-index {ref="sicp-index-1377bff72bb59211" title="function declaration vs." sort-key="function declaration vs." parent="sicp-index-43e40c3530b2a4f8"}
:::

::: tp-index {ref="sicp-index-0a500906cbc32f3b" title="lambda expression vs." sort-key="lambda expression vs." parent="sicp-index-5df56d5daf9ec7bf"}
:::

::: tp-index {ref="sicp-index-5df56d5daf9ec7bf" title="function declaration" sort-key="function declaration"}
:::

::: tp-index {ref="sicp-index-6a86a9de4c0a9c65" title="=>" sort-key="0a1" see-also='[{"ref":"sicp-index-43e40c3530b2a4f8","label":"lambda expression"}]'}
:::

::: tp-index {ref="sicp-index-8b4bee986229156e" title="anonymous" sort-key="anonymous" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-fa298470d7055223" title="procedure" sort-key="procedure"}
:::

::: tp-index {ref="sicp-index-21fa1543ef7da321" title="lambda expression as operator of" sort-key="lambda" parent="sicp-index-383be90007032c68"}
:::

::: tp-index {ref="sicp-index-383be90007032c68" title="combination" sort-key="combination" see-also='[{"ref":"sicp-index-1687368b0e826c87","label":"function application"},{"ref":"sicp-index-d188f3477d0e1cb1","label":"operator combination"}]'}
:::

::: tp-index {ref="sicp-index-cd818000e1c51c8c" title="as operator of combination" sort-key="operator" parent="sicp-index-7e35147ba42710c7"}
:::

::: tp-index {ref="sicp-index-7e35147ba42710c7" title="lambdaexpression" sort-key="lambda"}
:::

::: tp-index {ref="sicp-index-5ced47af2d4f9ca2" title="λ calculus (lambda calculus)" sort-key="0l"}
:::

::: tp-index {ref="sicp-index-3e931544f68e0a0e" title="Church, Alonzo" sort-key="Church, Alonzo"}
:::

::: tp-index {ref="sicp-index-1243699589949094" title="local name" sort-key="local name"}
:::

::: tp-index {ref="sicp-index-c7090a5213767b71" title="let" sort-key="let"}
:::

::: tp-index {ref="sicp-index-e5b39cfc66408f52" title="let" sort-key="let" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-47051f00fd7aa158" title="special forms (those marked ns are not in the IEEE Scheme standard)" sort-key="special forms (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-cdc98a25314823b1" title="let as" sort-key="let" parent="sicp-index-5f7a6a5865e59bdd"}
:::

::: tp-index {ref="sicp-index-5f7a6a5865e59bdd" title="syntactic sugar" sort-key="syntactic sugar"}
:::

::: tp-index {ref="sicp-index-3cf4f1be0793e158" title="as syntactic sugar" sort-key="syntactic" parent="sicp-index-c7090a5213767b71"}
:::

::: tp-index {ref="sicp-index-db744e252c891561" title="scope of variables" sort-key="scope of variables" parent="sicp-index-c7090a5213767b71"}
:::

::: tp-index {ref="sicp-index-17e17b1b8e7139c2" title="in let" sort-key="let" parent="sicp-index-31740f0adac86a5f"}
:::

::: tp-index {ref="sicp-index-31740f0adac86a5f" title="scope of a variable" sort-key="scope of a variable"}
:::

::: tp-index {ref="sicp-index-ecf8c9f7a98db7e2" title="let vs." sort-key="let" parent="sicp-index-5127cc331aba67f7"}
:::

::: tp-index {ref="sicp-index-5127cc331aba67f7" title="internal definition" sort-key="internal definition"}
:::

::: tp-index {ref="sicp-index-8e898b2e5755a5d6" title="internal definition vs." sort-key="internal definition vs." parent="sicp-index-c7090a5213767b71"}
:::

::: tp-index {ref="sicp-index-8ae85650b2e01a22" title="procedure as general method" sort-key="procedure as general method" parent="sicp-index-fd19fdd469d78def"}
:::

::: tp-index {ref="sicp-index-8d89d53a85d84cbd" title="as general method" sort-key="general" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-6364798d5be4d581" title="half-interval method" sort-key="half interval method"}
:::

::: tp-index {ref="sicp-index-f0d9e5f71a7c8bca" title="search" sort-key="search"}
:::

::: tp-index {ref="sicp-index-1135bea8d971a6ce" title="numerical analyst" sort-key="numerical analyst"}
:::

::: tp-index {ref="sicp-index-a4269b5ca4eeb7ec" title="error (primitive function)" sort-key="error"}
:::

::: tp-index {ref="sicp-index-e9bd352adec8686c" title="error (ns)" sort-key="error" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-7d56507a9f859f2f" title="half-interval-method" sort-key="half" parent="sicp-index-6364798d5be4d581"}
:::

::: tp-index {ref="sicp-index-f501ac24fc8094f6" title="approximation with half-interval method" sort-key="approximation with half interval method" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-f25635b64e7920e6" title="fixed point" sort-key="fixed point"}
:::

::: tp-index {ref="sicp-index-f1830ae9f276aecc" title="fixed point of" sort-key="fixed point of" parent="sicp-index-51cb51dd1842b712"}
:::

::: tp-index {ref="sicp-index-51cb51dd1842b712" title="function (mathematical)" sort-key="function (mathematical)"}
:::

::: tp-index {ref="sicp-index-eb368cbb0e8a4101" title="fixed_point" sort-key="fixed point"}
:::

::: tp-index {ref="sicp-index-5c49a17c0266b922" title="of cosine" sort-key="cosine" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-0885f176026cbea6" title="fixed point of" sort-key="fixed point of" parent="sicp-index-b0f10686f6ac2b7d"}
:::

::: tp-index {ref="sicp-index-b0f10686f6ac2b7d" title="cosine" sort-key="cosine"}
:::

::: tp-index {ref="sicp-index-d360f720f3544189" title="math_cos (primitive function)" sort-key="math cos"}
:::

::: tp-index {ref="sicp-index-c44bd4b4d2026c7d" title="math_cos" sort-key="math cos" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-c8debef626bdc89d" title="computing with calculator" sort-key="computing with calculator" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-315e1ba4cee769d0" title="calculator, fixed points with" sort-key="calculator, fixed points with"}
:::

::: tp-index {ref="sicp-index-fa2957b5cbb5ae3e" title="lecture, something to do during" sort-key="lecture, something to do during"}
:::

::: tp-index {ref="sicp-index-818df880e306a29a" title="math_sin (primitive function)" sort-key="math sin"}
:::

::: tp-index {ref="sicp-index-929de721384609fd" title="math_sin" sort-key="math sin" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-71cae5c2eef8b374" title="square root as" sort-key="square root as" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-d69f20eee900677f" title="↦ notation for mathematical function" sort-key="0a2"}
:::

::: tp-index {ref="sicp-index-f0c2a8b09a1e3a90" title="↦ notation for" sort-key="↦ notation for" parent="sicp-index-51cb51dd1842b712"}
:::

::: tp-index {ref="sicp-index-f32dd176cb1420d8" title="as fixed point" sort-key="fixed" parent="sicp-index-1f2c1dcceee15f58"}
:::

::: tp-index {ref="sicp-index-1f2c1dcceee15f58" title="sqrt" sort-key="sqrt"}
:::

::: tp-index {ref="sicp-index-d68c9904b9dc32ca" title="average damping" sort-key="average damping"}
:::

::: tp-index {ref="sicp-index-0376eafc689c44de" title="as fixed point" sort-key="fixed" parent="sicp-index-7f875c8169e5e983"}
:::

::: tp-index {ref="sicp-index-7f875c8169e5e983" title="golden ratio" sort-key="golden ratio"}
:::

::: tp-index {ref="sicp-index-5d0b55cd0043a5b6" title="golden ratio as" sort-key="golden ratio as" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-6931147d0e439725" title="continued fraction" sort-key="continued fraction"}
:::

::: tp-index {ref="sicp-index-2b8ec999312d28f6" title="golden ratio as" sort-key="golden ratio as" parent="sicp-index-6931147d0e439725"}
:::

::: tp-index {ref="sicp-index-42e8a3ab413c28c0" title="as continued fraction" sort-key="continued" parent="sicp-index-7f875c8169e5e983"}
:::

::: tp-index {ref="sicp-index-6c3fb53cb53e392a" title="Euler, Leonhard" sort-key="Euler, Leonhard"}
:::

::: tp-index {ref="sicp-index-7a5197a439c96eba" title="e as" sort-key="e" parent="sicp-index-6931147d0e439725"}
:::

::: tp-index {ref="sicp-index-4961747b5ab0b2b1" title="as continued fraction" sort-key="as continued fraction" parent="sicp-index-f829276228788f01"}
:::

::: tp-index {ref="sicp-index-f829276228788f01" title="e" sort-key="e"}
:::

::: tp-index {ref="sicp-index-39d4b73a298b2bd8" title="Lambert, J.H." sort-key="Lambert, J.H."}
:::

::: tp-index {ref="sicp-index-467d876d8ea60f46" title="tangent as" sort-key="tangent as" parent="sicp-index-6931147d0e439725"}
:::

::: tp-index {ref="sicp-index-44fd3e17c5495afa" title="as continued fraction" sort-key="as continued fraction" parent="sicp-index-ffd6769be0d62874"}
:::

::: tp-index {ref="sicp-index-ffd6769be0d62874" title="tangent" sort-key="tangent"}
:::

::: tp-index {ref="sicp-index-25e5a4bdb06a680a" title="procedure as returned value" sort-key="procedure as returned value" parent="sicp-index-fd19fdd469d78def"}
:::

::: tp-index {ref="sicp-index-6ea948b12c12c667" title="as returned value" sort-key="returned" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-b7a0dea0bbd7574e" title="average_damp" sort-key="average damp"}
:::

::: tp-index {ref="sicp-index-1da884fd2b5faf3e" title="combination as operator of" sort-key="combination as operator of" parent="sicp-index-383be90007032c68"}
:::

::: tp-index {ref="sicp-index-84b9fcfdd9ca107a" title="as operator of combination" sort-key="operator" parent="sicp-index-383be90007032c68"}
:::

::: tp-index {ref="sicp-index-c04595baa5038feb" title="combination as" sort-key="combination as" parent="sicp-index-61c85314ee7d9ef2"}
:::

::: tp-index {ref="sicp-index-61c85314ee7d9ef2" title="operator of a combination" sort-key="operator of a combination"}
:::

::: tp-index {ref="sicp-index-a8782468a1f85970" title="as fixed point" sort-key="fixed" parent="sicp-index-0a4f31908c9e28c4"}
:::

::: tp-index {ref="sicp-index-0a4f31908c9e28c4" title="cube root" sort-key="cube root"}
:::

::: tp-index {ref="sicp-index-38d1702f45c51be8" title="cube root as" sort-key="cube root as" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-befcf782355433f0" title="cube_root" sort-key="cube root"}
:::

::: tp-index {ref="sicp-index-9e8a8f543f747a5a" title="for differentiable functions" sort-key="diff" parent="sicp-index-d2bcc299a7054a32"}
:::

::: tp-index {ref="sicp-index-d2bcc299a7054a32" title="Newton's method" sort-key="Newton's method"}
:::

::: tp-index {ref="sicp-index-574121a1d39bb8ce" title="in Newton's method" sort-key="Newton" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-aac0ef8222fb0563" title="half-interval method vs." sort-key="half interval method vs." parent="sicp-index-d2bcc299a7054a32"}
:::

::: tp-index {ref="sicp-index-d0cb46e169f770db" title="Newton's method vs." sort-key="Newton's method vs." parent="sicp-index-6364798d5be4d581"}
:::

::: tp-index {ref="sicp-index-85078216ecbc181f" title="derivative of a function" sort-key="derivative of a function"}
:::

::: tp-index {ref="sicp-index-7ed254471b023450" title="derivative of" sort-key="derivative of" parent="sicp-index-51cb51dd1842b712"}
:::

::: tp-index {ref="sicp-index-a9eeb3316c199fc2" title="numerical" sort-key="numerical" parent="sicp-index-6450fa534d6f187e"}
:::

::: tp-index {ref="sicp-index-6450fa534d6f187e" title="differentiation" sort-key="differentiation"}
:::

::: tp-index {ref="sicp-index-9bb76b3212dafdbe" title="deriv (numerical)" sort-key="deriv"}
:::

::: tp-index {ref="sicp-index-c915802bcf4d9cd2" title="newton_transform" sort-key="newton transform"}
:::

::: tp-index {ref="sicp-index-a20617de816f5751" title="newtons_method" sort-key="newtons method"}
:::

::: tp-index {ref="sicp-index-9d91b66b5b129b16" title="for square roots" sort-key="square" parent="sicp-index-d2bcc299a7054a32"}
:::

::: tp-index {ref="sicp-index-4dbac3b4af6afbc6" title="with Newton's method" sort-key="Newton" parent="sicp-index-1f2c1dcceee15f58"}
:::

::: tp-index {ref="sicp-index-f7d1b683c3540867" title="of transformed function" sort-key="transform" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-a3244155002427b6" title="fixed_point_of_transform" sort-key="fixed point of transform"}
:::

::: tp-index {ref="sicp-index-96fc48ffbb32bd62" title="first-class elements in language" sort-key="first class elements in language"}
:::

::: tp-index {ref="sicp-index-57cc7a274ea7a833" title="Strachey, Christopher" sort-key="Strachey, Christopher"}
:::

::: tp-index {ref="sicp-index-86ecb03dec3bd366" title="first-class procedures in" sort-key="first class procedures in" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-189978f242316d45" title="Lisp" sort-key="Lisp" see-also='[{"ref":"sicp-index-23d392b91288cef9","label":"Scheme"}]'}
:::

::: tp-index {ref="sicp-index-dd7f2f5bff7846ce" title="first-class" sort-key="first class" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-1e6db49367cdd86e" title="composition of functions" sort-key="composition of functions"}
:::

::: tp-index {ref="sicp-index-d2c3be621fbe4766" title="composition of" sort-key="composition of" parent="sicp-index-51cb51dd1842b712"}
:::

::: tp-index {ref="sicp-index-2cbacaa5c711fe64" title="repeated application of" sort-key="repeated application of" parent="sicp-index-51cb51dd1842b712"}
:::

::: tp-index {ref="sicp-index-1bd3009f884d404a" title="smoothing of" sort-key="smoothing of" parent="sicp-index-51cb51dd1842b712"}
:::

::: tp-index {ref="sicp-index-014d5d9123e58b6a" title="smoothing a function" sort-key="smoothing a function"}
:::

::: tp-index {ref="sicp-index-d92e21cbaa1379fb" title="smoothing a function" sort-key="smoothing a function" parent="sicp-index-90bad18d3492a753"}
:::

::: tp-index {ref="sicp-index-90bad18d3492a753" title="signal processing" sort-key="signal processing"}
:::

::: tp-index {ref="sicp-index-3af5fe1c761a5d9d" title="fourth root, as fixed point" sort-key="fourth root, as fixed point"}
:::

::: tp-index {ref="sicp-index-266c4d515b03b35f" title="fourth root as" sort-key="fourth root as" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-cb35a2db2417bc2f" title="nth root, as fixed point" sort-key="nth"}
:::

::: tp-index {ref="sicp-index-fc7fe1b86ea02125" title="nth root as" sort-key="nth" parent="sicp-index-f25635b64e7920e6"}
:::

::: tp-index {ref="sicp-index-0048eac0ca9096c0" title="iterative improvement" sort-key="iterative improvement"}
:::

::: tp-index {ref="sicp-index-2a041e24d867fe24" title="as iterative improvement" sort-key="iterative" parent="sicp-index-1f2c1dcceee15f58"}
:::

::: tp-index {ref="sicp-index-5d2e213aa96bbbd3" title="as iterative improvement" sort-key="iterative" parent="sicp-index-eb368cbb0e8a4101"}
:::

::: tp-index {ref="sicp-index-00358fe5874e352e" title="as iterative improvement" sort-key="iterative" parent="sicp-index-f25635b64e7920e6"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="SICP-BIB-11" label="Church 1941" id="bib-sicp-bib-11"}
Church, Alonzo. 1941. *The Calculi of Lambda-Conversion.* Princeton, N.J.: Princeton University Press.
:::

::: tp-listof {selector="tp-biblio"}
:::

<!-- tp-local-lists:start -->

## Examples on this page {.unnumbered}

<tp-listof selector='tp-scheme[id^="example-"]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
