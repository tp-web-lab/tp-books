---
exerciseNumbering:
  enabled: true
  start: 50
  prefix: "3."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [3, 5]
figureNumbering:
  enabled: true
  start: 31
  prefix: "3."
math: latexmath
---

## Streams:tp-ref:{href="!sicp-index-8f3315739ff12574" silent id="index-occ-2023" data-index-range="start"} {#3.5-streams}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 310](original/sicp.pdf#page=310)

We've gained a good understanding of assignment as a tool in modeling, as well as an appreciation of the complex problems that assignment raises. It is time to ask whether we could have gone about things in a different way, so as to avoid some of these problems. In this section, we explore an alternative approach to modeling state, based on data structures called *streams*. As we shall see, streams can mitigate some of the complexity of modeling state.

Let's step back and review where this complexity comes from. In an attempt to model real-world phenomena, we made some apparently reasonable decisions: We modeled real-world objects with local state by computational objects with local variables. We identified time variation in the real world with time variation in the computer. We implemented the time variation of the states of the model objects in the computer with assignments to the local variables of the model objects.

Is there another approach? Can we avoid identifying time in the computer with time in the modeled world? Must we make the model change with time in order to model phenomena in a changing world? Think about the issue in terms of mathematical functions. We can describe the time-varying behavior of a quantity :latexmath:`x` as a function of time :latexmath:`x(t)`. If we concentrate on :latexmath:`x` instant by instant, we think of it as a changing quantity. Yet if we concentrate on the entire time history of values, we do not emphasize change—the function itself does not change.:tp-ref:{href="^3-53"}

If time is measured in discrete steps, then we can model a time function as a (possibly infinite) sequence. In this section, we will see how to model change in terms of sequences that represent the time histories of the systems being modeled. To accomplish this, we introduce new data structures called *streams*. From an abstract point of view, a stream is simply a sequence. However, we will find that the straightforward implementation of streams as lists (as in section 2.2.1) doesn't fully reveal the power of stream processing. As an alternative, we introduce the technique of:tp-ref:{href="!sicp-index-70cf4ac0abb7abaf" silent id="index-occ-2025"} *delayed evaluation*, which enables us to represent very large (even infinite) sequences as streams.

Stream processing lets us model systems that have state without ever using assignment or mutable data. This has important implications, both theoretical and practical, because we can build models that avoid the drawbacks inherent in introducing assignment. On the other hand, the stream framework raises difficulties of its own, and the question of which modeling technique leads to more modular and more easily maintained systems remains open.

::::: tp-note {ref="3-53" number="53" id="note-3-53"}
Physicists sometimes adopt this view by introducing the:tp-ref:{href="!sicp-index-77cd37247ac5b41e" silent id="index-occ-2024"} "world lines" of particles as a device for reasoning about motion. We've also already mentioned (section 2.2.3) that this is the natural way to think about signal-processing systems. We will explore applications of streams to signal processing in section 3.5.3.
:::::

### Streams Are Delayed Lists:tp-ref:{href="!sicp-index-c538baa86c6e269d" silent id="index-occ-2026" data-index-range="start"} {#3.5.1-streams-are-delayed-lists}

As we saw in section 2.2.3, sequences can serve as standard interfaces for combining program modules. We formulated powerful abstractions for manipulating sequences, such as `map`, `filter`, and `accumulate`, that capture a wide variety of operations in a manner that is both succinct and elegant.

Unfortunately, if we represent sequences as lists, this elegance is bought at the price of severe inefficiency with respect to both the time and space required by our computations. When we represent manipulations on sequences as transformations of lists, our programs must construct and copy data structures (which may be huge) at every step of a process.

To see why this is true, let us compare two programs for computing the sum of all the prime numbers in an interval. The first program is written in standard iterative style::tp-ref:{href="^3-54"}:tp-ref:{href="!sicp-index-c61cbe9be01be0f9" silent id="index-occ-2027"}

```scheme
(define (sum-primes a b)
  (define (iter count accum)
    (cond ((> count b) accum)
          ((prime? count) (iter (+ count 1) (+ count accum)))
          (else (iter (+ count 1) accum))))
  (iter a 0))
```

The second program performs the same computation using the sequence operations of section 2.2.3::tp-ref:{href="!sicp-index-c61cbe9be01be0f9" silent id="index-occ-2028"}

```scheme
(define (sum-primes a b)
  (accumulate +
              0
              (filter prime? (enumerate-interval a b))))
```

In carrying out the computation, the first program needs to store only the sum being accumulated. In contrast, the filter in the second program cannot do any testing until `enumerate-interval` has constructed a complete list of the numbers in the interval. The filter generates another list, which in turn is passed to `accumulate` before being collapsed to form a sum. Such large intermediate storage is not needed by the first program, which we can think of as enumerating the interval incrementally, adding each prime to the sum as it is generated.

The inefficiency in using lists becomes painfully apparent if we use the sequence paradigm to compute the second prime in the interval from 10,000 to 1,000,000 by evaluating the expression

```scheme
(car (cdr (filter prime?
                  (enumerate-interval 10000 1000000))))
```

This expression does find the second prime, but the computational overhead is outrageous. We construct a list of almost a million integers, filter this list by testing each element for primality, and then ignore almost all of the result. In a more traditional programming style, we would interleave the enumeration and the filtering, and stop when we reached the second prime.

Streams are a clever idea that allows one to use sequence manipulations without incurring the costs of manipulating sequences as lists. With streams we can achieve the best of both worlds: We can formulate programs elegantly as sequence manipulations, while attaining the efficiency of incremental computation. The basic idea is to arrange to construct a stream only partially, and to pass the partial construction to the program that consumes the stream. If the consumer attempts to access a part of the stream that has not yet been constructed, the stream will automatically construct just enough more of itself to produce the required part, thus preserving the illusion that the entire stream exists. In other words, although we will write programs as if we were processing complete sequences, we design our stream implementation to automatically and transparently interleave the construction of the stream with its use.

On the surface, streams are just lists with different names for the procedures that manipulate them. There is a constructor,:tp-ref:{href="!sicp-index-45f3bf1d43366b2c" silent id="index-occ-2029"} `cons-stream`, and two selectors,:tp-ref:{href="!sicp-index-f709954cdf58b149" silent id="index-occ-2030"} `stream-car` and:tp-ref:{href="!sicp-index-427661b2c558c718" silent id="index-occ-2031"} `stream-cdr`, which satisfy the constraints 

```latexmath
\begin{eqnarray*} \mbox{(stream-car (cons-stream x y))} &=& \mbox{x} \\ \mbox{(stream-cdr (cons-stream x y))} &=& \mbox{y} \end{eqnarray*}
```

 There is a distinguishable object,:tp-ref:{href="!sicp-index-a0da05a3a5c1b9b6" silent id="index-occ-2032"}:tp-ref:{href="!sicp-index-e07a31b6620f7fac" silent id="index-occ-2033"}:tp-ref:{href="!sicp-index-6b034973a72e41cd" silent id="index-occ-2034"} `the-empty-stream`, which cannot be the result of any `cons-stream` operation, and which can be identified with the predicate:tp-ref:{href="!sicp-index-957681cd8bd5fc0b" silent id="index-occ-2035"} `stream-null?`.:tp-ref:{href="^3-55"}

Thus we can make and use streams, in just the same way as we can make and use lists, to represent aggregate data arranged in a sequence. In particular, we can build stream analogs of the list operations from chapter 2, such as `list-ref`, `map`, and `for-each`::tp-ref:{href="^3-56"}:tp-ref:{href="!sicp-index-00a2443c3fd4ed92" silent id="index-occ-2039"}:tp-ref:{href="!sicp-index-909c5a98ad84f93c" silent id="index-occ-2040"}:tp-ref:{href="!sicp-index-7a24b49302ed5270" silent id="index-occ-2041"}

```scheme
(define (stream-ref s n)
  (if (= n 0)
      (stream-car s)
      (stream-ref (stream-cdr s) (- n 1))))

(define (stream-map proc s)
  (if (stream-null? s)
      the-empty-stream
      (cons-stream (proc (stream-car s))
                   (stream-map proc (stream-cdr s)))))

(define (stream-for-each proc s)
  (if (stream-null? s)
      'done
      (begin (proc (stream-car s))
             (stream-for-each proc (stream-cdr s)))))
```

`Stream-for-each` is useful for viewing streams::tp-ref:{href="!sicp-index-06708641e9e4f30b" silent id="index-occ-2042"}:tp-ref:{href="!sicp-index-d72205fa5afdae79" silent id="index-occ-2043"}

```scheme
(define (display-stream s)
  (stream-for-each display-line s))

(define (display-line x)
  (newline)
  (display x))
```

To make the stream implementation automatically and transparently interleave the construction of a stream with its use, we will arrange for the `cdr` of a stream to be evaluated when it is accessed by the `stream-cdr` procedure rather than when the stream is constructed by `cons-stream`. This implementation choice is reminiscent of our discussion of rational numbers in section 2.1.2, where we saw that we can choose to implement rational numbers so that the reduction of numerator and denominator to lowest terms is performed either at construction time or at selection time. The two rational-number implementations produce the same data abstraction, but the choice has an effect on efficiency. There is a similar relationship between streams and ordinary lists. As a data abstraction, streams are the same as lists. The difference is the time at which the elements are evaluated. With ordinary lists, both the `car` and the `cdr` are evaluated at construction time. With streams, the `cdr` is evaluated at selection time.

Our implementation of streams will be based on a special form called:tp-ref:{href="!sicp-index-dcedf5ad80262542" silent id="index-occ-2044"}:tp-ref:{href="!sicp-index-a8f00ae0225c49c2" silent id="index-occ-2045"} `delay`. Evaluating `(delay exp)` does not evaluate the expression *exp*, but rather returns a so-called:tp-ref:{href="!sicp-index-25944a07036eeb8b" silent id="index-occ-2046"} *delayed object*, which we can think of as a "promise" to evaluate *exp* at some future time. As a companion to `delay`, there is a procedure called:tp-ref:{href="!sicp-index-ee4b5318129b67a1" silent id="index-occ-2047"} `force` that takes a delayed object as argument and performs the evaluation—in effect, forcing the `delay` to fulfill its promise. We will see below how `delay` and `force` can be implemented, but first let us use these to construct streams.

`Cons-stream`:tp-ref:{href="!sicp-index-a7aa2974c32644c5" silent id="index-occ-2048"}:tp-ref:{href="!sicp-index-45f3bf1d43366b2c" silent id="index-occ-2049"} is a special form defined so that

```scheme
(cons-stream a b)
```

is equivalent to

```scheme
(cons a (delay b))
```

What this means is that we will construct streams using pairs. However, rather than placing the value of the rest of the stream into the `cdr` of the pair we will put there a promise to compute the rest if it is ever requested. `Stream-car` and `stream-cdr` can now be defined as procedures::tp-ref:{href="!sicp-index-f709954cdf58b149" silent id="index-occ-2050"}:tp-ref:{href="!sicp-index-427661b2c558c718" silent id="index-occ-2051"}

```scheme
(define (stream-car stream) (car stream))

(define (stream-cdr stream) (force (cdr stream)))
```

`Stream-car` selects the `car` of the pair; `stream-cdr` selects the `cdr` of the pair and evaluates the delayed expression found there to obtain the rest of the stream.:tp-ref:{href="^3-57"}:tp-ref:{href="!sicp-index-c538baa86c6e269d" silent id="index-occ-2054" data-index-range="end"}

#### The stream implementation in action {.unnumbered}

To see how this implementation behaves, let us analyze the "outrageous" prime computation we saw above, reformulated in terms of streams:

```scheme
(stream-car
 (stream-cdr
  (stream-filter prime?
                 (stream-enumerate-interval 10000 1000000))))
```

We will see that it does indeed work efficiently.

We begin by calling `stream-enumerate-interval` with the arguments 10,000 and 1,000,000. `Stream-enumerate-interval` is the stream analog of `enumerate-interval` (section 2.2.3)::tp-ref:{href="!sicp-index-8e5db00102fd93e3" silent id="index-occ-2055"}

```scheme
(define (stream-enumerate-interval low high)
  (if (> low high)
      the-empty-stream
      (cons-stream
       low
       (stream-enumerate-interval (+ low 1) high))))
```

and thus the result returned by `stream-enumerate-interval`, formed by the `cons-stream`, is:tp-ref:{href="^3-58"}

```scheme
(cons 10000
      (delay (stream-enumerate-interval 10001 1000000)))
```

That is, `stream-enumerate-interval` returns a stream represented as a pair whose `car` is 10,000 and whose `cdr` is a promise to enumerate more of the interval if so requested. This stream is now filtered for primes, using the stream analog of the `filter` procedure (section 2.2.3)::tp-ref:{href="!sicp-index-361f990da11e4d9d" silent id="index-occ-2056"}

```scheme
(define (stream-filter pred stream)
  (cond ((stream-null? stream) the-empty-stream)
        ((pred (stream-car stream))
         (cons-stream (stream-car stream)
                      (stream-filter pred
                                     (stream-cdr stream))))
        (else (stream-filter pred (stream-cdr stream)))))
```

`Stream-filter` tests the `stream-car` of the stream (the `car` of the pair, which is 10,000). Since this is not prime, `stream-filter` examines the `stream-cdr` of its input stream. The call to `stream-cdr` forces evaluation of the delayed `stream-enumerate-interval`, which now returns

```scheme
(cons 10001
      (delay (stream-enumerate-interval 10002 1000000)))
```

`Stream-filter` now looks at the `stream-car` of this stream, 10,001, sees that this is not prime either, forces another `stream-cdr`, and so on, until `stream-enumerate-interval` yields the prime 10,007, whereupon `stream-filter`, according to its definition, returns

```scheme
(cons-stream (stream-car stream)
             (stream-filter pred (stream-cdr stream)))
```

which in this case is

```scheme
(cons 10007
      (delay
       (stream-filter
        prime?
        (cons 10008
              (delay
               (stream-enumerate-interval 10009
                                          1000000))))))
```

This result is now passed to `stream-cdr` in our original expression. This forces the delayed `stream-filter`, which in turn keeps forcing the delayed `stream-enumerate-interval` until it finds the next prime, which is 10,009. Finally, the result passed to `stream-car` in our original expression is

```scheme
(cons 10009
      (delay
       (stream-filter
        prime?
        (cons 10010
              (delay
               (stream-enumerate-interval 10011
                                          1000000))))))
```

`Stream-car` returns 10,009, and the computation is complete. Only as many integers were tested for primality as were necessary to find the second prime, and the interval was enumerated only as far as was necessary to feed the prime filter.

In general, we can think of delayed evaluation as:tp-ref:{href="!sicp-index-186636684c457ca5" silent id="index-occ-2057"} "demand-driven" programming, whereby each stage in the stream process is activated only enough to satisfy the next stage. What we have done is to:tp-ref:{href="!sicp-index-8d8a25a19260443a" silent id="index-occ-2058"} decouple the actual order of events in the computation from the apparent structure of our procedures. We write procedures as if the streams existed "all at once" when, in reality, the computation is performed incrementally, as in traditional programming styles.

#### Implementing `delay` and `force` {.unnumbered}

Although:tp-ref:{href="!sicp-index-3fc6e882cf436112" silent id="index-occ-2059"} `delay` and `force` may seem like mysterious operations, their implementation is really quite straightforward. `Delay` must package an expression so that it can be evaluated later on demand, and we can accomplish this simply by treating the expression as the body of a procedure. `Delay` can be a special form such that

```scheme
(delay exp)
```

is syntactic sugar for

```scheme
(lambda () exp)
```

`Force` simply calls the procedure (of no arguments) produced by `delay`, so we can implement `force` as a procedure::tp-ref:{href="!sicp-index-ee4b5318129b67a1" silent id="index-occ-2060"}

```scheme
(define (force delayed-object)
  (delayed-object))
```

This implementation suffices for `delay` and `force` to work as advertised, but there is an important optimization that we can include. In many applications, we end up forcing the same delayed object many times. This can lead to serious inefficiency in recursive programs involving streams. (See exercise 3.57.) The solution is to build delayed objects so that the first time they are forced, they store the value that is computed. Subsequent forcings will simply return the stored value without repeating the computation. In other words, we implement `delay` as a special-purpose:tp-ref:{href="!sicp-index-3bdd743eaa5dac59" silent id="index-occ-2061"}:tp-ref:{href="!sicp-index-a025fdd35bfbe1f9" silent id="index-occ-2062"} memoized procedure similar to the one described in exercise 3.27. One way to accomplish this is to use the following procedure, which takes as argument a procedure (of no arguments) and returns a memoized version of the procedure. The first time the memoized procedure is run, it saves the computed result. On subsequent evaluations, it simply returns the result.:tp-ref:{href="!sicp-index-c79ff3df1c00676c" silent id="index-occ-2063"}

```scheme
(define (memo-proc proc)
  (let ((already-run? false) (result false))
    (lambda ()
      (if (not already-run?)
          (begin (set! result (proc))
            (set! already-run? true)
            result)
          result))))
```

`Delay` is then defined so that `(delay exp)` is equivalent to

```scheme
(memo-proc (lambda () exp))
```

and `force` is as defined previously.:tp-ref:{href="^3-59"}

::: tp-scheme-interpreter-question {id="sicp-exercise-3-50" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-50.md"}
:::




:strong:` `{id="sicp-exercise-3-51" data-sicp-exercise data-numbering="exercise"} In order to take a closer look at:tp-ref:{href="!sicp-index-2d81745a1ec9c33a" silent id="index-occ-2074"} delayed evaluation, we will use the following procedure, which simply returns its argument after printing it:

```scheme
(define (show x)
  (display-line x)
  x)
```

What does the interpreter print in response to evaluating each expression in the following sequence?:tp-ref:{href="^3-60"}

```scheme
(define x (stream-map show (stream-enumerate-interval 0 10)))

(stream-ref x 5)

(stream-ref x 7)
```



:strong:` `{id="sicp-exercise-3-52" data-sicp-exercise data-numbering="exercise"} Consider the sequence of expressions

```scheme
(define sum 0)

(define (accum x)
  (set! sum (+ x sum))
  sum)

(define seq (stream-map accum (stream-enumerate-interval 1 20)))
(define y (stream-filter even? seq))
(define z (stream-filter (lambda (x) (= (remainder x 5) 0))
                         seq))

(stream-ref y 7)

(display-stream z)
```

What is the value of `sum` after each of the above expressions is evaluated?:tp-ref:{href="!sicp-index-96c8b3c59e0519a7" silent id="index-occ-2076"} What is the printed response to evaluating the `stream-ref` and `display-stream` expressions? Would these responses differ if we had implemented `(delay exp)` simply as `(lambda () exp)` without using the optimization provided by `memo-proc`:latexmath:`\,`? Explain.


::::: tp-note {ref="3-54" number="54" id="note-3-54"}
Assume that we have a predicate `prime?` (e.g., as in section 1.2.6) that tests for primality.
:::::

::::: tp-note {ref="3-55" number="55" id="note-3-55"}
In the MIT implementation,:tp-ref:{href="!sicp-index-c8d262fd3ad222be" silent id="index-occ-2036"}:tp-ref:{href="!sicp-index-1cdab04d51944ddf" silent id="index-occ-2037"}:tp-ref:{href="!sicp-index-54d358888e3c17a1" silent id="index-occ-2038"} `the-empty-stream` is the same as the empty list `'()`, and `stream-null?` is the same as `null?`.
:::::

::::: tp-note {ref="3-56" number="56" id="note-3-56"}
This should bother you. The fact that we are defining such similar procedures for streams and lists indicates that we are missing some underlying abstraction. Unfortunately, in order to exploit this abstraction, we will need to exert finer control over the process of evaluation than we can at present. We will discuss this point further at the end of section 3.5.4. In section 4.2, we'll develop a framework that unifies lists and streams.
:::::

::::: tp-note {ref="3-57" number="57" id="note-3-57"}
Although `stream-car` and:tp-ref:{href="!sicp-index-0aa10316e9502569" silent id="index-occ-2052"}:tp-ref:{href="!sicp-index-0776f1dbb6cd8509" silent id="index-occ-2053"} `stream-cdr` can be defined as procedures, `cons-stream` must be a special form. If `cons-stream` were a procedure, then, according to our model of evaluation, evaluating `(cons-stream a b)` would automatically cause *b* to be evaluated, which is precisely what we do not want to happen. For the same reason, `delay` must be a special form, though `force` can be an ordinary procedure.
:::::

::::: tp-note {ref="3-58" number="58" id="note-3-58"}
The numbers shown here do not really appear in the delayed expression. What actually appears is the original expression, in an environment in which the variables are bound to the appropriate numbers. For example, `(+ low 1)` with `low` bound to 10,000 actually appears where `10001` is shown.
:::::

::::: tp-note {ref="3-59" number="59" id="note-3-59"}
There are many possible implementations of streams other than the one described in this section. Delayed evaluation, which is the key to making streams practical, was inherent in:tp-ref:{href="!sicp-index-493d6fc0b22a3173" silent id="index-occ-2064"}:tp-ref:{href="!sicp-index-b2c563ba0a7fdf24" silent id="index-occ-2065"}  Algol 60's *call-by-name* parameter-passing method. The use of this mechanism to implement streams was first described by:tp-ref:{href="!sicp-index-d368bea5111527b9" silent id="index-occ-2066"}  :tp-ref:{href="@SICP-BIB-66" label="Landin (1965)"}. Delayed evaluation for streams was introduced into Lisp by:tp-ref:{href="!sicp-index-2ccf96ce2ffcf702" silent id="index-occ-2067"}:tp-ref:{href="!sicp-index-59633f0ed5f69bb3" silent id="index-occ-2068"}  :tp-ref:{href="@SICP-BIB-30" label="Friedman and Wise (1976)"}. In their implementation, `cons` always delays evaluating its arguments, so that lists automatically behave as streams. The memoizing optimization is also known as:tp-ref:{href="!sicp-index-8ade0b76325e28b3" silent id="index-occ-2069"}:tp-ref:{href="!sicp-index-018b77e3f306e446" silent id="index-occ-2070"}:tp-ref:{href="!sicp-index-cf1664988ce19c97" silent id="index-occ-2071"}:tp-ref:{href="!sicp-index-ffba0947cd9e0bfe" silent id="index-occ-2072"} *call-by-need*. The Algol community would refer to our original delayed objects as *call-by-name thunks* and to the optimized versions as *call-by-need thunks*.
:::::

::::: tp-note {ref="3-60" number="60" id="note-3-60"}
Exercises such as 3.51 and 3.52 are valuable for testing our understanding of how `delay` works. On the other hand, intermixing delayed evaluation with printing—and, even worse, with assignment—is extremely confusing, and instructors of courses on computer languages have traditionally tormented their students with examination questions such as the ones in this section. Needless to say, writing programs that depend on such subtleties is:tp-ref:{href="!sicp-index-38bf8382ee7638d2" silent id="index-occ-2075"}  odious programming style. Part of the power of stream processing is that it lets us ignore the order in which events actually happen in our programs. Unfortunately, this is precisely what we cannot afford to do in the presence of assignment, which forces us to be concerned with time and change.
:::::

### Infinite Streams:tp-ref:{href="!sicp-index-e0b128f46f6149c3" silent id="index-occ-2077" data-index-range="start"} {#3.5.2-infinite-streams}

We have seen how to support the illusion of manipulating streams as complete entities even though, in actuality, we compute only as much of the stream as we need to access. We can exploit this technique to represent sequences efficiently as streams, even if the sequences are very long. What is more striking, we can use streams to represent sequences that are infinitely long. For instance, consider the following definition of the stream of positive integers::tp-ref:{href="!sicp-index-5a350c724fc0463d" silent id="index-occ-2078"}



:tp-ref:{href="!sicp-index-bfe0a20d163cc042" silent id="index-occ-2079"}

```scheme
(define (integers-starting-from n)
  (cons-stream n (integers-starting-from (+ n 1))))
```

```scheme
(define integers (integers-starting-from 1))
```

This makes sense because `integers` will be a pair whose `car` is 1 and whose `cdr` is a promise to produce the integers beginning with 2. This is an infinitely long stream, but in any given time we can examine only a finite portion of it. Thus, our programs will never know that the entire infinite stream is not there.

Using `integers` we can define other infinite streams, such as the stream of integers that are not divisible by 7::tp-ref:{href="!sicp-index-7d900deaee1c0aea" silent id="index-occ-2080"}

```scheme
(define (divisible? x y) (= (remainder x y) 0))
```

```scheme
(define no-sevens
  (stream-filter (lambda (x) (not (divisible? x 7)))
                 integers))
```

Then we can find integers not divisible by 7 simply by accessing elements of this stream:

::: tp-scheme {mode="simple" id="example-086" title="Example 86" filename="example-086.scm" src="examples/example-086.scm" query="(stream-ref no-sevens 100)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
117
```

</details>

In analogy with `integers`, we can define the infinite stream of Fibonacci numbers::tp-ref:{href="!sicp-index-742385f347163007" silent id="index-occ-2081"}

```scheme
(define (fibgen a b)
  (cons-stream a (fibgen b (+ a b))))

(define fibs (fibgen 0 1))
```

`Fibs` is a pair whose `car` is 0 and whose `cdr` is a promise to evaluate `(fibgen 1 1)`. When we evaluate this delayed `(fibgen 1 1)`, it will produce a pair whose `car` is 1 and whose `cdr` is a promise to evaluate `(fibgen 1 2)`, and so on.

For a look at a more exciting infinite stream, we can generalize the `no-sevens` example to construct the infinite stream of prime numbers, using a *sieving* method.:tp-ref:{href="^3-61"} We start with the integers beginning with 2, which is the first prime. To get the rest of the primes, we start by filtering the multiples of 2 from the rest of the integers. This leaves a stream beginning with 3, which is the next prime. Now we filter the multiples of 3 from the rest of this stream. This leaves a stream beginning with 5, which is the next prime, and so on. In other words, we construct the primes by a sieving process, described as follows: To sieve a stream S, form a stream whose first element is the first element of S and the rest of which is obtained by filtering all multiples of the first element of S out of the rest of S and sieving the result. This process is readily described in terms of stream operations::tp-ref:{href="!sicp-index-4ef0f4aa44630e66" silent id="index-occ-2086"}:tp-ref:{href="!sicp-index-9707dff04ee9f4b5" silent id="index-occ-2087"}

```scheme
(define (sieve stream)
  (cons-stream
   (stream-car stream)
   (sieve (stream-filter
           (lambda (x)
             (not (divisible? x (stream-car stream))))
           (stream-cdr stream)))))

(define primes (sieve (integers-starting-from 2)))
```

Now to find a particular prime we need only ask for it:

::: tp-scheme {mode="simple" id="example-087" title="Example 87" filename="example-087.scm" src="examples/example-087.scm" query="(stream-ref primes 50)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
233
```

</details>

It is interesting to contemplate the signal-processing system set up by `sieve`, shown in the:tp-ref:{href="!sicp-index-817ab14a88ae2485" silent id="index-occ-2088"} "Henderson diagram" in figure 3.31.:tp-ref:{href="^3-62"} The input stream feeds into an "un`cons`er" that separates the first element of the stream from the rest of the stream. The first element is used to construct a divisibility filter, through which the rest is passed, and the output of the filter is fed to another sieve box. Then the original first element is `cons`ed onto the output of the internal sieve to form the output stream. Thus, not only is the stream infinite, but the signal processor is also infinite, because the sieve contains a sieve within it.



:::::::: figure {id="sicp-figure-3-31" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-35.svg)

::::::: figcaption
The prime sieve viewed as a signal-processing system. Each solid line represents a stream of values being transmitted. The dashed line from the `car` to the `cons` and the `filter` indicates that this is a single value rather than a stream.
:::::::
::::::::



#### Defining streams implicitly:tp-ref:{href="!sicp-index-6da6a3f0efbf2539" silent id="index-occ-2090" data-index-range="start"} {.unnumbered}

The `integers` and `fibs` streams above were defined by specifying "generating"procedures that explicitly compute the stream elements one by one. An alternative way to specify streams is to take advantage of delayed evaluation to define streams implicitly. For example, the following expression defines the stream `ones` to be an infinite stream of ones::tp-ref:{href="!sicp-index-94a74b76f3d9c9cd" silent id="index-occ-2091"}

```scheme
(define ones (cons-stream 1 ones))
```

This works much like the declaration of a recursive procedure:`ones` is a pair whose `car` is 1 and whose `cdr` is a promise to evaluate `ones`. Evaluating the `cdr` gives us again a 1 and a promise to evaluate `ones`, and so on.

We can do more interesting things by manipulating streams with operations such as `add-streams`, which produces the elementwise sum of two given streams::tp-ref:{href="^3-63"}:tp-ref:{href="!sicp-index-65d0091e92ddd3ff" silent id="index-occ-2092"}

```scheme
(define (add-streams s1 s2)
  (stream-map + s1 s2))
```

Now we can define the integers as follows::tp-ref:{href="!sicp-index-b482b0a1fe151843" silent id="index-occ-2093"}

```scheme
(define integers (cons-stream 1 (add-streams ones integers)))
```

This defines `integers` to be a stream whose first element is 1 and the rest of which is the sum of `ones` and `integers`. Thus, the second element of `integers` is 1 plus the first element of `integers`, or 2; the third element of `integers` is 1 plus the second element of `integers`, or 3; and so on. This definition works because, at any point, enough of the `integers` stream has been generated so that we can feed it back into the definition to produce the next integer.

We can define the Fibonacci numbers in the same style::tp-ref:{href="!sicp-index-4dc602991800bed4" silent id="index-occ-2094"}

```scheme
(define fibs
  (cons-stream 0
               (cons-stream 1
                            (add-streams (stream-cdr fibs)
                                         fibs))))
```

This definition says that `fibs` is a stream beginning with 0 and 1, such that the rest of the stream can be generated by adding `fibs` to itself shifted by one place:



```latexmath
\begin{array}{ccccccccccccl}
& & 1 & 1 & 2 & 3 & 5 & 8 & 13 & 21 & \ldots & = & \texttt{(stream-cdr fibs)} \\
& & 0 & 1 & 1 & 2 & 3 & 5 & 8 & 13 & \ldots & = & \texttt{fibs} \\ \hline
0 & 1 & 1 & 2 & 3 & 5 & 8 & 13 & 21 & 34 & \ldots & = & \texttt{fibs}
\end{array}
```



`Scale-stream` is another useful procedure in formulating such stream definitions. This multiplies each item in a stream by a given constant::tp-ref:{href="!sicp-index-06362339ede9d679" silent id="index-occ-2095"}

```scheme
(define (scale-stream stream factor)
  (stream-map (lambda (x) (* x factor)) stream))
```

For example,

```scheme
(define double (cons-stream 1 (scale-stream double 2)))
```

produces the stream of powers of 2: :latexmath:`1, 2, 4, 8, 16, 32,`….

An alternate definition of the stream of primes can be given by starting with the integers and filtering them by testing for primality. We will need the first prime, 2, to get started::tp-ref:{href="!sicp-index-22a518cf257857f7" silent id="index-occ-2096"}

```scheme
(define primes
  (cons-stream
   2
   (stream-filter prime? (integers-starting-from 3))))
```

This definition is not so straightforward as it appears, because we will test whether a number :latexmath:`n` is prime by checking whether :latexmath:`n` is divisible by a prime (not by just any integer) less than or equal to :latexmath:`\sqrt{n}`::tp-ref:{href="!sicp-index-baef13434c1bd395" silent id="index-occ-2097"}

```scheme
(define (prime? n)
  (define (iter ps)
    (cond ((> (square (stream-car ps)) n) true)
          ((divisible? n (stream-car ps)) false)
          (else (iter (stream-cdr ps)))))
  (iter primes))
```

This is a recursive definition, since `primes` is defined in terms of the `prime?` predicate, which itself uses the `primes` stream. The reason this procedure works is that, at any point, enough of the `primes` stream has been generated to test the primality of the numbers we need to check next. That is, for every :latexmath:`n` we test for primality, either :latexmath:`n` is not prime (in which case there is a prime already generated that divides it) or :latexmath:`n` is prime (in which case there is a prime already generated—i.e., a prime less than :latexmath:`n`—that is greater than :latexmath:`\sqrt{n}`).:tp-ref:{href="^3-64"}:tp-ref:{href="!sicp-index-6da6a3f0efbf2539" silent id="index-occ-2103" data-index-range="end"}


:strong:` `{id="sicp-exercise-3-53" data-sicp-exercise data-numbering="exercise"} Without running the program, describe the elements of the stream defined by

```scheme
(define s (cons-stream 1 (add-streams s s)))
```


::: tp-scheme-interpreter-question {id="sicp-exercise-3-54" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-54.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-55" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-55.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-56" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-56.md"}
:::




:strong:` `{id="sicp-exercise-3-57" data-sicp-exercise data-numbering="exercise"} How many additions are performed when we compute the :latexmath:`n`th Fibonacci number using the definition of `fibs` based on the `add-streams` procedure? Show that the number of additions would be exponentially greater if we had implemented `(delay exp)` simply as `(lambda () exp)`, without using the optimization provided by the `memo-proc` procedure described in section 3.5.1.:tp-ref:{href="^3-65"}



:strong:` `{id="sicp-exercise-3-58" data-sicp-exercise data-numbering="exercise"} Give an interpretation of the stream computed by the following procedure:

```scheme
(define (expand num den radix)
  (cons-stream
   (quotient (* num radix) den)
   (expand (remainder (* num radix) den) den radix)))
```

(`Quotient`:tp-ref:{href="!sicp-index-21fe63415ee4d41d" silent id="index-occ-2114"}:tp-ref:{href="!sicp-index-c9de383a1b6452c9" silent id="index-occ-2115"} is a primitive that returns the integer quotient of two integers.) What are the successive elements produced by `(expand 1 7 10)`? What is produced by `(expand 3 8 10)`?


::: tp-scheme-interpreter-question {id="sicp-exercise-3-59" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-59.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-60" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-60.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-61" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-61.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-62" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-62.md"}
:::

:tp-ref:{href="!sicp-index-e0b128f46f6149c3" silent id="index-occ-2132" data-index-range="end"}

::::: tp-note {ref="3-61" number="61" id="note-3-61"}
This method is reminiscent of the ancient:tp-ref:{href="!sicp-index-cc0e2b6baf00da57" silent id="index-occ-2082"}:tp-ref:{href="!sicp-index-9cf0064c41154ed9" silent id="index-occ-2083"} *sieve of Eratosthenes*, named for:tp-ref:{href="!sicp-index-91f2ef87a147e920" silent id="index-occ-2084"}  Eratosthenes, a third-century BCE Alexandrian Greek mathematician. His sieve finds the primes by repeatedly crossing off the multiples of each prime in turn; although ancient, it has formed the basis for special-purpose hardware "sieves" that, until the 1970s, were the most powerful tools in existence for locating large primes. Since then, however, these methods have been superseded by outgrowths of the:tp-ref:{href="!sicp-index-aaf2e7fc23fb6e54" silent id="index-occ-2085"}  probabilistic techniques discussed in section 1.2.6. But the stream-based method given here is not actually Eratosthenes's sieve: as Melissa E. O'Neill shows in :tp-ref:{href="@ONE09" label="O'Neill 2009"}, it tests each candidate for divisibility by the primes found so far—a form of *trial division*—rather than crossing off multiples, and is substantially less efficient than the sieve of Eratosthenes.
:::::

::::: tp-note {ref="3-62" number="62" id="note-3-62"}
We have named these figures after:tp-ref:{href="!sicp-index-60a59e7df07e892f" silent id="index-occ-2089"}  Peter Henderson, who was the first person to show us diagrams of this sort as a way of thinking about stream processing.
:::::

::::: tp-note {ref="3-63" number="63" id="note-3-63"}
This uses the generalized version of `stream-map` from exercise 3.50.
:::::

::::: tp-note {ref="3-64" number="64" id="note-3-64"}
This last point is very subtle and relies on the fact that :latexmath:`p_{n+1} \leq p_{n}^2`. (Here, :latexmath:`p_{k}` denotes the :latexmath:`k`th prime.) Estimates such as these are very difficult to establish. The ancient proof by:tp-ref:{href="!sicp-index-3927169380a86243" silent id="index-occ-2098"}  Euclid that there are an infinite number of primes shows that :latexmath:`p_{n+1}\leq p_{1} p_{2}\,\cdots\,\, p_{n} +1`, and no substantially better result was proved until 1851, when the Russian mathematician:tp-ref:{href="!sicp-index-61173498c631e336" silent id="index-occ-2099"}  P. L. Chebyshev established that :latexmath:`p_{n+1}\leq 2p_{n}` for all :latexmath:`n`. This result, originally conjectured in 1845, is known as:tp-ref:{href="!sicp-index-25f5049e6427ab3e" silent id="index-occ-2100"} *Bertrand's hypothesis*. A proof can be found in section 22.3 of:tp-ref:{href="!sicp-index-26249e80dd052e51" silent id="index-occ-2101"}:tp-ref:{href="!sicp-index-835caad1e7b5912c" silent id="index-occ-2102"} :tp-ref:{href="@HAR60" label="Hardy and Wright 1960"}.
:::::

::::: tp-note {ref="3-65" number="65" id="note-3-65"}
This exercise shows how call-by-need is closely related to:tp-ref:{href="!sicp-index-75fc870ca2594fd5" silent id="index-occ-2111"}:tp-ref:{href="!sicp-index-0e3c7dd17e56e2f2" silent id="index-occ-2112"}:tp-ref:{href="!sicp-index-3bdd743eaa5dac59" silent id="index-occ-2113"}  ordinary memoization as described in exercise 3.27. In that exercise, we used assignment to explicitly construct a local table. Our call-by-need stream optimization effectively constructs such a table automatically, storing values in the previously forced parts of the stream.
:::::

### Exploiting the Stream Paradigm {#3.5.3-exploiting-the-stream-paradigm}

Streams with delayed evaluation can be a powerful modeling tool, providing many of the benefits of local state and assignment. Moreover, they avoid some of the theoretical tangles that accompany the introduction of assignment into a programming language.

The stream approach can be illuminating because it allows us to build systems with different:tp-ref:{href="!sicp-index-a377cd6f0c4f1383" silent id="index-occ-2133"} module boundaries than systems organized around assignment to state variables. For example, we can think of an entire time series (or signal) as a focus of interest, rather than the values of the state variables at individual moments. This makes it convenient to combine and compare components of state from different moments.

#### Formulating iterations as stream processes:tp-ref:{href="!sicp-index-9fa2405e8cb4e36d" silent id="index-occ-2134" data-index-range="start"} {.unnumbered}

In section 1.2.1, we introduced iterative processes, which proceed by updating state variables. We know now that we can represent state as a "timeless" stream of values rather than as a set of variables to be updated. Let's adopt this perspective in revisiting the square-root procedure from section 1.1.7. Recall that the idea is to generate a sequence of better and better guesses for the square root of :latexmath:`x` by applying over and over again the procedure that improves guesses:

```scheme
(define (sqrt-improve guess x)
  (average guess (/ x guess)))
```

In our original:tp-ref:{href="!sicp-index-f96888bc06c387db" silent id="index-occ-2135"} `sqrt`procedure, we made these guesses be the successive values of a state variable. Instead we can generate the infinite stream of guesses, starting with an initial guess of 1::tp-ref:{href="^3-66"}:tp-ref:{href="!sicp-index-36c61aa7ca69a92e" silent id="index-occ-2136"}

```scheme
(define (sqrt-stream x)
  (define guesses
    (cons-stream 1.0
                 (stream-map (lambda (guess)
                               (sqrt-improve guess x))
                             guesses)))
  guesses)
```

::: tp-scheme {mode="simple" id="example-088" title="Example 88" filename="example-088.scm" src="examples/example-088.scm" query="(show-prefix (sqrt-stream 2) 5)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
1.
1.5
1.4166666666666665
1.4142156862745097
1.4142135623746899
...
```

</details>

We can generate more and more terms of the stream to get better and better guesses. If we like, we can write a procedure that keeps generating terms until the answer is good enough. (See exercise 3.64.)

Another iteration that we can treat in the same way is to generate an approximation to:tp-ref:{href="!sicp-index-6add58ce402d8aa9" silent id="index-occ-2137"}:tp-ref:{href="!sicp-index-706a3563cc298da9" silent id="index-occ-2138"}:tp-ref:{href="!sicp-index-6273bdd89de33e65" silent id="index-occ-2139" data-index-range="start"}:tp-ref:{href="!sicp-index-f13d89ee2e17c929" silent id="index-occ-2140"}:tp-ref:{href="!sicp-index-d01e868d8987ec4c" silent id="index-occ-2141"}:tp-ref:{href="!sicp-index-70403f4ea7272325" silent id="index-occ-2142"} :latexmath:`\pi`, based upon the alternating series that we saw in section 1.3.1:



```latexmath
\begin{array}{lll}
\dfrac {\pi}{4} &=& 1-\dfrac{1}{3}+\dfrac{1}{5}-\dfrac{1}{7}+\cdots
\end{array}
```



We first generate the stream of summands of the series (the reciprocals of the odd integers, with alternating signs). Then we take the stream of sums of more and more terms (using the `partial-sums` procedure of exercise 3.55) and scale the result by 4::tp-ref:{href="!sicp-index-df8e3a573c0fd670" silent id="index-occ-2143"}

```scheme
(define (pi-summands n)
  (cons-stream (/ 1.0 n)
               (stream-map - (pi-summands (+ n 2)))))

(define pi-stream
  (scale-stream (partial-sums (pi-summands 1)) 4))
```

::: tp-scheme {mode="simple" id="example-089" title="Example 89" filename="example-089.scm" src="examples/example-089.scm" query="(show-prefix pi-stream 8)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
4.
2.666666666666667
3.466666666666667
2.8952380952380956
3.3396825396825403
2.9760461760461765
3.2837384837384844
3.017071817071818
...
```

</details>

This gives us a stream of better and better approximations to :latexmath:`\pi`, although the approximations converge rather slowly. Eight terms of the sequence bound the value of :latexmath:`\pi` between 3.284 and 3.017.

So far, our use of the stream of states approach is not much different from updating state variables. But streams give us an opportunity to do some interesting tricks. For example, we can transform a stream with a:tp-ref:{href="!sicp-index-e56ab36143b194de" silent id="index-occ-2144"}:tp-ref:{href="!sicp-index-9d8bf0d18300c371" silent id="index-occ-2145"} *sequence accelerator* that converts a sequence of approximations to a new sequence that converges to the same value as the original, only faster.

One such accelerator, due to the eighteenth-century Swiss mathematician:tp-ref:{href="!sicp-index-da621f43fd14b508" silent id="index-occ-2146"} Leonhard Euler, works well with sequences that are partial sums of alternating series (series of terms with alternating signs). In Euler's technique, if :latexmath:`S_n` is the :latexmath:`n`th term of the original sum sequence, then the accelerated sequence has terms



```latexmath
\begin{array}{l}
S_{n+1} - \dfrac{(S_{n+1}-S_n)^2}{S_{n-1}-2S_n+S_{n+1}}
\end{array}
```



Thus, if the original sequence is represented as a stream of values, the transformed sequence is given by:tp-ref:{href="!sicp-index-eb69a4206b15d9ad" silent id="index-occ-2147"}

(define (euler-transform s) (let ((s0 (stream-ref s 0)) ; :latexmath:`S_{n-1}` (s1 (stream-ref s 1)) ; :latexmath:`S_{n}` (s2 (stream-ref s 2))) ; :latexmath:`S_{n+1}` (cons-stream (- s2 (/ (square (- s2 s1)) (+ s0 (* -2 s1) s2))) (euler-transform (stream-cdr s)))))

We can demonstrate Euler acceleration with our sequence of approximations to :latexmath:`\pi`:

::: tp-scheme {mode="simple" id="example-090" title="Example 90" filename="example-090.scm" src="examples/example-090.scm" query="(show-prefix (euler-transform pi-stream) 8)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
3.166666666666667
3.1333333333333337
3.1452380952380956
3.13968253968254
3.1427128427128435
3.1408813408813416
3.142071817071818
3.1412548236077655
...
```

</details>

Even better, we can accelerate the accelerated sequence, and recursively accelerate that, and so on. Namely, we create a stream of streams (a structure we'll call a:tp-ref:{href="!sicp-index-b69df219d1bfa90d" silent id="index-occ-2148"} *tableau*) in which each stream is the transform of the preceding one::tp-ref:{href="!sicp-index-1bd6fcc1199072c3" silent id="index-occ-2149"}

```scheme
(define (make-tableau transform s)
  (cons-stream s
               (make-tableau transform
                             (transform s))))
```

The tableau has the form



```latexmath
\begin{array}{llllll}
s_{00} & s_{01} & s_{02} & s_{03} & s_{04} & \ldots\\
& s_{10} & s_{11} & s_{12} & s_{13} & \ldots\\
& & s_{20} & s_{21} & s_{22} & \ldots\\
& & & & \ldots &
\end{array}
```



Finally, we form a sequence by taking the first term in each row of the tableau::tp-ref:{href="!sicp-index-1250947320685f15" silent id="index-occ-2150"}

```scheme
(define (accelerated-sequence transform s)
  (stream-map stream-car
              (make-tableau transform s)))
```

We can demonstrate this kind of "super-acceleration" of the :latexmath:`\pi` sequence:

::: tp-scheme {mode="simple" id="example-091" title="Example 91" filename="example-091.scm" src="examples/example-091.scm" query="(show-prefix (accelerated-sequence euler-transform pi-stream) 8)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
4.
3.166666666666667
3.142105263157895
3.141599357319005
3.1415927140337785
3.1415926539752927
3.1415926535911765
3.141592653589778
...
```

</details>

The result is impressive. Taking eight terms of the sequence yields the correct value of :latexmath:`\pi` to 14 decimal places. If we had used only the original :latexmath:`\pi` sequence, we would need to compute on the order of :latexmath:`10^{13}` terms (i.e., expanding the series far enough so that the individual terms are less then :latexmath:`10^{-13}`) to get that much accuracy!:tp-ref:{href="!sicp-index-6273bdd89de33e65" silent id="index-occ-2151" data-index-range="end"}

We could have implemented these acceleration techniques without using streams. But the stream formulation is particularly elegant and convenient because the entire sequence of states is available to us as a data structure that can be manipulated with a uniform set of operations.


:strong:` `{id="sicp-exercise-3-63" data-sicp-exercise data-numbering="exercise"} Louis Reasoner asks why the `sqrt-stream` procedure was not written in the following more straightforward way, without the local variable `guesses`:

```scheme
(define (sqrt-stream x)
  (cons-stream 1.0
               (stream-map (lambda (guess)
                             (sqrt-improve guess x))
                           (sqrt-stream x))))
```

Alyssa P. Hacker replies that this version of the procedure is considerably less efficient because it performs redundant computation. Explain Alyssa's answer. Would the two versions still differ in efficiency if our implementation of `delay` used only `(lambda () exp)` without using the optimization provided by `memo-proc` (section 3.5.1)?


::: tp-scheme-interpreter-question {id="sicp-exercise-3-64" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-64.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-65" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-65.md"}
:::

:tp-ref:{href="!sicp-index-9fa2405e8cb4e36d" silent id="index-occ-2155" data-index-range="end"}

#### Infinite streams of pairs:tp-ref:{href="!sicp-index-a9d383c6cb3520cd" silent id="index-occ-2156" data-index-range="start"}:tp-ref:{href="!sicp-index-45a32dc1373026cc" silent id="index-occ-2157" data-index-range="start"}:tp-ref:{href="!sicp-index-21a51c4202a9f470" silent id="index-occ-2158" data-index-range="start"} {.unnumbered}

In section 2.2.3, we saw how the sequence paradigm handles traditional nested loops as processes defined on sequences of pairs. If we generalize this technique to infinite streams, then we can write programs that are not easily represented as loops, because the "looping" must range over an infinite set.

For example, suppose we want to generalize the:tp-ref:{href="!sicp-index-002b8644f512bb20" silent id="index-occ-2159"} `prime-sum-pairs` procedure of section 2.2.3 to produce the stream of pairs of *all* integers :latexmath:`(i,j)` with :latexmath:`i \leq j` such that :latexmath:`i+j` is prime. If `int-pairs` is the sequence of all pairs of integers :latexmath:`(i,j)` with :latexmath:`i \leq j`, then our required stream is simply:tp-ref:{href="^3-67"}

```scheme
(stream-filter (lambda (pair)
                 (prime? (+ (car pair) (cadr pair))))
               int-pairs)
```

Our problem, then, is to produce the stream `int-pairs`. More generally, suppose we have two streams :latexmath:`S = (S_i)` and :latexmath:`T = (T_j)`, and imagine the infinite rectangular array



```latexmath
\begin{array}{cccc}
(S_0,T_0) & (S_0,T_1) & (S_0, T_2) & \ldots\\
(S_1,T_0) & (S_1,T_1) & (S_1, T_2) & \ldots\\
(S_2,T_0) & (S_2,T_1) & (S_2, T_2) & \ldots\\
\ldots
\end{array}
```



We wish to generate a stream that contains all the pairs in the array that lie on or above the diagonal, i.e., the pairs



```latexmath
\begin{array}{cccc}
(S_0,T_0) & (S_0,T_1) & (S_0, T_2) & \ldots\\
& (S_1,T_1) & (S_1, T_2) & \ldots\\
& & (S_2, T_2) & \ldots\\
& & & \ldots
\end{array}
```



(If we take both :latexmath:`S` and :latexmath:`T` to be the stream of integers, then this will be our desired stream `int-pairs`.)

Call the general stream of pairs `(pairs S T)`, and consider it to be composed of three parts: the pair :latexmath:`(S_0,T_0)`, the rest of the pairs in the first row, and the remaining pairs::tp-ref:{href="^3-68"}



```latexmath
\begin{array}{c|ccc}
(S_0,T_0) & (S_0,T_1) & (S_0, T_2) & \ldots\\
\hline{} %--------------------------------------------------- \\
& (S_1,T_1) & (S_1, T_2) & \ldots\\
& & (S_2, T_2) & \ldots\\
& & & \ldots
\end{array}
```



Observe that the third piece in this decomposition (pairs that are not in the first row) is (recursively) the pairs formed from `(stream-cdr S)` and `(stream-cdr T)`. Also note that the second piece (the rest of the first row) is

```scheme
(stream-map (lambda (x) (list (stream-car s) x))
            (stream-cdr t))
```

Thus we can form our stream of pairs as follows:

(define (pairs s t) (cons-stream (list (stream-car s) (stream-car t)) (:latexmath:`\langle combine-in-some-way \rangle` (stream-map (lambda (x) (list (stream-car s) x)) (stream-cdr t)) (pairs (stream-cdr s) (stream-cdr t)))))

In order to complete the procedure, we must choose some way to:tp-ref:{href="!sicp-index-52d4bc0a77128a44" silent id="index-occ-2160"} combine the two inner streams. One idea is to use the stream analog of the `append`procedure from section 2.2.1::tp-ref:{href="!sicp-index-a5806614ce0409ae" silent id="index-occ-2161"}

```scheme
(define (stream-append s1 s2)
  (if (stream-null? s1)
      s2
      (cons-stream (stream-car s1)
                   (stream-append (stream-cdr s1) s2))))
```

This is unsuitable for infinite streams, however, because it takes all the elements from the first stream before incorporating the second stream. In particular, if we try to generate all pairs of positive integers using

```scheme
(pairs integers integers)
```

our stream of results will first try to run through all pairs with the first integer equal to 1, and hence will never produce pairs with any other value of the first integer.

To handle infinite streams, we need to devise an order of combination that ensures that every element will eventually be reached if we let our program run long enough. An elegant way to accomplish this is with the following `interleave`procedure::tp-ref:{href="^3-69"}:tp-ref:{href="!sicp-index-e3f9007c581e605e" silent id="index-occ-2164"}

```scheme
(define (interleave s1 s2)
  (if (stream-null? s1)
      s2
      (cons-stream (stream-car s1)
                   (interleave s2 (stream-cdr s1)))))
```

Since `interleave` takes elements alternately from the two streams, every element of the second stream will eventually find its way into the interleaved stream, even if the first stream is infinite.

We can thus generate the required stream of pairs as:tp-ref:{href="!sicp-index-47c34b0185b5bd3c" silent id="index-occ-2165"}

```scheme
(define (pairs s t)
  (cons-stream
   (list (stream-car s) (stream-car t))
   (interleave
    (stream-map (lambda (x) (list (stream-car s) x))
                (stream-cdr t))
    (pairs (stream-cdr s) (stream-cdr t)))))
```


:strong:` `{id="sicp-exercise-3-66" data-sicp-exercise data-numbering="exercise"} Examine the stream `(pairs integers integers)`. Can you make any general comments about the order in which the pairs are placed into the stream? For example, approximately how many pairs precede the pair (1,100)? the pair (99,100)? the pair (100,100)? (If you can make precise mathematical statements here, all the better. But feel free to give more qualitative answers if you find yourself getting bogged down.)


::: tp-scheme-interpreter-question {id="sicp-exercise-3-67" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-67.md"}
:::




:strong:` `{id="sicp-exercise-3-68" data-sicp-exercise data-numbering="exercise"} Louis Reasoner thinks that building a stream of pairs from three parts is unnecessarily complicated. Instead of separating the pair :latexmath:`(S_0,T_0)` from the rest of the pairs in the first row, he proposes to work with the whole first row, as follows:

```scheme
(define (pairs s t)
  (interleave
   (stream-map (lambda (x) (list (stream-car s) x))
               t)
   (pairs (stream-cdr s) (stream-cdr t))))
```

Does this work? Consider what happens if we evaluate `(pairs integers integers)` using Louis's definition of `pairs`.


::: tp-scheme-interpreter-question {id="sicp-exercise-3-69" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-69.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-70" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-70.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-71" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-71.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-72" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-72.md"}
:::

:tp-ref:{href="!sicp-index-a9d383c6cb3520cd" silent id="index-occ-2173" data-index-range="end"}:tp-ref:{href="!sicp-index-45a32dc1373026cc" silent id="index-occ-2174" data-index-range="end"}:tp-ref:{href="!sicp-index-21a51c4202a9f470" silent id="index-occ-2175" data-index-range="end"}

#### Streams as signals:tp-ref:{href="!sicp-index-39434ff5dd69cf28" silent id="index-occ-2176" data-index-range="start"}:tp-ref:{href="!sicp-index-23dcde2d4efee0dd" silent id="index-occ-2177" data-index-range="start"} {.unnumbered}

We began our discussion of streams by describing them as computational analogs of the "signals" in signal-processing systems. In fact, we can use streams to model signal-processing systems in a very direct way, representing the values of a signal at successive time intervals as consecutive elements of a stream. For instance, we can implement an:tp-ref:{href="!sicp-index-f5b714b0250c0e87" silent id="index-occ-2178"} *integrator* or *summer* that, for an input stream :latexmath:`x=(x_{i})`, an initial value :latexmath:`C`, and a small increment :latexmath:`dt`, accumulates the sum



```latexmath
\begin{array}{lll}
S_i &=& C +\sum_{j=1}^{i} x_{j} \, dt
\end{array}
```



and returns the stream of values :latexmath:`S=(S_{i})`. The following `integral`procedure is reminiscent of the "implicit style" definition of the stream of integers (section 3.5.2)::tp-ref:{href="!sicp-index-ea71fa937bfe17b9" silent id="index-occ-2179"}

```scheme
(define (integral integrand initial-value dt)
  (define int
          (cons-stream initial-value
                       (add-streams (scale-stream integrand dt)
                                    int)))
  int)
```



:::::::: figure {id="sicp-figure-3-32" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-49.svg)

::::::: figcaption
The `integral` procedure viewed as a signal-processing system.
:::::::
::::::::



Figure 3.32 is a picture of a signal-processing system that corresponds to the `integral`procedure. The input stream is scaled by :latexmath:`dt` and passed through an adder, whose output is passed back through the same adder. The self-reference in the definition of `int` is reflected in the figure by the feedback loop that connects the output of the adder to one of the inputs.

::: tp-scheme-interpreter-question {id="sicp-exercise-3-73" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-73.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-74" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-74.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-75" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-75.md"}
:::





:::::::: figure {id="sicp-figure-3-33" data-sicp-figure data-numbering="figure"}
:tp-ref:{href="!sicp-index-290f98e444e3fea7" silent id="index-occ-2189"}

![](docs/img_original/ch3-Z-G-51.svg)

::::::: figcaption
An RC circuit and the associated signal-flow diagram.
:::::::
::::::::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-76" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-76.md"}
:::

:tp-ref:{href="!sicp-index-39434ff5dd69cf28" silent id="index-occ-2194" data-index-range="end"}:tp-ref:{href="!sicp-index-23dcde2d4efee0dd" silent id="index-occ-2195" data-index-range="end"}

::::: tp-note {ref="3-66" number="66" id="note-3-66"}
We can't use `let` to bind the local variable `guesses` because the value of `guesses` depends on `guesses` itself. Exercise 3.63 addresses why we want a local name here.
:::::

::::: tp-note {ref="3-67" number="67" id="note-3-67"}
As in section 2.2.3, we represent a pair of integers as a list rather than a Lisp pair.
:::::

::::: tp-note {ref="3-68" number="68" id="note-3-68"}
See exercise 3.68 for some insight into why we chose this decomposition.
:::::

::::: tp-note {ref="3-69" number="69" id="note-3-69"}
The precise statement of the required property on the order of combination is as follows: There should be a function :latexmath:`f` of two arguments such that the pair corresponding to element :latexmath:`i` of the first stream and element :latexmath:`j` of the second stream will appear as element number :latexmath:`f(i,j)` of the output stream. The trick of using `interleave` to accomplish this was shown to us by:tp-ref:{href="!sicp-index-f54aa51ac06defca" silent id="index-occ-2162"}  David Turner, who employed it in the language:tp-ref:{href="!sicp-index-c6fe42754e81c164" silent id="index-occ-2163"}  KRC (:tp-ref:{href="@TUR81" label="Turner 1981"}).
:::::

::::: tp-note {ref="3-70" number="70" id="note-3-70"}
We will require that the weighting function be such that the weight of a pair increases as we move out along a row or down along a column of the array of pairs.
:::::

::::: tp-note {ref="3-71" number="71" id="note-3-71"}
To quote from G. H. Hardy's obituary of:tp-ref:{href="!sicp-index-26249e80dd052e51" silent id="index-occ-2170"}:tp-ref:{href="!sicp-index-c91ea7e7a21f87cd" silent id="index-occ-2171"}  Ramanujan (:tp-ref:{href="@HAR21" label="Hardy 1921"}): "It was Mr. Littlewood (I believe) who remarked that "every positive integer was one of his friends." I remember once going to see him when he was lying ill at Putney. I had ridden in taxi-cab No. 1729, and remarked that the number seemed to me a rather dull one, and that I hoped it was not an unfavorable omen. "No," he replied, "it is a very interesting number; it is the smallest number expressible as the sum of two cubes in two different ways."" The trick of using weighted pairs to generate the Ramanujan numbers was shown to us by:tp-ref:{href="!sicp-index-950191c7f9e61550" silent id="index-occ-2172"}  Charles Leiserson.
:::::

### Streams and Delayed Evaluation:tp-ref:{href="!sicp-index-75e8b380b48e7551" silent id="index-occ-2196" data-index-range="start"}:tp-ref:{href="!sicp-index-ceaf342f339c0062" silent id="index-occ-2197" data-index-range="start"} {#3.5.4-streams-and-delayed-evaluation}

The `integral`procedure at the end of the preceding section shows how we can use streams to model signal-processing systems that contain:tp-ref:{href="!sicp-index-8480fa2bb9c2657b" silent id="index-occ-2198"} feedback loops. The feedback loop for the adder shown in figure ?? is modeled by the fact that:tp-ref:{href="!sicp-index-850218e2ca2171e4" silent id="index-occ-2199"} `integral`'s internal stream `int` is defined in terms of itself:

```scheme
(define int
  (cons-stream initial-value
               (add-streams (scale-stream integrand dt)
  int)))
```

The interpreter's ability to deal with such an implicit definition depends on the `delay` that is incorporated into `cons-stream`. Without this `delay`, the interpreter could not construct `int` before evaluating both arguments to `cons-stream`, which would require that `int` already be defined. In general, `delay` is crucial for using streams to model signal-processing systems that contain loops. Without `delay`, our models would have to be formulated so that the inputs to any signal-processing component would be fully evaluated before the output could be produced. This would outlaw loops.

Unfortunately, stream models of systems with loops may require uses of `delay` beyond the "hidden"`delay` supplied by `cons-stream`. For instance, figure 3.34 shows a signal-processing system for solving the:tp-ref:{href="!sicp-index-65ba1b0c430d0c5f" silent id="index-occ-2200"} differential equation :latexmath:`dy/dt=f(y)` where :latexmath:`f` is a given function. The figure shows a mapping component, which applies :latexmath:`f` to its input signal, linked in a feedback loop to an integrator in a manner very similar to that of the analog computer circuits that are actually used to solve such equations.



:::::::: figure {id="sicp-figure-3-34" data-sicp-figure data-numbering="figure"}
:tp-ref:{href="!sicp-index-4b6e0d0b71382a15" silent id="index-occ-2201"}

![](docs/img_original/ch3-Z-G-52.svg)

::::::: figcaption
An "analog computer circuit" that solves the equation :latexmath:`dy/dt = f(y)`.
:::::::
::::::::



Assuming we are given an initial value :latexmath:`y_0` for :latexmath:`y`, we could try to model this system using the procedure:tp-ref:{href="!sicp-index-6b83d63000a250df" silent id="index-occ-2202"}

```scheme
(define (solve f y0 dt)
  (define y (integral dy y0 dt))
  (define dy (stream-map f y))
  y)
```

This procedure does not work, because in the first line of `solve` the call to `integral` requires that the input `dy` be defined, which does not happen until the second line of `solve`.

On the other hand, the intent of our definition does make sense, because we can, in principle, begin to generate the `y` stream without knowing `dy`. Indeed, `integral` and many other stream operations have properties similar to those of `cons-stream`, in that we can generate part of the answer given only partial information about the arguments. For `integral`, the first element of the output stream is the specified `initial_value`. Thus, we can generate the first element of the output stream without evaluating the integrand `dy`. Once we know the first element of `y`, the `stream-map` in the second line of `solve` can begin working to generate the first element of `dy`, which will produce the next element of `y`, and so on.

To take advantage of this idea, we will redefine `integral` to expect the integrand stream to be a:tp-ref:{href="!sicp-index-d79c9c539785806d" silent id="index-occ-2203"}:tp-ref:{href="!sicp-index-7c8a3fe186bdfac8" silent id="index-occ-2204"}:tp-ref:{href="!sicp-index-a6a466581c28b189" silent id="index-occ-2205"} *delayed argument*. `Integral` will `force` the integrand to be evaluated only when it is required to generate more than the first element of the output stream::tp-ref:{href="!sicp-index-bdf57f74b002e350" silent id="index-occ-2206"}

```scheme
(define (integral delayed-integrand initial-value dt)
  (define int
          (cons-stream initial-value
                       (let ((integrand (force delayed-integrand)))
                         (add-streams (scale-stream integrand dt)
                                      int))))
  int)
```

Now we can implement our `solve`procedure by delaying the evaluation of `dy` in the definition of `y`::tp-ref:{href="^3-72"}:tp-ref:{href="!sicp-index-6b83d63000a250df" silent id="index-occ-2207"}

```scheme
(define (solve f y0 dt)
  (define y (integral (delay dy) y0 dt))
  (define dy (stream-map f y))
  y)
```

In general, every caller of `integral` must now `delay` the integrand argument. We can demonstrate that the `solve`procedure works by approximating:tp-ref:{href="!sicp-index-7bc78e3ec2d8d59e" silent id="index-occ-2208"} :latexmath:`e\approx 2.718` by computing the value at :latexmath:`y=1` of the solution to the differential equation :latexmath:`dy/dt=y` with initial condition :latexmath:`y(0)=1`:

::: tp-scheme {mode="simple" id="example-092" title="Example 92" filename="example-092.scm" src="examples/example-092.scm" query="(stream-ref (solve (lambda (y) y) 1 0.001) 1000)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
2.716924
```

</details>

::: tp-scheme-interpreter-question {id="sicp-exercise-3-77" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-77.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-78" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-78.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-79" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-79.md"}
:::





:::::::: figure {id="sicp-figure-3-36" data-sicp-figure data-numbering="figure" data-number="36"}
![](docs/img_original/ch3-Z-G-58.svg)

::::::: figcaption
A series RLC circuit.
:::::::
::::::::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-80" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-80.md"}
:::

:tp-ref:{href="!sicp-index-75e8b380b48e7551" silent id="index-occ-2215" data-index-range="end"}:tp-ref:{href="!sicp-index-ceaf342f339c0062" silent id="index-occ-2216" data-index-range="end"}

#### Normal-order evaluation:tp-ref:{href="!sicp-index-cdb7d9b1f0008c15" silent id="index-occ-2217" data-index-range="start"}:tp-ref:{href="!sicp-index-22116a7fa845bfbf" silent id="index-occ-2218" data-index-range="start"} {.unnumbered}

The examples in this section illustrate how the explicit use of `delay` and `force` provides great programming flexibility, but the same examples also show how this can make our programs more complex. Our new `integral`procedure, for instance, gives us the power to model systems with loops, but we must now remember that `integral` should be called with a delayed integrand, and every procedure that uses `integral` must be aware of this. In effect, we have created two classes of procedures: ordinary procedures and procedures that take delayed arguments. In general, creating separate classes of procedures forces us to create separate classes of higher-order procedures as well.:tp-ref:{href="^3-73"}

One way to avoid the need for two different classes of procedures is to make all procedures take delayed arguments. We could adopt a model of evaluation in which all arguments to procedures are automatically delayed and arguments are forced only when they are actually needed (for example, when they are required by a primitive operation). This would transform our language to use normal-order evaluation, which we first described when we introduced the substitution model for evaluation in section 1.1.5. Converting to normal-order evaluation provides a uniform and elegant way to simplify the use of delayed evaluation, and this would be a natural strategy to adopt if we were concerned only with stream processing. In section 4.2, after we have studied the evaluator, we will see how to transform our language in just this way. Unfortunately, including delays in procedure calls wreaks havoc with our ability to design programs that depend on the order of events, such as programs that use assignment, mutate data, or perform input or output. Even the single `delay` in `cons-stream` can cause great confusion, as illustrated by exercises ?? and ??. As far as anyone knows, mutability and delayed evaluation do not mix well in programming languages, and devising ways to deal with both of these at once is an active area of research.:tp-ref:{href="!sicp-index-cdb7d9b1f0008c15" silent id="index-occ-2229" data-index-range="end"}:tp-ref:{href="!sicp-index-22116a7fa845bfbf" silent id="index-occ-2230" data-index-range="end"}



:::::::: figure {id="sicp-figure-3-37" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch3-Z-G-59.svg)

::::::: figcaption
A signal-flow diagram for the solution to a series RLC circuit.
:::::::
::::::::



::::: tp-note {ref="3-72" number="72" id="note-3-72"}
This procedure is not guaranteed to work in all Scheme implementations, although for any implementation there is a simple variation that will work. The problem has to do with subtle differences in the ways that Scheme implementations handle internal definitions. (See section 4.1.6.)
:::::

::::: tp-note {ref="3-73" number="73" id="note-3-73"}
This is a small reflection, in Lisp, of the difficulties that:tp-ref:{href="!sicp-index-c9648e867314d64e" silent id="index-occ-2219"}:tp-ref:{href="!sicp-index-f8614a250cc90978" silent id="index-occ-2220"}:tp-ref:{href="!sicp-index-a52487d435944316" silent id="index-occ-2221"}:tp-ref:{href="!sicp-index-03e05abcba7afe34" silent id="index-occ-2222"}:tp-ref:{href="!sicp-index-a5ff76039c1c67af" silent id="index-occ-2223"}  conventional strongly  typed languages such as Pascal have in coping with higher-order procedures. In such languages, the programmer must specify the data types of the arguments and the result of each procedure: number, logical value, sequence, and so on. Consequently, we could not express an abstraction such as "map a given procedure`proc` over all the elements in a sequence" by a single higher-order procedure such as `stream-map`. Rather, we would need a different mapping procedure for each different combination of argument and result data types that might be specified for a `proc`. Maintaining a practical notion of "data type" in the presence of higher-order procedures raises many difficult issues. One way of dealing with this problem is illustrated by the language:tp-ref:{href="!sicp-index-bf7226e40a67cb4c" silent id="index-occ-2224"}  ML:tp-ref:{href="!sicp-index-b58c9469b5e35535" silent id="index-occ-2225"}:tp-ref:{href="!sicp-index-707a1bad73fe4ab1" silent id="index-occ-2226"}:tp-ref:{href="!sicp-index-f43655d9333ba10f" silent id="index-occ-2227"}  (:tp-ref:{href="@GOR79" label="Gordon, Milner, and Wadsworth 1979"}), whose "polymorphic data types" include templates for higher-order transformations between data types. Moreover, data types for most procedures in ML are never explicitly declared by the programmer. Instead, ML includes a:tp-ref:{href="!sicp-index-55536c6c396d919a" silent id="index-occ-2228"} *type-inferencing* mechanism that uses information in the environment to deduce the data types for newly defined procedures.
:::::

### Modularity of Functional Programs and Modularity of Objects:tp-ref:{href="!sicp-index-8d6c373b7a4c294c" silent id="index-occ-2231" data-index-range="start"}:tp-ref:{href="!sicp-index-06a3939225039b27" silent id="index-occ-2232" data-index-range="start"} {#3.5.5-modularity-of-functional-programs-and-modularity-of-objects}

As we saw in section 3.1.2, one of the major benefits of introducing assignment is that we can increase the modularity of our systems by encapsulating, or "hiding," parts of the state of a large system within local variables. Stream models can provide an equivalent modularity without the use of assignment. As an illustration, we can reimplement the:tp-ref:{href="!sicp-index-3ac669086dbdc4c2" silent id="index-occ-2233"}:tp-ref:{href="!sicp-index-3ffe461ef0376d8d" silent id="index-occ-2234"} Monte Carlo estimation of :latexmath:`\pi`, which we examined in section 3.1.2, from a stream-processing point of view.

The key modularity issue was that we wished to hide the internal state of a random-number generator from programs that used random numbers. We began with a procedure `rand-update`, whose successive values furnished our supply of random numbers, and used this to produce a random-number generator:

```scheme
(define rand
  (let ((x random-init))
    (lambda ()
      (set! x (rand-update x))
    x)))
```

In the stream formulation there is no random-number generator *per se*, just a stream of random numbers produced by successive calls to `rand-update`::tp-ref:{href="!sicp-index-fe39a09a85abf3a5" silent id="index-occ-2235"}:tp-ref:{href="!sicp-index-95958f4f6598f396" silent id="index-occ-2236"}

```scheme
(define random-numbers
  (cons-stream random-init
               (stream-map rand-update random-numbers)))
```

We use this to construct the stream of outcomes of the Cesàro experiment performed on consecutive pairs in the `random-numbers` stream::tp-ref:{href="!sicp-index-4c2b9e3dcbeb9d92" silent id="index-occ-2237"}:tp-ref:{href="!sicp-index-0295779528aa3e17" silent id="index-occ-2238"}

```scheme
(define cesaro-stream
  (map-successive-pairs (lambda (r1 r2) (= (gcd r1 r2) 1))
                        random-numbers))

(define (map-successive-pairs f s)
  (cons-stream
   (f (stream-car s) (stream-car (stream-cdr s)))
      (map-successive-pairs f (stream-cdr (stream-cdr s)))))
```

The `cesaro-stream` is now fed to a `monte-carlo`procedure, which produces a stream of estimates of probabilities. The results are then converted into a stream of estimates of :latexmath:`\pi`. This version of the program doesn't need a parameter telling how many trials to perform. Better estimates of :latexmath:`\pi` (from performing more experiments) are obtained by looking farther into the `pi` stream::tp-ref:{href="!sicp-index-322e7abe0ec48881" silent id="index-occ-2239"}

```scheme
(define (monte-carlo experiment-stream passed failed)
  (define (next passed failed)
    (cons-stream
     (/ passed (+ passed failed))
     (monte-carlo
      (stream-cdr experiment-stream) passed failed)))
  (if (stream-car experiment-stream)
      (next (+ passed 1) failed)
      (next passed (+ failed 1))))

(define pi
  (stream-map 
   (lambda (p) (sqrt (/ 6 p)))
   (monte-carlo cesaro-stream 0 0)))
```

There is considerable:tp-ref:{href="!sicp-index-841326a1cf5f3a83" silent id="index-occ-2240"} modularity in this approach, because we still can formulate a general `monte-carlo` procedure that can deal with arbitrary experiments. Yet there is no assignment or local state.

::: tp-scheme-interpreter-question {id="sicp-exercise-3-81" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-81.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-82" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-82.md"}
:::



#### A functional-programming view of time:tp-ref:{href="!sicp-index-a274ed4e54760941" silent id="index-occ-2245" data-index-range="start"}:tp-ref:{href="!sicp-index-d3e45cb9aa17fdb4" silent id="index-occ-2246" data-index-range="start"} {.unnumbered}

Let us now return to the issues of objects and state that were raised at the beginning of this chapter and examine them in a new light. We introduced assignment and mutable objects to provide a mechanism for modular construction of programs that model systems with state. We constructed computational objects with local state variables and used assignment to modify these variables. We modeled the temporal behavior of the objects in the world by the temporal behavior of the corresponding computational objects.

Now we have seen that streams provide an alternative way to model objects with local state. We can model a changing quantity, such as the local state of some object, using a stream that represents the time history of successive states. In essence, we represent time explicitly, using streams, so that we decouple time in our simulated world from the sequence of events that take place during evaluation. Indeed, because of the presence of `delay` there may be little relation between simulated time in the model and the order of events during the evaluation.

In order to contrast these two approaches to modeling, let us reconsider the implementation of a "withdrawal processor" that monitors the balance in a:tp-ref:{href="!sicp-index-f88ac8dec5bcfaa1" silent id="index-occ-2247"} bank account. In section 3.1.3 we implemented a simplified version of such a processor::tp-ref:{href="!sicp-index-8f4f61b3df30374a" silent id="index-occ-2248"}

```scheme
(define (make-simplified-withdraw balance)
  (lambda (amount)
    (set! balance (- balance amount))
    balance))
```

Calls to `make-simplified-withdraw` produce computational objects, each with a local state variable `balance` that is decremented by successive calls to the object. The object takes an `amount` as an argument and returns the new balance. We can imagine the user of a bank account typing a sequence of inputs to such an object and observing the sequence of returned values shown on a display screen.

Alternatively, we can model a withdrawal processor as a procedure that takes as input a balance and a stream of amounts to withdraw and produces the stream of successive balances in the account::tp-ref:{href="!sicp-index-78d51f01b70bb163" silent id="index-occ-2249"}

```scheme
(define (stream-withdraw balance amount-stream)
  (cons-stream
   balance
   (stream-withdraw (- balance (stream-car amount-stream))
                    (stream-cdr amount-stream))))
```

`Stream-withdraw` implements a well-defined mathematical function whose output is fully determined by its input. Suppose, however, that the input `amount-stream` is the stream of successive values typed by the user and that the resulting stream of balances is displayed. Then, from the perspective of the user who is typing values and watching results, the stream process has the same behavior as the object created by `make-simplified-withdraw`. However, with the stream version, there is no assignment, no local state variable, and consequently none of the theoretical difficulties that we encountered:tp-ref:{href="!sicp-index-b641e49e6631d94b" silent id="index-occ-2250"} in section 3.1.3. Yet the system has state!

This is really remarkable. Even though `stream-withdraw` implements a well-defined mathematical function whose behavior does not change, the user's perception here is one of interacting with a system that has a changing state. One way to resolve this paradox is to realize that it is the user's temporal existence that imposes state on the system. If the user could step back from the interaction and think in terms of streams of balances rather than individual transactions, the system would appear stateless.:tp-ref:{href="^3-74"}

From the point of view of one part of a complex process, the other parts appear to change with time. They have hidden time-varying local state. If we wish to write programs that model this kind of natural decomposition in our world (as we see it from our viewpoint as a part of that world) with structures in our computer, we make computational objects that are not functional—they must change with time. We model state with local state variables, and we model the changes of state with assignments to those variables. By doing this we make the time of execution of a computation model time in the world that we are part of, and thus we get "objects" in our computer.

Modeling with objects is powerful and intuitive, largely because this matches the perception of interacting with a world of which we are part. However, as we've seen repeatedly throughout this chapter, these models raise thorny problems of constraining the order of events and of synchronizing multiple processes. The possibility of avoiding these problems has stimulated the development of:tp-ref:{href="!sicp-index-a14367e33f7db3f3" silent id="index-occ-2252"}:tp-ref:{href="!sicp-index-6f425d6bc20ddc6d" silent id="index-occ-2253"} *functional programming languages*, which do not include any provision for assignment or mutable data. In such a language, all procedures implement well-defined mathematical functions of their arguments, whose behavior does not change. The functional approach is extremely attractive for dealing with:tp-ref:{href="!sicp-index-d388ba2990d0b67d" silent id="index-occ-2254"}:tp-ref:{href="!sicp-index-cbe9cf29f2a6ad69" silent id="index-occ-2255"} concurrent systems.:tp-ref:{href="^3-75"}

On the other hand, if we look closely, we can see time-related problems creeping into functional models as well. One particularly troublesome area arises when we wish to design interactive systems, especially ones that model interactions between independent entities. For instance, consider once more the implementation of a banking system that permits joint bank accounts. In a conventional system using assignment and objects, we would model the fact that Peter and Paul share an account by having both Peter and Paul send their transaction requests to the same bank-account object, as we saw in section 3.1.3. From the stream point of view, where there are no "objects"*per se*, we have already indicated that a bank account can be modeled as a process that operates on a stream of transaction requests to produce a stream of responses. Accordingly, we could model the fact that Peter and Paul have a joint bank account by merging Peter's stream of transaction requests with Paul's stream of requests and feeding the result to the bank-account stream process, as shown in figure 3.38.



:::::::: figure {id="sicp-figure-3-38" data-sicp-figure data-numbering="figure"}
:tp-ref:{href="!sicp-index-314fc09788d48906" silent id="index-occ-2261"}

![](docs/img_original/ch3-Z-G-60.svg)

::::::: figcaption
A joint bank account, modeled by merging two streams of transaction requests.
:::::::
::::::::



The trouble with this formulation is in the notion of *merge*. It will not do to merge the two streams by simply taking alternately one request from Peter and one request from Paul. Suppose Paul accesses the account only very rarely. We could hardly force Peter to wait for Paul to access the account before he could issue a second transaction.:tp-ref:{href="!sicp-index-52d4bc0a77128a44" silent id="index-occ-2262"} However such a merge is implemented, it must interleave the two transaction streams in some way that is constrained by "real time" as perceived by Peter and Paul, in the sense that, if Peter and Paul meet, they can agree that certain transactions were processed before the meeting, and other transactions were processed after the meeting.:tp-ref:{href="^3-76"} This is precisely the same constraint that we had to deal with in section 3.4.1, where we found the need to introduce explicit synchronization to ensure a "correct" order of events in concurrent processing of objects with state. Thus, in an attempt to support the functional style, the need to merge inputs from different agents reintroduces the same problems that the functional style was meant to eliminate.

We began this chapter with the goal of building computational models whose structure matches our perception of the real world we are trying to model. We can model the world as a collection of separate, time-bound, interacting objects with state, or we can model the world as a single, timeless, stateless unity. Each view has powerful advantages, but neither view alone is completely satisfactory. A grand unification has yet to emerge.:tp-ref:{href="^3-77"}:tp-ref:{href="!sicp-index-8f3315739ff12574" silent id="index-occ-2267" data-index-range="end"}:tp-ref:{href="!sicp-index-8d6c373b7a4c294c" silent id="index-occ-2268" data-index-range="end"}:tp-ref:{href="!sicp-index-06a3939225039b27" silent id="index-occ-2269" data-index-range="end"}:tp-ref:{href="!sicp-index-a274ed4e54760941" silent id="index-occ-2270" data-index-range="end"}:tp-ref:{href="!sicp-index-d3e45cb9aa17fdb4" silent id="index-occ-2271" data-index-range="end"}

::::: tp-note {ref="3-74" number="74" id="note-3-74"}
Similarly in physics, when we observe a moving particle, we say that the position (state) of the particle is changing. However, from the perspective of the particle's:tp-ref:{href="!sicp-index-77cd37247ac5b41e" silent id="index-occ-2251"}  world line in space-time there is no change involved.
:::::

::::: tp-note {ref="3-75" number="75" id="note-3-75"}
John Backus, the:tp-ref:{href="!sicp-index-cdcc809c9093956e" silent id="index-occ-2256"}  inventor of Fortran, gave high visibility to functional programming when he was awarded the ACM Turing award in 1978. His acceptance speech:tp-ref:{href="!sicp-index-bfe346612835bb3a" silent id="index-occ-2257"}  (:tp-ref:{href="@BAC78" label="Backus 1978"}) strongly advocated the functional approach. A good overview of functional programming is given in:tp-ref:{href="!sicp-index-60a59e7df07e892f" silent id="index-occ-2258"} :tp-ref:{href="@HEN80" label="Henderson 1980"} and in:tp-ref:{href="!sicp-index-ea1936024b4d85bd" silent id="index-occ-2259"}:tp-ref:{href="!sicp-index-f54aa51ac06defca" silent id="index-occ-2260"} :tp-ref:{href="@DAR82" label="Darlington, Henderson, and Turner 1982"}.
:::::

::::: tp-note {ref="3-76" number="76" id="note-3-76"}
Observe that, for any two streams, there is in general more than one acceptable order of interleaving. Thus, technically, "merge" is a:tp-ref:{href="!sicp-index-2bd798c7bd577f57" silent id="index-occ-2263"}:tp-ref:{href="!sicp-index-59338ceb9052a913" silent id="index-occ-2264"}  relation rather than a function—the answer is not a deterministic function of the inputs. We already mentioned (footnote 40) that nondeterminism is essential when dealing with concurrency. The merge relation illustrates the same essential nondeterminism, from the functional perspective. In section 4.3, we will look at nondeterminism from yet another point of view.
:::::

::::: tp-note {ref="3-77" number="77" id="note-3-77"}
The object model approximates the world by dividing it into separate pieces. The functional model does not:tp-ref:{href="!sicp-index-2e74b29c21c06b10" silent id="index-occ-2265"}  modularize along object boundaries. The object model is useful when the unshared state of the "objects" is much larger than the state that they share. An example of a place where the object viewpoint fails is:tp-ref:{href="!sicp-index-573bb4ded5a3e422" silent id="index-occ-2266"}  quantum mechanics, where thinking of things as individual particles leads to paradoxes and confusions. Unifying the object view with the functional view may have little to do with programming, but rather with fundamental epistemological issues.
:::::



::: tp-index {ref="sicp-index-8f3315739ff12574" title="stream(s)" sort-key="stream(s)"}
:::

::: tp-index {ref="sicp-index-77cd37247ac5b41e" title="world line of a particle" sort-key="world line of a particle"}
:::

::: tp-index {ref="sicp-index-70cf4ac0abb7abaf" title="delayed evaluation" sort-key="delayed evaluation"}
:::

::: tp-index {ref="sicp-index-c538baa86c6e269d" title="implemented as delayed lists" sort-key="implemented as delayed lists" parent="sicp-index-8f3315739ff12574"}
:::

::: tp-index {ref="sicp-index-c61cbe9be01be0f9" title="sum_primes" sort-key="sum primes"}
:::

::: tp-index {ref="sicp-index-45f3bf1d43366b2c" title="cons-stream" sort-key="cons stream"}
:::

::: tp-index {ref="sicp-index-f709954cdf58b149" title="stream-car" sort-key="stream-car"}
:::

::: tp-index {ref="sicp-index-427661b2c558c718" title="stream-cdr" sort-key="stream-cdr"}
:::

::: tp-index {ref="sicp-index-a0da05a3a5c1b9b6" title="empty stream" sort-key="empty stream"}
:::

::: tp-index {ref="sicp-index-e07a31b6620f7fac" title="empty" sort-key="empty" parent="sicp-index-8f3315739ff12574"}
:::

::: tp-index {ref="sicp-index-6b034973a72e41cd" title="the-empty-stream" sort-key="the-empty-stream"}
:::

::: tp-index {ref="sicp-index-957681cd8bd5fc0b" title="stream-null?" sort-key="stream-null?"}
:::

::: tp-index {ref="sicp-index-c8d262fd3ad222be" title="in MIT Scheme" sort-key="in MIT Scheme" parent="sicp-index-6b034973a72e41cd"}
:::

::: tp-index {ref="sicp-index-1cdab04d51944ddf" title="in MIT Scheme" sort-key="in MIT Scheme" parent="sicp-index-957681cd8bd5fc0b"}
:::

::: tp-index {ref="sicp-index-54d358888e3c17a1" title="the empty stream" sort-key="empty" parent="sicp-index-22307e4abf1b8ad1"}
:::

::: tp-index {ref="sicp-index-22307e4abf1b8ad1" title="MIT Scheme" sort-key="MIT Scheme"}
:::

::: tp-index {ref="sicp-index-00a2443c3fd4ed92" title="stream-ref" sort-key="stream-ref"}
:::

::: tp-index {ref="sicp-index-909c5a98ad84f93c" title="stream-map" sort-key="stream-map"}
:::

::: tp-index {ref="sicp-index-7a24b49302ed5270" title="stream-for-each" sort-key="stream-for-each"}
:::

::: tp-index {ref="sicp-index-06708641e9e4f30b" title="display-stream" sort-key="display-stream"}
:::

::: tp-index {ref="sicp-index-d72205fa5afdae79" title="display-line" sort-key="display-line"}
:::

::: tp-index {ref="sicp-index-dcedf5ad80262542" title="delay" sort-key="delay"}
:::

::: tp-index {ref="sicp-index-a8f00ae0225c49c2" title="delay" sort-key="delay" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-47051f00fd7aa158" title="special forms (those marked ns are not in the IEEE Scheme standard)" sort-key="special forms (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-25944a07036eeb8b" title="delayed object" sort-key="delayed object"}
:::

::: tp-index {ref="sicp-index-ee4b5318129b67a1" title="force" sort-key="force"}
:::

::: tp-index {ref="sicp-index-a7aa2974c32644c5" title="cons-stream" sort-key="cons stream" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-0aa10316e9502569" title="why a special form" sort-key="why a special form" parent="sicp-index-45f3bf1d43366b2c"}
:::

::: tp-index {ref="sicp-index-0776f1dbb6cd8509" title="why a special form" sort-key="why a special form" parent="sicp-index-dcedf5ad80262542"}
:::

::: tp-index {ref="sicp-index-8e5db00102fd93e3" title="stream-enumerate-interval" sort-key="stream-enumerate-interval"}
:::

::: tp-index {ref="sicp-index-361f990da11e4d9d" title="stream-filter" sort-key="stream-filter"}
:::

::: tp-index {ref="sicp-index-186636684c457ca5" title="demand-driven" sort-key="demand driven" parent="sicp-index-e3c35837fabfaa0d"}
:::

::: tp-index {ref="sicp-index-e3c35837fabfaa0d" title="programming" sort-key="programming"}
:::

::: tp-index {ref="sicp-index-8d8a25a19260443a" title="decoupling apparent from actual" sort-key="decoupling apparent from actual" parent="sicp-index-e95e96b9e6b78d33"}
:::

::: tp-index {ref="sicp-index-e95e96b9e6b78d33" title="order of events" sort-key="order of events"}
:::

::: tp-index {ref="sicp-index-3fc6e882cf436112" title="implementation using lambda" sort-key="implementation using lambda" parent="sicp-index-dcedf5ad80262542"}
:::

::: tp-index {ref="sicp-index-3bdd743eaa5dac59" title="memoized" sort-key="memoized" parent="sicp-index-dcedf5ad80262542"}
:::

::: tp-index {ref="sicp-index-a025fdd35bfbe1f9" title="by delay" sort-key="delay" parent="sicp-index-1b46b10d922ca793"}
:::

::: tp-index {ref="sicp-index-1b46b10d922ca793" title="memoization" sort-key="memoization"}
:::

::: tp-index {ref="sicp-index-c79ff3df1c00676c" title="memo-proc" sort-key="memo-proc"}
:::

::: tp-index {ref="sicp-index-493d6fc0b22a3173" title="call-by-name argument passing" sort-key="call by name argument passing" parent="sicp-index-37af96d094a4129e"}
:::

::: tp-index {ref="sicp-index-37af96d094a4129e" title="Algol" sort-key="Algol"}
:::

::: tp-index {ref="sicp-index-b2c563ba0a7fdf24" title="call-by-name argument passing" sort-key="call by name argument passing"}
:::

::: tp-index {ref="sicp-index-d368bea5111527b9" title="Landin, Peter" sort-key="Landin, Peter"}
:::

::: tp-index {ref="sicp-index-2ccf96ce2ffcf702" title="Friedman, Daniel P." sort-key="Friedman, Daniel P."}
:::

::: tp-index {ref="sicp-index-59633f0ed5f69bb3" title="Wise, David S." sort-key="Wise, David S."}
:::

::: tp-index {ref="sicp-index-8ade0b76325e28b3" title="call-by-need argument passing" sort-key="call by need argument passing"}
:::

::: tp-index {ref="sicp-index-018b77e3f306e446" title="call-by-name" sort-key="call by name" parent="sicp-index-6aab526318365282"}
:::

::: tp-index {ref="sicp-index-6aab526318365282" title="thunk" sort-key="thunk"}
:::

::: tp-index {ref="sicp-index-cf1664988ce19c97" title="call-by-need" sort-key="call by need" parent="sicp-index-6aab526318365282"}
:::

::: tp-index {ref="sicp-index-ffba0947cd9e0bfe" title="thunks" sort-key="thunks" parent="sicp-index-37af96d094a4129e"}
:::

::: tp-index {ref="sicp-index-40076797a7879bd4" title="with multiple arguments" sort-key="with multiple arguments" parent="sicp-index-909c5a98ad84f93c"}
:::

::: tp-index {ref="sicp-index-2d81745a1ec9c33a" title="printing and" sort-key="printing and" parent="sicp-index-70cf4ac0abb7abaf"}
:::

::: tp-index {ref="sicp-index-38bf8382ee7638d2" title="odious style" sort-key="odious style" parent="sicp-index-e3c35837fabfaa0d"}
:::

::: tp-index {ref="sicp-index-96c8b3c59e0519a7" title="assignment and" sort-key="assignment and" parent="sicp-index-70cf4ac0abb7abaf"}
:::

::: tp-index {ref="sicp-index-e0b128f46f6149c3" title="infinite stream(s)" sort-key="infinite stream(s)"}
:::

::: tp-index {ref="sicp-index-5a350c724fc0463d" title="integers_starting_from" sort-key="integers starting from"}
:::

::: tp-index {ref="sicp-index-bfe0a20d163cc042" title="integers (infinite stream)" sort-key="integers"}
:::

::: tp-index {ref="sicp-index-7d900deaee1c0aea" title="is_divisible" sort-key="is divisible"}
:::

::: tp-index {ref="sicp-index-742385f347163007" title="fibs (infinite stream)" sort-key="fibs"}
:::

::: tp-index {ref="sicp-index-cc0e2b6baf00da57" title="Eratosthenes's sieve for" sort-key="Eratosthenes's sieve for" parent="sicp-index-3db78e8123c0f2d9"}
:::

::: tp-index {ref="sicp-index-3db78e8123c0f2d9" title="prime number(s)" sort-key="prime number(s)"}
:::

::: tp-index {ref="sicp-index-9cf0064c41154ed9" title="sieve of Eratosthenes" sort-key="sieve of Eratosthenes"}
:::

::: tp-index {ref="sicp-index-91f2ef87a147e920" title="Eratosthenes" sort-key="Eratosthenes"}
:::

::: tp-index {ref="sicp-index-aaf2e7fc23fb6e54" title="probabilistic algorithm" sort-key="probabilistic algorithm"}
:::

::: tp-index {ref="sicp-index-4ef0f4aa44630e66" title="primes (infinite stream)" sort-key="primes"}
:::

::: tp-index {ref="sicp-index-9707dff04ee9f4b5" title="sieve" sort-key="sieve" parent="sicp-index-3b12543da961eca9"}
:::

::: tp-index {ref="sicp-index-3b12543da961eca9" title="prime sieve" sort-key="prime sieve"}
:::

::: tp-index {ref="sicp-index-817ab14a88ae2485" title="Henderson diagram" sort-key="Henderson diagram" parent="sicp-index-60a59e7df07e892f"}
:::

::: tp-index {ref="sicp-index-60a59e7df07e892f" title="Henderson, Peter" sort-key="Henderson, Peter"}
:::

::: tp-index {ref="sicp-index-6da6a3f0efbf2539" title="implicit definition" sort-key="implicit definition" parent="sicp-index-8f3315739ff12574"}
:::

::: tp-index {ref="sicp-index-94a74b76f3d9c9cd" title="ones (infinite stream)" sort-key="ones"}
:::

::: tp-index {ref="sicp-index-65d0091e92ddd3ff" title="add_streams" sort-key="add streams"}
:::

::: tp-index {ref="sicp-index-b482b0a1fe151843" title="implicit definition" sort-key="implicit definition" parent="sicp-index-bfe0a20d163cc042"}
:::

::: tp-index {ref="sicp-index-4dc602991800bed4" title="implicit definition" sort-key="implicit definition" parent="sicp-index-742385f347163007"}
:::

::: tp-index {ref="sicp-index-06362339ede9d679" title="scale_stream" sort-key="scale stream"}
:::

::: tp-index {ref="sicp-index-22a518cf257857f7" title="implicit definition" sort-key="implicit definition" parent="sicp-index-4ef0f4aa44630e66"}
:::

::: tp-index {ref="sicp-index-baef13434c1bd395" title="is_prime" sort-key="is prime"}
:::

::: tp-index {ref="sicp-index-3927169380a86243" title="Euclid's proof of infinite number of primes" sort-key="Euclid's proof of infinite number of primes"}
:::

::: tp-index {ref="sicp-index-61173498c631e336" title="Chebyshev, Pafnutii L'vovich" sort-key="Chebyshev, Pafnutii L'vovich"}
:::

::: tp-index {ref="sicp-index-25f5049e6427ab3e" title="Bertrand's Hypothesis" sort-key="Bertrand's Hypothesis"}
:::

::: tp-index {ref="sicp-index-26249e80dd052e51" title="Hardy, Godfrey Harold" sort-key="Hardy, Godfrey Harold"}
:::

::: tp-index {ref="sicp-index-835caad1e7b5912c" title="Wright, E. M." sort-key="Wright, E. M."}
:::

::: tp-index {ref="sicp-index-043a9d01b83e3c6d" title="mul_streams" sort-key="mul streams"}
:::

::: tp-index {ref="sicp-index-35c89a89893ca620" title="of factorials" sort-key="of factorials" parent="sicp-index-e0b128f46f6149c3"}
:::

::: tp-index {ref="sicp-index-8ac1076b5ecd042e" title="infinite stream" sort-key="infinite stream" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-57b3d915dafe4c1d" title="factorial" sort-key="factorial" see-also='[{"ref":"sicp-index-57b3d915dafe4c1d","label":"factorial"}]'}
:::

::: tp-index {ref="sicp-index-20752d53eb20384a" title="partial_sums" sort-key="partial sums"}
:::

::: tp-index {ref="sicp-index-4d63955f30bc181e" title="Hamming, Richard Wesley" sort-key="Hamming, Richard Wesley"}
:::

::: tp-index {ref="sicp-index-52d4bc0a77128a44" title="merging" sort-key="merging" parent="sicp-index-e0b128f46f6149c3"}
:::

::: tp-index {ref="sicp-index-39c596909e5372a8" title="merge" sort-key="merge"}
:::

::: tp-index {ref="sicp-index-75fc870ca2594fd5" title="memoization and" sort-key="memoization and" parent="sicp-index-8ade0b76325e28b3"}
:::

::: tp-index {ref="sicp-index-0e3c7dd17e56e2f2" title="call-by-need and" sort-key="call by need and" parent="sicp-index-1b46b10d922ca793"}
:::

::: tp-index {ref="sicp-index-21fe63415ee4d41d" title="quotient" sort-key="quotient" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-e889631f03229221" title="primitive procedures (those marked ns are not in the IEEE Scheme standard)" sort-key="primitive procedures (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-c9de383a1b6452c9" title="quotient (primitive function)" sort-key="quotient"}
:::

::: tp-index {ref="sicp-index-6824d0512f39fe2d" title="power series, as stream" sort-key="power series, as stream"}
:::

::: tp-index {ref="sicp-index-042417eacb0a3a42" title="representing power series" sort-key="representing power series" parent="sicp-index-e0b128f46f6149c3"}
:::

::: tp-index {ref="sicp-index-9774f596732229a7" title="e^x, power series for" sort-key="e"}
:::

::: tp-index {ref="sicp-index-a7d9f8396097d820" title="power series for" sort-key="power series for" parent="sicp-index-b0f10686f6ac2b7d"}
:::

::: tp-index {ref="sicp-index-b0f10686f6ac2b7d" title="cosine" sort-key="cosine"}
:::

::: tp-index {ref="sicp-index-5fe2b80af442170c" title="power series for" sort-key="power series for" parent="sicp-index-923de1f32c2a803c"}
:::

::: tp-index {ref="sicp-index-923de1f32c2a803c" title="sine" sort-key="sine"}
:::

::: tp-index {ref="sicp-index-70134958a4e1bd60" title="of a power series" sort-key="of a power series" parent="sicp-index-ea71fa937bfe17b9"}
:::

::: tp-index {ref="sicp-index-ea71fa937bfe17b9" title="integral" sort-key="integral" see-also='[{"ref":"sicp-index-24ab931a4ec13a7d","label":"definite integral"},{"ref":"sicp-index-9f63866501a0bfa7","label":"Monte Carlo integration"}]'}
:::

::: tp-index {ref="sicp-index-65df225b6e46d858" title="integrating" sort-key="integrating" parent="sicp-index-6824d0512f39fe2d"}
:::

::: tp-index {ref="sicp-index-dbb45e0a38402c8f" title="integrate_series" sort-key="integrate series"}
:::

::: tp-index {ref="sicp-index-953f01b0274f08b3" title="adding" sort-key="adding" parent="sicp-index-6824d0512f39fe2d"}
:::

::: tp-index {ref="sicp-index-6a03d844d3280468" title="multiplying" sort-key="multiplying" parent="sicp-index-6824d0512f39fe2d"}
:::

::: tp-index {ref="sicp-index-e473415300392348" title="on power series" sort-key="on power series" parent="sicp-index-7c3db73b4aef0fba"}
:::

::: tp-index {ref="sicp-index-7c3db73b4aef0fba" title="arithmetic" sort-key="arithmetic"}
:::

::: tp-index {ref="sicp-index-de3efd61a6086733" title="mul_series" sort-key="mul series"}
:::

::: tp-index {ref="sicp-index-51c33f25fc5610be" title="dividing" sort-key="dividing" parent="sicp-index-6824d0512f39fe2d"}
:::

::: tp-index {ref="sicp-index-f13ed0b3151f7be9" title="div_series" sort-key="div series"}
:::

::: tp-index {ref="sicp-index-10b81ecaa9e058af" title="power series for" sort-key="power series for" parent="sicp-index-ffd6769be0d62874"}
:::

::: tp-index {ref="sicp-index-ffd6769be0d62874" title="tangent" sort-key="tangent"}
:::

::: tp-index {ref="sicp-index-a377cd6f0c4f1383" title="streams and" sort-key="streams and" parent="sicp-index-5ac6f57eb5fb50e5"}
:::

::: tp-index {ref="sicp-index-5ac6f57eb5fb50e5" title="modularity" sort-key="modularity"}
:::

::: tp-index {ref="sicp-index-9fa2405e8cb4e36d" title="as a stream process" sort-key="as a stream process" parent="sicp-index-b89d42c750ee33b6"}
:::

::: tp-index {ref="sicp-index-b89d42c750ee33b6" title="iterative process" sort-key="iterative process"}
:::

::: tp-index {ref="sicp-index-f96888bc06c387db" title="stream of approximations" sort-key="stream of approximations" parent="sicp-index-4abf976b675f12a7"}
:::

::: tp-index {ref="sicp-index-4abf976b675f12a7" title="square root" sort-key="square root" see-also='[{"ref":"sicp-index-1f2c1dcceee15f58","label":"sqrt"}]'}
:::

::: tp-index {ref="sicp-index-36c61aa7ca69a92e" title="sqrt_stream" sort-key="sqrt stream"}
:::

::: tp-index {ref="sicp-index-6add58ce402d8aa9" title="Leibniz's series for" sort-key="Leibniz's series for" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-3b6a7d63f871e788" title="π (pi)" sort-key="pi"}
:::

::: tp-index {ref="sicp-index-706a3563cc298da9" title="series for π" sort-key="series for π" parent="sicp-index-1b97b973edf05516"}
:::

::: tp-index {ref="sicp-index-1b97b973edf05516" title="Leibniz, Baron Gottfried Wilhelm von" sort-key="Leibniz, Baron Gottfried Wilhelm von"}
:::

::: tp-index {ref="sicp-index-6273bdd89de33e65" title="stream of approximations" sort-key="stream of approximations" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-f13d89ee2e17c929" title="with streams" sort-key="with streams" parent="sicp-index-909fe3468121e6fd"}
:::

::: tp-index {ref="sicp-index-909fe3468121e6fd" title="series, summation of" sort-key="series, summation of"}
:::

::: tp-index {ref="sicp-index-d01e868d8987ec4c" title="with streams" sort-key="with streams" parent="sicp-index-d1eb025878b8c868"}
:::

::: tp-index {ref="sicp-index-d1eb025878b8c868" title="summation of a series" sort-key="summation of a series"}
:::

::: tp-index {ref="sicp-index-70403f4ea7272325" title="to sum a series" sort-key="to sum a series" parent="sicp-index-e0b128f46f6149c3"}
:::

::: tp-index {ref="sicp-index-df8e3a573c0fd670" title="pi_stream" sort-key="pi stream"}
:::

::: tp-index {ref="sicp-index-e56ab36143b194de" title="accelerating sequence of approximations" sort-key="accelerating sequence of approximations" parent="sicp-index-909fe3468121e6fd"}
:::

::: tp-index {ref="sicp-index-9d8bf0d18300c371" title="sequence accelerator" sort-key="sequence accelerator"}
:::

::: tp-index {ref="sicp-index-da621f43fd14b508" title="series accelerator" sort-key="series accelerator" parent="sicp-index-6c3fb53cb53e392a"}
:::

::: tp-index {ref="sicp-index-6c3fb53cb53e392a" title="Euler, Leonhard" sort-key="Euler, Leonhard"}
:::

::: tp-index {ref="sicp-index-eb69a4206b15d9ad" title="euler_transform" sort-key="euler transform"}
:::

::: tp-index {ref="sicp-index-b69df219d1bfa90d" title="tableau" sort-key="tableau"}
:::

::: tp-index {ref="sicp-index-1bd6fcc1199072c3" title="make_tableau" sort-key="make tableau"}
:::

::: tp-index {ref="sicp-index-1250947320685f15" title="accelerated_sequence" sort-key="accelerated sequence"}
:::

::: tp-index {ref="sicp-index-46253f4cf4ec0133" title="stream_limit" sort-key="stream limit"}
:::

::: tp-index {ref="sicp-index-389fcef1cb835ddf" title="as stream limit" sort-key="stream" parent="sicp-index-1f2c1dcceee15f58"}
:::

::: tp-index {ref="sicp-index-1f2c1dcceee15f58" title="sqrt" sort-key="sqrt"}
:::

::: tp-index {ref="sicp-index-6dcbec0038ee5992" title="logarithm, approximating ln 2" sort-key="logarithm, approximating ln 2"}
:::

::: tp-index {ref="sicp-index-a9d383c6cb3520cd" title="infinite stream of" sort-key="infinite stream of" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-c8c1c7968a4df47c" title="pair(s)" sort-key="pair(s)"}
:::

::: tp-index {ref="sicp-index-45a32dc1373026cc" title="of pairs" sort-key="of pairs" parent="sicp-index-e0b128f46f6149c3"}
:::

::: tp-index {ref="sicp-index-21a51c4202a9f470" title="nested" sort-key="nested" parent="sicp-index-0e8e45b7f9371ca4"}
:::

::: tp-index {ref="sicp-index-0e8e45b7f9371ca4" title="mapping" sort-key="mapping"}
:::

::: tp-index {ref="sicp-index-002b8644f512bb20" title="infinite stream" sort-key="infinite stream" parent="sicp-index-7d4984f0d42a7b6b"}
:::

::: tp-index {ref="sicp-index-7d4984f0d42a7b6b" title="prime_sum_pairs" sort-key="prime sum pairs"}
:::

::: tp-index {ref="sicp-index-a5806614ce0409ae" title="stream_append" sort-key="stream append"}
:::

::: tp-index {ref="sicp-index-f54aa51ac06defca" title="Turner, David" sort-key="Turner, David"}
:::

::: tp-index {ref="sicp-index-c6fe42754e81c164" title="KRC" sort-key="KRC"}
:::

::: tp-index {ref="sicp-index-e3f9007c581e605e" title="interleave" sort-key="interleave"}
:::

::: tp-index {ref="sicp-index-47c34b0185b5bd3c" title="pairs" sort-key="pairs"}
:::

::: tp-index {ref="sicp-index-46a83710af3790e4" title="with streams" sort-key="with streams" parent="sicp-index-f4efc4fb741d6333"}
:::

::: tp-index {ref="sicp-index-f4efc4fb741d6333" title="Pythagorean triples" sort-key="Pythagorean triples"}
:::

::: tp-index {ref="sicp-index-b286c375ef558be0" title="merge_weighted" sort-key="merge weighted"}
:::

::: tp-index {ref="sicp-index-ba36e1af08cc9103" title="Ramanujan numbers" sort-key="Ramanujan numbers"}
:::

::: tp-index {ref="sicp-index-c91ea7e7a21f87cd" title="Ramanujan, Srinivasa" sort-key="Ramanujan, Srinivasa"}
:::

::: tp-index {ref="sicp-index-950191c7f9e61550" title="Leiserson, Charles E." sort-key="Leiserson, Charles E."}
:::

::: tp-index {ref="sicp-index-39434ff5dd69cf28" title="stream model of" sort-key="stream model of" parent="sicp-index-90bad18d3492a753"}
:::

::: tp-index {ref="sicp-index-90bad18d3492a753" title="signal processing" sort-key="signal processing"}
:::

::: tp-index {ref="sicp-index-23dcde2d4efee0dd" title="to model signals" sort-key="to model signals" parent="sicp-index-e0b128f46f6149c3"}
:::

::: tp-index {ref="sicp-index-f5b714b0250c0e87" title="integrator, for signals" sort-key="integrator, for signals"}
:::

::: tp-index {ref="sicp-index-137d64af851441cc" title="RC circuit" sort-key="RC circuit"}
:::

::: tp-index {ref="sicp-index-6292813c5bea0afe" title="modeled with streams" sort-key="modeled with streams" parent="sicp-index-73aa67552e88f4d4"}
:::

::: tp-index {ref="sicp-index-73aa67552e88f4d4" title="circuit" sort-key="circuit"}
:::

::: tp-index {ref="sicp-index-3d9eefd8494d1416" title="electrical circuits, modeled with streams" sort-key="electrical circuits, modeled with streams"}
:::

::: tp-index {ref="sicp-index-1693581dc203a9a1" title="zero crossings of a signal" sort-key="zero crossings of a signal" parent="sicp-index-90bad18d3492a753"}
:::

::: tp-index {ref="sicp-index-78ae995e48004d2f" title="zero crossings of a signal" sort-key="zero crossings of a signal"}
:::

::: tp-index {ref="sicp-index-f5e76647c671a8d9" title="smoothing a signal" sort-key="smoothing a signal" parent="sicp-index-90bad18d3492a753"}
:::

::: tp-index {ref="sicp-index-20da78df3a9ffef8" title="smoothing a signal" sort-key="smoothing a signal"}
:::

::: tp-index {ref="sicp-index-290f98e444e3fea7" title="signal-flow diagram" sort-key="signal flow diagram"}
:::

::: tp-index {ref="sicp-index-75e8b380b48e7551" title="delayed evaluation and" sort-key="delayed evaluation and" parent="sicp-index-8f3315739ff12574"}
:::

::: tp-index {ref="sicp-index-ceaf342f339c0062" title="streams and" sort-key="streams and" parent="sicp-index-70cf4ac0abb7abaf"}
:::

::: tp-index {ref="sicp-index-8480fa2bb9c2657b" title="feedback loop, modeled with streams" sort-key="feedback loop, modeled with streams"}
:::

::: tp-index {ref="sicp-index-850218e2ca2171e4" title="need for delayed evaluation" sort-key="need for delayed evaluation" parent="sicp-index-ea71fa937bfe17b9"}
:::

::: tp-index {ref="sicp-index-65ba1b0c430d0c5f" title="differential equation" sort-key="differential equation" see-also='[{"ref":"sicp-index-6b83d63000a250df","label":"solve"}]'}
:::

::: tp-index {ref="sicp-index-4b6e0d0b71382a15" title="analog computer" sort-key="analog computer"}
:::

::: tp-index {ref="sicp-index-6b83d63000a250df" title="solve differential equation" sort-key="solve"}
:::

::: tp-index {ref="sicp-index-d79c9c539785806d" title="delayed argument" sort-key="delayed argument"}
:::

::: tp-index {ref="sicp-index-7c8a3fe186bdfac8" title="delayed" sort-key="delayed" parent="sicp-index-6a131333f85b57e7"}
:::

::: tp-index {ref="sicp-index-6a131333f85b57e7" title="argument(s)" sort-key="argument(s)"}
:::

::: tp-index {ref="sicp-index-a6a466581c28b189" title="explicit" sort-key="explicit" parent="sicp-index-9097dabaa963de74"}
:::

::: tp-index {ref="sicp-index-9097dabaa963de74" title="delayed expression" sort-key="delayed expression"}
:::

::: tp-index {ref="sicp-index-bdf57f74b002e350" title="with delayed argument" sort-key="delayed" parent="sicp-index-ea71fa937bfe17b9"}
:::

::: tp-index {ref="sicp-index-7bc78e3ec2d8d59e" title="as solution to differential equation" sort-key="as solution to differential equation" parent="sicp-index-f829276228788f01"}
:::

::: tp-index {ref="sicp-index-f829276228788f01" title="e" sort-key="e"}
:::

::: tp-index {ref="sicp-index-7e1353bab9bf946a" title="second-order" sort-key="second order" parent="sicp-index-65ba1b0c430d0c5f"}
:::

::: tp-index {ref="sicp-index-46929b249c14cdac" title="RLC circuit" sort-key="RLC circuit"}
:::

::: tp-index {ref="sicp-index-cdb7d9b1f0008c15" title="delayed evaluation and" sort-key="delayed evaluation and" parent="sicp-index-22cd22372047a3b5"}
:::

::: tp-index {ref="sicp-index-22cd22372047a3b5" title="normal-order evaluation" sort-key="normal order evaluation"}
:::

::: tp-index {ref="sicp-index-22116a7fa845bfbf" title="normal-order evaluation and" sort-key="normal order evaluation and" parent="sicp-index-70cf4ac0abb7abaf"}
:::

::: tp-index {ref="sicp-index-c9648e867314d64e" title="strong typing and" sort-key="strong typing and" parent="sicp-index-fd19fdd469d78def"}
:::

::: tp-index {ref="sicp-index-fd19fdd469d78def" title="higher-order procedures" sort-key="higher order procedures"}
:::

::: tp-index {ref="sicp-index-f8614a250cc90978" title="in strongly typed languages" sort-key="in strongly typed languages" parent="sicp-index-bd15f56a9e40d877"}
:::

::: tp-index {ref="sicp-index-bd15f56a9e40d877" title="data types" sort-key="data types"}
:::

::: tp-index {ref="sicp-index-a52487d435944316" title="Pascal, lack of higher-order procedures" sort-key="Pascal, lack of higher order procedures"}
:::

::: tp-index {ref="sicp-index-03e05abcba7afe34" title="strongly typed language" sort-key="strongly typed language"}
:::

::: tp-index {ref="sicp-index-a5ff76039c1c67af" title="strongly typed" sort-key="strongly typed" parent="sicp-index-414540259de3151b"}
:::

::: tp-index {ref="sicp-index-414540259de3151b" title="programming language" sort-key="programming language"}
:::

::: tp-index {ref="sicp-index-bf7226e40a67cb4c" title="ML" sort-key="ML"}
:::

::: tp-index {ref="sicp-index-b58c9469b5e35535" title="Gordon, Michael" sort-key="Gordon, Michael"}
:::

::: tp-index {ref="sicp-index-707a1bad73fe4ab1" title="Milner, Robin" sort-key="Milner, Robin"}
:::

::: tp-index {ref="sicp-index-f43655d9333ba10f" title="Wadsworth, Christopher" sort-key="Wadsworth, Christopher"}
:::

::: tp-index {ref="sicp-index-55536c6c396d919a" title="type-inferencing mechanism" sort-key="type inferencing mechanism"}
:::

::: tp-index {ref="sicp-index-8d6c373b7a4c294c" title="functional programs vs. objects" sort-key="functional programs vs. objects" parent="sicp-index-5ac6f57eb5fb50e5"}
:::

::: tp-index {ref="sicp-index-06a3939225039b27" title="functional programming" sort-key="functional programming"}
:::

::: tp-index {ref="sicp-index-3ac669086dbdc4c2" title="Dirichlet estimate for" sort-key="Dirichlet estimate for" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-3ffe461ef0376d8d" title="stream formulation" sort-key="stream formulation" parent="sicp-index-a044a5558be26297"}
:::

::: tp-index {ref="sicp-index-a044a5558be26297" title="Monte Carlo simulation" sort-key="Monte Carlo simulation"}
:::

::: tp-index {ref="sicp-index-fe39a09a85abf3a5" title="random_numbers (infinite stream)" sort-key="random numbers"}
:::

::: tp-index {ref="sicp-index-95958f4f6598f396" title="of random numbers" sort-key="of random numbers" parent="sicp-index-e0b128f46f6149c3"}
:::

::: tp-index {ref="sicp-index-4c2b9e3dcbeb9d92" title="dirichlet_stream" sort-key="dirichlet stream"}
:::

::: tp-index {ref="sicp-index-0295779528aa3e17" title="map_successive_pairs" sort-key="map successive pairs"}
:::

::: tp-index {ref="sicp-index-322e7abe0ec48881" title="infinite stream" sort-key="infinite stream" parent="sicp-index-4d2ff5ec8e595029"}
:::

::: tp-index {ref="sicp-index-4d2ff5ec8e595029" title="monte_carlo" sort-key="monte carlo"}
:::

::: tp-index {ref="sicp-index-841326a1cf5f3a83" title="through infinite streams" sort-key="through infinite streams" parent="sicp-index-5ac6f57eb5fb50e5"}
:::

::: tp-index {ref="sicp-index-d3c07f057efcf609" title="with reset, stream version" sort-key="with reset, stream version" parent="sicp-index-32fcd676efccfdcd"}
:::

::: tp-index {ref="sicp-index-32fcd676efccfdcd" title="random-number generator" sort-key="random number generator"}
:::

::: tp-index {ref="sicp-index-5c595eddec410837" title="stream formulation" sort-key="stream formulation" parent="sicp-index-9f63866501a0bfa7"}
:::

::: tp-index {ref="sicp-index-9f63866501a0bfa7" title="Monte Carlo integration" sort-key="Monte Carlo integration"}
:::

::: tp-index {ref="sicp-index-b7b22b26abe8970c" title="approximation with Monte Carlo integration" sort-key="approximation with Monte Carlo integration" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-f68601798aba066a" title="estimated with Monte Carlo simulation" sort-key="estimated with Monte Carlo simulation" parent="sicp-index-24ab931a4ec13a7d"}
:::

::: tp-index {ref="sicp-index-24ab931a4ec13a7d" title="definite integral" sort-key="definite integral"}
:::

::: tp-index {ref="sicp-index-a274ed4e54760941" title="functional programming and" sort-key="functional programming and" parent="sicp-index-8a696a3750bb1222"}
:::

::: tp-index {ref="sicp-index-8a696a3750bb1222" title="time" sort-key="time"}
:::

::: tp-index {ref="sicp-index-d3e45cb9aa17fdb4" title="time and" sort-key="time and" parent="sicp-index-06a3939225039b27"}
:::

::: tp-index {ref="sicp-index-f88ac8dec5bcfaa1" title="stream model" sort-key="stream model" parent="sicp-index-7933d1cd29dce6eb"}
:::

::: tp-index {ref="sicp-index-7933d1cd29dce6eb" title="bank account" sort-key="bank account"}
:::

::: tp-index {ref="sicp-index-8f4f61b3df30374a" title="make_simplified_withdraw" sort-key="make simplified withdraw"}
:::

::: tp-index {ref="sicp-index-78d51f01b70bb163" title="stream_withdraw" sort-key="stream withdraw"}
:::

::: tp-index {ref="sicp-index-b641e49e6631d94b" title="vanishes in stream formulation" sort-key="vanishes in stream formulation" parent="sicp-index-32fe42bfaceb7a1c"}
:::

::: tp-index {ref="sicp-index-32fe42bfaceb7a1c" title="state" sort-key="state"}
:::

::: tp-index {ref="sicp-index-a14367e33f7db3f3" title="functional" sort-key="functional" parent="sicp-index-414540259de3151b"}
:::

::: tp-index {ref="sicp-index-6f425d6bc20ddc6d" title="functional programming languages" sort-key="functional programming languages" parent="sicp-index-06a3939225039b27"}
:::

::: tp-index {ref="sicp-index-d388ba2990d0b67d" title="functional programming and" sort-key="functional programming and" parent="sicp-index-cee1ed48ad757ca8"}
:::

::: tp-index {ref="sicp-index-cee1ed48ad757ca8" title="concurrency" sort-key="concurrency"}
:::

::: tp-index {ref="sicp-index-cbe9cf29f2a6ad69" title="concurrency and" sort-key="concurrency and" parent="sicp-index-06a3939225039b27"}
:::

::: tp-index {ref="sicp-index-cdcc809c9093956e" title="inventor of" sort-key="inventor of" parent="sicp-index-54bf34f1f3abc663"}
:::

::: tp-index {ref="sicp-index-54bf34f1f3abc663" title="Fortran" sort-key="Fortran"}
:::

::: tp-index {ref="sicp-index-bfe346612835bb3a" title="Backus, John" sort-key="Backus, John"}
:::

::: tp-index {ref="sicp-index-ea1936024b4d85bd" title="Darlington, John" sort-key="Darlington, John"}
:::

::: tp-index {ref="sicp-index-314fc09788d48906" title="joint, modeled with streams" sort-key="joint, modeled with streams" parent="sicp-index-7933d1cd29dce6eb"}
:::

::: tp-index {ref="sicp-index-2bd798c7bd577f57" title="nondeterminism, in behavior of concurrent programs" sort-key="nondeterminism, in behavior of concurrent programs"}
:::

::: tp-index {ref="sicp-index-59338ceb9052a913" title="merging as a relation" sort-key="merging as a relation" parent="sicp-index-e0b128f46f6149c3"}
:::

::: tp-index {ref="sicp-index-2e74b29c21c06b10" title="along object boundaries" sort-key="along object boundaries" parent="sicp-index-5ac6f57eb5fb50e5"}
:::

::: tp-index {ref="sicp-index-573bb4ded5a3e422" title="quantum mechanics" sort-key="quantum mechanics"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="SICP-BIB-66" label="Landin 1965" id="bib-sicp-bib-66"}
Landin, Peter. 1965. A correspondence between Algol 60 and Church's lambda notation: Part I. *Communications of the ACM* 8(2):89–101.
:::

::: tp-biblio {ref="SICP-BIB-30" label="Friedman 1976" id="bib-sicp-bib-30"}
Friedman, Daniel P., and David S. Wise. 1976. CONS should not evaluate its arguments. In *Automata, Languages, and Programming: Third International Colloquium,* edited by S. Michaelson and R. Milner, pp. 257–284.
:::

::: tp-biblio {ref="ONE09" label="O'Neill 2009" id="bib-one09"}
O'Neill, Melissa E. 2009. The genuine sieve of Eratosthenes. *Journal of Functional Programming* 19(1):95–106.
:::

::: tp-biblio {ref="HAR60" label="Hardy 1960" id="bib-har60"}
Hardy, Godfrey H., and E. M. Wright. 1960. *An Introduction to the Theory of Numbers.* 4th edition. New York: Oxford University Press.
:::

::: tp-biblio {ref="TUR81" label="Turner 1981" id="bib-tur81"}
Turner, David. 1981. The future of applicative languages. In *Proceedings of the 3rd European Conference on Informatics,* Lecture Notes in Computer Science, volume 123. New York: Springer-Verlag, pp. 334–348.
:::

::: tp-biblio {ref="HAR21" label="Hardy 1921" id="bib-har21"}
Hardy, Godfrey H. 1921. Srinivasa Ramanujan. *Proceedings of the London Mathematical Society* XIX(2).
:::

::: tp-biblio {ref="GOR79" label="Gordon 1979" id="bib-gor79"}
Gordon, Michael, Robin Milner, and Christopher Wadsworth. 1979. *Edinburgh LCF.* Lecture Notes in Computer Science, volume 78. New York: Springer-Verlag.
:::

::: tp-biblio {ref="BAC78" label="Backus 1978" id="bib-bac78"}
Backus, John. 1978. Can programming be liberated from the von Neumann style? *Communications of the ACM* 21(8):613–641.
:::

::: tp-biblio {ref="HEN80" label="Henderson 1980" id="bib-hen80"}
Henderson, Peter. 1980. *Functional Programming: Application and Implementation.* Englewood Cliffs, N.J.: Prentice-Hall.
:::

::: tp-biblio {ref="DAR82" label="Darlington 1982" id="bib-dar82"}
Darlington, John, Peter Henderson, and David Turner. 1982. *Functional Programming and Its Applications.* New York: Cambridge University Press.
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
