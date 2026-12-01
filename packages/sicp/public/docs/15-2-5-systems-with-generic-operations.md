---
exerciseNumbering:
  enabled: true
  start: 77
  prefix: "2."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [2, 5]
figureNumbering:
  enabled: true
  start: 23
  prefix: "2."
math: latexmath
---

## Systems with Generic Operations {#2.5-systems-with-generic-operations}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 195](original/sicp.pdf#page=195)

In the previous section, we saw how to design systems in which data objects can be represented in more than one way. The key idea is to link the code that specifies the data operations to the several representations by means of generic interface procedures. Now we will see how to use this same idea not only to define operations that are generic over different representations but also to define operations that are:tp-ref:{href="!sicp-index-a6dac3aaea6f3347" silent id="index-occ-1348"} generic over different kinds of arguments. We have already seen several different packages of arithmetic operations: the primitive arithmetic (`+`, `-`, `*`, `/`) built into our language, the rational-number arithmetic (`add-rat`,`sub-rat`,`mul-rat`,`div-rat`) of section 2.1.1, and the complex-number arithmetic that we implemented in section 2.4.3. We will now use data-directed techniques to construct a package of arithmetic operations that incorporates all the arithmetic packages we have already constructed.

Figure 2.23 shows the structure of the system we shall build. Notice the:tp-ref:{href="!sicp-index-4437378feefa5d39" silent id="index-occ-1349"} abstraction barriers. From the perspective of someone using "numbers," there is a single procedure`add` that operates on whatever numbers are supplied. `Add` is part of a generic interface that allows the separate ordinary-arithmetic, rational-arithmetic, and complex-arithmetic packages to be accessed uniformly by programs that use numbers. Any individual arithmetic package (such as the complex package) may itself be accessed through generic procedures (such as `add-complex`) that combine packages designed for different representations (such as rectangular and polar). Moreover, the structure of the system is additive, so that one can design the individual arithmetic packages separately and combine them to produce a generic arithmetic system.:tp-ref:{href="!sicp-index-0aed9dfbedaafd81" silent id="index-occ-1350" data-index-range="end"}



:::::::: figure {id="sicp-figure-2-23" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-64.svg)

::::::: figcaption
Generic arithmetic system.
:::::::
::::::::



### Generic Arithmetic Operations:tp-ref:{href="!sicp-index-af97f3ad03dc74d2" silent id="index-occ-1351" data-index-range="start"} {#2.5.1-generic-arithmetic-operations}

The task of designing generic arithmetic operations is analogous to that of designing the generic complex-number operations. We would like, for instance, to have a generic addition procedure`add` that acts like ordinary primitive addition `+` on ordinary numbers, like `add-rat` on rational numbers, and like `add-complex` on complex numbers. We can implement `add`, and the other generic arithmetic operations, by following the same strategy we used in section 2.4.3 to implement the generic selectors for complex numbers. We will attach a type tag to each kind of number and cause the generic procedure to dispatch to an appropriate package according to the data type of its arguments.

The generic arithmetic procedures are defined as follows::tp-ref:{href="!sicp-index-f08a721e62bfd668" silent id="index-occ-1352"}:tp-ref:{href="!sicp-index-1eea9aba1fad2c8a" silent id="index-occ-1353"}:tp-ref:{href="!sicp-index-89336443b3c470e7" silent id="index-occ-1354"}:tp-ref:{href="!sicp-index-da34b37d3937eb57" silent id="index-occ-1355"}

```scheme
(define (add x y) (apply-generic 'add x y))
(define (sub x y) (apply-generic 'sub x y))
(define (mul x y) (apply-generic 'mul x y))
(define (div x y) (apply-generic 'div x y))
```

We begin by installing a package for handling:tp-ref:{href="!sicp-index-5072574457d5236e" silent id="index-occ-1356"}:tp-ref:{href="!sicp-index-ca9f0f35ac283542" silent id="index-occ-1357"} *ordinary* numbers, that is, the primitive numbers of our language. We will tag these with the symbol `scheme-number`. The arithmetic operations in this package are the primitive arithmetic procedures (so there is no need to define extra procedures to handle the untagged numbers). Since these operations each take two arguments, they are installed in the table keyed by the list `(scheme-number scheme-number)`::tp-ref:{href="!sicp-index-b770057015c8a0d9" silent id="index-occ-1358"}:tp-ref:{href="!sicp-index-ace6566071c93112" silent id="index-occ-1359"}:tp-ref:{href="!sicp-index-a95ac7cd2d69f9f8" silent id="index-occ-1360"}

```scheme
(define (install-scheme-number-package)
  (define (tag x)
    (attach-tag 'scheme-number x))    
  (put 'add '(scheme-number scheme-number)
    (lambda (x y) (tag (+ x y))))
  (put 'sub '(scheme-number scheme-number)
    (lambda (x y) (tag (- x y))))
  (put 'mul '(scheme-number scheme-number)
    (lambda (x y) (tag (* x y))))
  (put 'div '(scheme-number scheme-number)
    (lambda (x y) (tag (/ x y))))
  (put 'make 'scheme-number
    (lambda (x) (tag x)))
  'done)
```

Users of the Scheme-number package will create (tagged) ordinary numbers by means of the procedure::tp-ref:{href="!sicp-index-8dde4e88793b61ba" silent id="index-occ-1361"}

```scheme
(define (make-scheme-number n)
  ((get 'make 'scheme-number) n))
```

Now that the framework of the generic arithmetic system is in place, we can readily include new kinds of numbers. Here is a package that performs rational arithmetic. Notice that, as a benefit of additivity, we can use without modification the rational-number code from section 2.1.1 as the internal procedures in the package::tp-ref:{href="!sicp-index-35686c02d46ee2fb" silent id="index-occ-1362"}:tp-ref:{href="!sicp-index-0ae73b52df59d0a4" silent id="index-occ-1363"}:tp-ref:{href="!sicp-index-f1d7b8cdf3c7a510" silent id="index-occ-1364"}:tp-ref:{href="!sicp-index-95e8eb04781fdf5b" silent id="index-occ-1365"}:tp-ref:{href="!sicp-index-2e001da3dd3e27af" silent id="index-occ-1366"}

```scheme
(define (install-rational-package)
  ;; internal procedures
  (define (numer x) (car x))
  (define (denom x) (cdr x))
  (define (make-rat n d)
    (let ((g (gcd n d)))
      (cons (/ n g) (/ d g))))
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

  ;; interface to rest of the system
  (define (tag x) (attach-tag 'rational x))
  (put 'add '(rational rational)
    (lambda (x y) (tag (add-rat x y))))
  (put 'sub '(rational rational)
    (lambda (x y) (tag (sub-rat x y))))
  (put 'mul '(rational rational)
    (lambda (x y) (tag (mul-rat x y))))
  (put 'div '(rational rational)
    (lambda (x y) (tag (div-rat x y))))

  (put 'make 'rational
    (lambda (n d) (tag (make-rat n d))))
  'done)

(define (make-rational n d)
  ((get 'make 'rational) n d))
```

We can install a similar package to handle complex numbers, using the tag `complex`. In creating the package, we extract from the table the operations `make-from-real-imag` and `make-from-mag-ang` that were defined by the rectangular and polar packages.:tp-ref:{href="!sicp-index-ba7f034337517619" silent id="index-occ-1367"} Additivity permits us to use, as the internal operations, the same `add-complex`,`sub-complex`,`mul-complex`, and `div-complex`procedures from section 2.4.1.:tp-ref:{href="!sicp-index-8ae785e9547153cc" silent id="index-occ-1368"}:tp-ref:{href="!sicp-index-08d47b25d2503e4e" silent id="index-occ-1369"}:tp-ref:{href="!sicp-index-30a45974efeb7e2d" silent id="index-occ-1370"}:tp-ref:{href="!sicp-index-3ecf3b6b9a2239dc" silent id="index-occ-1371"}

```scheme
(define (install-complex-package)
  ;; imported procedures from rectangular and polar packages
  (define (make-from-real-imag x y)
    ((get 'make-from-real-imag 'rectangular) x y))
  (define (make-from-mag-ang r a)
    ((get 'make-from-mag-ang 'polar) r a))

  ;; internal procedures
  (define (add-complex z1 z2)
    (make-from-real-imag (+ (real-part z1) (real-part z2))
                         (+ (imag-part z1) (imag-part z2))))
  (define (sub-complex z1 z2)
    (make-from-real-imag (- (real-part z1) (real-part z2))
                         (- (imag-part z1) (imag-part z2))))
  (define (mul-complex z1 z2)
    (make-from-mag-ang (* (magnitude z1) (magnitude z2))
                       (+ (angle z1) (angle z2))))
  (define (div-complex z1 z2)
    (make-from-mag-ang (/ (magnitude z1) (magnitude z2))
                       (- (angle z1) (angle z2))))

  ;; interface to rest of the system
  (define (tag z) (attach-tag 'complex z))
  (put 'add '(complex complex)
    (lambda (z1 z2) (tag (add-complex z1 z2))))
  (put 'sub '(complex complex)
    (lambda (z1 z2) (tag (sub-complex z1 z2))))
  (put 'mul '(complex complex)
    (lambda (z1 z2) (tag (mul-complex z1 z2))))
  (put 'div '(complex complex)
    (lambda (z1 z2) (tag (div-complex z1 z2))))
  (put 'make-from-real-imag 'complex
    (lambda (x y) (tag (make-from-real-imag x y))))
  (put 'make-from-mag-ang 'complex
    (lambda (r a) (tag (make-from-mag-ang r a))))
  'done)
```

Programs outside the complex-number package can construct complex numbers either from real and imaginary parts or from magnitudes and angles. Notice how the underlying procedures, originally defined in the rectangular and polar packages, are exported to the complex package, and exported from there to the outside world.:tp-ref:{href="!sicp-index-3594aa7a3550b121" silent id="index-occ-1372"}:tp-ref:{href="!sicp-index-8e9fca08b038f76f" silent id="index-occ-1373"}

```scheme
(define (make-complex-from-real-imag x y)
  ((get 'make-from-real-imag 'complex) x y))

(define (make-complex-from-mag-ang r a)
  ((get 'make-from-mag-ang 'complex) r a))
```

What we have here is a:tp-ref:{href="!sicp-index-3ce9b462b7999569" silent id="index-occ-1374"} two-level tag system. A typical complex number, such as :latexmath:`3+4i` in rectangular form, would be represented as shown in figure 2.24. The outer tag (`complex`) is used to direct the number to the complex package. Once within the complex package, the next tag (`rectangular`) is used to direct the number to the rectangular package. In a large and complicated system there might be many levels, each interfaced with the next by means of generic operations. As a data object is passed "downward," the outer tag that is used to direct it to the appropriate package is stripped off (by applying `contents`) and the next level of tag (if any) becomes visible to be used for further dispatching.



:::::::: figure {id="sicp-figure-2-24" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-65.svg)

::::::: figcaption
Representation of :latexmath:`3+4i` in rectangular form.
:::::::
::::::::



In the above packages, we used `add-rat`,`add-complex`, and the other arithmetic procedures exactly as originally written. Once these declarations are internal to different installation procedures, however, they no longer need names that are distinct from each other: we could simply name them `add`, `sub`, `mul`, and `div` in both packages.


:strong:` `{id="sicp-exercise-2-77" data-sicp-exercise data-numbering="exercise"} Louis Reasoner tries to evaluate the expression `(magnitude z)` where `z` is the object shown in figure 2.24. To his surprise, instead of the answer :latexmath:`5` he gets an error message from `apply-generic`, saying there is no method for the operation `magnitude` on the types `(complex)`. He shows this interaction to Alyssa P. Hacker, who says "The problem is that the complex-number selectors were never defined for `complex` numbers, just for `polar` and `rectangular` numbers. All you have to do to make this work is add the following to the `complex` package:"

```scheme
(put 'real-part '(complex) real-part)
(put 'imag-part '(complex) imag-part)
(put 'magnitude '(complex) magnitude)
(put 'angle '(complex) angle)
```

Describe in detail why this works. As an example, trace through all the procedures called in evaluating the expression `(magnitude z)` where `z` is the object shown in figure 2.24. In particular, how many times is `apply-generic` invoked? What procedure is dispatched to in each case?


::: tp-scheme-interpreter-question {id="sicp-exercise-2-78" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-78.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-79" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-79.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-80" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-80.md"}
:::

:tp-ref:{href="!sicp-index-af97f3ad03dc74d2" silent id="index-occ-1386" data-index-range="end"}

### Combining Data of Different Types {#2.5.2-combining-data-of-different-types}

We have seen how to define a unified arithmetic system that encompasses ordinary numbers, complex numbers, rational numbers, and any other type of number we might decide to invent, but we have ignored an important issue. The operations we have defined so far treat the different data types as being completely independent. Thus, there are separate packages for adding, say, two ordinary numbers, or two complex numbers. What we have not yet considered is the fact that it is meaningful to define operations that cross the type boundaries, such as the addition of a complex number to an ordinary number. We have gone to great pains to introduce barriers between parts of our programs so that they can be developed and understood separately. We would like to introduce the cross-type operations in some carefully controlled way, so that we can support them without seriously violating our module boundaries.

One way to handle:tp-ref:{href="!sicp-index-7bc28a30929a3740" silent id="index-occ-1387"}:tp-ref:{href="!sicp-index-f02b9c8a393149b2" silent id="index-occ-1388"}:tp-ref:{href="!sicp-index-08bba5e6c811e10e" silent id="index-occ-1389"} cross-type operations is to design a different procedure for each possible combination of types for which the operation is valid. For example, we could extend the complex-number package so that it provides a procedure for adding complex numbers to ordinary numbers and installs this in the table using the tag `(complex scheme-number)`::tp-ref:{href="^2-49"}:tp-ref:{href="!sicp-index-b995b8c6724f791d" silent id="index-occ-1390"}

```scheme
;; to be included in the complex package
(define (add-complex-to-schemenum z x)
  (make-from-real-imag (+ (real-part z) x)
                       (imag-part z)))

(put 'add '(complex scheme-number)
     (lambda (z x) (tag (add-complex-to-schemenum z x))))
```

This technique works, but it is cumbersome. With such a system, the cost of introducing a new type is not just the construction of the package of procedures for that type but also the construction and installation of the procedures that implement the cross-type operations. This can easily be much more code than is needed to define the operations on the type itself. The method also undermines our ability to combine separate packages additively, or least to limit the extent to which the implementors of the individual packages need to take account of other packages. For instance, in the example above, it seems reasonable that handling mixed operations on complex numbers and ordinary numbers should be the responsibility of the complex-number package. Combining rational numbers and complex numbers, however, might be done by the complex package, by the rational package, or by some third package that uses operations extracted from these two packages. Formulating coherent policies on the division of responsibility among packages can be an overwhelming task in designing systems with many packages and many cross-type operations.

#### Coercion:tp-ref:{href="!sicp-index-cd82a07379233e8e" silent id="index-occ-1391" data-index-range="start"} {.unnumbered}

In the general situation of completely unrelated operations acting on completely unrelated types, implementing explicit cross-type operations, cumbersome though it may be, is the best that one can hope for. Fortunately, we can usually do better by taking advantage of additional structure that may be latent in our type system. Often the different data types are not completely independent, and there may be ways by which objects of one type may be viewed as being of another type. This process is called *coercion*. For example, if we are asked to arithmetically combine an ordinary number with a complex number, we can view the ordinary number as a complex number whose imaginary part is zero. This transforms the problem to that of combining two complex numbers, which can be handled in the ordinary way by the complex-arithmetic package.

In general, we can implement this idea by designing:tp-ref:{href="!sicp-index-962402f2f12c8e67" silent id="index-occ-1392"} coercion procedures that transform an object of one type into an equivalent object of another type. Here is a typical coercion procedure, which transforms a given ordinary number to a complex number with that real part and zero imaginary part::tp-ref:{href="!sicp-index-a6b7741cf0d9cc39" silent id="index-occ-1393"}



:tp-ref:{href="!sicp-index-eb0ecf83285513f6" silent id="index-occ-1394"}:tp-ref:{href="!sicp-index-deedbbcb6d38b2a6" silent id="index-occ-1395"}

```scheme
(define (scheme-number->complex n)
  (make-complex-from-real-imag (contents n) 0))
```

We install these coercion procedures in a special coercion table, indexed under the names of the two types:

```scheme
(put-coercion 'scheme-number 'complex scheme-number->complex)
```

(We assume that there are `put-coercion` and `get-coercion`procedures available for manipulating this table.) Generally some of the slots in the table will be empty, because it is not generally possible to coerce an arbitrary data object of each type into all other types. For example, there is no way to coerce an arbitrary complex number to an ordinary number, so there will be no general `complex->scheme-number`procedure included in the table.

Once the coercion table has been set up, we can handle coercion in a uniform manner by modifying the `apply-generic`procedure of section 2.4.3. When asked to apply an operation, we first check whether the operation is defined for the arguments' types, just as before. If so, we dispatch to the procedure found in the operation-and-type table. Otherwise, we try coercion. For simplicity, we consider only the case where there are two arguments.:tp-ref:{href="^2-50"} We check the coercion table to see if objects of the first type can be coerced to the second type. If so, we coerce the first argument and try the operation again. If objects of the first type cannot in general be coerced to the second type, we try the coercion the other way around to see if there is a way to coerce the second argument to the type of the first argument. Finally, if there is no known way to coerce either type to the other type, we give up. Here is the procedure::tp-ref:{href="!sicp-index-cd5e9bb7e666d255" silent id="index-occ-1396"}

```scheme
(define (apply-generic op . args)
  (let ((type-tags (map type-tag args)))
    (let ((proc (get op type-tags)))
      (if proc
        (apply proc (map contents args))
        (if (= (length args) 2)
          (let ((type1 (car type-tags))
                 (type2 (cadr type-tags))
                 (a1 (car args))
                 (a2 (cadr args)))
            (let ((t1->t2 (get-coercion type1 type2))
                  (t2->t1 (get-coercion type2 type1)))
              (cond (t1->t2
                      (apply-generic op (t1->t2 a1) a2))
                    (t2->t1
                      (apply-generic op a1 (t2->t1 a2)))
                    (else
                      (error "No method for these types"
                        (list op type-tags))))))
          (error "No method for these types"
            (list op type-tags)))))))
```

This coercion scheme has many advantages over the method of defining explicit cross-type operations, as outlined above. Although we still need to write coercion procedures to relate the types (possibly :latexmath:`n^2`procedures for a system with :latexmath:`n` types), we need to write only one procedure for each pair of types rather than a different procedure for each collection of types and each generic operation.:tp-ref:{href="^2-51"} What we are counting on here is the fact that the appropriate transformation between types depends only on the types themselves, not on the operation to be applied.

On the other hand, there may be applications for which our coercion scheme is not general enough. Even when neither of the objects to be combined can be converted to the type of the other it may still be possible to perform the operation by converting both objects to a third type. In order to deal with such complexity and still preserve modularity in our programs, it is usually necessary to build systems that take advantage of still further structure in the relations among types, as we discuss next.

#### Hierarchies of types:tp-ref:{href="!sicp-index-cc38155e758b44a2" silent id="index-occ-1397" data-index-range="start"}:tp-ref:{href="!sicp-index-4b305cc78b43a0db" silent id="index-occ-1398" data-index-range="start"} {.unnumbered}

The coercion scheme presented above relied on the existence of natural relations between pairs of types. Often there is more "global" structure in how the different types relate to each other. For instance, suppose we are building a generic arithmetic system to handle integers, rational numbers, real numbers, and complex numbers. In such a system, it is quite natural to regard an integer as a special kind of rational number, which is in turn a special kind of real number, which is in turn a special kind of complex number. What we actually have is a so-called *hierarchy of types*, in which, for example, integers are a:tp-ref:{href="!sicp-index-4a19a3ecea1585b7" silent id="index-occ-1399"}:tp-ref:{href="!sicp-index-c748e489ea779b16" silent id="index-occ-1400"} *subtype* of rational numbers (i.e., any operation that can be applied to a rational number can automatically be applied to an integer). Conversely, we say that rational numbers form a:tp-ref:{href="!sicp-index-f1443ca18d2bb2db" silent id="index-occ-1401"}:tp-ref:{href="!sicp-index-e9543cc21e377335" silent id="index-occ-1402"} *supertype* of integers. The particular hierarchy we have here is of a very simple kind, in which each type has at most one supertype and at most one subtype. Such a structure, called a *tower*, is illustrated in figure 2.25.



:::::::: figure {id="sicp-figure-2-25" data-sicp-figure data-numbering="figure"}
:tp-ref:{href="!sicp-index-48f2c606162378cc" silent id="index-occ-1403"}:tp-ref:{href="!sicp-index-1a1abe9be134819d" silent id="index-occ-1404"}

![](docs/img_original/ch2-Z-G-66.svg)

::::::: figcaption
A tower of types.
:::::::
::::::::



If we have a tower structure, then we can greatly simplify the problem of adding a new type to the hierarchy, for we need only specify how the new type is embedded in the next supertype above it and how it is the supertype of the type below it. For example, if we want to add an integer to a complex number, we need not explicitly define a special coercion procedure`integer->complex`. Instead, we define how an integer can be transformed into a rational number, how a rational number is transformed into a real number, and how a real number is transformed into a complex number. We then allow the system to transform the integer into a complex number through these steps and then add the two complex numbers.:tp-ref:{href="!sicp-index-91168cdf4266b462" silent id="index-occ-1405"}:tp-ref:{href="!sicp-index-ddcb977ddca114ba" silent id="index-occ-1406"}

We can redesign our `apply-generic`procedure in the following way: For each type, we need to supply a `raise`procedure, which "raises" objects of that type one level in the tower. Then when the system is required to operate on objects of different types it can successively raise the lower types until all the objects are at the same level in the tower. (Exercises 2.83 and  2.84 concern the details of implementing such a strategy.)

Another advantage of a tower is that we can easily implement the notion that every type "inherits" all operations defined on a supertype. For instance, if we do not supply a special procedure for finding the real part of an integer, we should nevertheless expect that `real-part` will be defined for integers by virtue of the fact that integers are a subtype of complex numbers. In a tower, we can arrange for this to happen in a uniform way by modifying `apply-generic`. If the required operation is not directly defined for the type of the object given, we raise the object to its supertype and try again. We thus crawl up the tower, transforming our argument as we go, until we either find a level at which the desired operation can be performed or hit the top (in which case we give up).:tp-ref:{href="!sicp-index-408d3f1da6a2b01a" silent id="index-occ-1407"}

Yet another advantage of a tower over a more general hierarchy is that it gives us a simple way to "lower" a data object to the simplest representation. For example, if we add :latexmath:`2+3i` to :latexmath:`4-3i`, it would be nice to obtain the answer as the integer 6 rather than as the complex number :latexmath:`6+0i`. Exercise 2.85 discusses a way to implement such a lowering operation. (The trick is that we need a general way to distinguish those objects that can be lowered, such as :latexmath:`6+0i`, from those that cannot, such as :latexmath:`6+2i`.)

#### Inadequacies of hierarchies:tp-ref:{href="!sicp-index-aa03caacc29e3e88" silent id="index-occ-1408"} {.unnumbered}

If the data types in our system can be naturally arranged in a tower, this greatly simplifies the problems of dealing with generic operations on different types, as we have seen. Unfortunately, this is usually not the case. Figure 2.26 illustrates a more complex arrangement of mixed types, this one showing relations among different types of geometric figures. We see that, in general,:tp-ref:{href="!sicp-index-0b973e867fccd471" silent id="index-occ-1409"}:tp-ref:{href="!sicp-index-8d004a4f5d449368" silent id="index-occ-1410"}:tp-ref:{href="!sicp-index-67a706fdf65e9fd3" silent id="index-occ-1411"} a type may have more than one subtype. Triangles and quadrilaterals, for instance, are both subtypes of polygons. In addition, a type may have more than one supertype. For example, an isosceles right triangle may be regarded either as an isosceles triangle or as a right triangle. This multiple-supertypes issue is particularly thorny, since it means that there is no unique way to "raise" a type in the hierarchy. Finding the "correct" supertype in which to apply an operation to an object may involve considerable searching through the entire type network on the part of a procedure such as `apply-generic`. Since there generally are multiple subtypes for a type, there is a similar problem in coercing a value "down" the type hierarchy. Dealing with large numbers of interrelated types while still preserving modularity in the design of large systems is very difficult, and is an area of much current research.:tp-ref:{href="^2-52"}



:::::::: figure {id="sicp-figure-2-26" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-67.svg)

::::::: figcaption
Relations among types of geometric figures.
:::::::
::::::::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-81" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-81.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-82" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-82.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-83" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-83.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-84" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-84.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-85" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-85.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-86" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-86.md"}
:::

:tp-ref:{href="!sicp-index-cd82a07379233e8e" silent id="index-occ-1424" data-index-range="end"}:tp-ref:{href="!sicp-index-cc38155e758b44a2" silent id="index-occ-1425" data-index-range="end"}:tp-ref:{href="!sicp-index-4b305cc78b43a0db" silent id="index-occ-1426" data-index-range="end"}

::::: tp-note {ref="2-49" number="49" id="note-2-49"}
We also have to supply an almost identical procedure to handle the types  
`(scheme_number complex)`.
:::::

::::: tp-note {ref="2-50" number="50" id="note-2-50"}
See exercise 2.82 for generalizations.
:::::

::::: tp-note {ref="2-51" number="51" id="note-2-51"}
If we are clever, we can usually get by with fewer than :latexmath:`n^2` coercion procedures. For instance, if we know how to convert from type 1 to type 2 and from type 2 to type 3, then we can use this knowledge to convert from type 1 to type 3. This can greatly decrease the number of coercion procedures we need to supply explicitly when we add a new type to the system. If we are willing to build the required amount of sophistication into our system, we can have it search the "graph" of relations among types and automatically generate those coercion procedures that can be inferred from the ones that are supplied explicitly.
:::::

::::: tp-note {ref="2-52" number="52" id="note-2-52"}
This statement, which also appears in the first edition of this book, is just as true now as it was when we wrote it twelve years ago. Developing a useful, general framework for expressing the relations among different types of entities (what philosophers call "ontology") seems intractably difficult. The main difference between the confusion that existed ten years ago and the confusion that exists now is that now a variety of inadequate ontological theories have been embodied in a plethora of correspondingly inadequate programming languages. For example, much of the complexity of:tp-ref:{href="!sicp-index-13e051f987f6981a" silent id="index-occ-1412"}:tp-ref:{href="!sicp-index-50cd0bb6af47d1c7" silent id="index-occ-1413"}  object-oriented programming languages—and the subtle and confusing differences among contemporary object-oriented languages—centers on the treatment of generic operations on interrelated types. Our own discussion of computational objects in chapter 3 avoids these issues entirely. Readers familiar with object-oriented programming will notice that we have much to say in chapter 3 about local state, but we do not even mention "classes" or "inheritance." In fact, we suspect that these problems cannot be adequately addressed in terms of computer-language design alone, without also drawing on work in knowledge representation and automated reasoning.
:::::

::::: tp-note {ref="2-53" number="53" id="note-2-53"}
A real number can be projected to an integer using the:tp-ref:{href="!sicp-index-745aeb1bd0988635" silent id="index-occ-1422"}:tp-ref:{href="!sicp-index-1bcef36af72d6be6" silent id="index-occ-1423"} `round` primitive, which returns the closest integer to its argument.
:::::

### Example: Symbolic Algebra:tp-ref:{href="!sicp-index-873c9cbbca179cfa" silent id="index-occ-1427" data-index-range="start"} {#2.5.3-example%3A-symbolic-algebra}

The manipulation of symbolic algebraic expressions is a complex process that illustrates many of the hardest problems that occur in the design of large-scale systems. An:tp-ref:{href="!sicp-index-1a5508d19b2dde66" silent id="index-occ-1428"} algebraic expression, in general, can be viewed as a hierarchical structure, a tree of operators applied to operands. We can construct algebraic expressions by starting with a set of primitive objects, such as constants and variables, and combining these by means of algebraic operators, such as addition and multiplication. As in other languages, we form abstractions that enable us to refer to compound objects in simple terms. Typical abstractions in symbolic algebra are ideas such as linear combination, polynomial, rational function, or trigonometric function. We can regard these as compound "types," which are often useful for directing the processing of expressions. For example, we could describe the expression



```latexmath
x^{2}\, \sin (y^2+1)+x\, \cos 2y+\cos (y^3 -2y^2)
```



as a polynomial in :latexmath:`x` with coefficients that are trigonometric functions of polynomials in :latexmath:`y` whose coefficients are integers.

We will not attempt to develop a complete algebraic-manipulation system here. Such systems are exceedingly complex programs, embodying deep algebraic knowledge and elegant algorithms. What we will do is look at a simple but important part of algebraic manipulation: the arithmetic of polynomials. We will illustrate the kinds of decisions the designer of such a system faces, and how to apply the ideas of abstract data and generic operations to help organize this effort.

#### Arithmetic on polynomials:tp-ref:{href="!sicp-index-cb9832d2092ea7b2" silent id="index-occ-1429" data-index-range="start"}:tp-ref:{href="!sicp-index-aad5e634d0559974" silent id="index-occ-1430" data-index-range="start"} {.unnumbered}

Our first task in designing a system for performing arithmetic on polynomials is to decide just what a polynomial is. Polynomials are normally defined relative to certain variables (the:tp-ref:{href="!sicp-index-027254f92bcbc6d3" silent id="index-occ-1431"}:tp-ref:{href="!sicp-index-cf4c4a182f584348" silent id="index-occ-1432"} *indeterminates* of the polynomial). For simplicity, we will restrict ourselves to polynomials having just one indeterminate:tp-ref:{href="!sicp-index-c81034c2ff76cd8f" silent id="index-occ-1433"}:tp-ref:{href="!sicp-index-9e3f4bc973a7a4fd" silent id="index-occ-1434"} *(univariate polynomials*).:tp-ref:{href="^2-54"} We will define a polynomial to be a sum of terms, each of which is either a coefficient, a power of the indeterminate, or a product of a coefficient and a power of the indeterminate. A coefficient is defined as an algebraic expression that is not dependent upon the indeterminate of the polynomial. For example,



```latexmath
5x^2 +3x +7
```



is a simple polynomial in :latexmath:`x`, and



```latexmath
(y^2 +1)x^3 +(2y)x+1
```



is a polynomial in :latexmath:`x` whose coefficients are polynomials in :latexmath:`y`.

Already we are skirting some thorny issues. Is the first of these polynomials the same as the polynomial :latexmath:`5y^2 +3y +7`, or not? A reasonable answer might be "yes, if we are considering a polynomial purely as a mathematical function, but no, if we are considering a polynomial to be a syntactic form." The second polynomial is algebraically equivalent to a polynomial in :latexmath:`y` whose coefficients are polynomials in :latexmath:`x`. Should our system recognize this, or not? Furthermore, there are other ways to represent a polynomial—for example, as a product of factors, or (for a univariate polynomial) as the set of roots, or as a listing of the values of the polynomial at a specified set of points.:tp-ref:{href="^2-55"} We can finesse these questions by deciding that in our algebraic-manipulation system a "polynomial" will be a particular syntactic form, not its underlying mathematical meaning.

Now we must consider how to go about doing arithmetic on polynomials. In this simple system, we will consider only addition and multiplication. Moreover, we will insist that two polynomials to be combined must have the same indeterminate.

We will approach the design of our system by following the familiar discipline of data abstraction. We will represent polynomials using a data structure called a:tp-ref:{href="!sicp-index-8b5801c004da4fb6" silent id="index-occ-1436"} *poly*, which consists of a variable and a:tp-ref:{href="!sicp-index-9ce6c6e726bdaf9c" silent id="index-occ-1437"} collection of terms. We assume that we have selectors `variable` and `term-list` that extract those parts from a poly and a constructor `make-poly` that assembles a poly from a given variable and a term list. A variable will be just a symbol, so we can use the:tp-ref:{href="!sicp-index-2eff875a9923c2c8" silent id="index-occ-1438"} `same-variable?`procedure of section 2.3.2 to compare variables. The following procedures define:tp-ref:{href="!sicp-index-b3f3ff8f2c515cd6" silent id="index-occ-1439" data-index-range="start"}:tp-ref:{href="!sicp-index-71ede3d8c008f664" silent id="index-occ-1440" data-index-range="start"} addition and multiplication of polys::tp-ref:{href="!sicp-index-6396c64e69cd95c7" silent id="index-occ-1441"}:tp-ref:{href="!sicp-index-2c23fe2f89acc1cb" silent id="index-occ-1442"}

```scheme
(define (add-poly p1 p2)
  (if (same-variable? (variable p1) (variable p2))
    (make-poly (variable p1)
               (add-terms (term-list p1)
                          (term-list p2)))
  (error "Polys not in same var - - ADD-POLY"
         (list p1 p2))))

(define (mul-poly p1 p2)
  (if (same-variable? (variable p1) (variable p2))
    (make-poly (variable p1)
               (mul-terms (term-list p1)
                          (term-list p2)))
    (error "Polys not in same var - - MUL-POLY"
           (list p1 p2))))
```

To incorporate polynomials into our generic arithmetic system, we need to supply them with type tags. We'll use the tag `polynomial`, and install appropriate operations on tagged polynomials in the operation table. We'll embed all our code in an installation procedure for the polynomial package, similar to the ones in section 2.5.1:

(define (install-polynomial-package) ;; internal procedures ;; representation of poly (define (make-poly variable term-list) (cons variable term-list)) (define (variable p) (car p)) (define (term-list p) (cdr p)) :latexmath:`langle` procedures same-variable? and variable? from section 2.3.2 :latexmath:`\rangle` ;; representation of terms and term lists :latexmath:`langle` procedures adjoin-term :latexmath:`\ldots` coeff from text below :latexmath:`langle` (define (add-poly p1 p2) :latexmath:`\ldots`) :latexmath:`langle` procedures used by add-poly :latexmath:`langle` (define (mul-poly p1 p2) :latexmath:`\ldots`) :latexmath:`langle`procedures used by mul-poly :latexmath:`langle` ;; interface to rest of the system (define (tag p) (attach-tag 'polynomial p)) (put 'add '(polynomial polynomial) (lambda (p1 p2) (tag (add-poly p1 p2)))) (put 'mul '(polynomial polynomial) (lambda (p1 p2) (tag (mul-poly p1 p2)))) (put 'make 'polynomial (lambda (var terms) (tag (make-poly var terms)))) 'done)

Polynomial addition is performed termwise. Terms of the same order (i.e., with the same power of the indeterminate) must be combined. This is done by forming a new term of the same order whose coefficient is the sum of the coefficients of the addends. Terms in one addend for which there are no terms of the same order in the other addend are simply accumulated into the sum polynomial being constructed.

In order to manipulate term lists, we will assume that we have a constructor:tp-ref:{href="!sicp-index-ad1767c7b02d30b6" silent id="index-occ-1443"} `the-empty-termlist` that returns an empty term list and a constructor:tp-ref:{href="!sicp-index-7bcd80c913838ac4" silent id="index-occ-1444"} `adjoin-term` that adjoins a new term to a term list. We will also assume that we have a predicate:tp-ref:{href="!sicp-index-44f4dcf683c2a0e8" silent id="index-occ-1445"} `empty-termlist?` that tells if a given term list is empty, a selector:tp-ref:{href="!sicp-index-ebf4aa6c8d8dd41e" silent id="index-occ-1446"} `first-term` that extracts the highest-order term from a term list, and a selector:tp-ref:{href="!sicp-index-a139fea905e9cafa" silent id="index-occ-1447"} `rest-terms` that returns all but the highest-order term. To manipulate terms, we will suppose that we have a constructor:tp-ref:{href="!sicp-index-e013545212aa8a73" silent id="index-occ-1448"} `make-term` that constructs a term with given order and coefficient, and selectors:tp-ref:{href="!sicp-index-3a3119cb811187bd" silent id="index-occ-1449"} `order` and:tp-ref:{href="!sicp-index-3738a2a4496be498" silent id="index-occ-1450"} `coeff` that return, respectively, the order and the coefficient of the term. These operations allow us to consider both terms and term lists as data abstractions, whose concrete representations we can worry about separately.

Here is the procedure that constructs the term list for the sum of two polynomials::tp-ref:{href="^2-56"}:tp-ref:{href="!sicp-index-059f1c0c428cacc9" silent id="index-occ-1451"}

```scheme
(define (add-terms L1 L2)
          (cond ((empty-termlist? L1) L2)
          ((empty-termlist? L2) L1)
          (else
          (let ((t1 (first-term L1)) (t2 (first-term L2)))
          (cond ((> (order t1) (order t2))
          (adjoin-term
          t1 (add-terms (rest-terms L1) L2)))
          ((< (order t1) (order t2))
          (adjoin-term
          t2 (add-terms L1 (rest-terms L2))))
          (else
          (adjoin-term
          (make-term (order t1)
          (add (coeff t1) (coeff t2)))
          (add-terms (rest-terms L1)
          (rest-terms L2)))))))))
```

The most important point to note here is that we used the generic addition procedure:tp-ref:{href="!sicp-index-3cba940535e7af48" silent id="index-occ-1452"}`add` to add together the coefficients of the terms being combined. This has powerful consequences, as we will see below.

In order to multiply two term lists, we multiply each term of the first list by all the terms of the other list, repeatedly using `mul-term-by-all-terms`, which multiplies a given term by all terms in a given term list. The resulting term lists (one for each term of the first list) are accumulated into a sum. Multiplying two terms forms a term whose order is the sum of the orders of the factors and whose coefficient is the product of the coefficients of the factors::tp-ref:{href="!sicp-index-74656296f4c69e14" silent id="index-occ-1453"}

```scheme
(define (mul-terms L1 L2)
          (if (empty-termlist? L1)
          (the-empty-termlist)
          (add-terms (mul-term-by-all-terms (first-term L1) L2)
          (mul-terms (rest-terms L1) L2))))

          (define (mul-term-by-all-terms t1 L)
          (if (empty-termlist? L)
          (the-empty-termlist)
          (let ((t2 (first-term L)))
          (adjoin-term
          (make-term (+ (order t1) (order t2))
          (mul (coeff t1) (coeff t2)))
          (mul-term-by-all-terms t1 (rest-terms L))))))
```

This is really all there is to polynomial addition and multiplication. Notice that, since we operate on terms using the generic procedures:tp-ref:{href="!sicp-index-3cba940535e7af48" silent id="index-occ-1454"}:tp-ref:{href="!sicp-index-3c93ea39ac91ebb6" silent id="index-occ-1455"}`add` and `mul`, our polynomial package is automatically able to handle any type of coefficient that is known about by the generic arithmetic package. If we include a:tp-ref:{href="!sicp-index-fe5ebe54f55901d8" silent id="index-occ-1456"} coercion mechanism such as one of those discussed in section 2.5.2, then we also are automatically able to handle operations on polynomials of different coefficient types, such as



```latexmath
\begin{array}{l}
{\left[3x^2 +(2+3i)x+7\right] \cdot \left[x^4 +\frac{2}{3}x^2
+(5+3i)\right]}
\end{array}
```



Because we installed the polynomial addition and multiplication procedures`add-poly` and `mul-poly` in the generic arithmetic system as the `add` and `mul` operations for type `polynomial`, our system is also automatically able to handle polynomial operations such as



```latexmath
\begin{array}{l}
{\left[ (y+1)x^2 +(y^2 +1)x+(y-1)\right]\cdot \left[(y-2)x+(y^3 +7)\right]}
\end{array}
```



The reason is that when the system tries to combine coefficients, it will dispatch through `add` and `mul`. Since the coefficients are themselves polynomials (in :latexmath:`y`), these will be combined using `add-poly` and `mul-poly`. The result is a kind of:tp-ref:{href="!sicp-index-8f12b7cd100df956" silent id="index-occ-1457"}:tp-ref:{href="!sicp-index-10cb3c4c2f59cfde" silent id="index-occ-1458"} "data-directed recursion" in which, for example, a call to `mul-poly` will result in recursive calls to `mul-poly` in order to multiply the coefficients. If the coefficients of the coefficients were themselves polynomials (as might be used to represent polynomials in three variables), the data direction would ensure that the system would follow through another level of recursive calls, and so on through as many levels as the structure of the data dictates.:tp-ref:{href="^2-57"}:tp-ref:{href="!sicp-index-b3f3ff8f2c515cd6" silent id="index-occ-1459" data-index-range="end"}:tp-ref:{href="!sicp-index-71ede3d8c008f664" silent id="index-occ-1460" data-index-range="end"}

#### Representing term lists:tp-ref:{href="!sicp-index-e3075d061d8ee022" silent id="index-occ-1461" data-index-range="start"} {.unnumbered}

Finally, we must confront the job of implementing a good representation for term lists. A term list is, in effect, a set of coefficients keyed by the order of the term. Hence, any of the methods for representing sets, as discussed in section 2.3.3, can be applied to this task. On the other hand, our procedures`add-terms` and `mul-terms` always access term lists sequentially from highest to lowest order. Thus, we will use some kind of ordered list representation.

How should we structure the list that represents a term list? One consideration is the "density" of the polynomials we intend to manipulate. A polynomial is said to be:tp-ref:{href="!sicp-index-6fc07a42d77fdfef" silent id="index-occ-1462"}:tp-ref:{href="!sicp-index-4708a4dbe62cfc6e" silent id="index-occ-1463"} *dense* if it has nonzero coefficients in terms of most orders. If it has many zero terms it is said to be:tp-ref:{href="!sicp-index-4b76e3d852a2916d" silent id="index-occ-1464"}:tp-ref:{href="!sicp-index-c6c7f56575b1183e" silent id="index-occ-1465"} *sparse*. For example,



```latexmath
A:\quad x^5 +2x^4 +3x^2 -2x -5
```



is a dense polynomial, whereas



```latexmath
B:\quad x^{100} +2x^2 +1
```



is sparse.

The term lists of dense polynomials are most efficiently represented as lists of the coefficients. For example, :latexmath:`A` above would be nicely represented as `(1 2 0 3 -2 -5)`. The order of a term in this representation is the length of the sublist beginning with that term's coefficient, decremented by 1.:tp-ref:{href="^2-58"} This would be a terrible representation for a sparse polynomial such as :latexmath:`B`: There would be a giant list of zeros punctuated by a few lonely nonzero terms. A more reasonable representation of the term list of a sparse polynomial is as a list of the nonzero terms, where each term is a list containing the order of the term and the coefficient for that order. In such a scheme, polynomial :latexmath:`B` is efficiently represented as `((100 1) (2 2) (0 1))`. As most polynomial manipulations are performed on sparse polynomials, we will use this method. We will assume that term lists are represented as lists of terms, arranged from highest-order to lowest-order term. Once we have made this decision, implementing the selectors and constructors for terms and term lists is straightforward::tp-ref:{href="^2-59"}:tp-ref:{href="!sicp-index-7bcd80c913838ac4" silent id="index-occ-1466"}:tp-ref:{href="!sicp-index-ad1767c7b02d30b6" silent id="index-occ-1467"}:tp-ref:{href="!sicp-index-ebf4aa6c8d8dd41e" silent id="index-occ-1468"}:tp-ref:{href="!sicp-index-a139fea905e9cafa" silent id="index-occ-1469"}:tp-ref:{href="!sicp-index-44f4dcf683c2a0e8" silent id="index-occ-1470"}:tp-ref:{href="!sicp-index-e013545212aa8a73" silent id="index-occ-1471"}:tp-ref:{href="!sicp-index-3a3119cb811187bd" silent id="index-occ-1472"}:tp-ref:{href="!sicp-index-3738a2a4496be498" silent id="index-occ-1473"}

```scheme
(define (adjoin-term term term-list)
          (if (=zero? (coeff term))
          term-list
          (cons term term-list)))

          (define (the-empty-termlist) '())
          (define (first-term term-list) (car term-list))
          (define (rest-terms term-list) (cdr term-list))
          (define (empty-termlist? term-list) (null? term-list))

          (define (make-term order coeff) (list order coeff))
          (define (order term) (car term))
          (define (coeff term) (cadr term))
```

where `=zero?` is as defined in exercise 2.80. (See also exercise 2.87 below.)

Users of the polynomial package will create (tagged) polynomials by means of the procedure::tp-ref:{href="!sicp-index-94e591cd097b030b" silent id="index-occ-1474"}

```scheme
(define (make-polynomial var terms)
          ((get 'make 'polynomial) var terms))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-2-87" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-87.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-88" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-88.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-89" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-89.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-90" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-90.md"}
:::

:tp-ref:{href="!sicp-index-e3075d061d8ee022" silent id="index-occ-1478" data-index-range="end"}

::: tp-scheme-interpreter-question {id="sicp-exercise-2-91" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-91.md"}
:::



#### Hierarchies of types in symbolic algebra:tp-ref:{href="!sicp-index-025fa549388d5541" silent id="index-occ-1482" data-index-range="start"}:tp-ref:{href="!sicp-index-221d0909f79002b2" silent id="index-occ-1483" data-index-range="start"}:tp-ref:{href="!sicp-index-df0515d049a85ade" silent id="index-occ-1484" data-index-range="start"} {.unnumbered}

Our polynomial system illustrates how objects of one type (polynomials) may in fact be complex objects that have objects of many different types as parts. This poses no real difficulty in defining generic operations. We need only install appropriate generic operations for performing the necessary manipulations of the parts of the compound types. In fact, we saw that polynomials form a kind of "recursive data abstraction," in that parts of a polynomial may themselves be polynomials. Our generic operations and our data-directed programming style can handle this complication without much trouble.

On the other hand, polynomial algebra is a system for which the data types cannot be naturally arranged in a tower. For instance, it is possible to have polynomials in :latexmath:`x` whose coefficients are polynomials in :latexmath:`y`. It is also possible to have polynomials in :latexmath:`y` whose coefficients are polynomials in :latexmath:`x`. Neither of these types is "above" the other in any natural way, yet it is often necessary to add together elements from each set. There are several ways to do this. One possibility is to convert one polynomial to the type of the other by expanding and rearranging terms so that both polynomials have the same principal variable. One can impose a towerlike structure on this by ordering the variables and thus always converting any polynomial to a:tp-ref:{href="!sicp-index-673fe9e3678430b1" silent id="index-occ-1485"}:tp-ref:{href="!sicp-index-962b45d8f1614ea1" silent id="index-occ-1486"} "canonical form" with the highest-priority variable dominant and the lower-priority variables buried in the coefficients. This strategy works fairly well, except that the conversion may expand a polynomial unnecessarily, making it hard to read and perhaps less efficient to work with. The tower strategy is certainly not natural for this domain or for any domain where the user can invent new types dynamically using old types in various combining forms, such as trigonometric functions, power series, and integrals.

It should not be surprising that controlling:tp-ref:{href="!sicp-index-ca87a302d1028a00" silent id="index-occ-1487"} coercion is a serious problem in the design of large-scale algebraic-manipulation systems. Much of the complexity of such systems is concerned with relationships among diverse types. Indeed, it is fair to say that we do not yet completely understand coercion. In fact, we do not yet completely understand the concept of a data type. Nevertheless, what we know provides us with powerful structuring and modularity principles to support the design of large systems.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-92" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-92.md"}
:::

:tp-ref:{href="!sicp-index-025fa549388d5541" silent id="index-occ-1488" data-index-range="end"}:tp-ref:{href="!sicp-index-221d0909f79002b2" silent id="index-occ-1489" data-index-range="end"}:tp-ref:{href="!sicp-index-df0515d049a85ade" silent id="index-occ-1490" data-index-range="end"}

#### Extended exercise: Rational functions:tp-ref:{href="!sicp-index-fb8add89e8920cd4" silent id="index-occ-1491" data-index-range="start"}:tp-ref:{href="!sicp-index-e4cdede60a289ef6" silent id="index-occ-1492" data-index-range="start"}:tp-ref:{href="!sicp-index-cc231f6c6d08a1a9" silent id="index-occ-1493" data-index-range="start"} {.unnumbered}

We can extend our generic arithmetic system to include *rational functions*. These are "fractions" whose numerator and denominator are polynomials, such as



```latexmath
\begin{array}{l}
\dfrac{x+1}{x^3 -1}
\end{array}
```



The system should be able to add, subtract, multiply, and divide rational functions, and to perform such computations as



```latexmath
\begin{array}{lll}
\dfrac{x+1}{x^3 -1}+\dfrac{x}{x^2 -1} & = & \dfrac{x^3 +2x^2 +3x +1}{x^4 +
x^3 -x-1}
\end{array}
```



(Here the sum has been simplified by removing common factors. Ordinary "cross multiplication" would have produced a fourth-degree polynomial over a fifth-degree polynomial.)

If we modify our rational-arithmetic package so that it uses generic operations, then it will do what we want, except for the problem of reducing fractions to lowest terms.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-93" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-93.md"}
:::



We can reduce polynomial fractions to lowest terms using the same idea we used with integers: modifying `make-rat` to divide both the numerator and the denominator by their greatest common divisor. The notion of:tp-ref:{href="!sicp-index-596fe983aea9e1cc" silent id="index-occ-1494"}:tp-ref:{href="!sicp-index-d7e64ee8de7e0592" silent id="index-occ-1495" data-index-range="start"} "greatest common divisor" makes sense for polynomials. In fact, we can compute the GCD of two polynomials using essentially the same Euclid's Algorithm that works for integers.:tp-ref:{href="^2-60"} The integer version is

```scheme
(define (gcd a b)
          (if (= b 0)
          a
          (gcd b (remainder a b))))
```

Using this, we could make the obvious modification to define a GCD operation that works on term lists::tp-ref:{href="!sicp-index-0c9c92beeac1a6ac" silent id="index-occ-1500"}

```scheme
(define (gcd-terms a b)
          (if (empty-termlist? b)
          a
          (gcd-terms b (remainder-terms a b))))
```

where `remainder-terms` picks out the remainder component of the list returned by the term-list division operation `div-terms` that was implemented in exercise 2.91.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-94" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-94.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-95" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-95.md"}
:::



We can solve the problem exhibited in exercise 2.95 if we use the following modification of the GCD algorithm (which really works only in the case of polynomials with integer coefficients). Before performing any polynomial division in the GCD computation, we multiply the dividend by an integer constant factor, chosen to guarantee that no fractions will arise during the division process. Our answer will thus differ from the actual GCD by an integer constant factor, but this does not matter in the case of reducing rational functions to lowest terms; the GCD will be used to divide both the numerator and denominator, so the integer constant factor will cancel out.

More precisely, if :latexmath:`P` and :latexmath:`Q` are polynomials, let :latexmath:`O_1` be the order of :latexmath:`P` (i.e., the order of the largest term of :latexmath:`P`) and let :latexmath:`O_2` be the order of :latexmath:`Q`. Let :latexmath:`c` be the leading coefficient of :latexmath:`Q`. Then it can be shown that, if we multiply :latexmath:`P` by the:tp-ref:{href="!sicp-index-061f619d27ba5d5a" silent id="index-occ-1503"} *integerizing factor*:latexmath:`c^{1+O_{1} -O_{2}}`, the resulting polynomial can be divided by :latexmath:`Q` by using the `div-terms` algorithm without introducing any fractions. The operation of multiplying the dividend by this constant and then dividing is sometimes called the:tp-ref:{href="!sicp-index-f1b5ad3bf7d30d0f" silent id="index-occ-1504"} *pseudodivision* of :latexmath:`P` by :latexmath:`Q`. The remainder of the division is called the:tp-ref:{href="!sicp-index-efb58fd6fbf479c0" silent id="index-occ-1505"} *pseudoremainder*.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-96" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-96.md"}
:::

:tp-ref:{href="!sicp-index-d7e64ee8de7e0592" silent id="index-occ-1506" data-index-range="end"}:tp-ref:{href="!sicp-index-9f425e6440a89333" silent id="index-occ-1507" data-index-range="start"}:tp-ref:{href="!sicp-index-0fb2073303911233" silent id="index-occ-1508" data-index-range="start"}

Thus, here is how to reduce a rational function to lowest terms:
- Compute the GCD of the numerator and denominator, using the version of `gcd-terms` from exercise 2.96.
- When you obtain the GCD, multiply both numerator and denominator by the same integerizing factor before dividing through by the GCD, so that division by the GCD will not introduce any noninteger coefficients. As the factor you can use the leading coefficient of the GCD raised to the power :latexmath:`1+O_{1} -O_{2}`, where :latexmath:`O_{2}` is the order of the GCD and :latexmath:`O_{1}` is the maximum of the orders of the numerator and denominator. This will ensure that dividing the numerator and denominator by the GCD will not introduce any fractions.
- The result of this operation will be a numerator and denominator with integer coefficients. The coefficients will normally be very large because of all of the integerizing factors, so the last step is to remove the redundant factors by computing the (integer) greatest common divisor of all the coefficients of the numerator and the denominator and dividing through by this factor.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-97" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-97.md"}
:::



The GCD computation is at the heart of any system that does operations on rational functions. The algorithm used above, although mathematically straightforward, is extremely slow. The slowness is due partly to the large number of division operations and partly to the enormous size of the intermediate coefficients generated by the pseudodivisions.:tp-ref:{href="!sicp-index-9f425e6440a89333" silent id="index-occ-1509" data-index-range="end"}:tp-ref:{href="!sicp-index-0fb2073303911233" silent id="index-occ-1510" data-index-range="end"} One of the active areas in the development of algebraic-manipulation systems is the design of better algorithms for computing polynomial GCDs.:tp-ref:{href="^2-62"}:tp-ref:{href="!sicp-index-fb8add89e8920cd4" silent id="index-occ-1516" data-index-range="end"}:tp-ref:{href="!sicp-index-e4cdede60a289ef6" silent id="index-occ-1517" data-index-range="end"}:tp-ref:{href="!sicp-index-cc231f6c6d08a1a9" silent id="index-occ-1518" data-index-range="end"}:tp-ref:{href="!sicp-index-873c9cbbca179cfa" silent id="index-occ-1519" data-index-range="end"}:tp-ref:{href="!sicp-index-cb9832d2092ea7b2" silent id="index-occ-1520" data-index-range="end"}:tp-ref:{href="!sicp-index-aad5e634d0559974" silent id="index-occ-1521" data-index-range="end"}

::::: tp-note {ref="2-54" number="54" id="note-2-54"}
On the other hand, we will allow polynomials whose coefficients are themselves polynomials in other variables. This will give us essentially the same representational power as a full multivariate system, although it does lead to coercion problems, as discussed below.
:::::

::::: tp-note {ref="2-55" number="55" id="note-2-55"}
For univariate polynomials, giving the value of a polynomial at a given set of points can be a particularly good representation. This makes polynomial arithmetic extremely simple. To obtain, for example, the sum of two polynomials represented in this way, we need only add the values of the polynomials at corresponding points. To transform back to a more familiar representation, we can use the:tp-ref:{href="!sicp-index-7963c1d14015ba58" silent id="index-occ-1435"}  Lagrange interpolation formula, which shows how to recover the coefficients of a polynomial of degree :latexmath:`n` given the values of the polynomial at :latexmath:`n+1` points.
:::::

::::: tp-note {ref="2-56" number="56" id="note-2-56"}
This operation is very much like the ordered `union-set` operation we developed in exercise 2.62. In fact, if we think of the terms of the polynomial as a set ordered according to the power of the indeterminate, then the program that produces the term list for a sum is almost identical to `union-set`.
:::::

::::: tp-note {ref="2-57" number="57" id="note-2-57"}
To make this work completely smoothly, we should also add to our generic arithmetic system the ability to coerce a "number" to a polynomial by regarding it as a polynomial of degree zero whose coefficient is the number. This is necessary if we are going to perform operations such as 



```latexmath
{\left[ x^2 +(y+1)x+5\right]+ \left[ x^2 +2x+1\right]}
```



 which requires adding the coefficient :latexmath:`y+1` to the coefficient 2.
:::::

::::: tp-note {ref="2-58" number="58" id="note-2-58"}
In these polynomial examples, we assume that we have implemented the generic arithmetic system using the type mechanism suggested in exercise 2.78. Thus, coefficients that are ordinary numbers will be represented as the numbers themselves rather than as pairs whose `car` is the symbol `scheme-number`.
:::::

::::: tp-note {ref="2-59" number="59" id="note-2-59"}
Although we are assuming that term lists are ordered, we have implemented `adjoin-term` to simply `cons` the new term onto the existing term list.  We can get away with this so long as we guarantee that the procedures (such as `add-terms`) that use `adjoin-term` always call it with a higher-order term than appears in the list. If we did not want to make such a guarantee, we could have implemented `adjoin-term` to be similar to the `adjoin-set` constructor for the ordered-list representation of sets (exercise 2.61).
:::::

::::: tp-note {ref="2-60" number="60" id="note-2-60"}
The fact that:tp-ref:{href="!sicp-index-90f343163e13dec4" silent id="index-occ-1496"}:tp-ref:{href="!sicp-index-2b72906ef498a010" silent id="index-occ-1497"}  Euclid's Algorithm works for polynomials is formalized in algebra by saying that polynomials form a kind of algebraic domain called a:tp-ref:{href="!sicp-index-df267904f731d17a" silent id="index-occ-1498"}:tp-ref:{href="!sicp-index-587aa0313a042f8d" silent id="index-occ-1499"} *Euclidean ring*. A Euclidean ring is a domain that admits addition, subtraction, and commutative multiplication, together with a way of assigning to each element :latexmath:`x` of the ring a positive integer "measure":latexmath:`m(x)` with the properties that :latexmath:`m(xy)\geq m(x)` for any nonzero :latexmath:`x` and :latexmath:`y` and that, given any :latexmath:`x` and :latexmath:`y`, there exists a :latexmath:`q` such that :latexmath:`y=qx+r` and either :latexmath:`r=0` or :latexmath:`m(r) < m(x)`. From an abstract point of view, this is what is needed to prove that Euclid's Algorithm works. For the domain of integers, the measure :latexmath:`m` of an integer is the absolute value of the integer itself. For the domain of polynomials, the measure of a polynomial is its degree.
:::::

::::: tp-note {ref="2-61" number="61" id="note-2-61"}
In an implementation like MIT Scheme, this produces a polynomial that is indeed a divisor of :latexmath:`Q_1` and :latexmath:`Q_2`, but with rational coefficients. In many other Scheme systems, in which division of integers can produce limited-precision decimal numbers, we may fail to get a valid divisor.
:::::

::::: tp-note {ref="2-62" number="62" id="note-2-62"}
One extremely efficient and elegant method for computing:tp-ref:{href="!sicp-index-d7e64ee8de7e0592" silent id="index-occ-1511"}:tp-ref:{href="!sicp-index-c69a7d472c48f2e6" silent id="index-occ-1512"}:tp-ref:{href="!sicp-index-aaf2e7fc23fb6e54" silent id="index-occ-1513"}:tp-ref:{href="!sicp-index-eb10689ceb646791" silent id="index-occ-1514"}  polynomial GCDs was discovered by:tp-ref:{href="!sicp-index-920b0bf9aea0ced9" silent id="index-occ-1515"}  Richard :tp-ref:{href="@SICP-BIB-108" label="Zippel (1979)"}. The method is a probabilistic algorithm, as is the fast test for primality that we discussed in chapter 1. Zippel's book (:tp-ref:{href="@SICP-BIB-109" label="1993"}) describes this method, together with other ways to compute polynomial GCDs.
:::::



::: tp-index {ref="sicp-index-a6dac3aaea6f3347" title="generic" sort-key="generic" parent="sicp-index-7c3db73b4aef0fba" see-also='[{"ref":"sicp-index-af97f3ad03dc74d2","label":"generic arithmetic operations"}]'}
:::

::: tp-index {ref="sicp-index-7c3db73b4aef0fba" title="arithmetic" sort-key="arithmetic"}
:::

::: tp-index {ref="sicp-index-4437378feefa5d39" title="in generic arithmetic system" sort-key="in generic arithmetic system" parent="sicp-index-1e27f94fb61852de"}
:::

::: tp-index {ref="sicp-index-1e27f94fb61852de" title="abstraction barriers" sort-key="abstraction barriers"}
:::

::: tp-index {ref="sicp-index-0aed9dfbedaafd81" title="message passing" sort-key="message passing"}
:::

::: tp-index {ref="sicp-index-af97f3ad03dc74d2" title="generic arithmetic operations" sort-key="generic arithmetic operations"}
:::

::: tp-index {ref="sicp-index-f08a721e62bfd668" title="add (generic)" sort-key="add"}
:::

::: tp-index {ref="sicp-index-1eea9aba1fad2c8a" title="sub (generic)" sort-key="sub"}
:::

::: tp-index {ref="sicp-index-89336443b3c470e7" title="mul (generic)" sort-key="mul"}
:::

::: tp-index {ref="sicp-index-da34b37d3937eb57" title="div (generic)" sort-key="div"}
:::

::: tp-index {ref="sicp-index-5072574457d5236e" title="in generic arithmetic system" sort-key="generic" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-30744f19e46f474f" title="number(s)" sort-key="number(s)"}
:::

::: tp-index {ref="sicp-index-ca9f0f35ac283542" title="ordinary numbers (in generic arithmetic system)" sort-key="ordinary numbers (in generic arithmetic system)"}
:::

::: tp-index {ref="sicp-index-b770057015c8a0d9" title="JavaScript-number" sort-key="JavaScript number" parent="sicp-index-7b2aa63ef26dad0d"}
:::

::: tp-index {ref="sicp-index-7b2aa63ef26dad0d" title="package" sort-key="package"}
:::

::: tp-index {ref="sicp-index-ace6566071c93112" title="javascript_number package" sort-key="javascript number"}
:::

::: tp-index {ref="sicp-index-a95ac7cd2d69f9f8" title="install_javascript_number_package" sort-key="install javascript number package"}
:::

::: tp-index {ref="sicp-index-8dde4e88793b61ba" title="make_javascript_number" sort-key="make javascript number"}
:::

::: tp-index {ref="sicp-index-35686c02d46ee2fb" title="rational-number" sort-key="rational number" parent="sicp-index-7b2aa63ef26dad0d"}
:::

::: tp-index {ref="sicp-index-0ae73b52df59d0a4" title="rational package" sort-key="rational"}
:::

::: tp-index {ref="sicp-index-f1d7b8cdf3c7a510" title="interfaced to generic arithmetic system" sort-key="interfaced to generic arithmetic system" parent="sicp-index-0dacf3d609584dbb"}
:::

::: tp-index {ref="sicp-index-0dacf3d609584dbb" title="rational-number arithmetic" sort-key="rational number arithmetic"}
:::

::: tp-index {ref="sicp-index-95e8eb04781fdf5b" title="install_rational_package" sort-key="install rational package"}
:::

::: tp-index {ref="sicp-index-2e001da3dd3e27af" title="make_rational" sort-key="make rational"}
:::

::: tp-index {ref="sicp-index-ba7f034337517619" title="additivity" sort-key="additivity"}
:::

::: tp-index {ref="sicp-index-8ae785e9547153cc" title="complex-number" sort-key="complex number" parent="sicp-index-7b2aa63ef26dad0d"}
:::

::: tp-index {ref="sicp-index-08d47b25d2503e4e" title="complex package" sort-key="complex"}
:::

::: tp-index {ref="sicp-index-30a45974efeb7e2d" title="interfaced to generic arithmetic system" sort-key="interfaced to generic arithmetic system" parent="sicp-index-13b79597c9bc9be5"}
:::

::: tp-index {ref="sicp-index-13b79597c9bc9be5" title="complex-number arithmetic" sort-key="complex number arithmetic"}
:::

::: tp-index {ref="sicp-index-3ecf3b6b9a2239dc" title="install_complex_package" sort-key="install complex package"}
:::

::: tp-index {ref="sicp-index-3594aa7a3550b121" title="make_complex_from_real_imag" sort-key="make complex from real imag"}
:::

::: tp-index {ref="sicp-index-8e9fca08b038f76f" title="make_complex_from_mag_ang" sort-key="make complex from mag ang"}
:::

::: tp-index {ref="sicp-index-3ce9b462b7999569" title="two-level" sort-key="two level" parent="sicp-index-21ed7c9c81826c62"}
:::

::: tp-index {ref="sicp-index-21ed7c9c81826c62" title="type tag" sort-key="type tag"}
:::

::: tp-index {ref="sicp-index-a972b69e2a8a7a89" title="internal type system" sort-key="internal type system" parent="sicp-index-66ffc8074cda4564"}
:::

::: tp-index {ref="sicp-index-66ffc8074cda4564" title="JavaScript" sort-key="JavaScript"}
:::

::: tp-index {ref="sicp-index-85d2886b046a8f84" title="in JavaScript" sort-key="in JavaScript" parent="sicp-index-bd15f56a9e40d877"}
:::

::: tp-index {ref="sicp-index-bd15f56a9e40d877" title="data types" sort-key="data types"}
:::

::: tp-index {ref="sicp-index-4546abb706d61fc0" title="data types and" sort-key="data types and" parent="sicp-index-0f60496e9cf107ff"}
:::

::: tp-index {ref="sicp-index-0f60496e9cf107ff" title="is_number (primitive function)" sort-key="is number"}
:::

::: tp-index {ref="sicp-index-1bcc10ef4ee2789e" title="data types and" sort-key="data types and" parent="sicp-index-a5e169e8c856850f"}
:::

::: tp-index {ref="sicp-index-a5e169e8c856850f" title="is_string (primitive function)" sort-key="is string"}
:::

::: tp-index {ref="sicp-index-a2a334e5a3d96cb9" title="using JavaScript data types" sort-key="using JavaScript data types" parent="sicp-index-15cbed7617b83ff1"}
:::

::: tp-index {ref="sicp-index-15cbed7617b83ff1" title="attach_tag" sort-key="attach tag"}
:::

::: tp-index {ref="sicp-index-51b631f8e9b40d26" title="using JavaScript data types" sort-key="using JavaScript data types" parent="sicp-index-fbd42c817e36eaf4"}
:::

::: tp-index {ref="sicp-index-fbd42c817e36eaf4" title="type_tag" sort-key="type tag"}
:::

::: tp-index {ref="sicp-index-3bbbbd42c8a114c6" title="using JavaScript data types" sort-key="using JavaScript data types" parent="sicp-index-70a8a60309168c22"}
:::

::: tp-index {ref="sicp-index-70a8a60309168c22" title="contents" sort-key="contents"}
:::

::: tp-index {ref="sicp-index-30576084bbd93d27" title="is_equal (generic predicate)" sort-key="is equal"}
:::

::: tp-index {ref="sicp-index-6f6445b1fac2d63d" title="in generic arithmetic system" sort-key="generic" parent="sicp-index-e924864a25fceb13"}
:::

::: tp-index {ref="sicp-index-e924864a25fceb13" title="equality" sort-key="equality"}
:::

::: tp-index {ref="sicp-index-7268b68dd15cda1d" title="is_equal_to_zero (generic)" sort-key="is equal to zero"}
:::

::: tp-index {ref="sicp-index-0e88fa248cd299a1" title="zero test (generic)" sort-key="zero test (generic)"}
:::

::: tp-index {ref="sicp-index-7bc28a30929a3740" title="cross-type" sort-key="cross type" parent="sicp-index-8b5af50e6be2454c"}
:::

::: tp-index {ref="sicp-index-8b5af50e6be2454c" title="operation" sort-key="operation"}
:::

::: tp-index {ref="sicp-index-f02b9c8a393149b2" title="cross-type operations" sort-key="cross type operations"}
:::

::: tp-index {ref="sicp-index-08bba5e6c811e10e" title="cross-type operations" sort-key="cross type operations" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-e5148e0fd199259b" title="type(s)" sort-key="type(s)"}
:::

::: tp-index {ref="sicp-index-b995b8c6724f791d" title="add_complex_to_javascript_num" sort-key="add complex to javascript num"}
:::

::: tp-index {ref="sicp-index-cd82a07379233e8e" title="coercion" sort-key="coercion"}
:::

::: tp-index {ref="sicp-index-962402f2f12c8e67" title="procedure" sort-key="procedure" parent="sicp-index-cd82a07379233e8e"}
:::

::: tp-index {ref="sicp-index-a6b7741cf0d9cc39" title="javascript_number_to_complex" sort-key="javascript number to complex"}
:::

::: tp-index {ref="sicp-index-eb0ecf83285513f6" title="for coercion" sort-key="coercion" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-532a533aa4069a91" title="table" sort-key="table"}
:::

::: tp-index {ref="sicp-index-deedbbcb6d38b2a6" title="table" sort-key="table" parent="sicp-index-cd82a07379233e8e"}
:::

::: tp-index {ref="sicp-index-cd5e9bb7e666d255" title="with coercion" sort-key="with coercion" parent="sicp-index-3e5c9050b06a4b07"}
:::

::: tp-index {ref="sicp-index-3e5c9050b06a4b07" title="apply_generic" sort-key="apply generic"}
:::

::: tp-index {ref="sicp-index-cc38155e758b44a2" title="hierarchy of" sort-key="hierarchy of" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-4b305cc78b43a0db" title="hierarchy of types" sort-key="hierarchy of types"}
:::

::: tp-index {ref="sicp-index-4a19a3ecea1585b7" title="subtype" sort-key="subtype"}
:::

::: tp-index {ref="sicp-index-c748e489ea779b16" title="subtype" sort-key="subtype" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-f1443ca18d2bb2db" title="supertype" sort-key="supertype"}
:::

::: tp-index {ref="sicp-index-e9543cc21e377335" title="supertype" sort-key="supertype" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-48f2c606162378cc" title="tower of types" sort-key="tower of types"}
:::

::: tp-index {ref="sicp-index-1a1abe9be134819d" title="tower of" sort-key="tower of" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-91168cdf4266b462" title="raising" sort-key="raising" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-ddcb977ddca114ba" title="with tower of types" sort-key="with tower of types" parent="sicp-index-3e5c9050b06a4b07"}
:::

::: tp-index {ref="sicp-index-408d3f1da6a2b01a" title="lowering" sort-key="lowering" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-aa03caacc29e3e88" title="inadequacy of" sort-key="inadequacy of" parent="sicp-index-4b305cc78b43a0db"}
:::

::: tp-index {ref="sicp-index-0b973e867fccd471" title="multiple subtype and supertype" sort-key="multiple subtype and supertype" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-8d004a4f5d449368" title="multiple" sort-key="multiple" parent="sicp-index-f1443ca18d2bb2db"}
:::

::: tp-index {ref="sicp-index-67a706fdf65e9fd3" title="multiple" sort-key="multiple" parent="sicp-index-4a19a3ecea1585b7"}
:::

::: tp-index {ref="sicp-index-13e051f987f6981a" title="object-oriented programming languages" sort-key="object oriented programming languages"}
:::

::: tp-index {ref="sicp-index-50cd0bb6af47d1c7" title="object-oriented" sort-key="object oriented" parent="sicp-index-414540259de3151b"}
:::

::: tp-index {ref="sicp-index-414540259de3151b" title="programming language" sort-key="programming language"}
:::

::: tp-index {ref="sicp-index-8b440b53b88ae6c4" title="javascript_number_to_javascript_ number" sort-key="javascript number to javascript "}
:::

::: tp-index {ref="sicp-index-886220a792ef506b" title="complex_to_complex" sort-key="complex to complex"}
:::

::: tp-index {ref="sicp-index-3e1c35a21be3ec17" title="with coercion of multiple arguments" sort-key="with coercion of multiple arguments" parent="sicp-index-3e5c9050b06a4b07"}
:::

::: tp-index {ref="sicp-index-19109b6328f5d3de" title="with coercion by raising" sort-key="with coercion by raising" parent="sicp-index-3e5c9050b06a4b07"}
:::

::: tp-index {ref="sicp-index-a2645cab89a8fe38" title="with coercion to simplify" sort-key="with coercion to simplify" parent="sicp-index-3e5c9050b06a4b07"}
:::

::: tp-index {ref="sicp-index-745aeb1bd0988635" title="math_round (primitive function)" sort-key="math round"}
:::

::: tp-index {ref="sicp-index-1bcef36af72d6be6" title="math_round" sort-key="math round" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-873c9cbbca179cfa" title="symbolic algebra" sort-key="symbolic algebra"}
:::

::: tp-index {ref="sicp-index-1a5508d19b2dde66" title="algebraic expression" sort-key="algebraic expression"}
:::

::: tp-index {ref="sicp-index-cb9832d2092ea7b2" title="polynomial(s)" sort-key="polynomial(s)"}
:::

::: tp-index {ref="sicp-index-aad5e634d0559974" title="polynomial arithmetic" sort-key="polynomial arithmetic"}
:::

::: tp-index {ref="sicp-index-027254f92bcbc6d3" title="indeterminate of a polynomial" sort-key="indeterminate of a polynomial"}
:::

::: tp-index {ref="sicp-index-cf4c4a182f584348" title="indeterminate of" sort-key="indeterminate of" parent="sicp-index-cb9832d2092ea7b2"}
:::

::: tp-index {ref="sicp-index-c81034c2ff76cd8f" title="univariate polynomial" sort-key="univariate polynomial"}
:::

::: tp-index {ref="sicp-index-9e3f4bc973a7a4fd" title="univariate" sort-key="univariate" parent="sicp-index-cb9832d2092ea7b2"}
:::

::: tp-index {ref="sicp-index-7963c1d14015ba58" title="Lagrange interpolation formula" sort-key="Lagrange interpolation formula"}
:::

::: tp-index {ref="sicp-index-8b5801c004da4fb6" title="poly" sort-key="poly"}
:::

::: tp-index {ref="sicp-index-9ce6c6e726bdaf9c" title="term list of polynomial" sort-key="term list of polynomial"}
:::

::: tp-index {ref="sicp-index-2eff875a9923c2c8" title="is_same_variable" sort-key="is same variable"}
:::

::: tp-index {ref="sicp-index-b3f3ff8f2c515cd6" title="addition" sort-key="addition" parent="sicp-index-aad5e634d0559974"}
:::

::: tp-index {ref="sicp-index-71ede3d8c008f664" title="multiplication" sort-key="multiplication" parent="sicp-index-aad5e634d0559974"}
:::

::: tp-index {ref="sicp-index-6396c64e69cd95c7" title="add_poly" sort-key="add poly"}
:::

::: tp-index {ref="sicp-index-2c23fe2f89acc1cb" title="mul_poly" sort-key="mul poly"}
:::

::: tp-index {ref="sicp-index-ad1767c7b02d30b6" title="the_empty_termlist" sort-key="the empty termlist"}
:::

::: tp-index {ref="sicp-index-7bcd80c913838ac4" title="adjoin_term" sort-key="adjoin term"}
:::

::: tp-index {ref="sicp-index-44f4dcf683c2a0e8" title="is_empty_termlist" sort-key="is empty termlist"}
:::

::: tp-index {ref="sicp-index-ebf4aa6c8d8dd41e" title="first_term" sort-key="first term"}
:::

::: tp-index {ref="sicp-index-a139fea905e9cafa" title="rest_terms" sort-key="rest terms"}
:::

::: tp-index {ref="sicp-index-e013545212aa8a73" title="make_term" sort-key="make term"}
:::

::: tp-index {ref="sicp-index-3a3119cb811187bd" title="order" sort-key="order"}
:::

::: tp-index {ref="sicp-index-3738a2a4496be498" title="coeff" sort-key="coeff"}
:::

::: tp-index {ref="sicp-index-059f1c0c428cacc9" title="add_terms" sort-key="add terms"}
:::

::: tp-index {ref="sicp-index-3cba940535e7af48" title="used for polynomial coefficients" sort-key="used for polynomial coefficients" parent="sicp-index-f08a721e62bfd668"}
:::

::: tp-index {ref="sicp-index-74656296f4c69e14" title="mul_terms" sort-key="mul terms"}
:::

::: tp-index {ref="sicp-index-3c93ea39ac91ebb6" title="used for polynomial coefficients" sort-key="used for polynomial coefficients" parent="sicp-index-89336443b3c470e7"}
:::

::: tp-index {ref="sicp-index-fe5ebe54f55901d8" title="in polynomial arithmetic" sort-key="in polynomial arithmetic" parent="sicp-index-cd82a07379233e8e"}
:::

::: tp-index {ref="sicp-index-8f12b7cd100df956" title="data-directed recursion" sort-key="data directed recursion"}
:::

::: tp-index {ref="sicp-index-10cb3c4c2f59cfde" title="data-directed" sort-key="data directed" parent="sicp-index-f93dd6866133454d"}
:::

::: tp-index {ref="sicp-index-f93dd6866133454d" title="recursion" sort-key="recursion"}
:::

::: tp-index {ref="sicp-index-e3075d061d8ee022" title="representing" sort-key="representing" parent="sicp-index-9ce6c6e726bdaf9c"}
:::

::: tp-index {ref="sicp-index-6fc07a42d77fdfef" title="dense polynomial" sort-key="dense polynomial"}
:::

::: tp-index {ref="sicp-index-4708a4dbe62cfc6e" title="dense" sort-key="dense" parent="sicp-index-cb9832d2092ea7b2"}
:::

::: tp-index {ref="sicp-index-4b76e3d852a2916d" title="sparse polynomial" sort-key="sparse polynomial"}
:::

::: tp-index {ref="sicp-index-c6c7f56575b1183e" title="sparse" sort-key="sparse" parent="sicp-index-cb9832d2092ea7b2"}
:::

::: tp-index {ref="sicp-index-94e591cd097b030b" title="make_polynomial" sort-key="make polynomial"}
:::

::: tp-index {ref="sicp-index-35a40bac424e3882" title="for polynomials" sort-key="for polynomials" parent="sicp-index-7268b68dd15cda1d"}
:::

::: tp-index {ref="sicp-index-111edb0b0a87691d" title="for polynomials" sort-key="for polynomials" parent="sicp-index-0e88fa248cd299a1"}
:::

::: tp-index {ref="sicp-index-8daf3290eb273d0a" title="subtraction" sort-key="subtraction" parent="sicp-index-aad5e634d0559974"}
:::

::: tp-index {ref="sicp-index-eba33678a22401c0" title="division" sort-key="division" parent="sicp-index-aad5e634d0559974"}
:::

::: tp-index {ref="sicp-index-5ca50043a37b3e2d" title="div_poly" sort-key="div poly"}
:::

::: tp-index {ref="sicp-index-82250fd6099f0f8a" title="div_terms" sort-key="div terms"}
:::

::: tp-index {ref="sicp-index-025fa549388d5541" title="in symbolic algebra" sort-key="symbolic" parent="sicp-index-4b305cc78b43a0db"}
:::

::: tp-index {ref="sicp-index-221d0909f79002b2" title="hierarchy of types" sort-key="hierarchy of types" parent="sicp-index-cb9832d2092ea7b2"}
:::

::: tp-index {ref="sicp-index-df0515d049a85ade" title="hierarchy in symbolic algebra" sort-key="hierarchy in symbolic algebra" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-673fe9e3678430b1" title="canonical form, for polynomials" sort-key="canonical form, for polynomials"}
:::

::: tp-index {ref="sicp-index-962b45d8f1614ea1" title="canonical form" sort-key="canonical form" parent="sicp-index-cb9832d2092ea7b2"}
:::

::: tp-index {ref="sicp-index-ca87a302d1028a00" title="in algebraic manipulation" sort-key="in algebraic manipulation" parent="sicp-index-cd82a07379233e8e"}
:::

::: tp-index {ref="sicp-index-fb8add89e8920cd4" title="rational function" sort-key="rational function"}
:::

::: tp-index {ref="sicp-index-e4cdede60a289ef6" title="rational" sort-key="rational" parent="sicp-index-51cb51dd1842b712"}
:::

::: tp-index {ref="sicp-index-51cb51dd1842b712" title="function (mathematical)" sort-key="function (mathematical)"}
:::

::: tp-index {ref="sicp-index-cc231f6c6d08a1a9" title="rational functions" sort-key="rational functions" parent="sicp-index-aad5e634d0559974"}
:::

::: tp-index {ref="sicp-index-596fe983aea9e1cc" title="of polynomials" sort-key="of polynomials" parent="sicp-index-0c09be80a4ecfa09"}
:::

::: tp-index {ref="sicp-index-0c09be80a4ecfa09" title="greatest common divisor" sort-key="greatest common divisor" see-also='[{"ref":"sicp-index-0c39746ee9cf8a3c","label":"gcd"}]'}
:::

::: tp-index {ref="sicp-index-d7e64ee8de7e0592" title="greatest common divisor" sort-key="greatest common divisor" parent="sicp-index-aad5e634d0559974"}
:::

::: tp-index {ref="sicp-index-90f343163e13dec4" title="for polynomials" sort-key="polynomials" parent="sicp-index-1ca5c2184339b6de"}
:::

::: tp-index {ref="sicp-index-1ca5c2184339b6de" title="Euclid's Algorithm" sort-key="Euclid's Algorithm" see-also='[{"ref":"sicp-index-0c09be80a4ecfa09","label":"greatest common divisor"}]'}
:::

::: tp-index {ref="sicp-index-2b72906ef498a010" title="Euclid's Algorithm" sort-key="Euclid's Algorithm" parent="sicp-index-aad5e634d0559974"}
:::

::: tp-index {ref="sicp-index-df267904f731d17a" title="Euclidean ring" sort-key="Euclidean ring"}
:::

::: tp-index {ref="sicp-index-587aa0313a042f8d" title="measure in a Euclidean ring" sort-key="measure in a Euclidean ring"}
:::

::: tp-index {ref="sicp-index-0c9c92beeac1a6ac" title="gcd_terms" sort-key="gcd terms"}
:::

::: tp-index {ref="sicp-index-3b123a419c7fff39" title="remainder_terms" sort-key="remainder terms"}
:::

::: tp-index {ref="sicp-index-5d4a9a9b20dfb9dd" title="generic" sort-key="generic" parent="sicp-index-0c09be80a4ecfa09"}
:::

::: tp-index {ref="sicp-index-061f619d27ba5d5a" title="integerizing factor" sort-key="integerizing factor"}
:::

::: tp-index {ref="sicp-index-f1b5ad3bf7d30d0f" title="pseudodivision of polynomials" sort-key="pseudodivision of polynomials"}
:::

::: tp-index {ref="sicp-index-efb58fd6fbf479c0" title="pseudoremainder of polynomials" sort-key="pseudoremainder of polynomials"}
:::

::: tp-index {ref="sicp-index-9f425e6440a89333" title="reducing to lowest terms" sort-key="reducing to lowest terms" parent="sicp-index-fb8add89e8920cd4"}
:::

::: tp-index {ref="sicp-index-0fb2073303911233" title="reducing to lowest terms" sort-key="reducing to lowest terms"}
:::

::: tp-index {ref="sicp-index-c69a7d472c48f2e6" title="probabilistic algorithm for GCD" sort-key="probabilistic algorithm for GCD" parent="sicp-index-aad5e634d0559974"}
:::

::: tp-index {ref="sicp-index-aaf2e7fc23fb6e54" title="probabilistic algorithm" sort-key="probabilistic algorithm"}
:::

::: tp-index {ref="sicp-index-eb10689ceb646791" title="probabilistic" sort-key="probabilistic" parent="sicp-index-62674c12c0358130"}
:::

::: tp-index {ref="sicp-index-62674c12c0358130" title="algorithm" sort-key="algorithm"}
:::

::: tp-index {ref="sicp-index-920b0bf9aea0ced9" title="Zippel, Richard E." sort-key="Zippel, Richard E."}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="SICP-BIB-108" label="Zippel 1979" id="bib-sicp-bib-108"}
Zippel, Richard. 1979. Probabilistic algorithms for sparse polynomials. Ph.D. dissertation, Department of Electrical Engineering and Computer Science, MIT.
:::

::: tp-biblio {ref="SICP-BIB-109" label="Zippel 1993" id="bib-sicp-bib-109"}
Zippel, Richard. 1993. *Effective Polynomial Computation.* Boston, MA: Kluwer Academic Publishers.
:::

::: tp-listof {selector="tp-biblio"}
:::

<!-- tp-local-lists:start -->

## Figures on this page {.unnumbered}

<tp-listof selector='figure[data-sicp-figure]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
