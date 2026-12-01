---
exerciseNumbering:
  enabled: true
  start: 53
  prefix: "2."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [2, 3]
figureNumbering:
  enabled: true
  start: 16
  prefix: "2."
math: latexmath
---

## Symbolic Data:tp-ref:{href="!sicp-index-e775d9c36b2f804b" silent id="index-occ-1074"} {#2.3-symbolic-data}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 154](original/sicp.pdf#page=154)

All the compound data objects we have used so far were constructed ultimately from numbers. In this section we extend the representational capability of our language by introducing the ability to work with:tp-ref:{href="!sicp-index-2c36f339a167bbd4" silent id="index-occ-1075"} arbitrary symbols as data.

### Quotation:tp-ref:{href="!sicp-index-d444cec5eabba7d2" silent id="index-occ-1076" data-index-range="start"} {#2.3.1-quotation}

If we can form compound data using symbols, we can have lists such as:tp-ref:{href="!sicp-index-a42bf144bc40ebb8" silent id="index-occ-1077"}

```scheme
(a b c d)
(23 45 17)
((Norah 12) (Molly 9) (Anna 7) (Lauren 6) (Charlotte 4))
```

Lists containing symbols can look just like the expressions of our language:

```scheme
(* (+ 23 45) (+ x 9))

(define (fact n) (if (= n 1) 1 (* n (fact (- n 1)))))
```

In order to manipulate symbols we need a new element in our language: the ability to *quote* a data object. Suppose we want to construct the list `(a b)`. We can't accomplish this with `(list a b)`, because this expression constructs a list of the *values* of `a` and `b` rather than the symbols themselves. This issue is well known in the context of:tp-ref:{href="!sicp-index-f08b7e59af888599" silent id="index-occ-1078"}:tp-ref:{href="!sicp-index-69498eb9115191b2" silent id="index-occ-1079"} natural languages, where words and sentences may be regarded either as semantic entities or as character strings (syntactic entities). The common practice in natural languages is to use quotation marks to indicate that a word or a sentence is to be treated literally as a string of characters. For instance, the first letter of "John" is clearly "J." If we tell somebody "say your name aloud," we expect to hear that person's name. However, if we tell somebody "say "your name" aloud," we expect to hear the words "your name." Note that we are forced to nest quotation marks to describe what somebody else might say.:tp-ref:{href="^2-32"}:tp-ref:{href="!sicp-index-b9e5d6bb5a481d16" silent id="index-occ-1081"}

We can follow this same practice to identify lists and symbols that are to be treated as data objects rather than as expressions to be evaluated. However, our format for quoting differs from that of natural languages in that we place a quotation mark (traditionally, the single:tp-ref:{href="!sicp-index-40780c83d021ff5d" silent id="index-occ-1082"} quote symbol `'`) only at the beginning of the object to be quoted. We can get away with this in Scheme syntax because we rely on blanks and parentheses to delimit objects. Thus, the meaning of the single quote character is to quote the next object.:tp-ref:{href="^2-33"}:tp-ref:{href="!sicp-index-c020e27448c051bc" silent id="index-occ-1087"}

Now we can distinguish between symbols and their values:

```scheme
(define a 1)

(define b 2)
```

::: tp-scheme {mode="simple" id="example-054" title="Example 54" filename="example-054.scm" src="examples/example-054.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(1 2)
(a b)
(a 2)
```

</details>

:tp-ref:{href="!sicp-index-32fa683e42819ba2" silent id="index-occ-1088"}



Quotation also allows us to type in compound objects, using the conventional printed representation for lists::tp-ref:{href="^2-34"}

::: tp-scheme {mode="simple" id="example-055" title="Example 55" filename="example-055.scm" src="examples/example-055.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
a
(b c)
```

</details>

:tp-ref:{href="!sicp-index-dca1adc3c308dc0f" silent id="index-occ-1091"}:tp-ref:{href="!sicp-index-d8183fbfe5452b83" silent id="index-occ-1092"}



In keeping with this, we can obtain the empty list by evaluating `'()`, and thus dispense with the variable `nil`.

One additional primitive used in manipulating symbols is:tp-ref:{href="!sicp-index-ffaaffbc0e10aa25" silent id="index-occ-1093"}:tp-ref:{href="!sicp-index-4c154ef1c3e4efd5" silent id="index-occ-1094"}:tp-ref:{href="!sicp-index-6e015df47a0a305d" silent id="index-occ-1095"}:tp-ref:{href="!sicp-index-2a545f60cc5614ca" silent id="index-occ-1096"} `eq?`, which takes two symbols as arguments and tests whether they are the same.:tp-ref:{href="^2-35"} Using `eq?`, we can implement a useful procedure called `memq`. This takes two arguments, a symbol and a list. If the symbol is not contained in the list (i.e., is not `eq?` to any item in the list), then `memq` returns false. Otherwise, it returns the sublist of the list beginning with the first occurrence of the symbol::tp-ref:{href="!sicp-index-00f2ce12827875be" silent id="index-occ-1097"}

```scheme
(define (memq item x)
  (cond ((null? x) false)
        ((eq? item (car x)) x)
        (else (memq item (cdr x)))))
```

For example, the value of

```scheme
(memq 'apple '(pear banana prune))
```

is false, whereas the value of

```scheme
(memq 'apple '(x (apple sauce) y apple pear))
```

is `(apple pear)`.


:strong:` `{id="sicp-exercise-2-53" data-sicp-exercise data-numbering="exercise"} What would the interpreter print in response to evaluating each of the following expressions?

```scheme
(list 'a 'b 'c)
```

```scheme
(list (list 'george))
```

```scheme
(cdr '((x1 x2) (y1 y2)))
```

```scheme
(cadr '((x1 x2) (y1 y2)))
```

```scheme
(pair? (car '(a short list)))
```

```scheme
(memq 'red '((red shoes) (blue socks)))
```

```scheme
(memq 'red '(red shoes blue socks))
```


::: tp-scheme-interpreter-question {id="sicp-exercise-2-54" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-54.md"}
:::




:strong:` `{id="sicp-exercise-2-55" data-sicp-exercise data-numbering="exercise"} Eva Lu Ator types to the interpreter the expression

```scheme
(car ''abracadabra)
```

To her surprise, the interpreter prints back `quote`. Explain.
:tp-ref:{href="!sicp-index-d444cec5eabba7d2" silent id="index-occ-1103" data-index-range="end"}

::::: tp-note {ref="2-32" number="32" id="note-2-32"}
Allowing quotation in a language wreaks havoc with the ability to reason about the language in simple terms, because it destroys the notion that equals can be substituted for equals. For example, three is one plus two, but the word "three" is not the phrase "one plus two." Quotation is powerful because it gives us a way to build expressions that manipulate other expressions (as we will see when we write an interpreter in chapter 4). But allowing statements in a language that talk about other statements in that language makes it very difficult to maintain any coherent principle of what "equals can be substituted for equals" should mean. For example, if we know that:tp-ref:{href="!sicp-index-441b5a2924679f42" silent id="index-occ-1080"}  the evening star is the morning star, then from the statement "the evening star is Venus" we can deduce "the morning star is Venus." However, given that "John knows that the evening star is Venus" we cannot infer that "John knows that the morning star is Venus."
:::::

::::: tp-note {ref="2-33" number="33" id="note-2-33"}
The single quote is different:tp-ref:{href="!sicp-index-4b9985ba7b5c9ac3" silent id="index-occ-1083"}:tp-ref:{href="!sicp-index-3b4e5992e451065d" silent id="index-occ-1084"}:tp-ref:{href="!sicp-index-0cc160b993c681dc" silent id="index-occ-1085"}:tp-ref:{href="!sicp-index-f7f3de45287ba925" silent id="index-occ-1086"}  from the double quote we have been using to enclose character strings to be printed. Whereas the single quote can be used to denote lists or symbols, the double quote is used only with character strings. In this book, the only use for character strings is as items to be printed.
:::::

::::: tp-note {ref="2-34" number="34" id="note-2-34"}
Strictly, our use of the quotation mark violates the general rule that all compound expressions in our language should be delimited by parentheses and look like lists. We:tp-ref:{href="!sicp-index-5c34694efb134bae" silent id="index-occ-1089"}:tp-ref:{href="!sicp-index-2b5c334cba2395ea" silent id="index-occ-1090"}  can recover this consistency by introducing a special form `quote`, which serves the same purpose as the quotation mark. Thus, we would type `(quote a)` instead of `'a`, and we would type `(quote (a b c))` instead of `'(a b c)`. This is precisely how the interpreter works. The quotation mark is just a single-character abbreviation for wrapping the next complete expression with `quote` to form `(quote expression)`. This is important because it maintains the principle that any expression seen by the interpreter can be manipulated as a data object. For instance, we could construct the expression `(car '(a b c))`, which is the same as `(car (quote (a b c)))`, by evaluating `(list 'car (list 'quote '(a b c)))`.
:::::

::::: tp-note {ref="2-35" number="35" id="note-2-35"}
We can consider two symbols to be "the same" if they consist of the same characters in the same order. Such a definition skirts a deep issue that we are not yet ready to address: the meaning of "sameness" in a programming language. We will return to this in chapter 3 (section 3.1.3).
:::::

::::: tp-note {ref="2-36" number="36" id="note-2-36"}
In practice, programmers use `equal?` to compare lists that contain numbers as well as symbols. Numbers are not considered to be symbols. The question:tp-ref:{href="!sicp-index-531748c7908ddf63" silent id="index-occ-1101"}:tp-ref:{href="!sicp-index-a15b6f303fbfdac9" silent id="index-occ-1102"}  of whether two numerically equal numbers (as tested by `=`) are also `eq?` is highly implementation-dependent. A better definition of `equal?` (such as the one that comes as a primitive in Scheme) would also stipulate that if `a` and `b` are both numbers, then `a` and `b` are `equal?` if they are numerically equal.
:::::

### Example: Symbolic Differentiation:tp-ref:{href="!sicp-index-49c7d2bf672b8e6b" silent id="index-occ-1104" data-index-range="start"}:tp-ref:{href="!sicp-index-65b1283e508d169b" silent id="index-occ-1105" data-index-range="start"}:tp-ref:{href="!sicp-index-d41c5f72735501be" silent id="index-occ-1106" data-index-range="start"} {#2.3.2-example%3A-symbolic-differentiation}

As an illustration of symbol manipulation and a further illustration of data abstraction, consider the design of a procedure that performs symbolic differentiation of algebraic expressions. We would like the procedure to take as arguments an algebraic expression and a variable and to return the derivative of the expression with respect to the variable. For example, if the arguments to the procedure are :latexmath:`ax^2 + bx +c` and :latexmath:`x`, the procedure should return :latexmath:`2ax+b`. Symbolic differentiation is of special historical significance in Lisp. It was one of the motivating examples behind the development of a computer language for symbol manipulation. Furthermore, it marked the beginning of the line of research that led to the development of powerful systems for symbolic mathematical work, which are currently being used by a growing number of applied mathematicians and physicists.

In developing the symbolic-differentiation program, we will follow the same strategy of data abstraction that we followed in developing the rational-number system of section 2.1.1. That is, we will first define a differentiation algorithm that operates on abstract objects such as "sums,""products," and "variables" without worrying about how these are to be represented. Only afterward will we address the representation problem.

#### The differentiation program with abstract data {.unnumbered}

In order to keep things simple, we will consider a very simple symbolic-differentiation program that handles expressions that are built up using only the operations of addition and multiplication with two arguments. Differentiation of any such expression can be carried out by applying the following:tp-ref:{href="!sicp-index-368999d7f690d5f3" silent id="index-occ-1107"} reduction rules:



```latexmath
\begin{array}{rll}
\dfrac{dc}{dx} & = &
0\quad \text{for $c$ a constant or a variable different from $x$} \\[12pt]
\dfrac{dx}{dx} & = & 1 \\[12pt]
\dfrac{d(u+v)}{dx} & = & \dfrac{du}{dx}+\dfrac{dv}{dx} \\[12pt]
\dfrac{d(uv)}{dx} & = & u\left( \dfrac{dv}{dx}\right)+v\left(
\dfrac{du}{dx}\right)
\end{array}
```



Observe that the latter two rules are recursive in nature. That is, to obtain the derivative of a sum we first find the derivatives of the terms and add them. Each of the terms may in turn be an expression that needs to be decomposed. Decomposing into smaller and smaller pieces will eventually produce pieces that are either constants or variables, whose derivatives will be either :latexmath:`0` or :latexmath:`1`.

To embody these rules in a procedure we indulge in a little:tp-ref:{href="!sicp-index-862f8dfeebacd0ba" silent id="index-occ-1108"} wishful thinking, as we did in designing the rational-number implementation. If we had a means for representing algebraic expressions, we should be able to tell whether an expression is a sum, a product, a constant, or a variable. We should be able to extract the parts of an expression. For a sum, for example, we want to be able to extract the addend (first term) and the augend (second term). We should also be able to construct expressions from parts. Let us assume that we already have procedures to implement the following selectors, constructors, and predicates:

| `(variable? e)` | Is `e` a variable? |
| --- | --- |
| `(same-variable? v1 v2)` | Are `v1` and `v2` the same variable? |
| `(sum? e)` | Is `e` a sum? |
| `(addend e)` | Addend of the sum `e`. |
| `(augend e)` | Augend of the sum `e`. |
| `(make-sum a1 a2)` | Construct the sum of `a1` and `a2`. |
| `(product? e)` | Is `e` a product? |
| `(multiplier e)` | Multiplier of the product `e`. |
| `(multiplicand e)` | Multiplicand of the product `e`. |
| `(make-product m1 m2)` | Construct the product of `m1` and `m2`. |

Using these, and the primitive predicate:tp-ref:{href="!sicp-index-0f60496e9cf107ff" silent id="index-occ-1109"}:tp-ref:{href="!sicp-index-a43e5215438a0ae1" silent id="index-occ-1110"} `number?`, which identifies numbers, we can express the differentiation rules as the following procedure::tp-ref:{href="!sicp-index-e7f67ac83ed32c4a" silent id="index-occ-1111"}

```scheme
(define (deriv exp var)
  (cond ((number? exp) 0)
        ((variable? exp)
          (if (same-variable? exp var) 1 0))
        ((sum? exp)
          (make-sum (deriv (addend exp) var)
                    (deriv (augend exp) var)))
        ((product? exp)
          (make-sum
            (make-product (multiplier exp)
                          (deriv (multiplicand exp) var))
            (make-product (deriv (multiplier exp) var)
                          (multiplicand exp))))
        (else
          (error "unknown expression type -- DERIV" exp))))
```

This `deriv`procedure incorporates the complete differentiation algorithm. Since it is expressed in terms of abstract data, it will work no matter how we choose to represent algebraic expressions, as long as we design a proper set of selectors and constructors. This is the issue we must address next.

#### Representing algebraic expressions:tp-ref:{href="!sicp-index-8d4133e89ef27813" silent id="index-occ-1112" data-index-range="start"} {.unnumbered}

We can imagine many ways to use list structure to represent algebraic expressions. For example, we could use lists of symbols that mirror the usual algebraic notation, representing :latexmath:`ax+b` as the list `(a * x + b)`. However, one especially straightforward choice is to use the same parenthesized prefix notation that Lisp uses for combinations; that is, to represent :latexmath:`ax+b` as `(+ (* a x) b)`. Then our data representation for the differentiation problem is as follows:
- The variables are symbols. They are identified by the primitive predicate:tp-ref:{href="!sicp-index-a5e169e8c856850f" silent id="index-occ-1113"}:tp-ref:{href="!sicp-index-c7c2f8966b8c05f0" silent id="index-occ-1114"} `symbol?`::tp-ref:{href="!sicp-index-52f6da0916c2f8a3" silent id="index-occ-1115"}

```scheme
(define (variable? x) (symbol? x))
```

- Two variables are the same if the symbols representing them are `eq?`::tp-ref:{href="!sicp-index-2eff875a9923c2c8" silent id="index-occ-1116"}

```scheme
(define (same-variable? v1 v2)
  (and (variable? v1) (variable? v2) (eq? v1 v2)))
```

- Sums and products are constructed as lists::tp-ref:{href="!sicp-index-32e15a567c38f639" silent id="index-occ-1117"}:tp-ref:{href="!sicp-index-b2fee286645521ae" silent id="index-occ-1118"}

```scheme
(define (make-sum a1 a2) (list '+ a1 a2))
(define (make-product m1 m2) (list '* m1 m2))
```

- A sum is a list whose first element is the symbol `+`::tp-ref:{href="!sicp-index-187d8e37caf61ec9" silent id="index-occ-1119"}

```scheme
(define (sum? x)
  (and (pair? x) (eq? (car x) '+)))
```

- The addend is the second item of the sum list::tp-ref:{href="!sicp-index-87f503bb24cd3a16" silent id="index-occ-1120"}

```scheme
(define (addend s) (cadr s))
```

- The augend is the third item of the sum list::tp-ref:{href="!sicp-index-7982da342b2165a6" silent id="index-occ-1121"}

```scheme
(define (augend s) (caddr s))
```

- A product is a list whose first element is the symbol `*`::tp-ref:{href="!sicp-index-d3a1438464be27a7" silent id="index-occ-1122"}

```scheme
(define (product? x)
  (and (pair? x) (eq? (car x) '*)))
```

- The multiplier is the second item of the product list::tp-ref:{href="!sicp-index-f33b824e86ccb975" silent id="index-occ-1123"}

```scheme
(define (multiplier p) (cadr p))
```

- The multiplicand is the third item of the product list::tp-ref:{href="!sicp-index-aa160c6668d4b4ac" silent id="index-occ-1124"}

```scheme
(define (multiplicand p) (caddr p))
```

Thus, we need only combine these with the algorithm as embodied by `deriv` in order to have a working symbolic-differentiation program. Let us look at some examples of its behavior:

::: tp-scheme {mode="simple" id="example-056" title="Example 56" filename="example-056.scm" src="examples/example-056.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
(+ 1 0)
(+ (* x 0) (* 1 y))
(+ (* (* x y) (+ 1 0))
   (* (+ (* x 0) (* 1 y))
      (+  x 3)))
```

</details>

The program produces answers that are correct; however, they are unsimplified. It is true that



```latexmath
\begin{array}{lll}
\dfrac{d(xy)}{dx} & = & x\cdot 0+1\cdot y
\end{array}
```



but we would like the program to know that :latexmath:`x\cdot 0 = 0`, :latexmath:`1\cdot y = y`, and :latexmath:`0+y = y`. The answer for the second example should have been simply `y`. As the third example shows, this becomes a serious issue when the expressions are complex.

Our difficulty is much like the one we encountered with the rational-number implementation::tp-ref:{href="!sicp-index-0781cf65e39d3f7f" silent id="index-occ-1125" data-index-range="start"}:tp-ref:{href="!sicp-index-2919998a571898a2" silent id="index-occ-1126"} we haven't reduced answers to simplest form. To accomplish the rational-number reduction, we needed to change only the constructors and the selectors of the implementation. We can adopt a similar strategy here. We won't change `deriv` at all. Instead, we will change `make-sum` so that if both summands are numbers, `make-sum` will add them and return their sum. Also, if one of the summands is 0, then `make-sum` will return the other summand.:tp-ref:{href="!sicp-index-32e15a567c38f639" silent id="index-occ-1127"}

```scheme
(define (make-sum a1 a2)
  (cond ((=number? a1 0) a2)
        ((=number? a2 0) a1)
        ((and (number? a1) (number? a2)) (+ a1 a2))
        (else (list '+ a1 a2))))
```

This uses the procedure`=number?`, which checks whether an expression is equal to a given number::tp-ref:{href="!sicp-index-4cdb5a21f8c5f74b" silent id="index-occ-1128"}

```scheme
(define (=number? exp num)
  (and (number? exp) (= exp num)))
```

Similarly, we will change `make-product` to build in the rules that 0 times anything is 0 and 1 times anything is the thing itself::tp-ref:{href="!sicp-index-b2fee286645521ae" silent id="index-occ-1129"}

```scheme
(define (make-product m1 m2)
  (cond ((or (=number? m1 0) (=number? m2 0)) 0)
        ((=number? m1 1) m2)
        ((=number? m2 1) m1)
        ((and (number? m1) (number? m2)) (* m1 m2))
        (else (list '* m1 m2))))
```

Here is how this version works on our three examples:

::: tp-scheme {mode="simple" id="example-057" title="Example 57" filename="example-057.scm" src="examples/example-057.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
1
y
(+ (* x y) (* y (+ x 3)))
```

</details>

Although this is quite an improvement, the third example shows that there is still a long way to go before we get a program that puts expressions into a form that we might agree is "simplest." The problem of algebraic simplification is complex because, among other reasons, a form that may be simplest for one purpose may not be for another.:tp-ref:{href="!sicp-index-0781cf65e39d3f7f" silent id="index-occ-1130" data-index-range="end"}

::: tp-scheme-interpreter-question {id="sicp-exercise-2-56" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-56.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-57" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-57.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-58" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-58.md"}
:::

:tp-ref:{href="!sicp-index-8d4133e89ef27813" silent id="index-occ-1134" data-index-range="end"}:tp-ref:{href="!sicp-index-49c7d2bf672b8e6b" silent id="index-occ-1135" data-index-range="end"}:tp-ref:{href="!sicp-index-65b1283e508d169b" silent id="index-occ-1136" data-index-range="end"}:tp-ref:{href="!sicp-index-d41c5f72735501be" silent id="index-occ-1137" data-index-range="end"}

### Example: Representing Sets:tp-ref:{href="!sicp-index-8035b96f360a4ff7" silent id="index-occ-1138"} {#2.3.3-example%3A-representing-sets}

In the previous examples we built representations for two kinds of compound data objects: rational numbers and algebraic expressions. In one of these examples we had the choice of simplifying (reducing) the expressions at either construction time or selection time, but other than that the choice of a representation for these structures in terms of lists was straightforward. When we turn to the representation of sets, the choice of a representation is not so obvious. Indeed, there are a number of possible representations, and they differ significantly from one another in several ways.

Informally, a set is simply a collection of distinct objects. To give a more precise definition we can employ the method of data abstraction. That is, we define "set" by specifying the:tp-ref:{href="!sicp-index-ae6586d58299ad6a" silent id="index-occ-1139" data-index-range="start"} operations that are to be used on sets. These are `union-set`,`intersection-set`,`element-of-set?`, and `adjoin-set`.:tp-ref:{href="!sicp-index-1d3039db98c2b055" silent id="index-occ-1140"}`Element-of-set?` is a predicate that determines whether a given element is a member of a set.:tp-ref:{href="!sicp-index-b16c341fedf55684" silent id="index-occ-1141"} `Adjoin-set` takes an object and a set as arguments and returns a set that contains the elements of the original set and also the adjoined element.:tp-ref:{href="!sicp-index-c875ac0de7b83e92" silent id="index-occ-1142"} `Union-set` computes the union of two sets, which is the set containing each element that appears in either argument.:tp-ref:{href="!sicp-index-c3d5c5cd406250a1" silent id="index-occ-1143"} `Intersection-set` computes the intersection of two sets, which is the set containing only elements that appear in both arguments. From the viewpoint of data abstraction, we are free to design any representation that implements these operations in a way consistent with the interpretations given above.:tp-ref:{href="^2-37"}:tp-ref:{href="!sicp-index-ae6586d58299ad6a" silent id="index-occ-1144" data-index-range="end"}

#### Sets as unordered lists:tp-ref:{href="!sicp-index-af507eb7b293cb1b" silent id="index-occ-1145" data-index-range="start"}:tp-ref:{href="!sicp-index-4afb1aa7e780776c" silent id="index-occ-1146" data-index-range="start"} {.unnumbered}

One way to represent a set is as a list of its elements in which no element appears more than once. The empty set is represented by the empty list. In this representation, `element-of-set?` is similar to the procedure`memq` of section 2.3.1. It uses `equal?` instead of `eq?` so that the set elements need not be symbols::tp-ref:{href="!sicp-index-04065cb24f7a8f44" silent id="index-occ-1147"}

```scheme
(define (element-of-set? x set)
  (cond ((null? set) false)
        ((equal? x (car set)) true)
        (else (element-of-set? x (cdr set)))))
```

Using this, we can write `adjoin-set`. If the object to be adjoined is already in the set, we just return the set. Otherwise, we use `cons` to add the object to the list that represents the set::tp-ref:{href="!sicp-index-c1ed1f76cb3adf51" silent id="index-occ-1148"}

```scheme
(define (adjoin-set x set)
  (if (element-of-set? x set)
    set
    (cons x set)))
```

For `intersection-set` we can use a recursive strategy. If we know how to form the intersection of `set2` and the `cdr` of `set1`, we only need to decide whether to include the `car` of `set1` in this. But this depends on whether `(car set1)` is also in `set2`. Here is the resulting procedure::tp-ref:{href="!sicp-index-04941d689103383f" silent id="index-occ-1149"}

```scheme
(define (intersection-set set1 set2)
  (cond ((or (null? set1) (null? set2)) '())
        ((element-of-set? (car set1) set2)
          (cons (car set1)
            (intersection-set (cdr set1) set2)))
        (else (intersection-set (cdr set1) set2))))
```

In designing a representation, one of the issues we should be concerned with is efficiency. Consider the number of steps required by our set operations. Since they all use `element-of-set?`, the speed of this operation has a major impact on the efficiency of the set implementation as a whole. Now, in order to check whether an object is a member of a set, `element-of-set?` may have to scan the entire set. (In the worst case, the object turns out not to be in the set.) Hence, if the set has :latexmath:`n` elements, `element-of-set?` might take up to :latexmath:`n` steps. Thus, the number of steps required grows as :latexmath:`\Theta(n)`. The number of steps required by `adjoin-set`, which uses this operation, also grows as :latexmath:`\Theta(n)`. For `intersection-set`, which does an `element-of-set?` check for each element of `set1`, the number of steps required grows as the product of the sizes of the sets involved, or :latexmath:`\Theta(n^{2})` for two sets of size :latexmath:`n`. The same will be true of `union-set`.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-59" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-59.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-60" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-60.md"}
:::

:tp-ref:{href="!sicp-index-af507eb7b293cb1b" silent id="index-occ-1151" data-index-range="end"}:tp-ref:{href="!sicp-index-4afb1aa7e780776c" silent id="index-occ-1152" data-index-range="end"}

#### Sets as ordered lists:tp-ref:{href="!sicp-index-db3c082310495993" silent id="index-occ-1153" data-index-range="start"}:tp-ref:{href="!sicp-index-5accece942a4a412" silent id="index-occ-1154" data-index-range="start"} {.unnumbered}

One way to speed up our set operations is to change the representation so that the set elements are listed in increasing order. To do this, we need some way to compare two objects so that we can say which is bigger. For example, we could compare symbols lexicographically, or we could agree on some method for assigning a unique number to an object and then compare the elements by comparing the corresponding numbers. To keep our discussion simple, we will consider only the case where the set elements are numbers, so that we can compare elements using `>` and `<`. We will represent a set of numbers by listing its elements in increasing order. Whereas our first representation above allowed us to represent the set :latexmath:`\{1,3,6,10\}` by listing the elements in any order, our new representation allows only the list `(1 3 6 10)`.

One advantage of ordering shows up in `element-of-set?`: In checking for the presence of an item, we no longer have to scan the entire set. If we reach a set element that is larger than the item we are looking for, then we know that the item is not in the set::tp-ref:{href="!sicp-index-4dd250b091aa2ba4" silent id="index-occ-1155"}

```scheme
(define (element-of-set? x set)
  (cond ((null? set) false)
        ((= x (car set)) true)
        ((< x (car set)) false)
        (else (element-of-set? x (cdr set)))))
```

How many steps does this save? In the worst case, the item we are looking for may be the largest one in the set, so the number of steps is the same as for the unordered representation. On the other hand, if we search for items of many different sizes we can expect that sometimes we will be able to stop searching at a point near the beginning of the list and that other times we will still need to examine most of the list. On the average we should expect to have to examine about half of the items in the set. Thus, the average number of steps required will be about :latexmath:`n/2`. This is still :latexmath:`\Theta(n)` growth, but it does save us, on the average, a factor of 2 in number of steps over the previous implementation.

We obtain a more impressive speedup with `intersection-set`. In the unordered representation this operation required :latexmath:`\Theta(n^2)` steps, because we performed a complete scan of `set2` for each element of `set1`. But with the ordered representation, we can use a more clever method. Begin by comparing the initial elements, `x1` and `x2`, of the two sets. If `x1` equals `x2`, then that gives an element of the intersection, and the rest of the intersection is the intersection of the `cdr`s of the two sets. Suppose, however, that `x1` is less than `x2`. Since `x2` is the smallest element in `set2`, we can immediately conclude that `x1` cannot appear anywhere in `set2` and hence is not in the intersection. Hence, the intersection is equal to the intersection of `set2` with the `cdr` of `set1`. Similarly, if `x2` is less than `x1`, then the intersection is given by the intersection of `set1` with the `cdr` of `set2`. Here is the procedure::tp-ref:{href="!sicp-index-51de7e9b3bd3a957" silent id="index-occ-1156"}

```scheme
(define (intersection-set set1 set2)
  (if (or (null? set1) (null? set2))
    '()
    (let ((x1 (car set1)) (x2 (car set2)))
      (cond ((= x1 x2)
              (cons x1
                    (intersection-set (cdr set1)
                                      (cdr set2))))
            ((< x1 x2)
              (intersection-set (cdr set1) set2))
            ((< x2 x1)
              (intersection-set set1 (cdr set2)))))))
```

To estimate the number of steps required by this process, observe that at each step we reduce the intersection problem to computing intersections of smaller sets—removing the first element from `set1` or `set2` or both. Thus, the number of steps required is at most the sum of the sizes of `set1` and `set2`, rather than the product of the sizes as with the unordered representation. This is :latexmath:`\Theta(n)` growth rather than :latexmath:`\Theta(n^2)`—a considerable speedup, even for sets of moderate size.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-61" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-61.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-62" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-62.md"}
:::

:tp-ref:{href="!sicp-index-db3c082310495993" silent id="index-occ-1159" data-index-range="end"}:tp-ref:{href="!sicp-index-5accece942a4a412" silent id="index-occ-1160" data-index-range="end"}

#### Sets as binary trees:tp-ref:{href="!sicp-index-874139fbfc547f7d" silent id="index-occ-1161" data-index-range="start"}:tp-ref:{href="!sicp-index-d58abc32ce6e9ef8" silent id="index-occ-1162" data-index-range="start"}:tp-ref:{href="!sicp-index-4c533dcd2672b974" silent id="index-occ-1163"}:tp-ref:{href="!sicp-index-2786fdf1cc092803" silent id="index-occ-1164"}:tp-ref:{href="!sicp-index-67f61f3c47c2ae72" silent id="index-occ-1165"}:tp-ref:{href="!sicp-index-bdefa1a7fcc82fa4" silent id="index-occ-1166"} {.unnumbered}

We can do better than the ordered-list representation by arranging the set elements in the form of a tree. Each node of the tree holds one element of the set, called the "entry" at that node, and a link to each of two other (possibly empty) nodes. The "left" link points to elements smaller than the one at the node, and the "right" link to elements greater than the one at the node. Figure 2.16 shows some trees that represent the set :latexmath:`\{1,3,5,7,9,11\}`. The same set may be represented by a tree in a number of different ways. The only thing we require for a valid representation is that all elements in the left subtree be smaller than the node entry and that all elements in the right subtree be larger.



:::::::: figure {id="sicp-figure-2-16" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-51.svg)

::::::: figcaption
Various binary trees that represent the set :latexmath:`\{ 1,3,5,7,9,11 \}`.
:::::::
::::::::



The advantage of the tree representation is this: Suppose we want to check whether a number :latexmath:`x` is contained in a set. We begin by comparing :latexmath:`x` with the entry in the top node. If :latexmath:`x` is less than this, we know that we need only search the left subtree; if :latexmath:`x` is greater, we need only search the right subtree. Now, if the tree is "balanced," each of these subtrees will be about half the size of the original. Thus, in one step we have reduced the problem of searching a tree of size :latexmath:`n` to searching a tree of size :latexmath:`n/2`. Since the size of the tree is halved at each step, we should expect that the number of steps needed to search a tree of size :latexmath:`n` grows as :latexmath:`\Theta(\log n)`.:tp-ref:{href="^2-38"} For large sets, this will be a significant speedup over the previous representations.

We can represent trees by using:tp-ref:{href="!sicp-index-ebab4adc5308174c" silent id="index-occ-1168"} lists. Each node will be a list of three items: the entry at the node, the left subtree, and the right subtree. A left or a right subtree of the empty list will indicate that there is no subtree connected there. We can describe this representation by the following procedures::tp-ref:{href="^2-39"}:tp-ref:{href="!sicp-index-94641bf2765ce631" silent id="index-occ-1169"}:tp-ref:{href="!sicp-index-6b2a821500d174c0" silent id="index-occ-1170"}:tp-ref:{href="!sicp-index-665413dfc1cafedd" silent id="index-occ-1171"}:tp-ref:{href="!sicp-index-35807e8b35077428" silent id="index-occ-1172"}

```scheme
(define (entry tree) (car tree))

(define (left-branch tree) (cadr tree))

(define (right-branch tree) (caddr tree))

(define (make-tree entry left right)
  (list entry left right))
```

Now we can write the `element-of-set?` procedure using the strategy described above::tp-ref:{href="!sicp-index-04b0719e8d90a0c1" silent id="index-occ-1173"}

```scheme
(define (element-of-set? x set)
  (cond ((null? set) false)
        ((= x (entry set)) true)
        ((< x (entry set))
          (element-of-set? x (left-branch set)))
        ((> x (entry set))
          (element-of-set? x (right-branch set)))))
```

Adjoining an item to a set is implemented similarly and also requires :latexmath:`\Theta(\log n)` steps. To adjoin an item `x`, we compare `x` with the node entry to determine whether `x` should be added to the right or to the left branch, and having adjoined `x` to the appropriate branch we piece this newly constructed branch together with the original entry and the other branch. If `x` is equal to the entry, we just return the node. If we are asked to adjoin `x` to an empty tree, we generate a tree that has `x` as the entry and empty right and left branches. Here is the procedure::tp-ref:{href="!sicp-index-194a3896a4c33e4a" silent id="index-occ-1174"}

```scheme
(define (adjoin-set x set)
  (cond ((null? set) (make-tree x '() '()))
        ((= x (entry set)) set)
        ((< x (entry set))
          (make-tree (entry set)
                     (adjoin-set x (left-branch set))
                     (right-branch set)))
        ((> x (entry set))
          (make-tree (entry set)
                     (left-branch set)
                     (adjoin-set x (right-branch set))))))
```

The above claim that searching the tree can be performed in a logarithmic number of steps rests on the assumption that the tree is:tp-ref:{href="!sicp-index-44e065267138b413" silent id="index-occ-1175"}:tp-ref:{href="!sicp-index-13096a8b02e8bf4f" silent id="index-occ-1176"} "balanced," i.e., that the left and the right subtree of every tree have approximately the same number of elements, so that each subtree contains about half the elements of its parent. But how can we be certain that the trees we construct will be balanced? Even if we start with a balanced tree, adding elements with `adjoin-set` may produce an unbalanced result. Since the position of a newly adjoined element depends on how the element compares with the items already in the set, we can expect that if we add elements "randomly" the tree will tend to be balanced on the average. But this is not a guarantee. For example, if we start with an empty set and adjoin the numbers 1 through 7 in sequence we end up with the highly unbalanced tree shown in figure 2.17. In this tree all the left subtrees are empty, so it has no advantage over a simple ordered list. One way to solve this problem is to define an operation that transforms an arbitrary tree into a balanced tree with the same elements. Then we can perform this transformation after every few `adjoin-set` operations to keep our set in balance. There are also other ways to solve this problem, most of which involve designing new data structures for which searching and insertion both can be done in :latexmath:`\Theta(\log n)` steps.:tp-ref:{href="^2-40"}


:strong:` `{id="sicp-exercise-2-63" data-sicp-exercise data-numbering="exercise"} Each of the following two procedures converts a:tp-ref:{href="!sicp-index-81782505acbffbb6" silent id="index-occ-1185"}:tp-ref:{href="!sicp-index-30192342f9d87888" silent id="index-occ-1186"} binary tree to a list.:tp-ref:{href="!sicp-index-b00b6295c06a6f43" silent id="index-occ-1187"}

```scheme
(define (tree->list-1 tree)
  (if (null? tree)
    '()
    (append (tree->list-1 (left-branch tree))
            (cons (entry tree)
                  (tree->list-1 (right-branch tree))))))
```

```scheme
(define (tree->list-2 tree)
  (define (copy-to-list tree result-list)
    (if (null? tree)
      result-list
      (copy-to-list (left-branch tree)
                    (cons (entry tree)
                          (copy-to-list (right-branch tree)
                                        result-list)))))
  (copy-to-list tree '()))
```

a. Do the two procedures produce the same result for every tree? If not, how do the results differ? What lists do the two procedures produce for the trees in figure 2.16?
b. Do the two procedures have the same order of growth in the number of steps required to convert a balanced tree with :latexmath:`n` elements to a list? If not, which one grows more slowly?




:::::::: figure {id="sicp-figure-2-17" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-52.svg)

::::::: figcaption
Unbalanced tree produced by adjoining 1 through 7 in sequence.
:::::::
::::::::




:strong:` `{id="sicp-exercise-2-64" data-sicp-exercise data-numbering="exercise"} The following procedure`list->tree`:tp-ref:{href="!sicp-index-1c0bd8385712712f" silent id="index-occ-1188"}:tp-ref:{href="!sicp-index-0cc87480f7a23c80" silent id="index-occ-1189"} converts an ordered list to a balanced binary tree. The helper procedure`partial-tree` takes as arguments an integer :latexmath:`n` and list of at least :latexmath:`n` elements and constructs a balanced tree containing the first :latexmath:`n` elements of the list. The result returned by `partial-tree` is a pair (formed with `cons`) whose `car` is the constructed tree and whose `cdr` is the list of elements not included in the tree.:tp-ref:{href="!sicp-index-d801590735df7a0f" silent id="index-occ-1190"}

```scheme
(define (list->tree elements)
  (car (partial-tree elements (length elements))))

(define (partial-tree elts n)
  (if (= n 0)
    (cons '() elts)
    (let ((left-size (quotient (- n 1) 2)))
      (let ((left-result (partial-tree elts left-size)))
        (let ((left-tree (car left-result))
              (non-left-elts (cdr left-result))
              (right-size (- n (+ left-size 1))))
          (let ((this-entry (car non-left-elts))
                (right-result (partial-tree (cdr non-left-elts)
                                            right-size)))
            (let ((right-tree (car right-result))
                  (remaining-elts (cdr right-result)))
              (cons (make-tree this-entry left-tree right-tree)
                    remaining-elts))))))))
```

a. Write a short paragraph explaining as clearly as you can how `partial-tree` works. Draw the tree produced by `list->tree` for the list `(1 3 5 7 9 11)`.
b. What is the order of growth in the number of steps required by `list->tree` to convert a list of :latexmath:`n` elements?


::: tp-scheme-interpreter-question {id="sicp-exercise-2-65" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-65.md"}
:::

:tp-ref:{href="!sicp-index-874139fbfc547f7d" silent id="index-occ-1194" data-index-range="end"}:tp-ref:{href="!sicp-index-d58abc32ce6e9ef8" silent id="index-occ-1195" data-index-range="end"}

#### Sets and information retrieval {.unnumbered}

We have examined options for using lists to represent sets and have seen how the choice of representation for a data object can have a large impact on the performance of the programs that use the data. Another reason for concentrating on sets is that the techniques discussed here appear again and again in applications involving information retrieval.:tp-ref:{href="!sicp-index-44c5c16a8edc3d36" silent id="index-occ-1196"}:tp-ref:{href="!sicp-index-7615e30ef6a61761" silent id="index-occ-1197"}

Consider a data base containing a large number of individual records,:tp-ref:{href="!sicp-index-911291161fb7f603" silent id="index-occ-1198"} such as the personnel files for a company or the transactions in an accounting system. A typical data-management system spends a large amount of time accessing or modifying the data in the records and therefore requires an efficient method for accessing records. This is done by identifying a part of each record to serve as an identifying:tp-ref:{href="!sicp-index-35fee6c9c4ce1f1b" silent id="index-occ-1199"} *key*. A key can be anything that uniquely identifies the record. For a personnel file, it might be an employee's ID number. For an accounting system, it might be a transaction number. Whatever the key is, when we define the record as a data structure we should include a:tp-ref:{href="!sicp-index-f9ba5f51eeb2e314" silent id="index-occ-1200"} `key` selector procedure that retrieves the key associated with a given record.

Now we represent the data base as a set of records. To locate the record with a given key we use a procedure`lookup`, which takes as arguments a key and a data base and which returns the record that has that key, or false if there is no such record. `Lookup` is implemented in almost the same way as `element-of-set?`. For example, if the set of records is implemented as an unordered list, we could use:tp-ref:{href="!sicp-index-9aa9c001c30fe296" silent id="index-occ-1201"}

```scheme
(define (lookup given-key set-of-records)
  (cond ((null? set-of-records) false)
        ((equal? given-key (key (car set-of-records)))
          (car set-of-records))
        (else (lookup given-key (cdr set-of-records)))))
```

Of course, there are better ways to represent large sets than as unordered lists. Information-retrieval systems in which records have to be "randomly accessed" are typically implemented by a tree-based method, such as the binary-tree representation discussed previously. In designing such a system the methodology of data abstraction can be a great help. The designer can create an initial implementation using a simple, straightforward representation such as unordered lists. This will be unsuitable for the eventual system, but it can be useful in providing a "quick and dirty" data base with which to test the rest of the system. Later on, the data representation can be modified to be more sophisticated. If the data base is accessed in terms of abstract selectors and constructors, this change in representation will not require any changes to the rest of the system.

::: tp-scheme-interpreter-question {id="sicp-exercise-2-66" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-66.md"}
:::



::::: tp-note {ref="2-37" number="37" id="note-2-37"}
If we want to be more formal, we can specify "consistent with the interpretations given above" to mean that the operations satisfy a collection of rules such as these: 
-  For any set `S` and any object `x`, `(element-of-set? x (adjoin-set x S))` is true (informally: "Adjoining an object to a set produces a set that contains the object"). 
-  For any sets `S` and `T` and any object `x`, `(element-of-set? x (union-set S T))` is equal to `(or (element-of-set? x S) (element-of-set? x T)) ` (informally: "The elements of `(union-set S T)` are the elements that are in `S` or in `T`"). 
-  For any object `x`, `(element-of-set? x '())` is false (informally: "No object is an element of the empty set").
:::::

::::: tp-note {ref="2-38" number="38" id="note-2-38"}
Halving the size of the problem at each step is the distinguishing characteristic of:tp-ref:{href="!sicp-index-83c4a79e1d53b392" silent id="index-occ-1167"}  logarithmic growth, as we saw with the fast-exponentiation algorithm of section 1.2.4 and the half-interval search method of section 1.3.3.
:::::

::::: tp-note {ref="2-39" number="39" id="note-2-39"}
We are representing sets in terms of trees, and trees in terms of lists—in effect, a data abstraction built upon a data abstraction. We can regard the procedures`entry`, `left-branch`,`right-branch`, and `make-tree` as a way of isolating the abstraction of a "binary tree" from the particular way we might wish to represent such a tree in terms of list structure.
:::::

::::: tp-note {ref="2-40" number="40" id="note-2-40"}
Examples of such structures include:tp-ref:{href="!sicp-index-b6a72cc9b2486b1b" silent id="index-occ-1177"}:tp-ref:{href="!sicp-index-3230d38d91fa2bd2" silent id="index-occ-1178"}:tp-ref:{href="!sicp-index-58607c30bc58443e" silent id="index-occ-1179"}:tp-ref:{href="!sicp-index-86d853f0b5b040e1" silent id="index-occ-1180"} *B-trees* and *red-black trees*. There is a large literature on data structures devoted to this problem. See:tp-ref:{href="!sicp-index-41f4966addf5fd6e" silent id="index-occ-1181"}:tp-ref:{href="!sicp-index-950191c7f9e61550" silent id="index-occ-1182"}:tp-ref:{href="!sicp-index-b268088cf416c0ed" silent id="index-occ-1183"}:tp-ref:{href="!sicp-index-905ef3de3e0acde2" silent id="index-occ-1184"} :tp-ref:{href="@COR22" label="Cormen, Leiserson, Rivest, and Stein 2022"}.
:::::

::::: tp-note {ref="2-41" number="41" id="note-2-41"}
Exercises 2.63–2.65 are due to:tp-ref:{href="!sicp-index-fda638478e3384e1" silent id="index-occ-1193"}  Paul Hilfinger.
:::::

### Example: Huffman Encoding Trees:tp-ref:{href="!sicp-index-90bfd52c3f491ddb" silent id="index-occ-1202" data-index-range="start"} {#2.3.4-example%3A-huffman-encoding-trees}

This section provides practice in the use of list structure and data abstraction to manipulate sets and trees. The application is to methods for representing data as sequences of ones and zeros (bits). For example, the:tp-ref:{href="!sicp-index-26aa1480dfd73fec" silent id="index-occ-1203"}:tp-ref:{href="!sicp-index-ef70871c72acdbb3" silent id="index-occ-1204"} ASCII standard code used to represent text in computers encodes each:tp-ref:{href="!sicp-index-93e58ab70c337680" silent id="index-occ-1205"} character as a sequence of seven bits. Using seven bits allows us to distinguish :latexmath:`2^7`, or 128, possible different characters. In general, if we want to distinguish :latexmath:`n` different symbols, we will need to use :latexmath:`\log_2 n` bits per symbol. If all our messages are made up of the eight symbols A, B, C, D, E, F, G, and H, we can choose a code with three bits per character, for example

| A | 000 | | C | 010 | | E | 100 | | G | 110 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B | 001 | | D | 011 | | F | 101 | | H | 111 |

With this code, the message

| BACADAEAFABBAAAGAH |
| --- |

is encoded as the string of 54 bits

| 001000010000011000100000101000001001000000000110000111 |
| --- |

Codes such as ASCII and the A-through-H code above are known as:tp-ref:{href="!sicp-index-007c006234e885de" silent id="index-occ-1206"}:tp-ref:{href="!sicp-index-568ff6f08acf50f8" silent id="index-occ-1207"} *fixed-length* codes, because they represent each symbol in the message with the same number of bits. It is sometimes advantageous to use:tp-ref:{href="!sicp-index-0962dd4673c1ae94" silent id="index-occ-1208"}:tp-ref:{href="!sicp-index-a6ada8accf7f0d7e" silent id="index-occ-1209"} *variable-length* codes, in which different symbols may be represented by different numbers of bits. For example,:tp-ref:{href="!sicp-index-87ce6441325c7419" silent id="index-occ-1210"}:tp-ref:{href="!sicp-index-374629496e695106" silent id="index-occ-1211"} Morse code does not use the same number of dots and dashes for each letter of the alphabet. In particular, E, the most frequent letter, is represented by a single dot. In general, if our messages are such that some symbols appear very frequently and some very rarely, we can encode data more efficiently (i.e., using fewer bits per message) if we assign shorter codes to the frequent symbols. Consider the following alternative code for the letters A through H:

| A | 0 | | C | 1010 | | E | 1100 | | G | 1110 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B | 100 | | D | 1011 | | F | 1101 | | H | 1111 |

With this code, the same message as above is encoded as the string

| 100010100101101100011010100100000111001111 |
| --- |

This string contains 42 bits, so it saves more than 20% in space in comparison with the fixed-length code shown above.

One of the difficulties of using a variable-length code is knowing when you have reached the end of a symbol in reading a sequence of zeros and ones. Morse code solves this problem by using a special:tp-ref:{href="!sicp-index-ac166b8e71437d2d" silent id="index-occ-1212"} *separator code* (in this case, a pause) after the sequence of dots and dashes for each letter. Another solution is to design the code in such a way that no complete code for any symbol is the beginning (or *prefix*) of the code for another symbol. Such a code is called a:tp-ref:{href="!sicp-index-f0da7dae474540a6" silent id="index-occ-1213"}:tp-ref:{href="!sicp-index-201e726f75c154b2" silent id="index-occ-1214"} *prefix code*. In the example above, A is encoded by 0 and B is encoded by 100, so no other symbol can have a code that begins with 0 or with 100.

In general, we can attain significant savings if we use variable-length prefix codes that take advantage of the relative frequencies of the symbols in the messages to be encoded. One particular scheme for doing this is called the Huffman encoding method, after its discoverer,:tp-ref:{href="!sicp-index-8e3e9cdd6a2aa355" silent id="index-occ-1215"} David Huffman. A Huffman code can be represented as a:tp-ref:{href="!sicp-index-850f8301485cbaf4" silent id="index-occ-1216"}:tp-ref:{href="!sicp-index-62f1561498be5e0f" silent id="index-occ-1217"} binary tree whose leaves are the symbols that are encoded. At each non-leaf node of the tree there is a set containing all the symbols in the leaves that lie below the node. In addition, each symbol at a leaf is assigned a weight (which is its relative frequency), and each non-leaf node contains a weight that is the sum of all the weights of the leaves lying below it. The weights are not used in the encoding or the decoding process. We will see below how they are used to help construct the tree.



:::::::: figure {id="sicp-figure-2-18" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch2-Z-G-53.svg)

::::::: figcaption
A Huffman encoding tree.
:::::::
::::::::



Figure 2.18 shows the Huffman tree for the A-through-H code given above. The weights at the leaves indicate that the tree was designed for messages in which A appears with relative frequency 8, B with relative frequency 3, and the other letters each with relative frequency 1.

Given a Huffman tree, we can find the encoding of any symbol by starting at the root and moving down until we reach the leaf that holds the symbol. Each time we move down a left branch we add a 0 to the code, and each time we move down a right branch we add a 1. (We decide which branch to follow by testing to see which branch either is the leaf node for the symbol or contains the symbol in its set.) For example, starting from the root of the tree in figure 2.18, we arrive at the leaf for D by following a right branch, then a left branch, then a right branch, then a right branch; hence, the code for D is 1011.

To decode a bit sequence using a Huffman tree, we begin at the root and use the successive zeros and ones of the bit sequence to determine whether to move down the left or the right branch. Each time we come to a leaf, we have generated a new symbol in the message, at which point we start over from the root of the tree to find the next symbol. For example, suppose we are given the tree above and the sequence 10001010. Starting at the root, we move down the right branch (since the first bit of the string is 1), then down the left branch (since the second bit is 0), then down the left branch (since the third bit is also 0). This brings us to the leaf for B, so the first symbol of the decoded message is B. Now we start again at the root, and we make a left move because the next bit in the string is 0. This brings us to the leaf for A. Then we start again at the root with the rest of the string 1010, so we move right, left, right, left and reach C. Thus, the entire message is BAC.

#### Generating Huffman trees {.unnumbered}

Given an "alphabet" of symbols and their relative frequencies, how do we construct the "best" code? (In other words, which tree will encode messages with the fewest bits?) Huffman gave an algorithm for doing this and showed that the resulting code is indeed the best variable-length code for messages where the relative frequency of the symbols matches the frequencies with which the code was constructed.:tp-ref:{href="!sicp-index-e094d295e61296f9" silent id="index-occ-1218"}:tp-ref:{href="!sicp-index-7dad832c1a3bc627" silent id="index-occ-1219"} We will not prove this optimality of Huffman codes here, but we will show how Huffman trees are constructed.:tp-ref:{href="^2-42"}

The algorithm for generating a Huffman tree is very simple. The idea is to arrange the tree so that the symbols with the lowest frequency appear farthest away from the root. Begin with the set of leaf nodes, containing symbols and their frequencies, as determined by the initial data from which the code is to be constructed. Now find two leaves with the lowest weights and merge them to produce a node that has these two nodes as its left and right branches. The weight of the new node is the sum of the two weights. Remove the two leaves from the original set and replace them by this new node. Now continue this process. At each step, merge two nodes with the smallest weights, removing them from the set and replacing them with a node that has these two as its left and right branches. The process stops when there is only one node left, which is the root of the entire tree. Here is how the Huffman tree of figure 2.18 was generated:

| Initial leaves | :latexmath:`\{`(A 8) (B 3) (C 1) (D 1) (E 1) (F 1) (G 1) (H 1):latexmath:`\}` |
| --- | --- |
| Merge | :latexmath:`\{`(A 8) (B 3) (:latexmath:`\{`C D:latexmath:`\}` 2) (E 1) (F 1) (G 1) (H 1):latexmath:`\}` |
| Merge | :latexmath:`\{`(A 8) (B 3) (:latexmath:`\{`C D:latexmath:`\}` 2) (:latexmath:`\{`E F:latexmath:`\}` 2) (G 1) (H 1):latexmath:`\}` |
| Merge | :latexmath:`\{`(A 8) (B 3) (:latexmath:`\{`C D:latexmath:`\}` 2) (:latexmath:`\{`E F:latexmath:`\}` 2) (:latexmath:`\{`G H:latexmath:`\}` 2):latexmath:`\}` |
| Merge | :latexmath:`\{`(A 8) (B 3) (:latexmath:`\{`C D:latexmath:`\}` 2) (:latexmath:`\{`E F G H:latexmath:`\}` 4):latexmath:`\}` |
| Merge | :latexmath:`\{`(A 8) (:latexmath:`\{`B C D:latexmath:`\}` 5) (:latexmath:`\{`E F G H:latexmath:`\}` 4):latexmath:`\}` |
| Merge | :latexmath:`\{`(A 8) (:latexmath:`\{`B C D E F G H:latexmath:`\}` 9):latexmath:`\}` |
| Final merge | :latexmath:`\{`(:latexmath:`\{`A B C D E F G H:latexmath:`\}` 17):latexmath:`\}` |

The algorithm does not always specify a unique tree, because there may not be unique smallest-weight nodes at each step. Also, the choice of the order in which the two nodes are merged (i.e., which will be the right branch and which will be the left branch) is arbitrary.

#### Representing Huffman trees {.unnumbered}

In the exercises below we will work with a system that uses Huffman trees to encode and decode messages and generates Huffman trees according to the algorithm outlined above. We will begin by discussing how trees are represented.

Leaves of the tree are represented by a list consisting of the symbol `leaf`, the symbol at the leaf, and the weight::tp-ref:{href="!sicp-index-4a6d3087a65d8648" silent id="index-occ-1221"}:tp-ref:{href="!sicp-index-c94a8a0db0b94fe9" silent id="index-occ-1222"}:tp-ref:{href="!sicp-index-60f0ba7a7bc12969" silent id="index-occ-1223"}:tp-ref:{href="!sicp-index-2c8c70bf8c57cef9" silent id="index-occ-1224"}

```scheme
(define (make-leaf symbol weight)
  (list 'leaf symbol weight))

(define (leaf? object)
  (eq? (car object) 'leaf))

(define (symbol-leaf x) (cadr x))

(define (weight-leaf x) (caddr x))
```

A general tree will be a list of a left branch, a right branch, a set of symbols, and a weight. The set of symbols will be simply a list of the symbols, rather than some more sophisticated set representation. When we make a tree by merging two nodes, we obtain the weight of the tree as the sum of the weights of the nodes, and the set of symbols as the union of the sets of symbols for the nodes. Since our symbol sets are represented as lists, we can form the union by using the `append`procedure we defined in section 2.2.1::tp-ref:{href="!sicp-index-5ba08d38d3978608" silent id="index-occ-1225"}

```scheme
(define (make-code-tree left right)
  (list left
    right
    (append (symbols left) (symbols right))
    (+ (weight left) (weight right))))
```

If we make a tree in this way, we have the following selectors::tp-ref:{href="!sicp-index-6b2a821500d174c0" silent id="index-occ-1226"}:tp-ref:{href="!sicp-index-665413dfc1cafedd" silent id="index-occ-1227"}:tp-ref:{href="!sicp-index-8a60dd55b4ef5964" silent id="index-occ-1228"}:tp-ref:{href="!sicp-index-e6ef59bce9fe5b09" silent id="index-occ-1229"}

```scheme
(define (left-branch tree) (car tree))

(define (right-branch tree) (cadr tree))

(define (symbols tree)
  (if (leaf? tree)
    (list (symbol-leaf tree))
    (caddr tree)))

(define (weight tree)
  (if (leaf? tree)
    (weight-leaf tree)
    (cadddr tree)))
```

The procedures`symbols` and `weight` must do something slightly different depending on whether they are called with a leaf or a general tree. These are simple examples of:tp-ref:{href="!sicp-index-9c243790d316b61a" silent id="index-occ-1230"}:tp-ref:{href="!sicp-index-0f93f0dc7400887d" silent id="index-occ-1231"} * generic procedures*(procedures that can handle more than one kind of data), which we will have much more to say about in sections 2.4 and 2.5.

#### The decoding procedure {.unnumbered}

The following procedure implements the decoding algorithm. It takes as arguments a list of zeros and ones, together with a Huffman tree.:tp-ref:{href="!sicp-index-7447fec72326d413" silent id="index-occ-1232"}

```scheme
(define (decode bits tree)
  (define (decode-1 bits current-branch)
    (if (null? bits)
      '()
      (let ((next-branch
              (choose-branch (car bits) current-branch)))
        (if (leaf? next-branch)
          (cons (symbol-leaf next-branch)
                (decode-1 (cdr bits) tree))
          (decode-1 (cdr bits) next-branch)))))
  (decode-1 bits tree))

(define (choose-branch bit branch)
  (cond ((= bit 0) (left-branch branch))
        ((= bit 1) (right-branch branch))
        (else (error "bad bit -- CHOOSE-BRANCH" bit))))
```

The procedure`decode-1` takes two arguments: the list of remaining bits and the current position in the tree. It keeps moving "down" the tree, choosing a left or a right branch according to whether the next bit in the list is a zero or a one. (This is done with the procedure`choose-branch`.) When it reaches a leaf, it returns the symbol at that leaf as the next symbol in the message by `cons`ing it onto the result of decoding the rest of the message, starting at the root of the tree. Note the error check in the final clause of `choose-branch`, which complains if the procedure finds something other than a zero or a one in the input data.

#### Sets of weighted elements {.unnumbered}

In our representation of trees, each non-leaf node contains a set of symbols, which we have represented as a simple list. However, the tree-generating algorithm discussed above requires that we also work with sets of leaves and trees, successively merging the two smallest items. Since we will be required to repeatedly find the smallest item in a set, it is convenient to use an ordered representation for this kind of set.

We will represent a set of leaves and trees as a list of elements, arranged in increasing order of weight. The following `adjoin-set`procedure for constructing sets is similar to the one described in exercise 2.61; however, items are compared by their weights, and the element being added to the set is never already in it.:tp-ref:{href="!sicp-index-7a1bb47ac31f8b31" silent id="index-occ-1233"}

```scheme
(define (adjoin-set x set)
  (cond ((null? set) (list x))
        ((< (weight x) (weight (car set))) (cons x set))
        (else (cons (car set)
                    (adjoin-set x (cdr set))))))
```

The following procedure takes a list of symbol-frequency pairs such as `((A 4) (B 2) (C 1) (D 1))` and constructs an initial ordered set of leaves, ready to be merged according to the Huffman algorithm::tp-ref:{href="!sicp-index-6f957f7929dafaf2" silent id="index-occ-1234"}

```scheme
(define (make-leaf-set pairs)
  (if (null? pairs)
    '()
    (let ((pair (car pairs)))
      (adjoin-set (make-leaf (car pair)    ; symbol
                             (cadr pair))  ; frequency
                  (make-leaf-set (cdr pairs))))))
```


:strong:` `{id="sicp-exercise-2-67" data-sicp-exercise data-numbering="exercise"} Define an encoding tree and a sample message:

```scheme
(define sample-tree
  (make-code-tree (make-leaf 'A 4)
                  (make-code-tree
                    (make-leaf 'B 2)
                    (make-code-tree (make-leaf 'D 1)
                                    (make-leaf 'C 1)))))

(define sample-message '(0 1 1 0 0 1 0 1 0 1 1 1 0))
```

Use the `decode`procedure to decode the message, and give the result.


::: tp-scheme-interpreter-question {id="sicp-exercise-2-68" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-68.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-2-69" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-2-69.md"}
:::




:strong:` `{id="sicp-exercise-2-70" data-sicp-exercise data-numbering="exercise"} The following eight-symbol alphabet with associated relative frequencies was designed to efficiently encode the lyrics of 1950s:tp-ref:{href="!sicp-index-226ffdce2f872df1" silent id="index-occ-1237"} rock songs. (Note that the "symbols" of an "alphabet" need not be individual letters.)

| A | 2 | | NA | 16 |
| --- | --- | --- | --- | --- |
| BOOM | 1 | | SHA | 3 |
| GET | 2 | | YIP | 9 |
| JOB | 2 | | WAH | 1 |

Use `generate-huffman-tree` (exercise 2.69) to generate a corresponding Huffman tree, and use `encode` (exercise 2.68) to encode the following message:

| Get a job |
| --- |
| Sha na na na na na na na na |
| Get a job |
| Sha na na na na na na na na |
| Wah yip yip yip yip yip yip yip yip yip |
| Sha boom |

How many bits are required for the encoding? What is the smallest number of bits that would be needed to encode this song if we used a fixed-length code for the eight-symbol alphabet?



:strong:` `{id="sicp-exercise-2-71" data-sicp-exercise data-numbering="exercise"} Suppose we have a Huffman tree for an alphabet of :latexmath:`n` symbols, and that the relative frequencies of the symbols are 1, 2, 4, …, :latexmath:`2^{n-1}`. Sketch the tree for :latexmath:`n`=5; for :latexmath:`n`=10. In such a tree (for general :latexmath:`n`) how may bits are required to encode the most frequent symbol? the least frequent symbol?



:strong:` `{id="sicp-exercise-2-72" data-sicp-exercise data-numbering="exercise"} Consider the encoding procedure that you designed in exercise 2.68. What is the:tp-ref:{href="!sicp-index-666e94d51e1a5762" silent id="index-occ-1238"} order of growth in the number of steps needed to encode a symbol? Be sure to include the number of steps needed to search the symbol list at each node encountered. To answer this question in general is difficult. Consider the special case where the relative frequencies of the :latexmath:`n` symbols are as described in exercise 2.71, and give the order of growth (as a function of :latexmath:`n`) of the number of steps needed to encode the most frequent and least frequent symbols in the alphabet.
:tp-ref:{href="!sicp-index-90bfd52c3f491ddb" silent id="index-occ-1239" data-index-range="end"}

::::: tp-note {ref="2-42" number="42" id="note-2-42"}
See:tp-ref:{href="!sicp-index-4d63955f30bc181e" silent id="index-occ-1220"} :tp-ref:{href="@HAM80" label="Hamming 1980"} for a discussion of the mathematical properties of Huffman codes.
:::::



::: tp-index {ref="sicp-index-e775d9c36b2f804b" title="symbolic" sort-key="symbolic" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-2c36f339a167bbd4" title="string(s)" sort-key="string(s)"}
:::

::: tp-index {ref="sicp-index-d444cec5eabba7d2" title="quotation" sort-key="quotation"}
:::

::: tp-index {ref="sicp-index-a42bf144bc40ebb8" title="Sussman, Julie Esther Mazel, nieces of" sort-key="Sussman, Julie Esther Mazel, nieces of"}
:::

::: tp-index {ref="sicp-index-f08b7e59af888599" title="in natural language" sort-key="natural" parent="sicp-index-d444cec5eabba7d2"}
:::

::: tp-index {ref="sicp-index-69498eb9115191b2" title="quotation in" sort-key="quotation in" parent="sicp-index-fc85ec5a0105dfe7"}
:::

::: tp-index {ref="sicp-index-fc85ec5a0105dfe7" title="natural language" sort-key="natural language"}
:::

::: tp-index {ref="sicp-index-441b5a2924679f42" title="Venus" sort-key="Venus"}
:::

::: tp-index {ref="sicp-index-b9e5d6bb5a481d16" title="of Lisp data objects" sort-key="Lisp" parent="sicp-index-d444cec5eabba7d2"}
:::

::: tp-index {ref="sicp-index-40780c83d021ff5d" title="' (single quote)" sort-key="'"}
:::

::: tp-index {ref="sicp-index-4b9985ba7b5c9ac3" title="quotation mark, single vs. double" sort-key="quotation mark, single vs. double"}
:::

::: tp-index {ref="sicp-index-3b4e5992e451065d" title="of character strings" sort-key="character" parent="sicp-index-d444cec5eabba7d2"}
:::

::: tp-index {ref="sicp-index-0cc160b993c681dc" title="quotation of" sort-key="quotation of" parent="sicp-index-8fb74a008efda934"}
:::

::: tp-index {ref="sicp-index-8fb74a008efda934" title="character strings" sort-key="character strings"}
:::

::: tp-index {ref="sicp-index-f7f3de45287ba925" title='"" (double quote)' sort-key='""'}
:::

::: tp-index {ref="sicp-index-c020e27448c051bc" title="quotation of" sort-key="quotation of" parent="sicp-index-2c36f339a167bbd4"}
:::

::: tp-index {ref="sicp-index-32fa683e42819ba2" title="quotation of" sort-key="quotation of" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-76bc25d6f2ecb7f2" title="list(s)" sort-key="list(s)" see-also='[{"ref":"sicp-index-1b63c9b31dc67c1a","label":"list structure"}]'}
:::

::: tp-index {ref="sicp-index-5c34694efb134bae" title="quote" sort-key="quote"}
:::

::: tp-index {ref="sicp-index-2b5c334cba2395ea" title="quote" sort-key="quote" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-47051f00fd7aa158" title="special forms (those marked ns are not in the IEEE Scheme standard)" sort-key="special forms (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-dca1adc3c308dc0f" title="denoted as '()" sort-key="denoted as '()" parent="sicp-index-bd94b1948a94a2fb"}
:::

::: tp-index {ref="sicp-index-bd94b1948a94a2fb" title="empty list" sort-key="empty list" see-also='[{"ref":"sicp-index-9dec3991f7a753ee","label":"null"}]'}
:::

::: tp-index {ref="sicp-index-d8183fbfe5452b83" title="dispensing with" sort-key="dispensing with" parent="sicp-index-55b0db823e0daa4f"}
:::

::: tp-index {ref="sicp-index-55b0db823e0daa4f" title="nil" sort-key="nil"}
:::

::: tp-index {ref="sicp-index-ffaaffbc0e10aa25" title="of symbols" sort-key="symbols" parent="sicp-index-e924864a25fceb13"}
:::

::: tp-index {ref="sicp-index-e924864a25fceb13" title="equality" sort-key="equality"}
:::

::: tp-index {ref="sicp-index-4c154ef1c3e4efd5" title="equality of" sort-key="equality of" parent="sicp-index-c46a7ab6da73fc5b"}
:::

::: tp-index {ref="sicp-index-c46a7ab6da73fc5b" title="symbol(s)" sort-key="symbol(s)"}
:::

::: tp-index {ref="sicp-index-6e015df47a0a305d" title="*eq? (primitive function)" sort-key="*eq?"}
:::

::: tp-index {ref="sicp-index-2a545f60cc5614ca" title="eq?" sort-key="eq?" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-e889631f03229221" title="primitive procedures (those marked ns are not in the IEEE Scheme standard)" sort-key="primitive procedures (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-00f2ce12827875be" title="memq" sort-key="memq"}
:::

::: tp-index {ref="sicp-index-a9f5e99aa7df4126" title="equal?" sort-key="equal?"}
:::

::: tp-index {ref="sicp-index-36fc17979c5fb56b" title="of lists" sort-key="lists" parent="sicp-index-e924864a25fceb13"}
:::

::: tp-index {ref="sicp-index-d0b53c7c480fa1ba" title="equality of" sort-key="equality of" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-531748c7908ddf63" title="equality of" sort-key="equality of" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-30744f19e46f474f" title="number(s)" sort-key="number(s)"}
:::

::: tp-index {ref="sicp-index-a15b6f303fbfdac9" title="of numbers" sort-key="numbers" parent="sicp-index-e924864a25fceb13"}
:::

::: tp-index {ref="sicp-index-49c7d2bf672b8e6b" title="symbolic" sort-key="symbolic" parent="sicp-index-6450fa534d6f187e"}
:::

::: tp-index {ref="sicp-index-6450fa534d6f187e" title="differentiation" sort-key="differentiation"}
:::

::: tp-index {ref="sicp-index-65b1283e508d169b" title="symbolic differentiation" sort-key="symbolic differentiation"}
:::

::: tp-index {ref="sicp-index-d41c5f72735501be" title="differentiating" sort-key="differentiating" parent="sicp-index-1a5508d19b2dde66"}
:::

::: tp-index {ref="sicp-index-1a5508d19b2dde66" title="algebraic expression" sort-key="algebraic expression"}
:::

::: tp-index {ref="sicp-index-368999d7f690d5f3" title="rules for" sort-key="rules for" parent="sicp-index-6450fa534d6f187e"}
:::

::: tp-index {ref="sicp-index-862f8dfeebacd0ba" title="wishful thinking" sort-key="wishful thinking"}
:::

::: tp-index {ref="sicp-index-0f60496e9cf107ff" title="is_number (primitive function)" sort-key="is number"}
:::

::: tp-index {ref="sicp-index-a43e5215438a0ae1" title="is_number (ns)" sort-key="is number" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-e7f67ac83ed32c4a" title="deriv (symbolic)" sort-key="deriv"}
:::

::: tp-index {ref="sicp-index-8d4133e89ef27813" title="representing" sort-key="representing" parent="sicp-index-1a5508d19b2dde66"}
:::

::: tp-index {ref="sicp-index-a5e169e8c856850f" title="is_string (primitive function)" sort-key="is string"}
:::

::: tp-index {ref="sicp-index-c7c2f8966b8c05f0" title="is_string (ns)" sort-key="is string" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-52f6da0916c2f8a3" title="for algebraic expressions" sort-key="for algebraic expressions" parent="sicp-index-a740eec943c20e24"}
:::

::: tp-index {ref="sicp-index-a740eec943c20e24" title="is_variable" sort-key="is variable"}
:::

::: tp-index {ref="sicp-index-2eff875a9923c2c8" title="is_same_variable" sort-key="is same variable"}
:::

::: tp-index {ref="sicp-index-32e15a567c38f639" title="make_sum" sort-key="make sum"}
:::

::: tp-index {ref="sicp-index-b2fee286645521ae" title="make_product" sort-key="make product"}
:::

::: tp-index {ref="sicp-index-187d8e37caf61ec9" title="is_sum" sort-key="is sum"}
:::

::: tp-index {ref="sicp-index-87f503bb24cd3a16" title="addend" sort-key="addend"}
:::

::: tp-index {ref="sicp-index-7982da342b2165a6" title="augend" sort-key="augend"}
:::

::: tp-index {ref="sicp-index-d3a1438464be27a7" title="is_product" sort-key="is product"}
:::

::: tp-index {ref="sicp-index-f33b824e86ccb975" title="selector" sort-key="selector" parent="sicp-index-bb5fbe6d66394a79"}
:::

::: tp-index {ref="sicp-index-bb5fbe6d66394a79" title="multiplier" sort-key="multiplier"}
:::

::: tp-index {ref="sicp-index-aa160c6668d4b4ac" title="multiplicand" sort-key="multiplicand"}
:::

::: tp-index {ref="sicp-index-0781cf65e39d3f7f" title="simplifying" sort-key="simplifying" parent="sicp-index-1a5508d19b2dde66"}
:::

::: tp-index {ref="sicp-index-2919998a571898a2" title="simplification of algebraic expressions" sort-key="simplification of algebraic expressions"}
:::

::: tp-index {ref="sicp-index-4cdb5a21f8c5f74b" title="number_equal" sort-key="number equal"}
:::

::: tp-index {ref="sicp-index-0a1a1af58fa6f47e" title="prefix notation vs." sort-key="prefix notation vs." parent="sicp-index-b2034cc5d5fff990"}
:::

::: tp-index {ref="sicp-index-b2034cc5d5fff990" title="infix notation" sort-key="infix notation"}
:::

::: tp-index {ref="sicp-index-5330d2dfd9a2fd63" title="infix notation vs." sort-key="infix notation vs." parent="sicp-index-c8962ce676a5462d"}
:::

::: tp-index {ref="sicp-index-c8962ce676a5462d" title="prefix notation" sort-key="prefix notation"}
:::

::: tp-index {ref="sicp-index-8035b96f360a4ff7" title="set" sort-key="set"}
:::

::: tp-index {ref="sicp-index-ae6586d58299ad6a" title="operations on" sort-key="operations on" parent="sicp-index-8035b96f360a4ff7"}
:::

::: tp-index {ref="sicp-index-1d3039db98c2b055" title="is_element_of_set" sort-key="is element of set"}
:::

::: tp-index {ref="sicp-index-b16c341fedf55684" title="adjoin_set" sort-key="adjoin set"}
:::

::: tp-index {ref="sicp-index-c875ac0de7b83e92" title="union_set" sort-key="union set"}
:::

::: tp-index {ref="sicp-index-c3d5c5cd406250a1" title="intersection_set" sort-key="intersection set"}
:::

::: tp-index {ref="sicp-index-af507eb7b293cb1b" title="represented as unordered list" sort-key="represented as unordered list" parent="sicp-index-8035b96f360a4ff7"}
:::

::: tp-index {ref="sicp-index-4afb1aa7e780776c" title="unordered-list representation of sets" sort-key="unordered list representation of sets"}
:::

::: tp-index {ref="sicp-index-04065cb24f7a8f44" title="unordered-list representation" sort-key="unordered list representation" parent="sicp-index-1d3039db98c2b055"}
:::

::: tp-index {ref="sicp-index-c1ed1f76cb3adf51" title="unordered-list representation" sort-key="unordered list representation" parent="sicp-index-b16c341fedf55684"}
:::

::: tp-index {ref="sicp-index-04941d689103383f" title="unordered-list representation" sort-key="unordered list representation" parent="sicp-index-c3d5c5cd406250a1"}
:::

::: tp-index {ref="sicp-index-883a033961ee2ac9" title="unordered-list representation" sort-key="unordered list representation" parent="sicp-index-c875ac0de7b83e92"}
:::

::: tp-index {ref="sicp-index-db3c082310495993" title="represented as ordered list" sort-key="represented as ordered list" parent="sicp-index-8035b96f360a4ff7"}
:::

::: tp-index {ref="sicp-index-5accece942a4a412" title="ordered-list representation of sets" sort-key="ordered list representation of sets"}
:::

::: tp-index {ref="sicp-index-4dd250b091aa2ba4" title="ordered-list representation" sort-key="ordered list representation" parent="sicp-index-1d3039db98c2b055"}
:::

::: tp-index {ref="sicp-index-51de7e9b3bd3a957" title="ordered-list representation" sort-key="ordered list representation" parent="sicp-index-c3d5c5cd406250a1"}
:::

::: tp-index {ref="sicp-index-9fdd89d42b351757" title="ordered-list representation" sort-key="ordered list representation" parent="sicp-index-b16c341fedf55684"}
:::

::: tp-index {ref="sicp-index-987f9c5c5b1b9da7" title="ordered-list representation" sort-key="ordered list representation" parent="sicp-index-c875ac0de7b83e92"}
:::

::: tp-index {ref="sicp-index-874139fbfc547f7d" title="represented as binary tree" sort-key="represented as binary tree" parent="sicp-index-8035b96f360a4ff7"}
:::

::: tp-index {ref="sicp-index-d58abc32ce6e9ef8" title="set represented as" sort-key="set represented as" parent="sicp-index-2786fdf1cc092803"}
:::

::: tp-index {ref="sicp-index-2786fdf1cc092803" title="binary tree" sort-key="binary tree"}
:::

::: tp-index {ref="sicp-index-4c533dcd2672b974" title="binary" sort-key="binary" parent="sicp-index-b9fdffae4337dabc" see-also='[{"ref":"sicp-index-2786fdf1cc092803","label":"binary tree"}]'}
:::

::: tp-index {ref="sicp-index-b9fdffae4337dabc" title="tree" sort-key="tree"}
:::

::: tp-index {ref="sicp-index-67f61f3c47c2ae72" title="binary search" sort-key="binary search"}
:::

::: tp-index {ref="sicp-index-bdefa1a7fcc82fa4" title="of binary tree" sort-key="binary" parent="sicp-index-f0d9e5f71a7c8bca"}
:::

::: tp-index {ref="sicp-index-f0d9e5f71a7c8bca" title="search" sort-key="search"}
:::

::: tp-index {ref="sicp-index-83c4a79e1d53b392" title="logarithmic growth" sort-key="logarithmic growth"}
:::

::: tp-index {ref="sicp-index-ebab4adc5308174c" title="represented with lists" sort-key="represented with lists" parent="sicp-index-2786fdf1cc092803"}
:::

::: tp-index {ref="sicp-index-94641bf2765ce631" title="entry" sort-key="entry"}
:::

::: tp-index {ref="sicp-index-6b2a821500d174c0" title="left_branch" sort-key="left branch"}
:::

::: tp-index {ref="sicp-index-665413dfc1cafedd" title="right_branch" sort-key="right branch"}
:::

::: tp-index {ref="sicp-index-35807e8b35077428" title="make_tree" sort-key="make tree"}
:::

::: tp-index {ref="sicp-index-04b0719e8d90a0c1" title="binary-tree representation" sort-key="binary tree representation" parent="sicp-index-1d3039db98c2b055"}
:::

::: tp-index {ref="sicp-index-194a3896a4c33e4a" title="binary-tree representation" sort-key="binary tree representation" parent="sicp-index-b16c341fedf55684"}
:::

::: tp-index {ref="sicp-index-44e065267138b413" title="balanced binary tree" sort-key="balanced binary tree" see-also='[{"ref":"sicp-index-2786fdf1cc092803","label":"binary tree"}]'}
:::

::: tp-index {ref="sicp-index-13096a8b02e8bf4f" title="balanced" sort-key="balanced" parent="sicp-index-2786fdf1cc092803"}
:::

::: tp-index {ref="sicp-index-b6a72cc9b2486b1b" title="B-tree" sort-key="B tree" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-3230d38d91fa2bd2" title="red-black" sort-key="red black" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-58607c30bc58443e" title="B-tree" sort-key="B tree"}
:::

::: tp-index {ref="sicp-index-86d853f0b5b040e1" title="red-black tree" sort-key="red black tree"}
:::

::: tp-index {ref="sicp-index-41f4966addf5fd6e" title="Cormen, Thomas H." sort-key="Cormen, Thomas H."}
:::

::: tp-index {ref="sicp-index-950191c7f9e61550" title="Leiserson, Charles E." sort-key="Leiserson, Charles E."}
:::

::: tp-index {ref="sicp-index-b268088cf416c0ed" title="Rivest, Ronald L." sort-key="Rivest, Ronald L."}
:::

::: tp-index {ref="sicp-index-905ef3de3e0acde2" title="Stein, Clifford" sort-key="Stein, Clifford"}
:::

::: tp-index {ref="sicp-index-81782505acbffbb6" title="converting to a list" sort-key="converting to a list" parent="sicp-index-2786fdf1cc092803"}
:::

::: tp-index {ref="sicp-index-30192342f9d87888" title="converting a binary tree to a" sort-key="converting a binary tree to a" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-b00b6295c06a6f43" title="tree_to_list_..." sort-key="tree to list "}
:::

::: tp-index {ref="sicp-index-1c0bd8385712712f" title="converting a list to a" sort-key="converting a list to a" parent="sicp-index-2786fdf1cc092803"}
:::

::: tp-index {ref="sicp-index-0cc87480f7a23c80" title="converting to a binary tree" sort-key="converting to a binary tree" parent="sicp-index-76bc25d6f2ecb7f2"}
:::

::: tp-index {ref="sicp-index-d801590735df7a0f" title="list_to_tree" sort-key="list to tree"}
:::

::: tp-index {ref="sicp-index-9912479bdc419824" title="binary-tree representation" sort-key="binary tree representation" parent="sicp-index-c875ac0de7b83e92"}
:::

::: tp-index {ref="sicp-index-2f08c9b8e657ca8e" title="binary-tree representation" sort-key="binary tree representation" parent="sicp-index-c3d5c5cd406250a1"}
:::

::: tp-index {ref="sicp-index-fda638478e3384e1" title="Hilfinger, Paul" sort-key="Hilfinger, Paul"}
:::

::: tp-index {ref="sicp-index-44c5c16a8edc3d36" title="as set of records" sort-key="set" parent="sicp-index-7a876ccf238c295c"}
:::

::: tp-index {ref="sicp-index-7a876ccf238c295c" title="data base" sort-key="data base"}
:::

::: tp-index {ref="sicp-index-7615e30ef6a61761" title="data base as" sort-key="data base as" parent="sicp-index-8035b96f360a4ff7"}
:::

::: tp-index {ref="sicp-index-911291161fb7f603" title="record, in a data base" sort-key="record, in a data base"}
:::

::: tp-index {ref="sicp-index-35fee6c9c4ce1f1b" title="in a data base" sort-key="in a data base" parent="sicp-index-fc07ee354af3ecf2"}
:::

::: tp-index {ref="sicp-index-fc07ee354af3ecf2" title="key of a record" sort-key="key of a record"}
:::

::: tp-index {ref="sicp-index-f9ba5f51eeb2e314" title="key" sort-key="key"}
:::

::: tp-index {ref="sicp-index-9aa9c001c30fe296" title="in set of records" sort-key="in set of records" parent="sicp-index-e6424f84151d2729"}
:::

::: tp-index {ref="sicp-index-e6424f84151d2729" title="lookup" sort-key="lookup"}
:::

::: tp-index {ref="sicp-index-90bfd52c3f491ddb" title="Huffman code" sort-key="Huffman code"}
:::

::: tp-index {ref="sicp-index-26aa1480dfd73fec" title="ASCII code" sort-key="ASCII code"}
:::

::: tp-index {ref="sicp-index-ef70871c72acdbb3" title="ASCII" sort-key="ASCII" parent="sicp-index-cc6c0235e5e4420b"}
:::

::: tp-index {ref="sicp-index-cc6c0235e5e4420b" title="code" sort-key="code"}
:::

::: tp-index {ref="sicp-index-93e58ab70c337680" title="character, ASCII encoding" sort-key="character, ASCII encoding"}
:::

::: tp-index {ref="sicp-index-007c006234e885de" title="fixed-length code" sort-key="fixed length code"}
:::

::: tp-index {ref="sicp-index-568ff6f08acf50f8" title="fixed-length" sort-key="fixed length" parent="sicp-index-cc6c0235e5e4420b"}
:::

::: tp-index {ref="sicp-index-0962dd4673c1ae94" title="variable-length code" sort-key="variable length code"}
:::

::: tp-index {ref="sicp-index-a6ada8accf7f0d7e" title="variable-length" sort-key="variable length" parent="sicp-index-cc6c0235e5e4420b"}
:::

::: tp-index {ref="sicp-index-87ce6441325c7419" title="Morse code" sort-key="Morse code"}
:::

::: tp-index {ref="sicp-index-374629496e695106" title="Morse" sort-key="Morse" parent="sicp-index-cc6c0235e5e4420b"}
:::

::: tp-index {ref="sicp-index-ac166b8e71437d2d" title="separator code" sort-key="separator code"}
:::

::: tp-index {ref="sicp-index-f0da7dae474540a6" title="prefix code" sort-key="prefix code"}
:::

::: tp-index {ref="sicp-index-201e726f75c154b2" title="prefix" sort-key="prefix" parent="sicp-index-cc6c0235e5e4420b"}
:::

::: tp-index {ref="sicp-index-8e3e9cdd6a2aa355" title="Huffman, David" sort-key="Huffman, David"}
:::

::: tp-index {ref="sicp-index-850f8301485cbaf4" title="for Huffman encoding" sort-key="for Huffman encoding" parent="sicp-index-2786fdf1cc092803"}
:::

::: tp-index {ref="sicp-index-62f1561498be5e0f" title="Huffman" sort-key="Huffman" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-e094d295e61296f9" title="of Huffman code" sort-key="of Huffman code" parent="sicp-index-5271e02ff23914a3"}
:::

::: tp-index {ref="sicp-index-5271e02ff23914a3" title="optimality" sort-key="optimality"}
:::

::: tp-index {ref="sicp-index-7dad832c1a3bc627" title="optimality of" sort-key="optimality of" parent="sicp-index-90bfd52c3f491ddb"}
:::

::: tp-index {ref="sicp-index-4d63955f30bc181e" title="Hamming, Richard Wesley" sort-key="Hamming, Richard Wesley"}
:::

::: tp-index {ref="sicp-index-4a6d3087a65d8648" title="make_leaf" sort-key="make leaf"}
:::

::: tp-index {ref="sicp-index-c94a8a0db0b94fe9" title="is_leaf" sort-key="is leaf"}
:::

::: tp-index {ref="sicp-index-60f0ba7a7bc12969" title="symbol_leaf" sort-key="symbol leaf"}
:::

::: tp-index {ref="sicp-index-2c8c70bf8c57cef9" title="weight_leaf" sort-key="weight leaf"}
:::

::: tp-index {ref="sicp-index-5ba08d38d3978608" title="make_code_tree" sort-key="make code tree"}
:::

::: tp-index {ref="sicp-index-8a60dd55b4ef5964" title="symbols" sort-key="symbols"}
:::

::: tp-index {ref="sicp-index-e6ef59bce9fe5b09" title="weight" sort-key="weight"}
:::

::: tp-index {ref="sicp-index-9c243790d316b61a" title="generic procedure" sort-key="generic procedure"}
:::

::: tp-index {ref="sicp-index-0f93f0dc7400887d" title="generic" sort-key="generic" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-42cfa850acddcc82" title="function (Scheme)" sort-key="function (Scheme)"}
:::

::: tp-index {ref="sicp-index-7447fec72326d413" title="decode" sort-key="decode"}
:::

::: tp-index {ref="sicp-index-7a1bb47ac31f8b31" title="for weighted sets" sort-key="weighted" parent="sicp-index-b16c341fedf55684"}
:::

::: tp-index {ref="sicp-index-6f957f7929dafaf2" title="make_leaf_set" sort-key="make leaf set"}
:::

::: tp-index {ref="sicp-index-7f783ece1d948bde" title="encode" sort-key="encode"}
:::

::: tp-index {ref="sicp-index-a0331964063ffa56" title="generate_huffman_tree" sort-key="generate huffman tree"}
:::

::: tp-index {ref="sicp-index-226ffdce2f872df1" title="rock songs, 1950s" sort-key="rock songs, 1950s"}
:::

::: tp-index {ref="sicp-index-666e94d51e1a5762" title="order of growth of encoding" sort-key="order of growth of encoding" parent="sicp-index-90bfd52c3f491ddb"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="COR22" label="Cormen 2022" id="bib-cor22"}
Cormen, Thomas H., Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein. 2022. *Introduction to Algorithms.* 4th edition. Cambridge, MA: MIT Press.
:::

::: tp-biblio {ref="HAM80" label="Hamming 1980" id="bib-ham80"}
Hamming, Richard W. 1980. *Coding and Information Theory.* Englewood Cliffs, N.J.: Prentice-Hall.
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
