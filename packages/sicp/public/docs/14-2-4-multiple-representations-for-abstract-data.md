---
exerciseNumbering:
  enabled: true
  start: 73
  prefix: "2."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [2, 4]
figureNumbering:
  enabled: true
  start: 19
  prefix: "2."
math: latexmath
---

## Multiple Representations for Abstract Data:tp-ref:{href="!sicp-index-4a40eeae7f71e681" silent id="index-occ-1240"} {#2.4-multiple-representations-for-abstract-data}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 178](original/sicp.pdf#page=178)

We have introduced data abstraction, a methodology for structuring systems in such a way that much of a program can be specified independent of the choices involved in implementing the data objects that the program manipulates. For example, we saw in section 2.1.1 how to separate the task of designing a program that uses rational numbers from the task of implementing rational numbers in terms of the computer language's primitive mechanisms for constructing compound data. The key idea was to erect an:tp-ref:{href="!sicp-index-1e27f94fb61852de" silent id="index-occ-1241"} abstraction barrier—in this case, the selectors and constructors for rational numbers (`make-rat`,`numer`, `denom`)—that isolates the way rational numbers are used from their underlying representation in terms of list structure. A similar abstraction barrier isolates the details of the procedures that perform rational arithmetic (`add-rat`,`sub-rat`,`mul-rat`, and `div-rat`) from the "higher-level"procedures that use rational numbers. The resulting program has the structure shown in figure ??.

These data-abstraction barriers are powerful tools for controlling complexity. By isolating the underlying representations of data objects, we can divide the task of designing a large program into smaller tasks that can be performed separately. But this kind of data abstraction is not yet powerful enough, because it may not always make sense to speak of "the underlying representation" for a data object.

For one thing, there might be more than one useful representation for a data object, and we might like to design systems that can deal with multiple representations. To take a simple example, complex numbers may be represented in two almost equivalent ways: in rectangular form (real and imaginary parts) and in polar form (magnitude and angle). Sometimes rectangular form is more appropriate and sometimes polar form is more appropriate. Indeed, it is perfectly plausible to imagine a system in which complex numbers are represented in both ways, and in which the procedures for manipulating complex numbers work with either representation.

More importantly, programming systems are often designed by many people working over extended periods of time, subject to requirements that change over time. In such an environment, it is simply not possible for everyone to agree in advance on choices of data representation. So in addition to the data-abstraction barriers that isolate representation from use, we need abstraction barriers that isolate different design choices from each other and permit different choices to coexist in a single program. Furthermore, since large programs are often created by combining pre-existing modules that were designed in isolation, we need conventions that permit programmers to incorporate modules into larger systems:tp-ref:{href="!sicp-index-ba7f034337517619" silent id="index-occ-1242"} *additively*, that is, without having to redesign or reimplement these modules.

In this section, we will learn how to cope with data that may be represented in different ways by different parts of a program. This requires constructing:tp-ref:{href="!sicp-index-9c243790d316b61a" silent id="index-occ-1243"}:tp-ref:{href="!sicp-index-0f93f0dc7400887d" silent id="index-occ-1244"} *generic procedures*—procedures that can operate on data that may be represented in more than one way. Our main technique for building generic procedures will be to work in terms of data objects that have:tp-ref:{href="!sicp-index-21ed7c9c81826c62" silent id="index-occ-1245"} *type tags*, that is, data objects that include explicit information about how they are to be processed. We will also discuss:tp-ref:{href="!sicp-index-9f456fff09104e1e" silent id="index-occ-1246"} *data-directed* programming, a powerful and convenient implementation strategy for additively assembling systems with generic operations.

We begin with the simple complex-number example. We will see how type tags and data-directed style enable us to design separate rectangular and polar representations for complex numbers while maintaining the notion of an abstract:tp-ref:{href="!sicp-index-13b79597c9bc9be5" silent id="index-occ-1247"}:tp-ref:{href="!sicp-index-25c94d92cd16ba61" silent id="index-occ-1248"} "complex-number" data object. We will accomplish this by defining arithmetic procedures for complex numbers (`add-complex`,`sub-complex`,`mul-complex`, and `div-complex`) in terms of generic selectors that access parts of a complex number independent of how the number is represented. The resulting complex-number system, as shown in figure 2.19, contains two different kinds of:tp-ref:{href="!sicp-index-636739c804e3dc9b" silent id="index-occ-1249"} abstraction barriers. The "horizontal" abstraction barriers play the same role as the ones in figure ??. They isolate "higher-level" operations from "lower-level" representations. In addition, there is a "vertical" barrier that gives us the ability to separately design and install alternative representations.



:::::::: figure {id="sicp-figure-2-19" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-54.svg)

::::::: figcaption
Data-abstraction barriers in the complex-number system.
:::::::
::::::::



In section 2.5 we will show how to use type tags and data-directed style to develop a generic arithmetic package. This provides procedures (`add`, `mul`, and so on) that can be used to manipulate all sorts of "numbers" and can be easily extended when a new kind of number is needed. In section 2.5.3, we'll show how to use generic arithmetic in a system that performs symbolic algebra.

### Representations for Complex Numbers:tp-ref:{href="!sicp-index-c28eeb33be337ca3" silent id="index-occ-1250" data-index-range="start"} {#2.4.1-representations-for-complex-numbers}

We will develop a system that performs arithmetic operations on complex numbers as a simple but unrealistic example of a program that uses generic operations. We begin by discussing two plausible representations for complex numbers as ordered pairs: rectangular form (real part and imaginary part) and polar form (magnitude and angle).:tp-ref:{href="^2-43"} Section 2.4.2 will show how both representations can be made to coexist in a single system through the use of type tags and generic operations.

Like rational numbers, complex numbers are naturally represented as ordered pairs. The set of complex numbers can be thought of as a two-dimensional space with two orthogonal axes, the "real" axis and the "imaginary" axis. (See figure 2.20.) From this point of view, the complex number :latexmath:`z=x+iy` (where :latexmath:`i^{2} =-1`) can be thought of as the point in the plane whose real coordinate is :latexmath:`x` and whose imaginary coordinate is :latexmath:`y`. Addition of complex numbers reduces in this representation to addition of coordinates:



```latexmath
\begin{array}{lll}
\text{Real-part}(z_{1}+z_{2}) & = &
\text{Real-part}(z_{1})+\text{Real-part}(z_{2}) \\[1ex]
\text{Imaginary-part}(z_{1} +z_{2}) & = &
\text{Imaginary-part}(z_1)+\text{Imaginary-part}(z_2)
\end{array}
```



When multiplying complex numbers, it is more natural to think in terms of representing a complex number in polar form, as a magnitude and an angle (:latexmath:`r` and :latexmath:`A` in figure 2.20). The product of two complex numbers is the vector obtained by stretching one complex number by:tp-ref:{href="!sicp-index-c28eeb33be337ca3" silent id="index-occ-1252" data-index-range="end"} the length of the other and then rotating it through the angle of the other:



```latexmath
\begin{array}{lll}
\text{Magnitude}(z_{1}\cdot z_{2}) & = &
\text{Magnitude}(z_{1})\cdot\text{Magnitude}(z_{2})\\[1ex]
\text{Angle}(z_{1}\cdot z_{2}) & = &
\text{Angle}(z_{1})+\text{Angle}(z_{2})
\end{array}
```



Thus, there are two different representations for complex numbers, which are appropriate for different operations. Yet, from the viewpoint of someone writing a program that uses complex numbers, the principle of data abstraction suggests that all the operations for manipulating complex numbers should be available regardless of which representation is used by the computer. For example, it is often useful to be able to find the magnitude of a complex number that is specified by rectangular coordinates. Similarly, it is often useful to be able to determine the real part of a complex number that is specified by polar coordinates.



:::::::: figure {id="sicp-figure-2-20" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-59.svg)

::::::: figcaption
Complex numbers as points in the plane.
:::::::
::::::::



To design such a system, we can follow the same:tp-ref:{href="!sicp-index-4a40eeae7f71e681" silent id="index-occ-1253"} data-abstraction strategy we followed in designing the rational-number package in section 2.1.1. Assume that the operations on complex numbers are implemented in terms of four selectors: `real-part`,`imag-part`,`magnitude`, and `angle`. Also assume that we have two procedures for constructing complex numbers: `make-from-real-imag` returns a complex number with specified real and imaginary parts, and `make-from-mag-ang` returns a complex number with specified magnitude and angle. These procedures have the property that, for any complex number `z`, both

```scheme
(make-from-real-imag (real-part z) (imag-part z))
```

and

```scheme
(make-from-mag-ang (magnitude z) (angle z))
```

produce complex numbers that are equal to `z`.

Using these constructors and selectors, we can implement arithmetic on complex numbers using the "abstract data" specified by the constructors and selectors, just as we did for rational numbers in section 2.1.1. As shown in the formulas above, we can add and subtract complex numbers in terms of real and imaginary parts while multiplying and dividing complex numbers in terms of magnitudes and angles::tp-ref:{href="!sicp-index-a0208878703cbe75" silent id="index-occ-1254"}:tp-ref:{href="!sicp-index-ee8f5660a45954ca" silent id="index-occ-1255"}:tp-ref:{href="!sicp-index-aeac2d5011d62977" silent id="index-occ-1256"}:tp-ref:{href="!sicp-index-99940a31b1f58eaa" silent id="index-occ-1257"}

```scheme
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
```

To complete the complex-number package, we must choose a representation and we must implement the constructors and selectors in terms of primitive numbers and primitive list structure. There are two obvious ways to do this: We can represent a complex number in "rectangular form" as a pair (real part, imaginary part) or in "polar form" as a pair (magnitude, angle). Which shall we choose?

In order to make the different choices concrete, imagine that there are two programmers, Ben Bitdiddle and Alyssa P. Hacker, who are independently designing representations for the complex-number system. Ben chooses to represent:tp-ref:{href="!sicp-index-247e72af6ba13035" silent id="index-occ-1258"} complex numbers in rectangular form. With this choice, selecting the real and imaginary parts of a complex number is straightforward, as is constructing a complex number with given real and imaginary parts. To find the magnitude and the angle, or to construct a complex number with a given magnitude and angle, he uses the trigonometric relations



```latexmath
\begin{array}{lllllll}
x & = & r\ \cos A & \quad \quad \quad & r & = & \sqrt{x^2 +y^2} \\
y & = & r\ \sin A & & A &= & \arctan (y,x)
\end{array}
```



which relate the real and imaginary parts (:latexmath:`x`, :latexmath:`y`) to the magnitude and the angle :latexmath:`(r, A)`.:tp-ref:{href="^2-44"} Ben's representation is therefore given by the following selectors and constructors::tp-ref:{href="!sicp-index-1d798559d995c94f" silent id="index-occ-1262"}:tp-ref:{href="!sicp-index-e8ca34fb91c82d5a" silent id="index-occ-1263"}:tp-ref:{href="!sicp-index-52b0e71a64784743" silent id="index-occ-1264"}:tp-ref:{href="!sicp-index-68fa8a5791d62b92" silent id="index-occ-1265"}:tp-ref:{href="!sicp-index-e15d40ebd8c3983e" silent id="index-occ-1266"}:tp-ref:{href="!sicp-index-d4c5e59a049f669c" silent id="index-occ-1267"}

```scheme
(define (real-part z) (car z))

(define (imag-part z) (cdr z))

(define (magnitude z)
  (sqrt (+ (square (real-part z)) (square (imag-part z)))))

(define (angle z)
  (atan (imag-part z) (real-part z)))

(define (make-from-real-imag x y) (cons x y))

(define (make-from-mag-ang r a) 
  (cons (* r (cos a)) (* r (sin a))))
```

Alyssa, in contrast, chooses to represent complex numbers in:tp-ref:{href="!sicp-index-ba618ae546705deb" silent id="index-occ-1268"} polar form. For her, selecting the magnitude and angle is straightforward, but she has to use the:tp-ref:{href="!sicp-index-a5e328c6947e1593" silent id="index-occ-1269"} trigonometric relations to obtain the real and imaginary parts. Alyssa's representation is::tp-ref:{href="!sicp-index-3372230e2ef8ff3f" silent id="index-occ-1270"}:tp-ref:{href="!sicp-index-62769780cf9d68d2" silent id="index-occ-1271"}:tp-ref:{href="!sicp-index-a97aa4d11763d4c4" silent id="index-occ-1272"}:tp-ref:{href="!sicp-index-7f2dff25b5cf66ec" silent id="index-occ-1273"}:tp-ref:{href="!sicp-index-56235ee2fe0d8694" silent id="index-occ-1274"}:tp-ref:{href="!sicp-index-c0453a3fc353d4ff" silent id="index-occ-1275"}

```scheme
(define (real-part z)
  (* (magnitude z) (cos (angle z))))

(define (imag-part z)
  (* (magnitude z) (sin (angle z))))

(define (magnitude z) (car z))

(define (angle z) (cdr z))

(define (make-from-real-imag x y) 
  (cons (sqrt (+ (square x) (square y)))
        (atan y x)))

(define (make-from-mag-ang r a) (cons r a))
```

The discipline of data abstraction ensures that the same implementation of `add-complex`, `sub-complex`, `mul-complex`, and `div-complex` will work with either Ben's representation or Alyssa's representation.

::::: tp-note {ref="2-43" number="43" id="note-2-43"}
In actual computational systems, rectangular form is preferable to polar form most of the time because of:tp-ref:{href="!sicp-index-db06628bdabcc88e" silent id="index-occ-1251"}  roundoff errors in conversion between rectangular and polar form. This is why the complex-number example is unrealistic. Nevertheless, it provides a clear illustration of the design of a system using generic operations and a good introduction to the more substantial systems to be developed later in this chapter.
:::::

::::: tp-note {ref="2-44" number="44" id="note-2-44"}
The arctangent function referred to here,  computed by Scheme's:tp-ref:{href="!sicp-index-3168ff2dc14e8f32" silent id="index-occ-1259"}:tp-ref:{href="!sicp-index-d85ae199d77d81fa" silent id="index-occ-1260"}:tp-ref:{href="!sicp-index-f7b37b9d0ef12325" silent id="index-occ-1261"} `atan` procedure,  is defined so as to take two arguments :latexmath:`y` and :latexmath:`x` and to return the angle whose tangent is :latexmath:`y/x`. The signs of the arguments determine the quadrant of the angle.
:::::

### Tagged data:tp-ref:{href="!sicp-index-b229a204045cf831" silent id="index-occ-1276" data-index-range="start"}:tp-ref:{href="!sicp-index-ed1b213f7a5394dd" silent id="index-occ-1277" data-index-range="start"}:tp-ref:{href="!sicp-index-3239202843bb723d" silent id="index-occ-1278" data-index-range="start"} {#2.4.2-tagged-data}

One way to view data abstraction is as an application of the:tp-ref:{href="!sicp-index-c9aa312a145e9e00" silent id="index-occ-1279"}:tp-ref:{href="!sicp-index-04f47baf69d7dd84" silent id="index-occ-1280"} "principle of least commitment." In implementing the complex-number system in section 2.4.1, we can use either Ben's rectangular representation or Alyssa's polar representation. The abstraction barrier formed by the selectors and constructors permits us to defer to the last possible moment the choice of a concrete representation for our data objects and thus retain maximum flexibility in our system design.

The principle of least commitment can be carried to even further extremes. If we desire, we can maintain the ambiguity of representation even *after* we have designed the selectors and constructors, and elect to use both Ben's representation *and* Alyssa's representation. If both representations are included in a single system, however, we will need some way to distinguish data in polar form from data in rectangular form. Otherwise, if we were asked, for instance, to find the `magnitude` of the pair :latexmath:`(3,4)`, we wouldn't know whether to answer 5 (interpreting the number in rectangular form) or 3 (interpreting the number in polar form). A straightforward way to accomplish this distinction is to include a:tp-ref:{href="!sicp-index-21ed7c9c81826c62" silent id="index-occ-1281"} *type tag*—the symbol `rectangular` or `polar`—as part of each complex number. Then when we need to manipulate a complex number we can use the tag to decide which selector to apply.

In order to manipulate tagged data, we will assume that we have procedures`type-tag` and `contents` that extract from a data object the tag and the actual contents (the polar or rectangular coordinates, in the case of a complex number). We will also postulate a procedure`attach-tag` that takes a tag and contents and produces a tagged data object. A straightforward way to implement this is to use ordinary list structure::tp-ref:{href="!sicp-index-15cbed7617b83ff1" silent id="index-occ-1282"}:tp-ref:{href="!sicp-index-fbd42c817e36eaf4" silent id="index-occ-1283"}:tp-ref:{href="!sicp-index-70a8a60309168c22" silent id="index-occ-1284"}

```scheme
(define (attach-tag type-tag contents)
  (cons type-tag contents))

(define (type-tag datum)
  (if (pair? datum)
    (car datum)
    (error "Bad tagged datum -- TYPE-TAG" datum)))

(define (contents datum)
  (if (pair? datum)
    (cdr datum)
    (error "Bad tagged datum -- CONTENTS" datum)))
```

Using these procedures, we can define predicates `rectangular?` and `polar?`, which recognize rectangular and polar numbers, respectively::tp-ref:{href="!sicp-index-b09742df57ac768e" silent id="index-occ-1285"}:tp-ref:{href="!sicp-index-65b3e52eb244d952" silent id="index-occ-1286"}

```scheme
(define (rectangular? z)
  (eq? (type-tag z) 'rectangular))

(define (polar? z)
  (eq? (type-tag z) 'polar))
```

With type tags, Ben and Alyssa can now modify their code so that their two different representations can coexist in the same system. Whenever Ben constructs a complex number, he tags it as rectangular. Whenever Alyssa constructs a complex number, she tags it as polar. In addition, Ben and Alyssa must make sure that the names of their procedures do not conflict. One way to do this is for Ben to append the suffix `rectangular` to the name of each of his representation procedures and for Alyssa to append `polar` to the names of hers. Here is Ben's revised rectangular representation from section 2.4.1::tp-ref:{href="!sicp-index-2f5f39deba3bbf97" silent id="index-occ-1287"}:tp-ref:{href="!sicp-index-bbfb66cb9bb404b9" silent id="index-occ-1288"}:tp-ref:{href="!sicp-index-e6918e6bfbda9eec" silent id="index-occ-1289"}:tp-ref:{href="!sicp-index-dab6fb2478ff448d" silent id="index-occ-1290"}:tp-ref:{href="!sicp-index-175d5fb2950ec25e" silent id="index-occ-1291"}:tp-ref:{href="!sicp-index-04da91d477c3bbe8" silent id="index-occ-1292"}

```scheme
(define (real-part-rectangular z) (car z))

(define (imag-part-rectangular z) (cdr z))

(define (magnitude-rectangular z)
  (sqrt (+ (square (real-part-rectangular z))
           (square (imag-part-rectangular z)))))

(define (angle-rectangular z)
  (atan (imag-part-rectangular z)
        (real-part-rectangular z)))

(define (make-from-real-imag-rectangular x y)
  (attach-tag 'rectangular (cons x y)))

(define (make-from-mag-ang-rectangular r a) 
  (attach-tag 'rectangular
              (cons (* r (cos a)) (* r (sin a)))))
```

and here is Alyssa's revised polar representation::tp-ref:{href="!sicp-index-40ab9ec10a7e8e36" silent id="index-occ-1293"}:tp-ref:{href="!sicp-index-80a41236b1159aff" silent id="index-occ-1294"}:tp-ref:{href="!sicp-index-e31dd6cf6e66ad72" silent id="index-occ-1295"}:tp-ref:{href="!sicp-index-65a4be24a197ccb4" silent id="index-occ-1296"}:tp-ref:{href="!sicp-index-3d4870b19b577eb7" silent id="index-occ-1297"}:tp-ref:{href="!sicp-index-c93c2ef6674568b6" silent id="index-occ-1298"}



:tp-ref:{href="!sicp-index-9ef92b525899c760" silent id="index-occ-1299"}:tp-ref:{href="!sicp-index-1fcdfded29d843ee" silent id="index-occ-1300"}

```scheme
(define (real-part-polar z)
  (* (magnitude-polar z) (cos (angle-polar z))))

(define (imag-part-polar z)
  (* (magnitude-polar z) (sin (angle-polar z))))

(define (magnitude-polar z) (car z))

(define (angle-polar z) (cdr z))

(define (make-from-real-imag-polar x y) 
  (attach-tag 'polar
              (cons (sqrt (+ (square x) (square y)))
              (atan y x))))

(define (make-from-mag-ang-polar r a)
  (attach-tag 'polar (cons r a)))
```

Each generic selector is implemented as a procedure that checks the tag of its argument and calls the appropriate procedure for handling data of that type. For example, to obtain the real part of a complex number, `real-part` examines the tag to determine whether to use Ben's `real-part-rectangular` or Alyssa's `real-part-polar`. In either case, we use `contents` to extract the bare, untagged datum and send this to the rectangular or polar procedure as required::tp-ref:{href="!sicp-index-84a0f7e064436f11" silent id="index-occ-1301"}:tp-ref:{href="!sicp-index-e1a708d8042ae4fb" silent id="index-occ-1302"}:tp-ref:{href="!sicp-index-04cf791bbc4c7a2a" silent id="index-occ-1303"}:tp-ref:{href="!sicp-index-130a41fa58a012db" silent id="index-occ-1304"}

```scheme
(define (real-part z)
  (cond ((rectangular? z) 
         (real-part-rectangular (contents z)))
        ((polar? z)
         (real-part-polar (contents z)))
        (else (error "Unknown type -- REAL-PART" z))))

(define (imag-part z)
  (cond ((rectangular? z)
         (imag-part-rectangular (contents z)))
        ((polar? z)
         (imag-part-polar (contents z)))
        (else (error "Unknown type -- IMAG-PART" z))))

(define (magnitude z)
  (cond ((rectangular? z)
         (magnitude-rectangular (contents z)))
        ((polar? z)
         (magnitude-polar (contents z)))
        (else (error "Unknown type -- MAGNITUDE" z))))

(define (angle z)
  (cond ((rectangular? z)
         (angle-rectangular (contents z)))
        ((polar? z)
         (angle-polar (contents z)))
        (else (error "Unknown type -- ANGLE" z))))
```

To implement the complex-number arithmetic operations, we can use the same procedures`add-complex`,`sub-complex`,`mul-complex`, and `div-complex` from section 2.4.1, because the selectors they call are generic, and so will work with either representation. For example, the procedure`add-complex` is still

```scheme
(define (add-complex z1 z2)
  (make-from-real-imag (+ (real-part z1) (real-part z2))
                       (+ (imag-part z1) (imag-part z2))))
```

Finally, we must choose whether to construct complex numbers using Ben's representation or Alyssa's representation. One reasonable choice is to construct rectangular numbers whenever we have real and imaginary parts and to construct polar numbers whenever we have magnitudes and angles::tp-ref:{href="!sicp-index-35af8405d8b31127" silent id="index-occ-1305"}:tp-ref:{href="!sicp-index-13f34d15f4cd6b2e" silent id="index-occ-1306"}

```scheme
(define (make-from-real-imag x y)
  (make-from-real-imag-rectangular x y))

(define (make-from-mag-ang r a)
  (make-from-mag-ang-polar r a))
```



:::::::: figure {id="sicp-figure-2-21" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-62.svg)

::::::: figcaption
Structure of the generic complex-arithmetic system.
:::::::
::::::::



:latexmath:`\!`The resulting complex-number system has the structure shown in figure 2.21. The system has been decomposed into three relatively independent parts: the complex-number-arithmetic operations, Alyssa's polar implementation, and Ben's rectangular implementation. The polar and rectangular implementations could have been written by Ben and Alyssa working separately, and both of these can be used as underlying representations by a third programmer implementing the complex-arithmetic procedures in terms of the abstract constructor/selector interface.

Since each data object is tagged with its type, the selectors operate on the data in a:tp-ref:{href="!sicp-index-9ef92b525899c760" silent id="index-occ-1307"}:tp-ref:{href="!sicp-index-1fcdfded29d843ee" silent id="index-occ-1308"} generic manner. That is, each selector is defined to have a behavior that depends upon the particular type of data it is applied to. Notice the general mechanism for interfacing the separate representations: Within a given representation implementation (say, Alyssa's polar package) a complex number is an untyped pair (magnitude, angle). When a generic selector operates on a number of `polar` type, it strips off the tag and passes the contents on to Alyssa's code. Conversely, when Alyssa constructs a number for general use, she tags it with a type so that it can be appropriately recognized by the higher-level procedures. This discipline of stripping off and attaching tags as data objects are passed from level to level can be an important organizational strategy, as we shall see in section 2.5.:tp-ref:{href="!sicp-index-b229a204045cf831" silent id="index-occ-1309" data-index-range="end"}:tp-ref:{href="!sicp-index-ed1b213f7a5394dd" silent id="index-occ-1310" data-index-range="end"}:tp-ref:{href="!sicp-index-3239202843bb723d" silent id="index-occ-1311" data-index-range="end"}

### Data-Directed Programming and Additivity:tp-ref:{href="!sicp-index-9f456fff09104e1e" silent id="index-occ-1312" data-index-range="start"}:tp-ref:{href="!sicp-index-ba7f034337517619" silent id="index-occ-1313" data-index-range="start"} {#2.4.3-data-directed-programming-and-additivity}

The general strategy of checking the type of a datum and calling an appropriate procedure is called:tp-ref:{href="!sicp-index-b3da986048da22ad" silent id="index-occ-1314"}:tp-ref:{href="!sicp-index-1a269421d60870fa" silent id="index-occ-1315"}:tp-ref:{href="!sicp-index-1bbee1d523227e1d" silent id="index-occ-1316"} *dispatching on type*. This is a powerful strategy for obtaining modularity in system design. On the other hand, implementing the dispatch as in section 2.4.2 has two significant weaknesses. One weakness is that the generic interface procedures(`real-part`,`imag-part`,`magnitude`, and `angle`) must know about all the different representations. For instance, suppose we wanted to incorporate a new representation for complex numbers into our complex-number system. We would need to identify this new representation with a type, and then add a clause to each of the generic interface procedures to check for the new type and apply the appropriate selector for that representation.

Another weakness of the technique is that even though the individual representations can be designed separately, we must guarantee that no two procedures in the entire system have the same name. This is why Ben and Alyssa had to change the names of their original procedures from section 2.4.1.

The issue underlying both of these weaknesses is that the technique for implementing generic interfaces is not *additive*. The person implementing the generic selector procedures must modify those procedures each time a new representation is installed, and the people interfacing the individual representations must modify their code to avoid name conflicts. In each of these cases, the changes that must be made to the code are straightforward, but they must be made nonetheless, and this is a source of inconvenience and error. This is not much of a problem for the complex-number system as it stands, but suppose there were not two but hundreds of different representations for complex numbers. And suppose that there were many generic selectors to be maintained in the abstract-data interface. Suppose, in fact, that no one programmer knew all the interface procedures or all the representations. The problem is real and must be addressed in such programs as large-scale data-base-management systems.

What we need is a means for modularizing the system design even further. This is provided by the programming technique known as * data-directed programming*. To understand how data-directed programming works, begin with the observation that whenever we deal with a set of generic operations that are common to a set of different types we are, in effect, dealing with a two-dimensional table that contains the possible operations on one axis and the possible types on the other axis. The entries in the table are the procedures that implement each operation for each type of argument presented. In the complex-number system developed in the previous section, the correspondence between operation name, data type, and actual procedure was spread out among the various conditional clauses in the generic interface procedures. But the same information could have been organized in a table, as shown in figure 2.22.

Data-directed programming is the technique of designing programs to work with such a:tp-ref:{href="!sicp-index-de1756ee4dfa913a" silent id="index-occ-1317"} table directly. Previously, we implemented the mechanism that interfaces the complex-arithmetic code with the two representation packages as a set of procedures that each perform an explicit dispatch on type. Here we will implement the interface as a single procedure that looks up the combination of the operation name and argument type in the table to find the correct procedure to apply, and then applies it to the contents of the argument. If we do this, then to add a new representation package to the system we need not change any existing procedures; we need only add new entries to the table.



:::::::: figure {id="sicp-figure-2-22" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-63.svg)

::::::: figcaption
Table of operations for the complex-number system.
:::::::
::::::::



To implement this plan, assume that we have two procedures,`put` and `get`, for manipulating the:tp-ref:{href="!sicp-index-5d49f82bb87275cc" silent id="index-occ-1318"} operation-and-type table:
-:tp-ref:{href="!sicp-index-01d59b3863fc0edd" silent id="index-occ-1319"} `(put `:latexmath:`\langle \textit{op} \rangle\ \langle \textit{type} \rangle \ \langle \textit{item} \rangle``)`
installs the :latexmath:`\langle \textit{item} \rangle` in the table, indexed by the :latexmath:`\langle \textit{op} \rangle` and the :latexmath:`\langle \textit{type} \rangle`.
-:tp-ref:{href="!sicp-index-01d434e32f2c0df4" silent id="index-occ-1320"} `(get `:latexmath:`\langle \textit{op} \rangle\ \langle \textit{type}``)`
looks up the :latexmath:`\langle \textit{op} \rangle`, :latexmath:`\langle \textit{type} \rangle` entry in the table and returns the item found there. If no item is found, `get` returns false.
For now, we can assume that `put` and `get` are included in our language. In chapter 3 (section 3.3.3) we will see how to implement these and other operations for manipulating tables.

Here is how data-directed programming can be used in the complex-number system. Ben, who developed the rectangular representation, implements his code just as he did originally. He defines a collection of procedures, or a:tp-ref:{href="!sicp-index-7b2aa63ef26dad0d" silent id="index-occ-1321"}:tp-ref:{href="!sicp-index-b3bbd5dc07225afb" silent id="index-occ-1322"}:tp-ref:{href="!sicp-index-9b8f9e85558fece6" silent id="index-occ-1323"} *package*, and interfaces these to the rest of the system by adding entries to the table that tell the system how to operate on rectangular numbers. This is accomplished by calling the following procedure::tp-ref:{href="!sicp-index-52148b5a0733695f" silent id="index-occ-1324"}

```scheme
(define (install-rectangular-package)
  ;; internal procedures
  (define (real-part z) (car z))
  (define (imag-part z) (cdr z))
  (define (make-from-real-imag x y) (cons x y))
  (define (magnitude z)
    (sqrt (+ (square (real-part z))
             (square (imag-part z)))))
  (define (angle z)
    (atan (imag-part z) (real-part z)))
  (define (make-from-mag-ang r a)
    (cons (* r (cos a)) (* r (sin a))))

  ;; interface to the rest of the system
  (define (tag x) (attach-tag 'rectangular x))
  (put 'real-part '(rectangular) real-part)
  (put 'imag-part '(rectangular) imag-part)
  (put 'magnitude '(rectangular) magnitude)
  (put 'angle '(rectangular) angle)
  (put 'make-from-real-imag 'rectangular
       (lambda (x y) (tag (make-from-real-imag x y))))
  (put 'make-from-mag-ang 'rectangular
       (lambda (r a) (tag (make-from-mag-ang r a))))
  'done)
```

Notice that the internal procedures here are the same procedures from section 2.4.1 that Ben wrote when he was working in isolation. No changes are necessary in order to interface them to the rest of the system. Moreover, since these procedure definitions are internal to the installation procedure, Ben needn't worry about name conflicts with other procedures outside the rectangular package. To interface these to the rest of the system, Ben installs his `real-part`procedure under the operation name `real-part` and the type `(rectangular)`, and similarly for the other selectors.:tp-ref:{href="^2-45"} The interface also defines the constructors to be used by the external system.:tp-ref:{href="^2-46"} These are identical to Ben's internally defined constructors, except that they attach the tag.

Alyssa's:tp-ref:{href="!sicp-index-341a8194b0964d15" silent id="index-occ-1325"}:tp-ref:{href="!sicp-index-f1469c3e0123bf8f" silent id="index-occ-1326"} polar package is analogous::tp-ref:{href="!sicp-index-7168284d4c6cbf72" silent id="index-occ-1327"}

```scheme
(define (install-polar-package)
  ;; internal procedures
  (define (magnitude z) (car z))
  (define (angle z) (cdr z))
  (define (make-from-mag-ang r a) (cons r a))
  (define (real-part z)
    (* (magnitude z) (cos (angle z))))
  (define (imag-part z)
    (* (magnitude z) (sin (angle z))))
  (define (make-from-real-imag x y)
    (cons (sqrt (+ (square x) (square y)))
          (atan y x)))

  ;; interface to the rest of the system
  (define (tag x) (attach-tag 'polar x))
  (put 'real-part '(polar) real-part)
  (put 'imag-part '(polar) imag-part)
  (put 'magnitude '(polar) magnitude)
  (put 'angle '(polar) angle)
  (put 'make-from-real-imag 'polar
       (lambda (x y) (tag (make-from-real-imag x y))))
  (put 'make-from-mag-ang 'polar
       (lambda (r a) (tag (make-from-mag-ang r a))))
  'done)
```

Even though Ben and Alyssa both still use their original procedures defined with the same names as each other's (e.g., `real-part`), these declarations are now internal to different procedures (see section 1.1.8), so there is no name conflict.

The complex-arithmetic selectors access the table by means of a general "operation"procedure called `apply-generic`, which applies a generic operation to some arguments. `Apply-generic` looks in the table under the name of the operation and the types of the arguments and applies the resulting procedure if one is present::tp-ref:{href="^2-47"}:tp-ref:{href="!sicp-index-3e5c9050b06a4b07" silent id="index-occ-1329"}

```scheme
(define (apply-generic op . args)
  (let ((type-tags (map type-tag args)))
    (let ((proc (get op type-tags)))
      (if proc
        (apply proc (map contents args))
        (error
          "No method for these types -- APPLY-GENERIC"
          (list op type-tags))))))
```

Using `apply-generic`, we can define our generic selectors as follows::tp-ref:{href="!sicp-index-69a2cd59b988fced" silent id="index-occ-1330"}:tp-ref:{href="!sicp-index-298df553cedb7eae" silent id="index-occ-1331"}:tp-ref:{href="!sicp-index-f8869dcddf66bd49" silent id="index-occ-1332"}:tp-ref:{href="!sicp-index-5d810651931a611f" silent id="index-occ-1333"}

```scheme
(define (real-part z) (apply-generic 'real-part z))
(define (imag-part z) (apply-generic 'imag-part z))
(define (magnitude z) (apply-generic 'magnitude z))
(define (angle z) (apply-generic 'angle z))
```

Observe that these do not change at all if a new representation is added to the system.

We can also extract from the table the constructors to be used by the programs external to the packages in making complex numbers from real and imaginary parts and from magnitudes and angles. As in section 2.4.2, we construct rectangular numbers whenever we have real and imaginary parts, and polar numbers whenever we have magnitudes and angles::tp-ref:{href="!sicp-index-35af8405d8b31127" silent id="index-occ-1334"}:tp-ref:{href="!sicp-index-13f34d15f4cd6b2e" silent id="index-occ-1335"}

```scheme
(define (make-from-real-imag x y)
  ((get 'make-from-real-imag 'rectangular) x y))

(define (make-from-mag-ang r a)
  ((get 'make-from-mag-ang 'polar) r a))
```

::: tp-scheme-interpreter-question {id="sicp-exercise-2-73" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-73.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-74" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-74.md"}
:::

:tp-ref:{href="!sicp-index-9f456fff09104e1e" silent id="index-occ-1341" data-index-range="end"}:tp-ref:{href="!sicp-index-ba7f034337517619" silent id="index-occ-1342" data-index-range="end"}

#### Message passing:tp-ref:{href="!sicp-index-0aed9dfbedaafd81" silent id="index-occ-1343" data-index-range="start"} {.unnumbered}

The key idea of data-directed programming is to handle generic operations in programs by dealing explicitly with operation-and-type tables, such as the table in figure 2.22. The style of programming we used in section 2.4.2 organized the required dispatching on type by having each operation take care of its own dispatching. In effect, this decomposes the operation-and-type table into rows, with each generic operation procedure representing a row of the table.

An alternative implementation strategy is to decompose the table into columns and, instead of using "intelligent operations" that dispatch on data types, to work with "intelligent data objects" that dispatch on operation names. We can do this by arranging things so that a data object, such as a rectangular number, is represented as a procedure that takes as input the required operation name and performs the operation indicated. In such a discipline, `make-from-real-imag` could be written as:tp-ref:{href="!sicp-index-dfb6b862775412c6" silent id="index-occ-1344"}

```scheme
(define (make-from-real-imag x y)
  (define (dispatch op)
    (cond ((eq? op 'real-part) x)
          ((eq? op 'imag-part) y)
          ((eq? op 'magnitude)
            (sqrt (+ (square x) (square y))))
          ((eq? op 'angle) (atan y x))
          (else
            (error "Unknown op -- MAKE-FROM-REAL-IMAG" op))))
  dispatch)
```

The corresponding `apply-generic`procedure, which applies a generic operation to an argument, now simply feeds the operation's name to the data object and lets the object do the work::tp-ref:{href="^2-48"}:tp-ref:{href="!sicp-index-5ad8c729570ac172" silent id="index-occ-1345"}

```scheme
(define (apply-generic op arg) (arg op))
```

Note that the value returned by `make-from-real-imag` is a procedure—the internal`dispatch`procedure. This is the procedure that is invoked when `apply-generic` requests an operation to be performed.

This style of programming is called *message passing*. The name comes from the image that a data object is an entity that receives the requested operation name as a "message." We have already seen an example of message passing in section 2.1.3, where we saw how `cons`,`car`, and `cdr` could be defined with no data objects but only procedures. Here we see that message passing is not a mathematical trick but a useful technique for organizing systems with generic operations. In the remainder of this chapter we will continue to use data-directed programming, rather than message passing, to discuss generic arithmetic operations. In chapter 3 we will return to message passing, and we will see that it can be a powerful tool for structuring simulation programs.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-75" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-75.md"}
:::




:strong:` `{id="sicp-exercise-2-76" data-sicp-exercise data-numbering="exercise"} As a large system with generic operations evolves, new types of data objects or new operations may be needed. For each of the three strategies—generic operations with explicit:tp-ref:{href="!sicp-index-20153dd7cd523c7a" silent id="index-occ-1347"} dispatch, data-directed style, and message-passing-style—describe the changes that must be made to a system in order to add new types or new operations. Which organization would be most appropriate for a system in which new types must often be added? Which would be most appropriate for a system in which new operations must often be added?


::::: tp-note {ref="2-45" number="45" id="note-2-45"}
We use the list `(rectangular)` rather than the symbol `rectangular` to allow for the possibility of operations with multiple arguments, not all of the same type.
:::::

::::: tp-note {ref="2-46" number="46" id="note-2-46"}
The type the constructors are installed under needn't be a list because a constructor is always used to make an object of one particular type.
:::::

::::: tp-note {ref="2-47" number="47" id="note-2-47"}
`Apply-generic` uses the:tp-ref:{href="!sicp-index-a37772740f391a49" silent id="index-occ-1328"}  dotted-tail notation described in exercise 2.20, because different generic operations may take different numbers of arguments. In `apply-generic`,`op` has as its value the first argument to `apply-generic` and `args` has as its value a list of the remaining arguments.   
`Apply-generic` also uses the primitive procedure `apply`, which takes two arguments, a procedure and a list. `Apply` applies the procedure, using the elements in the list as arguments.  For example, 

```scheme
(apply + (list 1 2 3 4))
```

 returns 10.
:::::

::::: tp-note {ref="2-48" number="48" id="note-2-48"}
One limitation of this organization is it permits only generic procedures of one argument.
:::::



::: tp-index {ref="sicp-index-4a40eeae7f71e681" title="data abstraction" sort-key="data abstraction" see-also='[{"ref":"sicp-index-73f9e01b1595c1e7","label":"metacircular evaluator"}]'}
:::

::: tp-index {ref="sicp-index-1e27f94fb61852de" title="abstraction barriers" sort-key="abstraction barriers"}
:::

::: tp-index {ref="sicp-index-ba7f034337517619" title="additivity" sort-key="additivity"}
:::

::: tp-index {ref="sicp-index-9c243790d316b61a" title="generic procedure" sort-key="generic procedure"}
:::

::: tp-index {ref="sicp-index-0f93f0dc7400887d" title="generic" sort-key="generic" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-42cfa850acddcc82" title="function (Scheme)" sort-key="function (Scheme)"}
:::

::: tp-index {ref="sicp-index-21ed7c9c81826c62" title="type tag" sort-key="type tag"}
:::

::: tp-index {ref="sicp-index-9f456fff09104e1e" title="data-directed programming" sort-key="data directed programming"}
:::

::: tp-index {ref="sicp-index-13b79597c9bc9be5" title="complex-number arithmetic" sort-key="complex number arithmetic"}
:::

::: tp-index {ref="sicp-index-25c94d92cd16ba61" title="on complex numbers" sort-key="on complex numbers" parent="sicp-index-7c3db73b4aef0fba"}
:::

::: tp-index {ref="sicp-index-7c3db73b4aef0fba" title="arithmetic" sort-key="arithmetic"}
:::

::: tp-index {ref="sicp-index-636739c804e3dc9b" title="in complex-number system" sort-key="in complex number system" parent="sicp-index-1e27f94fb61852de"}
:::

::: tp-index {ref="sicp-index-c28eeb33be337ca3" title="rectangular vs. polar form" sort-key="rectangular vs. polar form" parent="sicp-index-94e989cb46e1225c"}
:::

::: tp-index {ref="sicp-index-94e989cb46e1225c" title="complex numbers" sort-key="complex numbers"}
:::

::: tp-index {ref="sicp-index-db06628bdabcc88e" title="roundoff error" sort-key="roundoff error"}
:::

::: tp-index {ref="sicp-index-a0208878703cbe75" title="add_complex" sort-key="add complex"}
:::

::: tp-index {ref="sicp-index-ee8f5660a45954ca" title="sub_complex" sort-key="sub complex"}
:::

::: tp-index {ref="sicp-index-aeac2d5011d62977" title="mul_complex" sort-key="mul complex"}
:::

::: tp-index {ref="sicp-index-99940a31b1f58eaa" title="div_complex" sort-key="div complex"}
:::

::: tp-index {ref="sicp-index-247e72af6ba13035" title="rectangular representation" sort-key="rectangular representation" parent="sicp-index-94e989cb46e1225c"}
:::

::: tp-index {ref="sicp-index-3168ff2dc14e8f32" title="arctangent" sort-key="arctangent"}
:::

::: tp-index {ref="sicp-index-d85ae199d77d81fa" title="math_atan2 (primitive function)" sort-key="math atan2"}
:::

::: tp-index {ref="sicp-index-f7b37b9d0ef12325" title="math_atan2" sort-key="math atan2" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-1d798559d995c94f" title="rectangular representation" sort-key="rectangular representation" parent="sicp-index-4eacfd78d57cd93b"}
:::

::: tp-index {ref="sicp-index-4eacfd78d57cd93b" title="real_part" sort-key="real part"}
:::

::: tp-index {ref="sicp-index-e8ca34fb91c82d5a" title="rectangular representation" sort-key="rectangular representation" parent="sicp-index-abd6229b4db7fbf9"}
:::

::: tp-index {ref="sicp-index-abd6229b4db7fbf9" title="imag_part" sort-key="imag part"}
:::

::: tp-index {ref="sicp-index-52b0e71a64784743" title="rectangular representation" sort-key="rectangular representation" parent="sicp-index-8f528b3e59df0f95"}
:::

::: tp-index {ref="sicp-index-8f528b3e59df0f95" title="magnitude" sort-key="magnitude"}
:::

::: tp-index {ref="sicp-index-68fa8a5791d62b92" title="rectangular representation" sort-key="rectangular representation" parent="sicp-index-9534ad86bca2f110"}
:::

::: tp-index {ref="sicp-index-9534ad86bca2f110" title="angle" sort-key="angle"}
:::

::: tp-index {ref="sicp-index-e15d40ebd8c3983e" title="rectangular representation" sort-key="rectangular representation" parent="sicp-index-35af8405d8b31127"}
:::

::: tp-index {ref="sicp-index-35af8405d8b31127" title="make_from_real_imag" sort-key="make from real imag"}
:::

::: tp-index {ref="sicp-index-d4c5e59a049f669c" title="rectangular representation" sort-key="rectangular representation" parent="sicp-index-13f34d15f4cd6b2e"}
:::

::: tp-index {ref="sicp-index-13f34d15f4cd6b2e" title="make_from_mag_ang" sort-key="make from mag ang"}
:::

::: tp-index {ref="sicp-index-ba618ae546705deb" title="polar representation" sort-key="polar representation" parent="sicp-index-94e989cb46e1225c"}
:::

::: tp-index {ref="sicp-index-a5e328c6947e1593" title="trigonometric relations" sort-key="trigonometric relations"}
:::

::: tp-index {ref="sicp-index-3372230e2ef8ff3f" title="polar representation" sort-key="polar representation" parent="sicp-index-4eacfd78d57cd93b"}
:::

::: tp-index {ref="sicp-index-62769780cf9d68d2" title="polar representation" sort-key="polar representation" parent="sicp-index-abd6229b4db7fbf9"}
:::

::: tp-index {ref="sicp-index-a97aa4d11763d4c4" title="polar representation" sort-key="polar representation" parent="sicp-index-8f528b3e59df0f95"}
:::

::: tp-index {ref="sicp-index-7f2dff25b5cf66ec" title="polar representation" sort-key="polar representation" parent="sicp-index-9534ad86bca2f110"}
:::

::: tp-index {ref="sicp-index-56235ee2fe0d8694" title="polar representation" sort-key="polar representation" parent="sicp-index-35af8405d8b31127"}
:::

::: tp-index {ref="sicp-index-c0453a3fc353d4ff" title="polar representation" sort-key="polar representation" parent="sicp-index-13f34d15f4cd6b2e"}
:::

::: tp-index {ref="sicp-index-b229a204045cf831" title="represented as tagged data" sort-key="represented as tagged data" parent="sicp-index-94e989cb46e1225c"}
:::

::: tp-index {ref="sicp-index-ed1b213f7a5394dd" title="tagged data" sort-key="tagged data"}
:::

::: tp-index {ref="sicp-index-3239202843bb723d" title="tagged" sort-key="tagged" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-c9aa312a145e9e00" title="principle of least commitment" sort-key="principle of least commitment"}
:::

::: tp-index {ref="sicp-index-04f47baf69d7dd84" title="least commitment, principle of" sort-key="least commitment, principle of"}
:::

::: tp-index {ref="sicp-index-15cbed7617b83ff1" title="attach_tag" sort-key="attach tag"}
:::

::: tp-index {ref="sicp-index-fbd42c817e36eaf4" title="type_tag" sort-key="type tag"}
:::

::: tp-index {ref="sicp-index-70a8a60309168c22" title="contents" sort-key="contents"}
:::

::: tp-index {ref="sicp-index-b09742df57ac768e" title="is_rectangular" sort-key="is rectangular"}
:::

::: tp-index {ref="sicp-index-65b3e52eb244d952" title="is_polar" sort-key="is polar"}
:::

::: tp-index {ref="sicp-index-2f5f39deba3bbf97" title="real_part_rectangular" sort-key="real part rectangular"}
:::

::: tp-index {ref="sicp-index-bbfb66cb9bb404b9" title="imag_part_rectangular" sort-key="imag part rectangular"}
:::

::: tp-index {ref="sicp-index-e6918e6bfbda9eec" title="magnitude_rectangular" sort-key="magnitude rectangular"}
:::

::: tp-index {ref="sicp-index-dab6fb2478ff448d" title="angle_rectangular" sort-key="angle rectangular"}
:::

::: tp-index {ref="sicp-index-175d5fb2950ec25e" title="make_from_real_imag_rectangular" sort-key="make from real imag rectangular"}
:::

::: tp-index {ref="sicp-index-04da91d477c3bbe8" title="make_from_mag_ang_rectangular" sort-key="make from mag ang rectangular"}
:::

::: tp-index {ref="sicp-index-40ab9ec10a7e8e36" title="real_part_polar" sort-key="real part polar"}
:::

::: tp-index {ref="sicp-index-80a41236b1159aff" title="imag_part_polar" sort-key="imag part polar"}
:::

::: tp-index {ref="sicp-index-e31dd6cf6e66ad72" title="magnitude_polar" sort-key="magnitude polar"}
:::

::: tp-index {ref="sicp-index-65a4be24a197ccb4" title="angle_polar" sort-key="angle polar"}
:::

::: tp-index {ref="sicp-index-3d4870b19b577eb7" title="make_from_real_imag_polar" sort-key="make from real imag polar"}
:::

::: tp-index {ref="sicp-index-c93c2ef6674568b6" title="make_from_mag_ang_polar" sort-key="make from mag ang polar"}
:::

::: tp-index {ref="sicp-index-9ef92b525899c760" title="generic" sort-key="generic" parent="sicp-index-8bf34a96bab355d6"}
:::

::: tp-index {ref="sicp-index-8bf34a96bab355d6" title="selector" sort-key="selector"}
:::

::: tp-index {ref="sicp-index-1fcdfded29d843ee" title="generic selector" sort-key="generic selector" parent="sicp-index-9c243790d316b61a"}
:::

::: tp-index {ref="sicp-index-84a0f7e064436f11" title="with tagged data" sort-key="with tagged data" parent="sicp-index-4eacfd78d57cd93b"}
:::

::: tp-index {ref="sicp-index-e1a708d8042ae4fb" title="with tagged data" sort-key="with tagged data" parent="sicp-index-abd6229b4db7fbf9"}
:::

::: tp-index {ref="sicp-index-04cf791bbc4c7a2a" title="with tagged data" sort-key="with tagged data" parent="sicp-index-8f528b3e59df0f95"}
:::

::: tp-index {ref="sicp-index-130a41fa58a012db" title="with tagged data" sort-key="with tagged data" parent="sicp-index-9534ad86bca2f110"}
:::

::: tp-index {ref="sicp-index-b3da986048da22ad" title="through dispatching on type" sort-key="through dispatching on type" parent="sicp-index-5ac6f57eb5fb50e5"}
:::

::: tp-index {ref="sicp-index-5ac6f57eb5fb50e5" title="modularity" sort-key="modularity"}
:::

::: tp-index {ref="sicp-index-1a269421d60870fa" title="on type" sort-key="on type" parent="sicp-index-551d29ed4ad8fb5f" see-also='[{"ref":"sicp-index-9f456fff09104e1e","label":"data-directed programming"}]'}
:::

::: tp-index {ref="sicp-index-551d29ed4ad8fb5f" title="dispatching" sort-key="dispatching"}
:::

::: tp-index {ref="sicp-index-1bbee1d523227e1d" title="dispatching on" sort-key="dispatching on" parent="sicp-index-e5148e0fd199259b"}
:::

::: tp-index {ref="sicp-index-e5148e0fd199259b" title="type(s)" sort-key="type(s)"}
:::

::: tp-index {ref="sicp-index-de1756ee4dfa913a" title="for data-directed programming" sort-key="for data directed programming" parent="sicp-index-532a533aa4069a91"}
:::

::: tp-index {ref="sicp-index-532a533aa4069a91" title="table" sort-key="table"}
:::

::: tp-index {ref="sicp-index-5d49f82bb87275cc" title="operation-and-type table" sort-key="operation and type table"}
:::

::: tp-index {ref="sicp-index-01d59b3863fc0edd" title="put" sort-key="put"}
:::

::: tp-index {ref="sicp-index-01d434e32f2c0df4" title="get" sort-key="get"}
:::

::: tp-index {ref="sicp-index-7b2aa63ef26dad0d" title="package" sort-key="package"}
:::

::: tp-index {ref="sicp-index-b3bbd5dc07225afb" title="rectangular representation" sort-key="rectangular representation" parent="sicp-index-7b2aa63ef26dad0d"}
:::

::: tp-index {ref="sicp-index-9b8f9e85558fece6" title="rectangular package" sort-key="rectangular"}
:::

::: tp-index {ref="sicp-index-52148b5a0733695f" title="install_rectangular_package" sort-key="install rectangular package"}
:::

::: tp-index {ref="sicp-index-341a8194b0964d15" title="polar representation" sort-key="polar representation" parent="sicp-index-7b2aa63ef26dad0d"}
:::

::: tp-index {ref="sicp-index-f1469c3e0123bf8f" title="polar package" sort-key="polar"}
:::

::: tp-index {ref="sicp-index-7168284d4c6cbf72" title="install_polar_package" sort-key="install polar package"}
:::

::: tp-index {ref="sicp-index-a37772740f391a49" title="for procedure parameters" sort-key="procedure" parent="sicp-index-ce0040c07c2574a4"}
:::

::: tp-index {ref="sicp-index-ce0040c07c2574a4" title="dotted-tail notation" sort-key="dotted tail notation"}
:::

::: tp-index {ref="sicp-index-3e5c9050b06a4b07" title="apply_generic" sort-key="apply generic"}
:::

::: tp-index {ref="sicp-index-69a2cd59b988fced" title="data-directed" sort-key="data directed" parent="sicp-index-4eacfd78d57cd93b"}
:::

::: tp-index {ref="sicp-index-298df553cedb7eae" title="data-directed" sort-key="data directed" parent="sicp-index-abd6229b4db7fbf9"}
:::

::: tp-index {ref="sicp-index-f8869dcddf66bd49" title="data-directed" sort-key="data directed" parent="sicp-index-8f528b3e59df0f95"}
:::

::: tp-index {ref="sicp-index-5d810651931a611f" title="data-directed" sort-key="data directed" parent="sicp-index-9534ad86bca2f110"}
:::

::: tp-index {ref="sicp-index-65b1283e508d169b" title="symbolic differentiation" sort-key="symbolic differentiation"}
:::

::: tp-index {ref="sicp-index-49c7d2bf672b8e6b" title="symbolic" sort-key="symbolic" parent="sicp-index-6450fa534d6f187e"}
:::

::: tp-index {ref="sicp-index-6450fa534d6f187e" title="differentiation" sort-key="differentiation"}
:::

::: tp-index {ref="sicp-index-9ef18de4f735da0f" title="data-directed" sort-key="data directed" parent="sicp-index-e7f67ac83ed32c4a"}
:::

::: tp-index {ref="sicp-index-e7f67ac83ed32c4a" title="deriv (symbolic)" sort-key="deriv"}
:::

::: tp-index {ref="sicp-index-7e74dfbce435e6d0" title="Insatiable Enterprises personnel" sort-key="Insatiable Enterprises personnel" parent="sicp-index-7a876ccf238c295c"}
:::

::: tp-index {ref="sicp-index-7a876ccf238c295c" title="data base" sort-key="data base"}
:::

::: tp-index {ref="sicp-index-a20eaf6c8ed10d1d" title="data-directed programming and" sort-key="data directed programming and" parent="sicp-index-7a876ccf238c295c"}
:::

::: tp-index {ref="sicp-index-0aed9dfbedaafd81" title="message passing" sort-key="message passing"}
:::

::: tp-index {ref="sicp-index-dfb6b862775412c6" title="message-passing" sort-key="message passing" parent="sicp-index-35af8405d8b31127"}
:::

::: tp-index {ref="sicp-index-5ad8c729570ac172" title="with message passing" sort-key="with message passing" parent="sicp-index-3e5c9050b06a4b07"}
:::

::: tp-index {ref="sicp-index-c071c0e0c576f89d" title="message-passing" sort-key="message passing" parent="sicp-index-13f34d15f4cd6b2e"}
:::

::: tp-index {ref="sicp-index-20153dd7cd523c7a" title="comparing different styles" sort-key="comparing different styles" parent="sicp-index-551d29ed4ad8fb5f"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::

<!-- tp-local-lists:start -->

## Figures on this page {.unnumbered}

<tp-listof selector='figure[data-sicp-figure]'></tp-listof>

## Examples on this page {.unnumbered}

<tp-listof selector='tp-scheme[id^="example-"]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
