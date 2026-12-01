---
exerciseNumbering:
  enabled: true
  start: 1
  prefix: "1."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [1, 1]
figureNumbering:
  enabled: true
  start: 1
  prefix: "1."
math: latexmath
---

## The Elements of Programming:tp-ref:{href="!sicp-index-453e12dd73d7ff21" silent id="index-occ-0058" data-index-range="start"} {#1.1-the-elements-of-programming}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 32](original/sicp.pdf#page=32)

A powerful programming language is more than just a means for instructing a computer to perform tasks. The language also serves as a framework within which we organize our ideas about processes. Thus, when we describe a language, we should pay particular attention to the means that the language provides for combining simple ideas to form more complex ideas. Every powerful language has three mechanisms for accomplishing this:
- **primitive expressions**,:tp-ref:{href="!sicp-index-06ff093518314c5f" silent id="index-occ-0059"} which represent the simplest entities the language is concerned with,
- **means of combination**, by:tp-ref:{href="!sicp-index-a1300ed3d5beffec" silent id="index-occ-0060"}:tp-ref:{href="!sicp-index-045228c9198f2332" silent id="index-occ-0061"} which compound elements are built from simpler ones, and
- **means of abstraction**,:tp-ref:{href="!sicp-index-b94aef7f49d4b31b" silent id="index-occ-0062"} by which compound elements can be named and manipulated as units.

In programming, we deal with two kinds of elements::tp-ref:{href="!sicp-index-fa298470d7055223" silent id="index-occ-0063"} procedures and:tp-ref:{href="!sicp-index-0bb0bfa71b01a039" silent id="index-occ-0064"} data. (Later we will discover that they are really not so distinct.) Informally, data is "stuff" that we want to manipulate, and procedures are descriptions of the rules for manipulating the data. Thus, any powerful programming language should be able to describe primitive data and primitive procedures and should have methods for combining and abstracting procedures and data.

In this chapter we will deal only with simple:tp-ref:{href="!sicp-index-76f6c254c7739169" silent id="index-occ-0065"}:tp-ref:{href="!sicp-index-8daff9bf0945a674" silent id="index-occ-0066"} numerical data so that we can focus on the rules for building procedures.:tp-ref:{href="^1-4"} In later chapters we will see that these same rules allow us to build procedures to manipulate compound data as well.:tp-ref:{href="!sicp-index-453e12dd73d7ff21" silent id="index-occ-0073" data-index-range="end"}

::::: tp-note {ref="1-4" number="4" id="note-1-4"}
The  characterization of numbers as "simple data" is a barefaced bluff. In fact, the treatment of numbers is one of the trickiest and most confusing aspects of any programming language. Some typical issues involved are these::tp-ref:{href="!sicp-index-b01359280023bb1d" silent id="index-occ-0067"}:tp-ref:{href="!sicp-index-af2d1b680999f10e" silent id="index-occ-0068"}:tp-ref:{href="!sicp-index-5ae34508c3305fc1" silent id="index-occ-0069"}  Some computer systems distinguish *integers*, such as 2, from *real numbers*, such as 2.71. Is the real number 2.00 different from the integer 2? Are the arithmetic operations used for integers the same as the operations used for real numbers? Does 6 divided by 2 produce 3, or 3.0? How large a number can we represent? How many decimal places of accuracy can we represent? Is the range of integers the same as the range of real numbers?:tp-ref:{href="!sicp-index-18354a0774c1ec05" silent id="index-occ-0070"}:tp-ref:{href="!sicp-index-db06628bdabcc88e" silent id="index-occ-0071"}:tp-ref:{href="!sicp-index-cf59cffdee63bf00" silent id="index-occ-0072"}  Above and beyond these questions, of course, lies a collection of issues concerning roundoff and truncation errors—the entire science of numerical analysis. Since our focus in this book is on large-scale program design rather than on numerical techniques, we are going to ignore these problems. The numerical examples in this chapter will exhibit the usual roundoff behavior that one observes when using arithmetic operations that preserve a limited number of decimal places of accuracy in noninteger operations.
:::::

### Expressions {#1.1.1-expressions}

One easy way to get started at programming is to examine some typical interactions with an interpreter for the Scheme dialect of Lisp. Imagine that you are sitting at a computer terminal. You type an *expression*, and the interpreter responds by displaying the result of its *evaluating* that expression.:tp-ref:{href="!sicp-index-62b90a0b291cb007" silent id="index-occ-0074"}:tp-ref:{href="!sicp-index-7e551a087b5b3926" silent id="index-occ-0075"}

One kind of primitive expression you might type is a number. (More precisely, the expression that you type consists of the numerals that represent the number in base 10.) If you present Lisp with a number

```scheme
486
```

the interpreter will respond by printing:tp-ref:{href="^1-5"}

Expressions representing numbers may be combined with an:tp-ref:{href="!sicp-index-887c5f6149441de8" silent id="index-occ-0077"}:tp-ref:{href="!sicp-index-383be90007032c68" silent id="index-occ-0078"}:tp-ref:{href="!sicp-index-5a942d30a7670f37" silent id="index-occ-0079"} expression representing a:tp-ref:{href="!sicp-index-bbd6bbcfc5d12f8c" silent id="index-occ-0080"}:tp-ref:{href="!sicp-index-36a0997a4f1fa650" silent id="index-occ-0081"}:tp-ref:{href="!sicp-index-7ec9558b53025b3d" silent id="index-occ-0082"} primitive procedure (such as `+` or `*`) to form a compound expression that represents the application of the procedure to those numbers. For example,



:tp-ref:{href="!sicp-index-f8bb50b6e8b4dbec" silent id="index-occ-0083"}:tp-ref:{href="!sicp-index-97ab9f45c0e8ce12" silent id="index-occ-0084"}

::: tp-scheme {mode="simple" id="example-001" title="Example 1" filename="example-001.scm" src="examples/example-001.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
486
666
495
2
12.7
```

</details>

Expressions such as these, formed by:tp-ref:{href="!sicp-index-5c6426ca844604b3" silent id="index-occ-0085"} delimiting a list of expressions within parentheses in order to denote:tp-ref:{href="!sicp-index-88b3a20d86d83207" silent id="index-occ-0086"} procedure application, are called *combinations*. The leftmost element in the list is called the:tp-ref:{href="!sicp-index-61c85314ee7d9ef2" silent id="index-occ-0087"} *operator*, and the other elements are called:tp-ref:{href="!sicp-index-eb976b4fb930ae09" silent id="index-occ-0088"} *operands*. The:tp-ref:{href="!sicp-index-6c06affc6e672f35" silent id="index-occ-0089"} value of a combination is obtained by applying the procedure specified by the operator to the:tp-ref:{href="!sicp-index-6a131333f85b57e7" silent id="index-occ-0090"} *arguments* that are the values of the operands.

The convention of placing the operator to the left of the operands is known as:tp-ref:{href="!sicp-index-c8962ce676a5462d" silent id="index-occ-0091"} *prefix notation*, and it may be somewhat confusing at first because it departs significantly from the customary mathematical convention. Prefix notation has several advantages, however. One of them is that it can accommodate:tp-ref:{href="!sicp-index-84074b5d07e10c9e" silent id="index-occ-0092"}:tp-ref:{href="!sicp-index-922d9039dc121191" silent id="index-occ-0093"} procedures that may take an arbitrary number of arguments, as in the following examples:

::: tp-scheme {mode="simple" id="example-002" title="Example 2" filename="example-002.scm" src="examples/example-002.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
75
1200
```

</details>

No ambiguity can arise, because the operator is always the leftmost element and the entire combination is delimited by the parentheses.

A second advantage of prefix notation is that it extends in a straightforward way to allow combinations to be:tp-ref:{href="!sicp-index-c2402772cc9a9b03" silent id="index-occ-0094"} *nested*, that is, to have combinations whose elements are themselves combinations:

::: tp-scheme {mode="simple" id="example-003" title="Example 3" filename="example-003.scm" src="examples/example-003.scm" tracer query="(+ (* 3 5) (- 10 6))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
19
```

</details>

There is no limit (in principle) to the depth of such nesting and to the overall complexity of the expressions that the Lisp interpreter can evaluate. It is we humans who get confused by still relatively simple expressions such as

```scheme
(+ (* 3 (+ (* 2 4) (+ 3 5))) (+ (- 10 7) 6))
```

which the interpreter would readily evaluate to be 57. We can help ourselves by writing such an expression in the form

```scheme
(+ (* 3
      (+ (* 2 4)
         (+ 3 5)))
   (+ (- 10 7)
      6))
```

following a formatting convention known as:tp-ref:{href="!sicp-index-84ee395592b90f3c" silent id="index-occ-0095"} *pretty-printing*, in which each long combination is written so that the operands are aligned vertically. The resulting:tp-ref:{href="!sicp-index-bca97da3e7df6397" silent id="index-occ-0096"}:tp-ref:{href="!sicp-index-c2402772cc9a9b03" silent id="index-occ-0097"}:tp-ref:{href="!sicp-index-383be90007032c68" silent id="index-occ-0098"} indentations display clearly the structure of the expression.:tp-ref:{href="^1-6"}

Even with complex expressions, the interpreter always operates in the same basic cycle: It reads an expression from the terminal, evaluates the expression, and prints the result. This mode of operation is often expressed by saying that the interpreter runs in a:tp-ref:{href="!sicp-index-25efe79370e362ae" silent id="index-occ-0101"}:tp-ref:{href="!sicp-index-67dbd0a9c1cb5760" silent id="index-occ-0102"} *read-eval-print loop*. Observe in particular that it is not necessary to explicitly instruct the interpreter to print the value of the expression.:tp-ref:{href="^1-7"}

::::: tp-note {ref="1-5" number="5" id="note-1-5"}
Throughout this book, when we wish to emphasize the distinction:tp-ref:{href="!sicp-index-afb631db6b385708" silent id="index-occ-0076"}  between the input typed by the user and the response printed by the interpreter, we will show the latter in slanted characters.
:::::

::::: tp-note {ref="1-6" number="6" id="note-1-6"}
Lisp systems typically provide:tp-ref:{href="!sicp-index-b0dc03288baec3d2" silent id="index-occ-0099"}:tp-ref:{href="!sicp-index-c259406595775078" silent id="index-occ-0100"}  features to aid the user in formatting expressions. Two especially useful features are one that automatically indents to the proper pretty-print position whenever a new line is started and one that highlights the matching left parenthesis whenever a right parenthesis is typed.
:::::

::::: tp-note {ref="1-7" number="7" id="note-1-7"}
Lisp obeys the convention that every:tp-ref:{href="!sicp-index-7bc72fd0de9e563c" silent id="index-occ-0103"}:tp-ref:{href="!sicp-index-04cb531d355430e2" silent id="index-occ-0104"}:tp-ref:{href="!sicp-index-1c23b21f984ee340" silent id="index-occ-0105"}:tp-ref:{href="!sicp-index-ab0822075eb58978" silent id="index-occ-0106"}  expression has a value. This convention, together with the old reputation of Lisp as an inefficient language, is the source of the quip by Alan Perlis (paraphrasing Oscar Wilde) that "Lisp programmers know the value of everything but the cost of nothing."
:::::

### Naming and the Environment {#1.1.2-naming-and-the-environment}

A critical aspect of a programming language is the means it provides for using:tp-ref:{href="!sicp-index-4b187e7b7dbf486f" silent id="index-occ-0107"} names to refer to computational objects. We say that the:tp-ref:{href="!sicp-index-7bc0430f81f697cb" silent id="index-occ-0108"} name identifies a:tp-ref:{href="!sicp-index-d97d3fd8c6e6f378" silent id="index-occ-0109"} *variable* whose:tp-ref:{href="!sicp-index-724ada48f2f7e3d6" silent id="index-occ-0110"} *value* is the object.

In the Scheme dialect of Lisp, we name things with:tp-ref:{href="!sicp-index-0e5940838735f865" silent id="index-occ-0111"}:tp-ref:{href="!sicp-index-d12550427a8547ed" silent id="index-occ-0112"} `define`.

```scheme
(define size 2)
```

causes the interpreter to associate the value 2 with the name `size`.:tp-ref:{href="^1-8"} Once the name `size` has been associated with the number 2, we can refer to the value 2 by name:

::: tp-scheme {mode="simple" id="example-004" title="Example 4" filename="example-004.scm" src="examples/example-004.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
2
10
```

</details>

Here are further examples of the use of `define`:

```scheme
(define pi 3.14159)
```

```scheme
(define radius 10)
```

::: tp-scheme {mode="simple" id="example-005" title="Example 5" filename="example-005.scm" src="examples/example-005.scm" tracer query="(* pi (* radius radius))"}
:::

<details>
<summary>Expected result in the source</summary>

```text
314.159
```

</details>

```scheme
(define circumference (* 2 pi radius))
```

::: tp-scheme {mode="simple" id="example-006" title="Example 6" filename="example-006.scm" src="examples/example-006.scm" tracer query="circumference"}
:::

<details>
<summary>Expected result in the source</summary>

```text
62.8318
```

</details>

:tp-ref:{href="!sicp-index-83525b136ec33619" silent id="index-occ-0115"}



`Define` is our language's simplest means of abstraction, for it allows us to use simple names to refer to the results of compound operations, such as the `circumference` computed above. In general, computational objects may have very complex structures, and it would be extremely inconvenient to have to remember and repeat their details each time we want to use them. Indeed, complex programs are constructed by building, step by step, computational objects of increasing complexity. The interpreter makes this step-by-step program construction particularly convenient because name-object associations can be created incrementally in successive interactions. This feature encourages the:tp-ref:{href="!sicp-index-c57e57c5647fccee" silent id="index-occ-0116"}:tp-ref:{href="!sicp-index-f564a8386376870b" silent id="index-occ-0117"} incremental development and testing of programs and is largely responsible for the fact that a:tp-ref:{href="!sicp-index-50fa87663d0a0fc3" silent id="index-occ-0118"} Lisp program usually consists of a large number of relatively simple procedures.

It should be clear that the possibility of associating values with names and later retrieving them means that the interpreter must maintain some sort of memory that keeps track of the name-object pairs. This memory is called the:tp-ref:{href="!sicp-index-79e277f7ff25d2fd" silent id="index-occ-0119"} *environment* (more precisely the:tp-ref:{href="!sicp-index-6db88f3ee39be624" silent id="index-occ-0120"} *global environment*, since we will see later that a computation may involve a number of different environments).:tp-ref:{href="^1-9"}

::::: tp-note {ref="1-8" number="8" id="note-1-8"}
In this book, we do not:tp-ref:{href="!sicp-index-f20f2b604890dedc" silent id="index-occ-0113"}:tp-ref:{href="!sicp-index-de37868760c5ea7c" silent id="index-occ-0114"}  show the interpreter's response to evaluating definitions, since this is highly implementation-dependent.
:::::

::::: tp-note {ref="1-9" number="9" id="note-1-9"}
Chapter 3 will show that this notion of environment is crucial for understanding how the interpreter works. Chapter 4 will use environments for implementing interpreters.
:::::

### Evaluating Combinations:tp-ref:{href="!sicp-index-77422c7b978cffee" silent id="index-occ-0121" data-index-range="start"}:tp-ref:{href="!sicp-index-8ba7472a22b356e8" silent id="index-occ-0122" data-index-range="start"} {#1.1.3-evaluating-combinations}

One of our goals in this chapter is to isolate issues about thinking procedurally. As a case in point, let us consider that, in evaluating combinations, the interpreter is itself following a procedure.
- To evaluate a combination, do the following:
1. Evaluate the subexpressions of the combination.
2. Apply the procedure that is the value of the leftmost subexpression (the operator) to the arguments that are the values of the other subexpressions (the operands).

Even this simple rule illustrates some important points about processes in general. First, observe that the first step dictates that in order to accomplish the evaluation process for a combination we must first perform the evaluation process on each operand of the combination. Thus, the evaluation rule is:tp-ref:{href="!sicp-index-f93dd6866133454d" silent id="index-occ-0123"} *recursive* in nature; that is, it includes, as one of its steps, the need to invoke the rule itself.:tp-ref:{href="^1-10"}

Notice how succinctly the idea of recursion can be used to express:tp-ref:{href="!sicp-index-b184c32341c536f5" silent id="index-occ-0124"} what, in the case of a deeply nested combination, would otherwise be viewed as a rather complicated process. For example, evaluating

```scheme
(* (+ 2 (* 4 6))
   (+ 3 5 7))
```

requires that the evaluation rule be applied to four different combinations. We can obtain a picture of this process by representing the combination in the form of a:tp-ref:{href="!sicp-index-12c90dbd8256ae78" silent id="index-occ-0125"}:tp-ref:{href="!sicp-index-755bca7dc2c337cd" silent id="index-occ-0126"} tree, as shown in figure 1.1. Each combination is represented by a:tp-ref:{href="!sicp-index-d18276a0f62b3ca7" silent id="index-occ-0127"} node with:tp-ref:{href="!sicp-index-a486a24e39957d1c" silent id="index-occ-0128"} branches corresponding to the operator and the operands of the combination stemming from it. The:tp-ref:{href="!sicp-index-d68c713fdcec2d02" silent id="index-occ-0129"} terminal nodes (that is, nodes with no branches stemming from them) represent either operators or numbers. Viewing evaluation in terms of the tree, we can imagine that the values of the operands percolate upward, starting from the terminal nodes and then combining at higher and higher levels. In general, we shall see that recursion is a very powerful technique for dealing with hierarchical, treelike objects. In fact, the "percolate values upward" form of the evaluation rule is an example of a general kind of process known as:tp-ref:{href="!sicp-index-3f3db275387cdcd7" silent id="index-occ-0130"} *tree accumulation*.



:::::::: figure {id="sicp-figure-1-1" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch1-Z-G-1.svg)

::::::: figcaption
Tree representation, showing the value of each subcombination.
:::::::
::::::::



Next, observe that the repeated application of the first step brings us to the point where we need to evaluate, not combinations, but primitive expressions such as numerals, built-in operators, or other names. We take care of the primitive cases:tp-ref:{href="!sicp-index-19b47580b9eda42b" silent id="index-occ-0131"}:tp-ref:{href="!sicp-index-efc8621283435804" silent id="index-occ-0132"} by stipulating that
- the values of numerals are the numbers that they name,
- the values of other names are the objects associated with those names in the environment.
We may regard the second rule as a special case of the third one by stipulating that symbols such as `+` and `*` are also included in the global environment, and are associated with the sequences of machine instructions that are their "values." The key point to notice is the role of the:tp-ref:{href="!sicp-index-27a0c5afcf93ff91" silent id="index-occ-0133"} environment in determining the meaning of the symbols in expressions. In an interactive language such as Lisp, it is meaningless to speak of the value of an expression such as `(+ x 1)` without specifying any information about the environment that would provide a meaning for the symbol `x` (or even for the symbol `+`). As we shall see in chapter 3, the general notion of the environment as providing a context in which evaluation takes place will play an important role in our understanding of program execution.:tp-ref:{href="!sicp-index-77422c7b978cffee" silent id="index-occ-0134" data-index-range="end"}:tp-ref:{href="!sicp-index-8ba7472a22b356e8" silent id="index-occ-0135" data-index-range="end"}

Notice that the evaluation rule given above does not handle:tp-ref:{href="!sicp-index-827b75c34a4c520b" silent id="index-occ-0136"} definitions. For instance, evaluating `(define x 3)` does not apply `define` to two arguments, one of which is the value of the symbol `x` and the other of which is 3, since the purpose of the `define` is precisely to associate `x` with a value. (That is, `(define x 3)` is not a combination.)

Such exceptions to the general evaluation rule are called:tp-ref:{href="!sicp-index-12cea9739e8e67c1" silent id="index-occ-0137"} *special forms*. `Define` is the only example of a special form that we have seen so far, but we will meet others shortly.:tp-ref:{href="!sicp-index-30eaf6f1264bc27d" silent id="index-occ-0138"} Each special form has its own evaluation rule. The various kinds of expressions (each with its associated evaluation rule) constitute the:tp-ref:{href="!sicp-index-a49eb53188cb2e84" silent id="index-occ-0139"} syntax of the programming language. In comparison with most other programming languages, Lisp has a very simple syntax; that is, the evaluation rule for expressions can be described by a simple general rule together with specialized rules for a small number of special forms.:tp-ref:{href="^1-11"}

::::: tp-note {ref="1-10" number="10" id="note-1-10"}
It may seem strange that the evaluation rule says, as part of the first step, that we should evaluate the leftmost element of a combination, since at this point that can only be an operator such as `+` or `*` representing a built-in primitive procedure such as addition or multiplication. We will see later that it is useful to be able to work with combinations whose operators are themselves compound expressions.
:::::

::::: tp-note {ref="1-11" number="11" id="note-1-11"}
Special syntactic forms that are simply convenient alternative surface structures for things that can be written in more uniform ways are sometimes called *syntactic sugar*, to use a:tp-ref:{href="!sicp-index-7bc72fd0de9e563c" silent id="index-occ-0140"}:tp-ref:{href="!sicp-index-d368bea5111527b9" silent id="index-occ-0141"}:tp-ref:{href="!sicp-index-5f7a6a5865e59bdd" silent id="index-occ-0142"}:tp-ref:{href="!sicp-index-015d27db178aca03" silent id="index-occ-0143"}:tp-ref:{href="!sicp-index-5f9f1f8ac9ed638d" silent id="index-occ-0144"}:tp-ref:{href="!sicp-index-6d5da2b89b8bc679" silent id="index-occ-0145"}:tp-ref:{href="!sicp-index-2a995e8d910bb68a" silent id="index-occ-0146"}  phrase coined by Peter Landin. In comparison with users of other languages, Lisp programmers, as a rule, are less concerned with matters of syntax. (By contrast, examine any Pascal manual and notice how much of it is devoted to descriptions of syntax.) This disdain for syntax is due partly to the flexibility of Lisp, which makes it easy to change surface syntax, and partly to the observation that many "convenient" syntactic constructs, which make the language less uniform, end up causing more trouble than they are worth when programs become large and complex. In the words of Alan Perlis, "Syntactic sugar causes cancer of the semicolon."
:::::

### Compound Procedures {#1.1.4-compound-procedures}

We have identified in Lisp some of the elements that must appear in any powerful programming language:
- Numbers and arithmetic operations are primitive data and procedures.
- Nesting of combinations provides a means of combining operations.
- Constant declarations that associate names with values provide a limited means of abstraction.
Now we will learn about:tp-ref:{href="!sicp-index-7d9eece0eb718831" silent id="index-occ-0147"} *procedure definitions*, a much more powerful abstraction technique by which a compound operation can be given a name and then referred to as a unit.

We begin by examining how to express the idea of "squaring." We might say, "To square something, multiply it by itself." This is expressed in our language as:tp-ref:{href="!sicp-index-4f8cbe4ef130a375" silent id="index-occ-0148"}:tp-ref:{href="!sicp-index-669cf0554ccaf457" silent id="index-occ-0149"}:tp-ref:{href="!sicp-index-cdfc7ad7cb884a60" silent id="index-occ-0150"}

```scheme
(define (square x) (* x x))
```

We can understand this in the following way:

| `(define` | `(square` | `x)` | `(*` | `x` | `x))` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| ↑ | ↑ | ↑ | ↑ | ↑ | ↑ |
| To | square | something, | multiply | it | by itself. |

We have here a:tp-ref:{href="!sicp-index-bfaf4ba8b79dace5" silent id="index-occ-0151"}:tp-ref:{href="!sicp-index-6f4aa8b4963b7c0e" silent id="index-occ-0152"} *compound procedure*, which has been given the name `square`. The procedure represents the operation of multiplying something by itself. The thing to be multiplied is given a local name, `x`, which plays the same role that a pronoun plays in natural language.:tp-ref:{href="!sicp-index-60a199bd1234cc87" silent id="index-occ-0153"}:tp-ref:{href="!sicp-index-638b9b98baa831c7" silent id="index-occ-0154"}:tp-ref:{href="!sicp-index-4765ca6c608e2a77" silent id="index-occ-0155"} Evaluating the definition creates this compound procedure and associates it with the name:tp-ref:{href="!sicp-index-b5b83ee235bc3997" silent id="index-occ-0156"}:tp-ref:{href="!sicp-index-42cfa850acddcc82" silent id="index-occ-0157"}:tp-ref:{href="!sicp-index-5df56d5daf9ec7bf" silent id="index-occ-0158"}:tp-ref:{href="!sicp-index-4c902fdd54c6de63" silent id="index-occ-0159"} `square`.:tp-ref:{href="^1-12"}

The general form of a procedure definition is

(define (:latexmath:`\langle \textit{name} \rangle` :latexmath:`\langle\textit{formal parameters}\rangle`) :latexmath:`\langle \textit{body} \rangle`)

The:tp-ref:{href="!sicp-index-26d667215eaabb9a" silent id="index-occ-0160"}:tp-ref:{href="!sicp-index-d042a900bf2e07e4" silent id="index-occ-0161"} :latexmath:`\langle \textit{name}\rangle` is a symbol to be associated with the procedure definition in the environment.:tp-ref:{href="^1-13"} The:tp-ref:{href="!sicp-index-4a6dfa5275054433" silent id="index-occ-0164"}:tp-ref:{href="!sicp-index-e7b6b257d12358e9" silent id="index-occ-0165"} :latexmath:`\langle \textit{formal parameters}\rangle` are the names used within the body of the procedure to refer to the corresponding arguments of the procedure. The:tp-ref:{href="!sicp-index-a13eec145a4ea903" silent id="index-occ-0166"}:tp-ref:{href="!sicp-index-f7f76a94b36e5c50" silent id="index-occ-0167"} :latexmath:`\langle \textit{body} \rangle` is an expression that will yield the value of the procedure application when the formal parameters are replaced by the actual arguments to which the procedure is applied.:tp-ref:{href="^1-14"} The :latexmath:`\langle \textit{name} \rangle` and the :latexmath:`\langle \textit{formal parameters} \rangle` are grouped within:tp-ref:{href="!sicp-index-142993b0866894bc" silent id="index-occ-0169"}:tp-ref:{href="!sicp-index-7d9eece0eb718831" silent id="index-occ-0170"} parentheses, just as they would be in an actual call to the procedure being defined.

Having defined `square`, we can now use it:

::: tp-scheme {mode="simple" id="example-007" title="Example 7" filename="example-007.scm" src="examples/example-007.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
441
49
81
```

</details>

We can also use `square` as a building block in defining other procedures. For example, :latexmath:`x^2 +y^2` can be expressed as

```scheme
(+ (square x) (square y))
```

We can easily define a procedure `sum-of-squares` that, given any two numbers as arguments, produces the sum of their squares::tp-ref:{href="!sicp-index-c8eb5d721749351e" silent id="index-occ-0171"}

```scheme
(define (sum-of-squares x y)
  (+ (square x) (square y)))

(sum-of-squares 3 4)
```

::: tp-scheme {mode="simple" id="example-008" title="Example 8" filename="example-008.scm" src="examples/example-008.scm" tracer query="(sum-of-squares 3 4)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
25
```

</details>

Now we can use `sum-of-squares` as a building block in constructing further procedures:

```scheme
(define (f a)
  (sum-of-squares (+ a 1) (* a 2)))
```

::: tp-scheme {mode="simple" id="example-009" title="Example 9" filename="example-009.scm" src="examples/example-009.scm" tracer query="(f 5)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
136
```

</details>

Compound:tp-ref:{href="!sicp-index-79806bc6d48402d5" silent id="index-occ-0172"} procedures are used in exactly the same way as primitive procedures. Indeed, one could not tell by looking at the definition of `sum-of-squares` given above whether `square` was built into the interpreter, like `+` and `*`, or defined as a compound procedure.

::::: tp-note {ref="1-12" number="12" id="note-1-12"}
Observe that there are two different operations being combined here: we are creating the  procedure,  and we are giving it the name `square`. It is possible, indeed important, to be able to separate these two notions—to create  procedures  without naming them, and to give names to  procedures  that have already been created. We will see how to do this in section 1.3.2.
:::::

::::: tp-note {ref="1-13" number="13" id="note-1-13"}
Throughout this book, we will:tp-ref:{href="!sicp-index-e178462ff883225d" silent id="index-occ-0162"}:tp-ref:{href="!sicp-index-bc667a7bbf75d543" silent id="index-occ-0163"}  describe the general syntax of expressions by using italic symbols delimited by angle brackets—e.g., :latexmath:`\langle \textit{name}\rangle`—to  denote the "slots" in the expression to be filled in when such an expression is actually used.
:::::

::::: tp-note {ref="1-14" number="14" id="note-1-14"}
More:tp-ref:{href="!sicp-index-39cd9158d4ae31d0" silent id="index-occ-0168"}  generally, the body of the procedure can be a sequence of expressions. In this case, the interpreter evaluates each expression in the sequence in turn and returns the value of the final expression as the value of the procedure application.
:::::

### The Substitution Model for Procedure Application:tp-ref:{href="!sicp-index-8b66aea20c5ea177" silent id="index-occ-0173" data-index-range="start"} {#1.1.5-the-substitution-model-for-procedure-application}

To evaluate a combination whose operator names a compound procedure, the interpreter follows much the same process as for combinations whose operators name primitive procedures, which we described in section 1.1.3. That is, the interpreter evaluates the elements of the combination and applies the procedure (which is the value of the operator of the combination) to the arguments (which are the values of the operands of the combination).

We can assume that the mechanism for applying primitive procedures to arguments is built into the interpreter. For compound procedures, the application process is as follows:
- To apply a compound procedure to arguments, evaluate the body of the procedure with each formal parameter replaced by the corresponding argument.:tp-ref:{href="^1-15"}
To illustrate this process, let's evaluate the combination

```scheme
(f 5)
```

where `f` is the procedure defined in section 1.1.4. We begin by retrieving the body of `f`:

```scheme
(sum-of-squares (+ a 1) (* a 2))
```

Then we replace the parameter `a` by the argument 5:

```scheme
(sum-of-squares (+ 5 1) (* 5 2))
```

Thus the problem reduces to the evaluation of a combination with two operands and an operator `sum-of-squares`. Evaluating this combination involves three subproblems. We must evaluate the operator to get the procedure to be applied, and we must evaluate the operands to get the arguments. Now `(+ 5 1)` produces 6 and `(* 5 2)` produces 10, so we must apply the `sum-of-squares` procedure to 6 and 10. These values are substituted for the formal parameters `x` and `y` in the body of `sum-of-squares`, reducing the expression to

```scheme
(+ (square 6) (square 10))
```

If we use the definition of `square`, this reduces to

```scheme
(+ (* 6 6) (* 10 10))
```

which reduces by multiplication to

```scheme
(+ 36 100)
```

and finally to

```scheme
136
```

The process we have just described is called the *substitution model* for procedure application. It can be taken as a model that determines the "meaning" of procedure application, insofar as the procedures in this chapter are concerned. However, there are two points that should be stressed:
- The purpose of the substitution is to help us think about procedure application, not to provide a description of how the interpreter really works. Typical interpreters do not evaluate procedure applications by manipulating the text of a procedure to substitute values for the formal parameters. In practice, the "substitution" is accomplished by using a local environment for the formal parameters. We will discuss this more fully in chapters 3 and 4 when we examine the implementation of an interpreter in detail.
- Over the course of this book, we will present a sequence of increasingly elaborate models of how interpreters work, culminating with a complete implementation of an interpreter and compiler in chapter 5. The substitution model is only the first of these models—a way to get started thinking formally about the evaluation process. In general, when:tp-ref:{href="!sicp-index-a038593becda0009" silent id="index-occ-0174"} modeling phenomena in science and engineering, we begin with simplified, incomplete models. As we examine things in greater detail, these simple models become inadequate and must be replaced by more refined models. The substitution model is no exception. In particular, when we address in chapter 3 the use of procedures with "mutable data," we will see that the substitution model breaks down and must be replaced by a more complicated model of procedure application.:tp-ref:{href="^1-16"}

#### Applicative order versus normal order {.unnumbered}

According to the description of evaluation given in section 1.1.3, the interpreter first evaluates the operator and operands and then applies the resulting procedure to the resulting arguments. This is not the only way to perform evaluation. An alternative evaluation model would not evaluate the operands until their values were needed. Instead it would first substitute operand expressions for parameters until it obtained an expression involving only primitive operators, and would then perform the evaluation. If we used this method, the evaluation of

```scheme
(f 5)
```

would proceed according to the sequence of expansions

```scheme
(sum-of-squares (+ 5 1) (* 5 2))

(+  (square (+ 5 1))     (square (* 5 2))  )

(+  (* (+ 5 1) (+ 5 1))  (* (* 5 2) (* 5 2)))
```

followed by the reductions

```scheme
(+        (* 6 6)            (* 10 10))

(+          36                  100)

                    136
```

This gives the same answer as our previous evaluation model, but the process is different. In particular, the evaluations of `(+ 5 1)` and `(* 5 2)` are each performed twice here, corresponding to the reduction of the expression

```scheme
(* x x)
```

with `x` replaced respectively by `(+ 5 1)` and `(* 5 2)`.

This alternative "fully expand and then reduce" evaluation method is known as:tp-ref:{href="!sicp-index-22cd22372047a3b5" silent id="index-occ-0176"} *normal-order evaluation*, in contrast to the "evaluate the arguments and then apply" method that the interpreter actually uses, which is called:tp-ref:{href="!sicp-index-936de461312e9d38" silent id="index-occ-0177"} *applicative-order evaluation*. It can be shown that, for procedure applications that can be modeled using substitution (including all the procedures in the first two chapters of this book) and that yield legitimate values, normal-order and applicative-order evaluation produce the same value. (See exercise 1.5 for an instance of an "illegitimate" value where normal-order and applicative-order evaluation do not give the same result.)

Lisp:tp-ref:{href="!sicp-index-73dc68f74cfe2973" silent id="index-occ-0178"}:tp-ref:{href="!sicp-index-eab35b9eb1890c51" silent id="index-occ-0179"} uses applicative-order evaluation, partly because of the additional efficiency obtained from avoiding multiple evaluations of expressions such as those illustrated with `(+ 5 1)` and `(* 5 2)` above and, more significantly, because normal-order evaluation becomes much more complicated to deal with when we leave the realm of procedures that can be modeled by substitution. On the other hand, normal-order evaluation can be an extremely valuable tool, and we will investigate some of its implications in chapters 3 and 4.:tp-ref:{href="^1-17"}:tp-ref:{href="!sicp-index-8b66aea20c5ea177" silent id="index-occ-0180" data-index-range="end"}

::::: tp-note {ref="1-15" number="15" id="note-1-15"}
If the body of the function is a sequence of statements, the body is evaluated with the parameters replaced, and the value of the application is the value of the return expression of the first return statement encountered.
:::::

::::: tp-note {ref="1-16" number="16" id="note-1-16"}
Despite the simplicity of the substitution idea, it turns out to be surprisingly complicated to give a rigorous mathematical definition of the substitution process. The problem arises from the possibility of confusion between the names used for the formal parameters of a procedure and the (possibly identical) names used in the expressions to which the procedure may be applied. Indeed, there is a long history of erroneous definitions of *substitution* in the literature of logic and programming semantics.:tp-ref:{href="!sicp-index-37c937bec4900c67" silent id="index-occ-0175"}  See :tp-ref:{href="@STO77" label="Stoy 1977"} for a careful discussion of substitution.
:::::

::::: tp-note {ref="1-17" number="17" id="note-1-17"}
In chapter 3 we will introduce *stream processing*, which is a way of handling apparently "infinite" data structures by incorporating a limited form of normal-order evaluation. In section 4.2 we will modify the Scheme interpreter to produce a normal-order variant of Scheme.
:::::

### Conditional Expressions and Predicates {#1.1.6-conditional-expressions-and-predicates}

The expressive power of the class of procedures that we can define at this point is very limited, because we have no way to make tests and to perform different operations depending on the result of a test. For instance, we cannot define a procedure that computes the:tp-ref:{href="!sicp-index-ffc285f8bf715255" silent id="index-occ-0181"} absolute value of a number by testing whether the number is positive, negative, or zero and taking different actions in the different cases according to the rule



```latexmath
\begin{array}{lll}
|x| & = & \left\{ \begin{array}{rl}
x & \text{if $x>0$} \\
0 & \text{if $x=0$} \\
-x & \text{if $x<0$}
\end{array}
\right.
\end{array}
```



This construct is called a:tp-ref:{href="!sicp-index-4d74193505cbc9cb" silent id="index-occ-0182"} *case analysis*, and there is a special form in Lisp for notating such a case analysis. It is called:tp-ref:{href="!sicp-index-dacf877f24ae8282" silent id="index-occ-0183"}:tp-ref:{href="!sicp-index-3d94858f1d181dce" silent id="index-occ-0184"}:tp-ref:{href="!sicp-index-57d86b518a724bba" silent id="index-occ-0185"} `cond` (which stands for "conditional"), and it is used as follows::tp-ref:{href="!sicp-index-68e2d6ad61c893c0" silent id="index-occ-0186"}

```scheme
(define (abs x)
  (cond ((> x 0) x)
        ((= x 0) 0)
        ((< x 0) (- x))))
```

```scheme
(abs (- 5))
```

The general form of a conditional expression is

(cond (:latexmath:`\langle p_1 \rangle` :latexmath:`\langle e_1 \rangle`) (:latexmath:`\langle p_2 \rangle` :latexmath:`\langle e_2 \rangle`) :latexmath:`\vdots` (:latexmath:`\langle p_n \rangle` :latexmath:`\langle e_n \rangle`))

consisting of the symbol `cond` followed by:tp-ref:{href="!sicp-index-0f21959c230e2fe0" silent id="index-occ-0187"} parenthesized pairs of expressions `(`:latexmath:`\langle p\ e \rangle``)` called:tp-ref:{href="!sicp-index-3bc3057730660f48" silent id="index-occ-0188"}:tp-ref:{href="!sicp-index-29584f0575a2acce" silent id="index-occ-0189"} *clauses*. The first expression in each pair is a:tp-ref:{href="!sicp-index-7a326728d0d7c3a8" silent id="index-occ-0190"}:tp-ref:{href="!sicp-index-95fecf13f5c75a92" silent id="index-occ-0191"} *predicate*—that is, an expression whose value is interpreted as either true or false.:tp-ref:{href="^1-18"}

Conditional expressions are:tp-ref:{href="!sicp-index-dc1ddb432bf0a6e5" silent id="index-occ-0198"}:tp-ref:{href="!sicp-index-91e4ae405c883a13" silent id="index-occ-0199"} evaluated as follows. The predicate :latexmath:`\langle p_1 \rangle` is evaluated first. If its value is false, then :latexmath:`\langle p_2 \rangle` is evaluated. If :latexmath:`\langle p_2 \rangle`'s value is also false, then :latexmath:`\langle p_3 \rangle` is evaluated. This process continues until a predicate is found whose value is true, in which case the interpreter returns the value of the corresponding:tp-ref:{href="!sicp-index-1c996a94879ec171" silent id="index-occ-0200"} *consequent expression*:latexmath:`\langle e \rangle` of the clause as the value of the conditional expression. If none of the :latexmath:`\langle p \rangle`'s is found to be true, the value of the `cond` is undefined.

The word:tp-ref:{href="!sicp-index-9942e63425546a73" silent id="index-occ-0201"} *predicate* is used for procedures that return true or false, as well as for expressions that evaluate to true or false. The absolute-value procedure `abs` makes use of the:tp-ref:{href="!sicp-index-6ee206af0f450375" silent id="index-occ-0202"}:tp-ref:{href="!sicp-index-03a1e02a0b241707" silent id="index-occ-0203"}:tp-ref:{href="!sicp-index-2af8a7a6f3c4e517" silent id="index-occ-0204"}:tp-ref:{href="!sicp-index-03fd40cfa4c820c0" silent id="index-occ-0205"}:tp-ref:{href="!sicp-index-26a173b0e0698050" silent id="index-occ-0206"}:tp-ref:{href="!sicp-index-319bdc7213f367ee" silent id="index-occ-0207"}:tp-ref:{href="!sicp-index-0a3d5386039251c0" silent id="index-occ-0208"}:tp-ref:{href="!sicp-index-531748c7908ddf63" silent id="index-occ-0209"}:tp-ref:{href="!sicp-index-a15b6f303fbfdac9" silent id="index-occ-0210"} primitive predicates `>`, `<`, and `=`.:tp-ref:{href="^1-19"} These take two numbers as arguments and test whether the first number is, respectively, greater than, less than, or equal to the second number, returning true or false accordingly.

Another way to write the absolute-value procedure is:tp-ref:{href="!sicp-index-68e2d6ad61c893c0" silent id="index-occ-0213"}

```scheme
(define (abs x)
  (cond ((< x 0) (- x))
    (else x)))
```

which could be expressed in English as "If :latexmath:`x` is less than zero return :latexmath:`- x`; otherwise return :latexmath:`x`.":tp-ref:{href="!sicp-index-b7b55cfeb35d8264" silent id="index-occ-0214"}`Else` is a special symbol that can be used in place of the :latexmath:`\langle p \rangle` in the final clause of a `cond`. This causes the `cond` to return as its value the value of the corresponding :latexmath:`\langle e \rangle` whenever all previous clauses have been bypassed. In fact, any expression that always evaluates to a true value could be used as the :latexmath:`\langle p \rangle` here.

Here is yet another way to write the absolute-value procedure::tp-ref:{href="!sicp-index-68e2d6ad61c893c0" silent id="index-occ-0215"}



:tp-ref:{href="!sicp-index-03a543cde136d645" silent id="index-occ-0216"}

```scheme
(define (abs x)
  (if (< x 0)
    (- x)
    x))
```

This uses the:tp-ref:{href="!sicp-index-a068e24fffa8ce41" silent id="index-occ-0217"}:tp-ref:{href="!sicp-index-5bebc0bee42fd7cc" silent id="index-occ-0218"} special form `if`, a restricted type of conditional that can be used when there are precisely:tp-ref:{href="!sicp-index-9b8408d85131a56a" silent id="index-occ-0219"} two cases in the case analysis. The general form of an `if` expression is

(if :latexmath:`\langle \textit{predicate} \rangle` :latexmath:`\langle \textit{consequent}\rangle` :latexmath:`\langle \textit{alternative}\rangle`)

To:tp-ref:{href="!sicp-index-d94cb4524718879d" silent id="index-occ-0220"}:tp-ref:{href="!sicp-index-952d6fa0c1feb73c" silent id="index-occ-0221"}:tp-ref:{href="!sicp-index-8ba990e801c261aa" silent id="index-occ-0222"} evaluate an `if` expression, the interpreter starts by evaluating the:tp-ref:{href="!sicp-index-1820b214f4354adb" silent id="index-occ-0223"} :latexmath:`\langle \textit{predicate}\rangle` part of the expression. If the :latexmath:`\langle \textit{predicate}\rangle` evaluates to a true value, the interpreter then evaluates the:tp-ref:{href="!sicp-index-a31e36a6c165ce44" silent id="index-occ-0224"} :latexmath:`\langle \textit{consequent}\rangle` and returns its value. Otherwise it evaluates the:tp-ref:{href="!sicp-index-d420617bb762e1cd" silent id="index-occ-0225"} :latexmath:`\langle \textit{alternative}\rangle` and returns its value.:tp-ref:{href="^1-20"}

In addition to primitive predicates such as `<`, `=`, and `>`, there are logical composition operations, which enable us to construct compound predicates. The three most frequently used are these:
-:tp-ref:{href="!sicp-index-4dac3a0298c9ecaf" silent id="index-occ-0229"}:tp-ref:{href="!sicp-index-b86e5d72d7aae625" silent id="index-occ-0230"}:tp-ref:{href="!sicp-index-87a6511923340a0d" silent id="index-occ-0231"}:tp-ref:{href="!sicp-index-9006c735b26a4b1a" silent id="index-occ-0232"} `(and`:latexmath:`\langle e_1\rangle \ldots \langle e_n \rangle``)`
The interpreter evaluates the expressions :latexmath:`\langle e \rangle` one at a time, in left-to-right order. If any :latexmath:`\langle e \rangle` evaluates to false, the value of the `and` expression is false, and the rest of the :latexmath:`\langle e \rangle`'s are not evaluated. If all :latexmath:`\langle e \rangle`'s evaluate to true values, the value of the `and` expression is the value of the last one.
-:tp-ref:{href="!sicp-index-3b3c995787e91a59" silent id="index-occ-0233"}:tp-ref:{href="!sicp-index-5c8b1b30537a7278" silent id="index-occ-0234"}:tp-ref:{href="!sicp-index-bd9e15787ffa891f" silent id="index-occ-0235"}:tp-ref:{href="!sicp-index-5950e22b1c06370c" silent id="index-occ-0236"} `(or`:latexmath:`\langle e_1 \rangle\ldots \langle e_n \rangle``)`
The interpreter evaluates the expressions :latexmath:`\langle e \rangle` one at a time, in left-to-right order. If any :latexmath:`\langle e \rangle` evaluates to a true value, that value is returned as the value of the `or` expression, and the rest of the :latexmath:`\langle e \rangle`'s are not evaluated. If all :latexmath:`\langle e \rangle`'s evaluate to false, the value of the `or` expression is false.
-:tp-ref:{href="!sicp-index-343d1021a3472eb6" silent id="index-occ-0237"}:tp-ref:{href="!sicp-index-846793bf4482cf11" silent id="index-occ-0238"} `(not`:latexmath:`\langle e \rangle``) `
The value of a `not` expression is true when the expression :latexmath:`\langle e \rangle` evaluates to false, and false otherwise.:tp-ref:{href="!sicp-index-a12eefa5eaea9943" silent id="index-occ-0239"}:tp-ref:{href="!sicp-index-c334cec3d00f6759" silent id="index-occ-0240"}
Notice that `and` and `or` are special forms, not procedures, because the subexpressions are not necessarily all evaluated. `Not` is an ordinary procedure.

As an example of how these are used, the condition that a number :latexmath:`x` be in the range :latexmath:`5 < x < 10` may be expressed as

```scheme
(and (> x 5) (< x 10))
```

As another example, we can define a predicate to test whether one number is:tp-ref:{href="!sicp-index-b520ac592841b59b" silent id="index-occ-0241"} greater than or equal to another as

```scheme
(define (>= x y)
  (or (> x y) (= x y)))
```

or alternatively as:tp-ref:{href="!sicp-index-b520ac592841b59b" silent id="index-occ-0242"}

```scheme
(define (>= x y)
  (not (< x y)))
```


:strong:` `{id="sicp-exercise-1-1" data-sicp-exercise data-numbering="exercise"} Below is a sequence of expressions. What is the result printed by the interpreter in response to each expression? Assume that the sequence is to be evaluated in the order in which it is presented.

```scheme
10
```

```scheme
(+ 5 3 4)
```

```scheme
(- 9 1)
```

```scheme
(/ 6 2)
```

```scheme
(+ (* 2 4) (- 4 6))
```

```scheme
(define a 3)
```

```scheme
(define b (+ a 1))
```

```scheme
(+ a b (* a b))
```

```scheme
(= a b)
```

```scheme
(if (and (> b a) (< b (* a b)))
  b
  a)
```

```scheme
(cond ((= a 4) 6)
      ((= b 4) (+ 6 7 a))
      (else 25))
```

```scheme
(+ 2 (if (> b a) b a))
```

```scheme
(* (cond ((> a b) a)
         ((< a b) b)
         (else -1))
   (+ a 1))
```


::: tp-scheme-interpreter-question {id="sicp-exercise-1-2" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-2.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-3" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-3.md"}
:::




:strong:` `{id="sicp-exercise-1-4" data-sicp-exercise data-numbering="exercise"} Observe that our model of evaluation allows for:tp-ref:{href="!sicp-index-f4363d3455dd546d" silent id="index-occ-0243"}:tp-ref:{href="!sicp-index-175858dd8704de24" silent id="index-occ-0244"}:tp-ref:{href="!sicp-index-cd038f4c393788ed" silent id="index-occ-0245"} combinations whose operators are compound expressions. Use this observation to describe the behavior of the following procedure:

```scheme
(define (a-plus-abs-b a b)
  ((if (> b 0) + -) a b))
```



:strong:` `{id="sicp-exercise-1-5" data-sicp-exercise data-numbering="exercise"} Ben Bitdiddle has invented a test to determine whether the interpreter he is faced with is using:tp-ref:{href="!sicp-index-894669e8d5b137c3" silent id="index-occ-0246"}:tp-ref:{href="!sicp-index-cde33c0b34029608" silent id="index-occ-0247"} applicative-order evaluation or normal-order evaluation. He defines the following two procedures:

```scheme
(define (p) (p))

(define (test x y)
  (if (= x 0)
    0
    y))
```

Then he evaluates the expression

```scheme
(test 0 (p))
```

What behavior will Ben observe with an interpreter that uses applicative-order evaluation? What behavior will he observe with an interpreter that uses normal-order evaluation? Explain your answer.:tp-ref:{href="!sicp-index-01757a67644f0483" silent id="index-occ-0248"}:tp-ref:{href="!sicp-index-f883a6c5308e613c" silent id="index-occ-0249"} (Assume that the evaluation rule for the special form `if` is the same whether the interpreter is using normal or applicative order: The predicate expression is evaluated first, and the result determines whether to evaluate the consequent or the alternative expression.)


::::: tp-note {ref="1-18" number="18" id="note-1-18"}
"Interpreted as either:tp-ref:{href="!sicp-index-8894cdad26ef749f" silent id="index-occ-0192"}:tp-ref:{href="!sicp-index-0496d069424ef34e" silent id="index-occ-0193"}:tp-ref:{href="!sicp-index-49fe0b68b7bc89fa" silent id="index-occ-0194"}:tp-ref:{href="!sicp-index-8894cdad26ef749f" silent id="index-occ-0195"}:tp-ref:{href="!sicp-index-80e5da206c02b3e2" silent id="index-occ-0196"}:tp-ref:{href="!sicp-index-0496d069424ef34e" silent id="index-occ-0197"}  true or false" means this: In Scheme, there are two distinguished values that are denoted by the constants `#t` and `#f`. When the interpreter checks a predicate's value, it interprets `#f` as false. Any other value is treated as true. (Thus, providing `#t` is logically unnecessary, but it is convenient.) In this book we will use names `true` and `false`, which are associated with the values `#t` and `#f` respectively.
:::::

::::: tp-note {ref="1-19" number="19" id="note-1-19"}
`Abs` also uses:tp-ref:{href="!sicp-index-17758b0342baae4d" silent id="index-occ-0211"}:tp-ref:{href="!sicp-index-f8bb50b6e8b4dbec" silent id="index-occ-0212"}  the "minus" operator `-`, which, when used with a single operand, as in `(- x)`, indicates negation.
:::::

::::: tp-note {ref="1-20" number="20" id="note-1-20"}
A minor difference:tp-ref:{href="!sicp-index-0b3e5dd461690794" silent id="index-occ-0226"}:tp-ref:{href="!sicp-index-90821f6bff53e0ac" silent id="index-occ-0227"}:tp-ref:{href="!sicp-index-60e2d27e77c42efe" silent id="index-occ-0228"}  between `if` and `cond` is that the :latexmath:`\langle e \rangle` part of each `cond` clause may be a sequence of expressions. If the corresponding :latexmath:`\langle p \rangle` is found to be true, the expressions :latexmath:`\langle e \rangle` are evaluated in sequence and the value of the final expression in the sequence is returned as the value of the `cond`. In an `if` expression, however, the :latexmath:`\langle \textit{consequent}\rangle` and :latexmath:`\langle \textit{alternative}\rangle` must be single expressions.
:::::

### Example: Square Roots by Newton's Method:tp-ref:{href="!sicp-index-22065f3ba541392c" silent id="index-occ-0250" data-index-range="start"}:tp-ref:{href="!sicp-index-6c4c8283731af807" silent id="index-occ-0251" data-index-range="start"} {#1.1.7-example%3A-square-roots-by-newton%E2%80%99s-method}

Procedures, as introduced above, are much like ordinary mathematical functions. They specify a value that is determined by one or more parameters. But there is an important difference between mathematical functions and computer procedures. Procedures must be effective.

As a case in point, consider the problem of computing square roots. We can define the square-root function as



```latexmath
\sqrt{x}\ =\text{ the }y\text{ such that }y \geq 0\text{ and }
y^2\ =\ x
```



This describes a perfectly legitimate mathematical function. We could use it to recognize whether one number is the square root of another, or to derive facts about square roots in general. On the other hand, the definition does not describe a procedure. Indeed, it tells us almost nothing about how to actually find the square root of a given number. It will not help matters to rephrase this definition in pseudo-Lisp:

```scheme
(define (sqrt x)
  (the y (and (>= y 0)
              (= (square y) x))))
```

This only begs the question.

The contrast between function and procedure is a reflection of the general distinction between describing properties of things and describing how to do things, or, as it is sometimes referred to, the distinction between:tp-ref:{href="!sicp-index-84dc6644fc01365e" silent id="index-occ-0252"}:tp-ref:{href="!sicp-index-c58facca42cda62a" silent id="index-occ-0253"} declarative knowledge and imperative knowledge. In:tp-ref:{href="!sicp-index-edb2556101062de6" silent id="index-occ-0254"}:tp-ref:{href="!sicp-index-c87ebc0c63fbd158" silent id="index-occ-0255"} mathematics we are usually concerned with declarative (what is) descriptions, whereas in computer science we are usually concerned with imperative (how to) descriptions.:tp-ref:{href="^1-21"}:tp-ref:{href="!sicp-index-22065f3ba541392c" silent id="index-occ-0260" data-index-range="end"}:tp-ref:{href="!sicp-index-6c4c8283731af807" silent id="index-occ-0261" data-index-range="end"}

How does one compute:tp-ref:{href="!sicp-index-4abf976b675f12a7" silent id="index-occ-0262" data-index-range="start"}:tp-ref:{href="!sicp-index-9d91b66b5b129b16" silent id="index-occ-0263" data-index-range="start"} square roots? The most common way is to use Newton's method of successive approximations, which says that whenever we have a guess :latexmath:`y` for the value of the square root of a number :latexmath:`x`, we can perform a simple manipulation to get a better guess (one closer to the actual square root) by averaging :latexmath:`y` with :latexmath:`x/y`.:tp-ref:{href="^1-22"} For example, we can compute the square root of 2 as follows. Suppose our initial guess is 1:



```latexmath
\begin{array}{lll}
\textrm{Guess} & \textrm{Quotient} & \textrm{Average}\\[1em]
1 & {\displaystyle \frac{2}{1} = 2} & {\displaystyle \frac{(2+1)}{2} = 1.5} \\[1em]
1.5 & {\displaystyle \frac{2}{1.5} = 1.3333} & {\displaystyle \frac{(1.3333+1.5)}{2} = 1.4167} \\[1em]
1.4167 & {\displaystyle \frac{2}{1.4167} = 1.4118} & {\displaystyle \frac{(1.4167+1.4118)}{2} = 1.4142} \\[1em]
1.4142 & \ldots & \ldots
\end{array}
```



Continuing this process, we obtain better and better approximations to the square root.

Now let's formalize the process in terms of functions. We start with a value for the:tp-ref:{href="!sicp-index-09d619f38919a166" silent id="index-occ-0265"} radicand (the number whose square root we are trying to compute) and a value for the guess. If the guess is good enough for our purposes, we are done; if not, we must repeat the process with an improved guess. We write this basic strategy as a procedure:

```scheme
(define (sqrt-iter guess x)
  (if (good-enough? guess x)
      guess
      (sqrt-iter (improve guess x) x)))
```

A guess is improved by averaging it with the quotient of the radicand and the old guess:

```scheme
(define (improve guess x)
  (average guess (/ x guess)))
```

where:tp-ref:{href="!sicp-index-b5ff7d155cdd1c7f" silent id="index-occ-0266"}

```scheme
(define (average x y)
  (/ (+ x y) 2))
```

We also have to say what we mean by "good enough." The following will do for illustration, but it is not really a very good test. (See exercise 1.7.) The idea is to improve the answer until it is close enough so that its square differs from the radicand by less than a predetermined tolerance (here 0.001)::tp-ref:{href="^1-23"}

```scheme
(define (good-enough? guess x)
  (< (abs (- (square guess) x)) 0.001))
```

Finally, we need a way to get started. For instance, we can always guess that the square root of any number is 1::tp-ref:{href="^1-24"}:tp-ref:{href="!sicp-index-1f2c1dcceee15f58" silent id="index-occ-0283"}

```scheme
(define (sqrt x)
  (sqrt-iter 1.0 x))
```

If we type these definitions to the interpreter, we can use `sqrt` just as we can use any procedure:



:tp-ref:{href="!sicp-index-4abf976b675f12a7" silent id="index-occ-0284" data-index-range="end"}:tp-ref:{href="!sicp-index-9d91b66b5b129b16" silent id="index-occ-0285" data-index-range="end"}

::: tp-scheme {mode="simple" id="example-010" title="Example 10" filename="example-010.scm" src="examples/example-010.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
3.00009155413138
11.704699917758145
1.7739279023207892
1000.000369924366
```

</details>

The `sqrt` program also illustrates that the simple:tp-ref:{href="!sicp-index-e2331800791dc8e8" silent id="index-occ-0286" data-index-range="start"} procedural language we have introduced so far is sufficient for writing any purely numerical program that one could write in, say, C or Pascal. This might seem surprising, since we have not included in our language any iterative:tp-ref:{href="!sicp-index-48b8a3dd61c58e39" silent id="index-occ-0287"} (looping) constructs that direct the computer to do something over and over again. `Sqrt-iter`, on the other hand, demonstrates how iteration can be accomplished using no special construct other than the ordinary ability to call a procedure.:tp-ref:{href="^1-25"}:tp-ref:{href="!sicp-index-e2331800791dc8e8" silent id="index-occ-0288" data-index-range="end"}


:strong:` `{id="sicp-exercise-1-6" data-sicp-exercise data-numbering="exercise"} Alyssa P. Hacker doesn't see why `if` needs to be provided as a:tp-ref:{href="!sicp-index-87d8288fc800582e" silent id="index-occ-0289"}:tp-ref:{href="!sicp-index-9696853ff29256dd" silent id="index-occ-0290"} special form. "Why can't I just define it as an ordinary procedure in terms of `cond`?" she asks. Alyssa's friend Eva Lu Ator claims this can indeed be done, and she defines a new version of `if`:

```scheme
(define (new-if predicate then-clause else-clause)
  (cond (predicate then-clause)
        (else else-clause)))
```

Eva demonstrates the program for Alyssa:

::: tp-scheme {mode="simple" id="example-011" title="Example 11" filename="example-011.scm" src="examples/example-011.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
5
0
```

</details>

Delighted, Alyssa uses `new-if` to rewrite the square-root program:

```scheme
(define (sqrt-iter guess x)
  (new-if (good-enough? guess x)
          guess
          (sqrt-iter (improve guess x)
                     x)))
```

What happens when Alyssa attempts to use this to compute square roots? Explain.


::: tp-scheme-interpreter-question {id="sicp-exercise-1-7" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-7.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-1-8" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-1-8.md"}
:::



::::: tp-note {ref="1-21" number="21" id="note-1-21"}
Declarative and imperative descriptions are intimately related, as indeed are mathematics and computer science. For instance, to say that the answer produced by a program is:tp-ref:{href="!sicp-index-777bfcea60ad0277" silent id="index-occ-0256"} "correct" is to make a declarative statement about the program. There is a large amount of research aimed at establishing techniques for:tp-ref:{href="!sicp-index-6ab592b0b9611165" silent id="index-occ-0257"}  proving that programs are correct, and much of the technical difficulty of this subject has to do with negotiating the transition between imperative statements (from which programs are constructed) and declarative statements (which can be used to deduce things).  In a related vein, an important current area in programming-language design is the exploration of so-called:tp-ref:{href="!sicp-index-5c4871f84052e6c9" silent id="index-occ-0258"}:tp-ref:{href="!sicp-index-7fee02f19ca155ab" silent id="index-occ-0259"}  very high-level languages, in which one actually programs in terms of declarative statements.  The idea is to make interpreters sophisticated enough so that, given "what is" knowledge specified by the programmer, they can generate "how to" knowledge automatically. This cannot be done in general, but there are important areas where progress has been made. We shall revisit this idea in chapter 4.
:::::

::::: tp-note {ref="1-22" number="22" id="note-1-22"}
This square-root algorithm is actually a special case of Newton's method, which is a general technique for finding roots of equations. The square-root algorithm itself was developed by Heron of:tp-ref:{href="!sicp-index-b7e482a10763bd87" silent id="index-occ-0264"}  Alexandria in the first century CE. We will see how to express the general Newton's method as a  Lisp procedure  in section 1.3.4.
:::::

::::: tp-note {ref="1-23" number="23" id="note-1-23"}
We will usually give:tp-ref:{href="!sicp-index-83414140519addf4" silent id="index-occ-0267"}:tp-ref:{href="!sicp-index-0844871bedca3659" silent id="index-occ-0268"}:tp-ref:{href="!sicp-index-b872263e3042e5af" silent id="index-occ-0269"}:tp-ref:{href="!sicp-index-0b44d3445868132e" silent id="index-occ-0270"}  predicates names ending with question marks, to help us remember that they are predicates. This is just a stylistic convention. As far as the interpreter is concerned, the question mark is just an ordinary character.
:::::

::::: tp-note {ref="1-24" number="24" id="note-1-24"}
Observe that we express our initial guess as 1.0 rather than 1. This would not make any difference in many Lisp implementations.:tp-ref:{href="!sicp-index-788d96d3dccd02f9" silent id="index-occ-0271"}:tp-ref:{href="!sicp-index-f7013f1fcf01965b" silent id="index-occ-0272"}:tp-ref:{href="!sicp-index-6aa70e2774b9195d" silent id="index-occ-0273"}:tp-ref:{href="!sicp-index-55a374ebc23b2559" silent id="index-occ-0274"}:tp-ref:{href="!sicp-index-b2db02d5bd1e4ee2" silent id="index-occ-0275"}:tp-ref:{href="!sicp-index-2699ee3a5f8dbf37" silent id="index-occ-0276"}:tp-ref:{href="!sicp-index-b5294b6f2f8c9cc0" silent id="index-occ-0277"}:tp-ref:{href="!sicp-index-b545af0830a558ba" silent id="index-occ-0278"}:tp-ref:{href="!sicp-index-8414d7c16ad3d5ed" silent id="index-occ-0279"}:tp-ref:{href="!sicp-index-75668a14fd88a6f0" silent id="index-occ-0280"}:tp-ref:{href="!sicp-index-bb5927a21f5aefc2" silent id="index-occ-0281"}:tp-ref:{href="!sicp-index-a3f0e6157dfc0e1d" silent id="index-occ-0282"}  MIT Scheme, however, distinguishes between exact integers and decimal values, and dividing two integers produces a rational number rather than a decimal. For example, dividing 10 by 6 yields 5/3, while dividing 10.0 by 6.0 yields 1.6666666666666667. (We will learn how to implement arithmetic on rational numbers in section 2.1.1.) If we start with an initial guess of 1 in our square-root program, and :latexmath:`x` is an exact integer, all subsequent values produced in the square-root computation will be rational numbers rather than decimals. Mixed operations on rational numbers and decimals always yield decimals, so starting with an initial guess of 1.0 forces all subsequent values to be decimals.
:::::

::::: tp-note {ref="1-25" number="25" id="note-1-25"}
Readers who are worried about the efficiency issues involved in using  procedure  calls to implement iteration should note the remarks on "tail recursion" in section 1.2.1.
:::::

### Procedures as Black-Box Abstractions {#1.1.8-procedures-as-black-box-abstractions}

`Sqrt` is our first example of a process defined by a set of mutually defined procedures. Notice that the definition of `sqrt-iter` is:tp-ref:{href="!sicp-index-cd70ed056a0f72aa" silent id="index-occ-0293"} *recursive*; that is, the procedure is defined in terms of itself. The idea of being able to define a procedure in terms of itself may be disturbing; it may seem unclear how such a "circular" definition could make sense at all, much less specify a well-defined process to be carried out by a computer. This will be addressed more carefully in section 1.2. But first let's consider some other important points illustrated by the `sqrt` example.

Observe that the problem of computing square roots breaks up naturally into a number of subproblems::tp-ref:{href="!sicp-index-50fa87663d0a0fc3" silent id="index-occ-0294"} how to tell whether a guess is good enough, how to improve a guess, and so on. Each of these tasks is accomplished by a separate procedure. The entire `sqrt` program can be viewed as a cluster of procedures (shown in figure 1.2) that mirrors the decomposition of the problem into subproblems.



:::::::: figure {id="sicp-figure-1-2" data-sicp-figure data-numbering="figure"}
![](docs/img_original/ch1-Z-G-6.svg)

::::::: figcaption
Procedural decomposition of the `sqrt` program.
:::::::
::::::::



The importance of this:tp-ref:{href="!sicp-index-4688dd489b942891" silent id="index-occ-0295"} decomposition strategy is not simply that one is dividing the program into parts. After all, we could take any large program and divide it into parts—the first ten lines, the next ten lines, the next ten lines, and so on. Rather, it is crucial that each procedure accomplishes an identifiable task that can be used as a module in defining other procedures.:tp-ref:{href="!sicp-index-07753d8862961356" silent id="index-occ-0296" data-index-range="start"} For example, when we define the `good-enough?` procedure in terms of `square`, we are able to regard the `square` procedure as a:tp-ref:{href="!sicp-index-abd4407e5814243c" silent id="index-occ-0297"} "black box." We are not at that moment concerned with *how* the procedure computes its result, only with the fact *that* it computes the square. The details of how the square is computed can be suppressed, to be considered at a later time. Indeed, as far as the `good-enough?` procedure is concerned, `square` is not quite a procedure but rather an abstraction of a procedure, a so-called:tp-ref:{href="!sicp-index-747032b2135f0f35" silent id="index-occ-0298"}:tp-ref:{href="!sicp-index-7870868dd695c311" silent id="index-occ-0299"} *procedural abstraction*. At this level of abstraction, any procedure that computes the square is equally good.

Thus, considering only the values they return, the following two procedures squaring a number should be indistinguishable. Each takes a numerical argument and produces the square of that number as the value.:tp-ref:{href="^1-26"}

```scheme
(define (square x) (* x x))
```

```scheme
(define (square x)
  (exp (double (log x))))

(define (double x) (+ x x))
```

So a procedure should be able to suppress detail. The users of the procedure may not have written the procedure themselves, but may have obtained it from another programmer as a black box. A user should not need to know how the procedure is implemented in order to use it.:tp-ref:{href="!sicp-index-07753d8862961356" silent id="index-occ-0300" data-index-range="end"}

#### Local names:tp-ref:{href="!sicp-index-1243699589949094" silent id="index-occ-0301" data-index-range="start"} {.unnumbered}

One detail of a procedure's implementation that should not matter to the user of the procedure is the implementer's choice of names for the procedure's formal parameters. Thus, the following procedures should not be distinguishable:

```scheme
(define (square x) (* x x))
```

```scheme
(define (square y) (* y y))
```

This principle—that the meaning of a procedure should be independent of the parameter names used by its author—seems on the surface to be self-evident, but its consequences are profound. The simplest consequence is that the parameter names of a procedure must be local to the body of the procedure. For example, we used `square` in the definition of `good-enough?` in our square-root procedure:

```scheme
(define (good-enough? guess x)
  (< (abs (- (square guess) x)) 0.001))
```

The intention of the author of `good-enough?` is to determine if the square of the first argument is within a given tolerance of the second argument. We see that the author of `good-enough?` used the name `guess` to refer to the first argument and `x` to refer to the second argument. The argument of `square` is `guess`. If the author of `square` used `x` (as above) to refer to that argument, we see that the `x` in `good-enough?` must be a different `x` than the one in `square`. Running the procedure `square` must not affect the value of `x` that is used by `good-enough?`, because that value of `x` may be needed by `good-enough?` after `square` is done computing.

If the parameters were not local to the bodies of their respective procedures, then the parameter `x` in `square` could be confused with the parameter `x` in `good-enough?`, and the behavior of `good-enough?` would depend upon which version of `square` we used. Thus, `square` would not be the black box we desired.

A:tp-ref:{href="!sicp-index-0eef19b359051f2d" silent id="index-occ-0302"}:tp-ref:{href="!sicp-index-cbe7613f5d248fc9" silent id="index-occ-0303"} formal parameter of a procedure has a very special role in the procedure definition, in that it doesn't matter what name the formal parameter has. Such a name is called:tp-ref:{href="!sicp-index-90da33fd8a1bfbd3" silent id="index-occ-0304"}:tp-ref:{href="!sicp-index-31e0a293e1c55738" silent id="index-occ-0305"} a *bound variable*, and we say that the procedure definition:tp-ref:{href="!sicp-index-683a2cf92be344a7" silent id="index-occ-0306"} *binds* its formal parameters. The meaning of a procedure definition is unchanged if a bound variable is consistently renamed throughout the definition.:tp-ref:{href="^1-27"} If a variable is not bound, we say that it is:tp-ref:{href="!sicp-index-41013a9d5a9ec56f" silent id="index-occ-0307"}:tp-ref:{href="!sicp-index-b90612d43f91877d" silent id="index-occ-0308"} *free*. The set of expressions for which a binding defines a name is called the:tp-ref:{href="!sicp-index-31740f0adac86a5f" silent id="index-occ-0309"}:tp-ref:{href="!sicp-index-c4655ddc1d6b0bd7" silent id="index-occ-0310"} *scope* of that name. In a procedure definition, the bound variables declared as the:tp-ref:{href="!sicp-index-b8ed081690f3b306" silent id="index-occ-0311"}:tp-ref:{href="!sicp-index-4254e5cc3985dd79" silent id="index-occ-0312"}:tp-ref:{href="!sicp-index-bb8b884b0eb63796" silent id="index-occ-0313"} formal parameters of the procedure have the body of the procedure as their scope.

In the definition of `good-enough?` above, `guess` and `x` are bound variables but `<`, `-`, `abs` and `square` are free. The meaning of `good-enough?` should be independent of the names we choose for `guess` and `x` so long as they are distinct and different from `<`, `-`, `abs` and `square`. (If we renamed `guess` to `abs` we would have introduced a bug by:tp-ref:{href="!sicp-index-19fc61136e0d14d3" silent id="index-occ-0314"}:tp-ref:{href="!sicp-index-fe4ac19aee8ce312" silent id="index-occ-0315"}:tp-ref:{href="!sicp-index-aef461f9c52f6c69" silent id="index-occ-0316"} *capturing* the variable `abs`. It would have changed from free to bound.) The meaning of `good-enough?` is not independent of the names of its free variables, however. It surely depends upon the fact (external to this definition) that the symbol `abs` names a procedure for computing the absolute value of a number. `Good-enough?` will compute a different function if we substitute `cos` for `abs` in its definition.:tp-ref:{href="!sicp-index-1243699589949094" silent id="index-occ-0317" data-index-range="end"}

#### Internal definitions and block structure {.unnumbered}

We have one kind of name isolation available to us so far: The formal parameters of a procedure are local to the body of the procedure. The square-root program illustrates another way in which we would like to control the use of names.:tp-ref:{href="!sicp-index-50fa87663d0a0fc3" silent id="index-occ-0318" data-index-range="start"} The existing program consists of separate procedures:

```scheme
(define (sqrt x)
  (sqrt-iter 1.0 x))

(define (sqrt-iter guess x)
  (if (good-enough? guess x)
      guess
      (sqrt-iter (improve guess x) x)))

(define (good-enough? guess x)
  (< (abs (- (square guess) x)) 0.001))

(define (improve guess x)
  (average guess (/ x guess)))
```

The problem with this program is that the only procedure that is important to users of `sqrt` is `sqrt`. The other procedures (`sqrt-iter`, `good-enough?`, and `improve`) only clutter up their minds. They may not define any other procedure called `good-enough?` as part of another program to work together with the square-root program, because `sqrt` needs it. The problem is especially severe in the construction of large systems by many separate programmers. For example, in the construction of a large library of numerical procedures, many numerical functions are computed as successive approximations and thus might have procedures named `good-enough?` and `improve` as auxiliary procedures. We would like to localize the subprocedures, hiding them inside `sqrt` so that `sqrt` could coexist with other successive approximations, each having its own private `good-enough?` procedure. To make this possible, we allow a procedure to have:tp-ref:{href="!sicp-index-3ff8a7acf61a77f3" silent id="index-occ-0319" data-index-range="start"}:tp-ref:{href="!sicp-index-5127cc331aba67f7" silent id="index-occ-0320" data-index-range="start"} internal definitions that are local to that procedure. For example, in the square-root problem we can write

```scheme
(define (sqrt x)
  (define (good-enough? guess x)
    (< (abs (- (square guess) x)) 0.001))
  (define (improve guess x)
    (average guess (/ x guess)))
  (define (sqrt-iter guess x)
    (if (good-enough? guess x)
        guess
        (sqrt-iter (improve guess x) x)))
  (sqrt-iter 1.0 x))
```

Such nesting of definitions, called *block structure*, is basically the right solution to the simplest name-packaging problem. But there is a better idea lurking here. In addition to internalizing the definitions of the auxiliary procedures, we can simplify them. Since `x` is bound in the definition of `sqrt`, the procedures `good-enough?`,`improve`, and `sqrt-iter`, which are defined internally to`sqrt`, are in the scope of `x`. Thus, it is not necessary to pass `x` explicitly to each of these procedures. Instead, we allow `x` to be a free:tp-ref:{href="!sicp-index-7330f5966479861f" silent id="index-occ-0321"}:tp-ref:{href="!sicp-index-6ad23135c16ea975" silent id="index-occ-0322"} variable in the internal definitions, as shown below. Then `x` gets its value from the argument with which the enclosing procedure `sqrt` is called. This discipline is called:tp-ref:{href="!sicp-index-0c32dde05b5b9540" silent id="index-occ-0323"} *lexical scoping*.:tp-ref:{href="^1-28"}:tp-ref:{href="!sicp-index-fd4a47e3fcdc8741" silent id="index-occ-0325"}

```scheme
(define (sqrt x)
  (define (good-enough? guess)
    (< (abs (- (square guess) x)) 0.001))
  (define (improve guess)
    (average guess (/ x guess)))
  (define (sqrt-iter guess)
    (if (good-enough? guess)
        guess
        (sqrt-iter (improve guess))))
  (sqrt-iter 1.0))
```

We will use block structure extensively to help us break up large programs into tractable pieces.:tp-ref:{href="^1-29"} The idea of block structure originated with the programming language:tp-ref:{href="!sicp-index-ae18bda42ffe6e9b" silent id="index-occ-0327"} Algol 60. It appears in most advanced programming languages and is an important tool for helping to organize the construction of large programs.:tp-ref:{href="!sicp-index-50fa87663d0a0fc3" silent id="index-occ-0328" data-index-range="end"}:tp-ref:{href="!sicp-index-3ff8a7acf61a77f3" silent id="index-occ-0329" data-index-range="end"}:tp-ref:{href="!sicp-index-5127cc331aba67f7" silent id="index-occ-0330" data-index-range="end"}

::::: tp-note {ref="1-26" number="26" id="note-1-26"}
It is not even clear which of these  procedures  is a more efficient implementation. This depends upon the hardware available. There are machines for which the "obvious" implementation is the less efficient one. Consider a machine that has extensive tables of logarithms and antilogarithms stored in a very efficient manner.
:::::

::::: tp-note {ref="1-27" number="27" id="note-1-27"}
The concept of consistent renaming is actually subtle and difficult to define formally. Famous logicians have made embarrassing errors here.
:::::

::::: tp-note {ref="1-28" number="28" id="note-1-28"}
Lexical scoping dictates that free  variables in a procedure  are taken to refer to bindings made by enclosing  procedure definitions;  that is, they are looked up in:tp-ref:{href="!sicp-index-efdb8ca5ebc91801" silent id="index-occ-0324"}  the environment in which the  procedure was defined.  We will see how this works in detail in chapter 3 when we study environments and the detailed behavior of the interpreter.
:::::

::::: tp-note {ref="1-29" number="29" id="note-1-29"}
Embedded  definitions must come first in a procedure  body.:tp-ref:{href="!sicp-index-b2d61c57d6a0a2b6" silent id="index-occ-0326"}  The management is not responsible for the consequences of running programs that intertwine definition and use; see also footnotes ?? and ?? in section 1.3.2.
:::::



::: tp-index {ref="sicp-index-453e12dd73d7ff21" title="elements of" sort-key="elements of" parent="sicp-index-e3c35837fabfaa0d"}
:::

::: tp-index {ref="sicp-index-e3c35837fabfaa0d" title="programming" sort-key="programming"}
:::

::: tp-index {ref="sicp-index-06ff093518314c5f" title="primitive expression" sort-key="primitive expression"}
:::

::: tp-index {ref="sicp-index-a1300ed3d5beffec" title="means of combination" sort-key="means of combination" see-also='[{"ref":"sicp-index-4e6268a117bcd988","label":"closure"}]'}
:::

::: tp-index {ref="sicp-index-045228c9198f2332" title="combination, means of" sort-key="combination, means of" see-also='[{"ref":"sicp-index-4e6268a117bcd988","label":"closure"}]'}
:::

::: tp-index {ref="sicp-index-b94aef7f49d4b31b" title="means of abstraction" sort-key="means of abstraction"}
:::

::: tp-index {ref="sicp-index-fa298470d7055223" title="procedure" sort-key="procedure"}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-76f6c254c7739169" title="numerical data" sort-key="numerical data"}
:::

::: tp-index {ref="sicp-index-8daff9bf0945a674" title="numerical" sort-key="numerical" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-b01359280023bb1d" title="integer(s)" sort-key="integer(s)"}
:::

::: tp-index {ref="sicp-index-af2d1b680999f10e" title="real number" sort-key="real number"}
:::

::: tp-index {ref="sicp-index-5ae34508c3305fc1" title="integer vs. real number" sort-key="integer vs. real number" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-30744f19e46f474f" title="number(s)" sort-key="number(s)"}
:::

::: tp-index {ref="sicp-index-18354a0774c1ec05" title="numerical analysis" sort-key="numerical analysis"}
:::

::: tp-index {ref="sicp-index-db06628bdabcc88e" title="roundoff error" sort-key="roundoff error"}
:::

::: tp-index {ref="sicp-index-cf59cffdee63bf00" title="truncation error" sort-key="truncation error"}
:::

::: tp-index {ref="sicp-index-62b90a0b291cb007" title="in Lisp" sort-key="lisp" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-7e551a087b5b3926" title="number" sort-key="number" parent="sicp-index-06ff093518314c5f"}
:::

::: tp-index {ref="sicp-index-afb631db6b385708" title="slanted characters for interpreter response" sort-key="slanted characters for interpreter response" parent="sicp-index-aa96130ad6357a60"}
:::

::: tp-index {ref="sicp-index-aa96130ad6357a60" title="notation in this book" sort-key="notation in this book"}
:::

::: tp-index {ref="sicp-index-887c5f6149441de8" title="compound expression" sort-key="compound expression" see-also='[{"ref":"sicp-index-1687368b0e826c87","label":"function application"},{"ref":"sicp-index-d188f3477d0e1cb1","label":"operator combination"},{"ref":"sicp-index-4c5cef6dde5e2911","label":"syntactic form"}]'}
:::

::: tp-index {ref="sicp-index-383be90007032c68" title="combination" sort-key="combination" see-also='[{"ref":"sicp-index-1687368b0e826c87","label":"function application"},{"ref":"sicp-index-d188f3477d0e1cb1","label":"operator combination"}]'}
:::

::: tp-index {ref="sicp-index-5a942d30a7670f37" title="name of primitive procedure" sort-key="name of primitive procedure" parent="sicp-index-06ff093518314c5f"}
:::

::: tp-index {ref="sicp-index-bbd6bbcfc5d12f8c" title="primitive procedures for" sort-key="primitive procedures for" parent="sicp-index-7c3db73b4aef0fba"}
:::

::: tp-index {ref="sicp-index-7c3db73b4aef0fba" title="arithmetic" sort-key="arithmetic"}
:::

::: tp-index {ref="sicp-index-36a0997a4f1fa650" title="+" sort-key="+" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-e889631f03229221" title="primitive procedures (those marked ns are not in the IEEE Scheme standard)" sort-key="primitive procedures (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-7ec9558b53025b3d" title="*" sort-key="*" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-f8bb50b6e8b4dbec" title="-" sort-key="-" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-97ab9f45c0e8ce12" title="/" sort-key="/" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-5c6426ca844604b3" title="delimiting combination" sort-key="delimiting combination" parent="sicp-index-a936f157344017c0"}
:::

::: tp-index {ref="sicp-index-a936f157344017c0" title="parentheses" sort-key="parentheses"}
:::

::: tp-index {ref="sicp-index-88b3a20d86d83207" title="combination denoting" sort-key="combination denoting" parent="sicp-index-425065cd3b197921"}
:::

::: tp-index {ref="sicp-index-425065cd3b197921" title="procedure application" sort-key="procedure application"}
:::

::: tp-index {ref="sicp-index-61c85314ee7d9ef2" title="operator of a combination" sort-key="operator of a combination"}
:::

::: tp-index {ref="sicp-index-eb976b4fb930ae09" title="operands of a combination" sort-key="operands of a combination"}
:::

::: tp-index {ref="sicp-index-6c06affc6e672f35" title="of a combination" sort-key="combination" parent="sicp-index-7f9c352fcf30fb53"}
:::

::: tp-index {ref="sicp-index-7f9c352fcf30fb53" title="value" sort-key="value"}
:::

::: tp-index {ref="sicp-index-6a131333f85b57e7" title="argument(s)" sort-key="argument(s)"}
:::

::: tp-index {ref="sicp-index-c8962ce676a5462d" title="prefix notation" sort-key="prefix notation"}
:::

::: tp-index {ref="sicp-index-84074b5d07e10c9e" title="arbitrary number of arguments" sort-key="arbitrary number of arguments" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-922d9039dc121191" title="arbitrary number of" sort-key="arbitrary number of" parent="sicp-index-6a131333f85b57e7"}
:::

::: tp-index {ref="sicp-index-c2402772cc9a9b03" title="nested combinations" sort-key="nested combinations"}
:::

::: tp-index {ref="sicp-index-84ee395592b90f3c" title="pretty-printing" sort-key="pretty printing"}
:::

::: tp-index {ref="sicp-index-bca97da3e7df6397" title="indentation" sort-key="indentation"}
:::

::: tp-index {ref="sicp-index-b0dc03288baec3d2" title="formatting input expressions" sort-key="formatting input expressions"}
:::

::: tp-index {ref="sicp-index-c259406595775078" title="typing input expressions" sort-key="typing input expressions"}
:::

::: tp-index {ref="sicp-index-25efe79370e362ae" title="read-eval-print loop" sort-key="read eval print loop"}
:::

::: tp-index {ref="sicp-index-67dbd0a9c1cb5760" title="read-eval-print loop" sort-key="read eval print loop" parent="sicp-index-9111d820b0d345b5"}
:::

::: tp-index {ref="sicp-index-9111d820b0d345b5" title="interpreter" sort-key="interpreter" see-also='[{"ref":"sicp-index-2b2f7345c598c4b9","label":"evaluator"}]'}
:::

::: tp-index {ref="sicp-index-7bc72fd0de9e563c" title="quips" sort-key="quips" parent="sicp-index-a53cde4c3619d339"}
:::

::: tp-index {ref="sicp-index-a53cde4c3619d339" title="Perlis, Alan J." sort-key="Perlis, Alan J."}
:::

::: tp-index {ref="sicp-index-04cb531d355430e2" title="Wilde, Oscar (Perlis's paraphrase of)" sort-key="Wilde, Oscar (Perlis's paraphrase of)"}
:::

::: tp-index {ref="sicp-index-1c23b21f984ee340" title="of an expression" sort-key="expression" parent="sicp-index-7f9c352fcf30fb53"}
:::

::: tp-index {ref="sicp-index-ab0822075eb58978" title="efficiency of" sort-key="efficiency of" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-189978f242316d45" title="Lisp" sort-key="Lisp" see-also='[{"ref":"sicp-index-23d392b91288cef9","label":"Scheme"}]'}
:::

::: tp-index {ref="sicp-index-4b187e7b7dbf486f" title="of computational objects" sort-key="of computational objects" parent="sicp-index-c19c62d9a8dad14d"}
:::

::: tp-index {ref="sicp-index-c19c62d9a8dad14d" title="naming" sort-key="naming"}
:::

::: tp-index {ref="sicp-index-7bc0430f81f697cb" title="name of constant" sort-key="name of constant" parent="sicp-index-06ff093518314c5f"}
:::

::: tp-index {ref="sicp-index-d97d3fd8c6e6f378" title="constant (in JavaScript)" sort-key="constant (in JavaScript)"}
:::

::: tp-index {ref="sicp-index-724ada48f2f7e3d6" title="value of" sort-key="value of" parent="sicp-index-9efa72aafde12ec2"}
:::

::: tp-index {ref="sicp-index-9efa72aafde12ec2" title="variable" sort-key="variable"}
:::

::: tp-index {ref="sicp-index-0e5940838735f865" title="define" sort-key="define"}
:::

::: tp-index {ref="sicp-index-d12550427a8547ed" title="define" sort-key="define" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-47051f00fd7aa158" title="special forms (those marked ns are not in the IEEE Scheme standard)" sort-key="special forms (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-f20f2b604890dedc" title="value of" sort-key="value of" parent="sicp-index-0e5940838735f865"}
:::

::: tp-index {ref="sicp-index-de37868760c5ea7c" title="define" sort-key="define" parent="sicp-index-ec92b21b63f87caf"}
:::

::: tp-index {ref="sicp-index-ec92b21b63f87caf" title="unspecified values" sort-key="unspecified values"}
:::

::: tp-index {ref="sicp-index-83525b136ec33619" title="define" sort-key="define" parent="sicp-index-b94aef7f49d4b31b"}
:::

::: tp-index {ref="sicp-index-c57e57c5647fccee" title="incremental development of programs" sort-key="incremental development of programs"}
:::

::: tp-index {ref="sicp-index-f564a8386376870b" title="incremental development of" sort-key="incremental development of" parent="sicp-index-b0750ac040fba850"}
:::

::: tp-index {ref="sicp-index-b0750ac040fba850" title="program" sort-key="program"}
:::

::: tp-index {ref="sicp-index-50fa87663d0a0fc3" title="structure of" sort-key="structure of" parent="sicp-index-b0750ac040fba850" see-also='[{"ref":"sicp-index-1e27f94fb61852de","label":"abstraction barriers"}]'}
:::

::: tp-index {ref="sicp-index-79e277f7ff25d2fd" title="environment" sort-key="environment"}
:::

::: tp-index {ref="sicp-index-6db88f3ee39be624" title="global environment" sort-key="global environment"}
:::

::: tp-index {ref="sicp-index-77422c7b978cffee" title="evaluation of" sort-key="evaluation of" parent="sicp-index-383be90007032c68"}
:::

::: tp-index {ref="sicp-index-8ba7472a22b356e8" title="of a combination" sort-key="of a combination" parent="sicp-index-62b0e242bdd22644"}
:::

::: tp-index {ref="sicp-index-62b0e242bdd22644" title="evaluation" sort-key="evaluation"}
:::

::: tp-index {ref="sicp-index-f93dd6866133454d" title="recursion" sort-key="recursion"}
:::

::: tp-index {ref="sicp-index-b184c32341c536f5" title="expressing complicated process" sort-key="expressing complicated process" parent="sicp-index-f93dd6866133454d"}
:::

::: tp-index {ref="sicp-index-12c90dbd8256ae78" title="as a tree" sort-key="tree" parent="sicp-index-d188f3477d0e1cb1"}
:::

::: tp-index {ref="sicp-index-d188f3477d0e1cb1" title="operator combination" sort-key="operator combination"}
:::

::: tp-index {ref="sicp-index-755bca7dc2c337cd" title="combination viewed as" sort-key="combination viewed as" parent="sicp-index-b9fdffae4337dabc"}
:::

::: tp-index {ref="sicp-index-b9fdffae4337dabc" title="tree" sort-key="tree"}
:::

::: tp-index {ref="sicp-index-d18276a0f62b3ca7" title="node of a tree" sort-key="node of a tree"}
:::

::: tp-index {ref="sicp-index-a486a24e39957d1c" title="branch of a tree" sort-key="branch of a tree"}
:::

::: tp-index {ref="sicp-index-d68c713fdcec2d02" title="terminal node of a tree" sort-key="terminal node of a tree"}
:::

::: tp-index {ref="sicp-index-3f3db275387cdcd7" title="tree accumulation" sort-key="tree accumulation"}
:::

::: tp-index {ref="sicp-index-19b47580b9eda42b" title="evaluation of" sort-key="evaluation of" parent="sicp-index-06ff093518314c5f"}
:::

::: tp-index {ref="sicp-index-efc8621283435804" title="of primitive expression" sort-key="of primitive expression" parent="sicp-index-62b0e242bdd22644"}
:::

::: tp-index {ref="sicp-index-27a0c5afcf93ff91" title="as context for evaluation" sort-key="context" parent="sicp-index-79e277f7ff25d2fd"}
:::

::: tp-index {ref="sicp-index-827b75c34a4c520b" title="why a special form" sort-key="why a special form" parent="sicp-index-0e5940838735f865"}
:::

::: tp-index {ref="sicp-index-12cea9739e8e67c1" title="special form" sort-key="special form"}
:::

::: tp-index {ref="sicp-index-30eaf6f1264bc27d" title="of special forms" sort-key="of special forms" parent="sicp-index-62b0e242bdd22644"}
:::

::: tp-index {ref="sicp-index-a49eb53188cb2e84" title="of a programming language" sort-key="programming" parent="sicp-index-122015ffa6be1a3f"}
:::

::: tp-index {ref="sicp-index-122015ffa6be1a3f" title="syntax" sort-key="syntax" see-also='[{"ref":"sicp-index-4c5cef6dde5e2911","label":"syntactic form"}]'}
:::

::: tp-index {ref="sicp-index-d368bea5111527b9" title="Landin, Peter" sort-key="Landin, Peter"}
:::

::: tp-index {ref="sicp-index-5f7a6a5865e59bdd" title="syntactic sugar" sort-key="syntactic sugar"}
:::

::: tp-index {ref="sicp-index-015d27db178aca03" title="semicolon" sort-key="semicolon"}
:::

::: tp-index {ref="sicp-index-5f9f1f8ac9ed638d" title="cancer of the semicolon" sort-key="cancer of the semicolon"}
:::

::: tp-index {ref="sicp-index-6d5da2b89b8bc679" title="Pascal" sort-key="Pascal"}
:::

::: tp-index {ref="sicp-index-2a995e8d910bb68a" title="Pascal vs." sort-key="Pascal vs." parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-7d9eece0eb718831" title="definition of" sort-key="definition of" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-4f8cbe4ef130a375" title="square" sort-key="square"}
:::

::: tp-index {ref="sicp-index-669cf0554ccaf457" title="function (keyword)" sort-key="function" see-also='[{"ref":"sicp-index-5df56d5daf9ec7bf","label":"function declaration"}]'}
:::

::: tp-index {ref="sicp-index-cdfc7ad7cb884a60" title="function" sort-key="function" parent="sicp-index-ac7085ddd4a5739d"}
:::

::: tp-index {ref="sicp-index-ac7085ddd4a5739d" title="keywords" sort-key="keywords"}
:::

::: tp-index {ref="sicp-index-bfaf4ba8b79dace5" title="compound procedure" sort-key="compound procedure"}
:::

::: tp-index {ref="sicp-index-6f4aa8b4963b7c0e" title="compound" sort-key="compound" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-60a199bd1234cc87" title="of procedures" sort-key="of procedures" parent="sicp-index-c19c62d9a8dad14d"}
:::

::: tp-index {ref="sicp-index-638b9b98baa831c7" title="naming (with define)" sort-key="naming (with define)" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-4765ca6c608e2a77" title="creating with define" sort-key="creating with define" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-b5b83ee235bc3997" title="function declaration" sort-key="function declaration" parent="sicp-index-57f2c80ab4c30609"}
:::

::: tp-index {ref="sicp-index-57f2c80ab4c30609" title="syntactic forms" sort-key="syntactic forms"}
:::

::: tp-index {ref="sicp-index-42cfa850acddcc82" title="function (Scheme)" sort-key="function (Scheme)"}
:::

::: tp-index {ref="sicp-index-5df56d5daf9ec7bf" title="function declaration" sort-key="function declaration"}
:::

::: tp-index {ref="sicp-index-4c902fdd54c6de63" title="of function (function)" sort-key="function" parent="sicp-index-0c6bede04a0ec978"}
:::

::: tp-index {ref="sicp-index-0c6bede04a0ec978" title="declaration" sort-key="declaration" see-also='[{"ref":"sicp-index-31feb913010c8f59","label":"internal declaration"}]'}
:::

::: tp-index {ref="sicp-index-26d667215eaabb9a" title="of a procedure" sort-key="procedure" parent="sicp-index-1c429aa3f7749956"}
:::

::: tp-index {ref="sicp-index-1c429aa3f7749956" title="name" sort-key="name" see='[{"ref":"constant","label":"constant"},{"ref":"sicp-index-1243699589949094","label":"local name"},{"ref":"sicp-index-9efa72aafde12ec2","label":"variable"}]'}
:::

::: tp-index {ref="sicp-index-d042a900bf2e07e4" title="name of" sort-key="name of" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-e178462ff883225d" title="italic symbols in expression syntax" sort-key="italic symbols in expression syntax" parent="sicp-index-aa96130ad6357a60"}
:::

::: tp-index {ref="sicp-index-bc667a7bbf75d543" title="of expressions, describing" sort-key="expressions" parent="sicp-index-122015ffa6be1a3f"}
:::

::: tp-index {ref="sicp-index-4a6dfa5275054433" title="formal parameters of" sort-key="formal parameters of" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-e7b6b257d12358e9" title="formal parameters" sort-key="formal parameters" see='[{"ref":"sicp-index-55ac146439c1edce","label":"parameters"}]'}
:::

::: tp-index {ref="sicp-index-a13eec145a4ea903" title="body of" sort-key="body of" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-f7f76a94b36e5c50" title="body of a procedure" sort-key="body of a procedure"}
:::

::: tp-index {ref="sicp-index-39cd9158d4ae31d0" title="in procedure body" sort-key="procedures" parent="sicp-index-4a9b069b1282e4e0"}
:::

::: tp-index {ref="sicp-index-4a9b069b1282e4e0" title="sequence of expressions" sort-key="sequence of expressions"}
:::

::: tp-index {ref="sicp-index-142993b0866894bc" title="in procedure definition" sort-key="procedure" parent="sicp-index-a936f157344017c0"}
:::

::: tp-index {ref="sicp-index-c8eb5d721749351e" title="sum_of_squares" sort-key="sum of squares"}
:::

::: tp-index {ref="sicp-index-79806bc6d48402d5" title="used like primitive procedure" sort-key="used like primitive procedure" parent="sicp-index-bfaf4ba8b79dace5"}
:::

::: tp-index {ref="sicp-index-8b66aea20c5ea177" title="substitution model of procedure application" sort-key="substitution model of procedure application"}
:::

::: tp-index {ref="sicp-index-a038593becda0009" title="in science and engineering" sort-key="in science and engineering" parent="sicp-index-041e5c4f88a9264c"}
:::

::: tp-index {ref="sicp-index-041e5c4f88a9264c" title="modeling" sort-key="modeling"}
:::

::: tp-index {ref="sicp-index-37c937bec4900c67" title="Stoy, Joseph E." sort-key="Stoy, Joseph E."}
:::

::: tp-index {ref="sicp-index-22cd22372047a3b5" title="normal-order evaluation" sort-key="normal order evaluation"}
:::

::: tp-index {ref="sicp-index-936de461312e9d38" title="applicative-order evaluation" sort-key="applicative order evaluation"}
:::

::: tp-index {ref="sicp-index-73dc68f74cfe2973" title="in Lisp" sort-key="Lisp" parent="sicp-index-936de461312e9d38"}
:::

::: tp-index {ref="sicp-index-eab35b9eb1890c51" title="applicative-order evaluation in" sort-key="applicative order evaluation in" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-ffc285f8bf715255" title="absolute value" sort-key="absolute value"}
:::

::: tp-index {ref="sicp-index-4d74193505cbc9cb" title="general" sort-key="general" parent="sicp-index-95f91740759dc728"}
:::

::: tp-index {ref="sicp-index-95f91740759dc728" title="case analysis" sort-key="case analysis" see-also='[{"ref":"sicp-index-2eec40d75f15dab3","label":"conditional expression"}]'}
:::

::: tp-index {ref="sicp-index-dacf877f24ae8282" title="cond" sort-key="cond"}
:::

::: tp-index {ref="sicp-index-3d94858f1d181dce" title="cond" sort-key="cond" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-57d86b518a724bba" title="cond" sort-key="cond" parent="sicp-index-2eec40d75f15dab3"}
:::

::: tp-index {ref="sicp-index-2eec40d75f15dab3" title="conditional expression" sort-key="conditional expression" see-also='[{"ref":"sicp-index-95f91740759dc728","label":"case analysis"}]'}
:::

::: tp-index {ref="sicp-index-68e2d6ad61c893c0" title="abs" sort-key="abs"}
:::

::: tp-index {ref="sicp-index-0f21959c230e2fe0" title="delimiting cond clauses" sort-key="delimiting cond" parent="sicp-index-a936f157344017c0"}
:::

::: tp-index {ref="sicp-index-3bc3057730660f48" title="clause, of a cond" sort-key="clause, of a cond"}
:::

::: tp-index {ref="sicp-index-29584f0575a2acce" title="clause" sort-key="clause" parent="sicp-index-dacf877f24ae8282"}
:::

::: tp-index {ref="sicp-index-7a326728d0d7c3a8" title="of cond clause" sort-key="cond" parent="sicp-index-9942e63425546a73"}
:::

::: tp-index {ref="sicp-index-9942e63425546a73" title="predicate" sort-key="predicate"}
:::

::: tp-index {ref="sicp-index-95fecf13f5c75a92" title="predicate, consequent, alternative of" sort-key="predicate, consequent, alternative of" parent="sicp-index-2eec40d75f15dab3"}
:::

::: tp-index {ref="sicp-index-8894cdad26ef749f" title="true" sort-key="true"}
:::

::: tp-index {ref="sicp-index-0496d069424ef34e" title="false" sort-key="false"}
:::

::: tp-index {ref="sicp-index-49fe0b68b7bc89fa" title="#t" sort-key="#t"}
:::

::: tp-index {ref="sicp-index-80e5da206c02b3e2" title="#f" sort-key="#f"}
:::

::: tp-index {ref="sicp-index-dc1ddb432bf0a6e5" title="evaluation of" sort-key="evaluation of" parent="sicp-index-dacf877f24ae8282"}
:::

::: tp-index {ref="sicp-index-91e4ae405c883a13" title="of cond" sort-key="of cond" parent="sicp-index-62b0e242bdd22644"}
:::

::: tp-index {ref="sicp-index-1c996a94879ec171" title="of cond clause" sort-key="cond" parent="sicp-index-ff183e49e7b8880a"}
:::

::: tp-index {ref="sicp-index-ff183e49e7b8880a" title="consequent" sort-key="consequent"}
:::

::: tp-index {ref="sicp-index-6ee206af0f450375" title="> (primitive numeric comparison predicate)" sort-key=">"}
:::

::: tp-index {ref="sicp-index-03a1e02a0b241707" title="< (primitive numeric comparison predicate)" sort-key="<"}
:::

::: tp-index {ref="sicp-index-2af8a7a6f3c4e517" title="= (primitive numeric equality predicate)" sort-key="="}
:::

::: tp-index {ref="sicp-index-03fd40cfa4c820c0" title=">" sort-key=">" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-26a173b0e0698050" title="<" sort-key="<" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-319bdc7213f367ee" title="=" sort-key="=" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-0a3d5386039251c0" title="comparison of" sort-key="comparison of" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-531748c7908ddf63" title="equality of" sort-key="equality of" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-a15b6f303fbfdac9" title="of numbers" sort-key="numbers" parent="sicp-index-e924864a25fceb13"}
:::

::: tp-index {ref="sicp-index-e924864a25fceb13" title="equality" sort-key="equality"}
:::

::: tp-index {ref="sicp-index-17758b0342baae4d" title="as negation" sort-key="as negation" parent="sicp-index-76248e53f76cd230"}
:::

::: tp-index {ref="sicp-index-76248e53f76cd230" title="- (primitive subtraction procedure)" sort-key="-"}
:::

::: tp-index {ref="sicp-index-b7b55cfeb35d8264" title="else (special symbol in cond)" sort-key="else"}
:::

::: tp-index {ref="sicp-index-03a543cde136d645" title="if" sort-key="if" parent="sicp-index-2eec40d75f15dab3"}
:::

::: tp-index {ref="sicp-index-a068e24fffa8ce41" title="if" sort-key="if"}
:::

::: tp-index {ref="sicp-index-5bebc0bee42fd7cc" title="if" sort-key="if" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-9b8408d85131a56a" title="with two cases (if)" sort-key="two" parent="sicp-index-95f91740759dc728"}
:::

::: tp-index {ref="sicp-index-d94cb4524718879d" title="evaluation of" sort-key="evaluation of" parent="sicp-index-a068e24fffa8ce41"}
:::

::: tp-index {ref="sicp-index-952d6fa0c1feb73c" title="of if" sort-key="of if" parent="sicp-index-62b0e242bdd22644"}
:::

::: tp-index {ref="sicp-index-8ba990e801c261aa" title="predicate, consequent, and alternative of" sort-key="predicate, consequent, and alternative of" parent="sicp-index-a068e24fffa8ce41"}
:::

::: tp-index {ref="sicp-index-1820b214f4354adb" title="of if" sort-key="if" parent="sicp-index-9942e63425546a73"}
:::

::: tp-index {ref="sicp-index-a31e36a6c165ce44" title="of if" sort-key="if" parent="sicp-index-ff183e49e7b8880a"}
:::

::: tp-index {ref="sicp-index-d420617bb762e1cd" title="alternative of if" sort-key="alternative of if"}
:::

::: tp-index {ref="sicp-index-0b3e5dd461690794" title="cond vs." sort-key="cond" parent="sicp-index-a068e24fffa8ce41"}
:::

::: tp-index {ref="sicp-index-90821f6bff53e0ac" title="if vs." sort-key="if" parent="sicp-index-dacf877f24ae8282"}
:::

::: tp-index {ref="sicp-index-60e2d27e77c42efe" title="in consequent of cond" sort-key="in consequent of cond" parent="sicp-index-4a9b069b1282e4e0"}
:::

::: tp-index {ref="sicp-index-4dac3a0298c9ecaf" title="and" sort-key="and"}
:::

::: tp-index {ref="sicp-index-b86e5d72d7aae625" title="and" sort-key="and" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-87a6511923340a0d" title="evaluation of" sort-key="evaluation of" parent="sicp-index-4dac3a0298c9ecaf"}
:::

::: tp-index {ref="sicp-index-9006c735b26a4b1a" title="of and" sort-key="of and" parent="sicp-index-62b0e242bdd22644"}
:::

::: tp-index {ref="sicp-index-3b3c995787e91a59" title="or" sort-key="or"}
:::

::: tp-index {ref="sicp-index-5c8b1b30537a7278" title="or" sort-key="or" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-bd9e15787ffa891f" title="evaluation of" sort-key="evaluation of" parent="sicp-index-3b3c995787e91a59"}
:::

::: tp-index {ref="sicp-index-5950e22b1c06370c" title="of or" sort-key="of or" parent="sicp-index-62b0e242bdd22644"}
:::

::: tp-index {ref="sicp-index-343d1021a3472eb6" title="not" sort-key="not"}
:::

::: tp-index {ref="sicp-index-846793bf4482cf11" title="not" sort-key="not" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-a12eefa5eaea9943" title="why a special form" sort-key="why a special form" parent="sicp-index-4dac3a0298c9ecaf"}
:::

::: tp-index {ref="sicp-index-c334cec3d00f6759" title="why a special form" sort-key="why a special form" parent="sicp-index-3b3c995787e91a59"}
:::

::: tp-index {ref="sicp-index-b520ac592841b59b" title=">=" sort-key=">="}
:::

::: tp-index {ref="sicp-index-f4363d3455dd546d" title="compound expression as operator of" sort-key="compound expression as operator of" parent="sicp-index-383be90007032c68"}
:::

::: tp-index {ref="sicp-index-175858dd8704de24" title="as operator of combination" sort-key="operator" parent="sicp-index-887c5f6149441de8"}
:::

::: tp-index {ref="sicp-index-cd038f4c393788ed" title="compound expression as" sort-key="compound expression as" parent="sicp-index-61c85314ee7d9ef2"}
:::

::: tp-index {ref="sicp-index-894669e8d5b137c3" title="applicative order vs." sort-key="applicative order vs." parent="sicp-index-22cd22372047a3b5"}
:::

::: tp-index {ref="sicp-index-cde33c0b34029608" title="normal order vs." sort-key="normal order vs." parent="sicp-index-936de461312e9d38"}
:::

::: tp-index {ref="sicp-index-01757a67644f0483" title="of conditional expressions" sort-key="conditional" parent="sicp-index-22cd22372047a3b5"}
:::

::: tp-index {ref="sicp-index-f883a6c5308e613c" title="normal-order evaluation of" sort-key="normal order evaluation of" parent="sicp-index-2eec40d75f15dab3"}
:::

::: tp-index {ref="sicp-index-22065f3ba541392c" title="mathematical function vs." sort-key="mathematical function vs." parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-6c4c8283731af807" title="procedure vs." sort-key="procedure vs." parent="sicp-index-51cb51dd1842b712"}
:::

::: tp-index {ref="sicp-index-51cb51dd1842b712" title="function (mathematical)" sort-key="function (mathematical)"}
:::

::: tp-index {ref="sicp-index-84dc6644fc01365e" title="declarative vs. imperative knowledge" sort-key="declarative vs. imperative knowledge"}
:::

::: tp-index {ref="sicp-index-c58facca42cda62a" title="imperative vs. declarative knowledge" sort-key="imperative vs. declarative knowledge"}
:::

::: tp-index {ref="sicp-index-edb2556101062de6" title="computer science vs." sort-key="computer science vs." parent="sicp-index-ecdf6bed97b19a2f"}
:::

::: tp-index {ref="sicp-index-ecdf6bed97b19a2f" title="mathematics" sort-key="mathematics"}
:::

::: tp-index {ref="sicp-index-c87ebc0c63fbd158" title="mathematics vs." sort-key="mathematics vs." parent="sicp-index-41810f9932183807"}
:::

::: tp-index {ref="sicp-index-41810f9932183807" title="computer science" sort-key="computer science"}
:::

::: tp-index {ref="sicp-index-777bfcea60ad0277" title="correctness of a program" sort-key="correctness of a program"}
:::

::: tp-index {ref="sicp-index-6ab592b0b9611165" title="proving programs correct" sort-key="proving programs correct"}
:::

::: tp-index {ref="sicp-index-5c4871f84052e6c9" title="very high-level" sort-key="very high level" parent="sicp-index-414540259de3151b"}
:::

::: tp-index {ref="sicp-index-414540259de3151b" title="programming language" sort-key="programming language"}
:::

::: tp-index {ref="sicp-index-7fee02f19ca155ab" title="very high-level language" sort-key="very high level language"}
:::

::: tp-index {ref="sicp-index-4abf976b675f12a7" title="square root" sort-key="square root" see-also='[{"ref":"sicp-index-1f2c1dcceee15f58","label":"sqrt"}]'}
:::

::: tp-index {ref="sicp-index-9d91b66b5b129b16" title="for square roots" sort-key="square" parent="sicp-index-d2bcc299a7054a32"}
:::

::: tp-index {ref="sicp-index-d2bcc299a7054a32" title="Newton's method" sort-key="Newton's method"}
:::

::: tp-index {ref="sicp-index-b7e482a10763bd87" title="Heron of Alexandria" sort-key="Heron of Alexandria"}
:::

::: tp-index {ref="sicp-index-09d619f38919a166" title="radicand" sort-key="radicand"}
:::

::: tp-index {ref="sicp-index-b5ff7d155cdd1c7f" title="average" sort-key="average"}
:::

::: tp-index {ref="sicp-index-83414140519addf4" title="naming convention for" sort-key="naming convention for" parent="sicp-index-9942e63425546a73"}
:::

::: tp-index {ref="sicp-index-0844871bedca3659" title="? for predicates" sort-key="?" parent="sicp-index-dfc5d079232ff4ee"}
:::

::: tp-index {ref="sicp-index-dfc5d079232ff4ee" title="naming conventions" sort-key="naming conventions"}
:::

::: tp-index {ref="sicp-index-b872263e3042e5af" title="question mark, in predicate names" sort-key="question mark, in predicate names"}
:::

::: tp-index {ref="sicp-index-0b44d3445868132e" title="?, in predicate names" sort-key="?"}
:::

::: tp-index {ref="sicp-index-788d96d3dccd02f9" title="in MIT Scheme" sort-key="MIT" parent="sicp-index-f4d892e49eedd420"}
:::

::: tp-index {ref="sicp-index-f4d892e49eedd420" title="rational number(s)" sort-key="rational number(s)"}
:::

::: tp-index {ref="sicp-index-f7013f1fcf01965b" title="exact integer" sort-key="exact integer"}
:::

::: tp-index {ref="sicp-index-6aa70e2774b9195d" title="exact" sort-key="exact" parent="sicp-index-b01359280023bb1d"}
:::

::: tp-index {ref="sicp-index-55a374ebc23b2559" title="division of integers" sort-key="division of integers"}
:::

::: tp-index {ref="sicp-index-b2db02d5bd1e4ee2" title="dividing" sort-key="dividing" parent="sicp-index-b01359280023bb1d"}
:::

::: tp-index {ref="sicp-index-2699ee3a5f8dbf37" title="rational number" sort-key="rational number" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-b5294b6f2f8c9cc0" title="integer, exact" sort-key="integer, exact" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-b545af0830a558ba" title="decimal point in" sort-key="decimal point in" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-8414d7c16ad3d5ed" title="decimal point in numbers" sort-key="decimal point in numbers"}
:::

::: tp-index {ref="sicp-index-75668a14fd88a6f0" title="numbers" sort-key="numbers" parent="sicp-index-22307e4abf1b8ad1"}
:::

::: tp-index {ref="sicp-index-22307e4abf1b8ad1" title="MIT Scheme" sort-key="MIT Scheme"}
:::

::: tp-index {ref="sicp-index-bb5927a21f5aefc2" title="numbers" sort-key="numbers" parent="sicp-index-66d2eeddc57bde17"}
:::

::: tp-index {ref="sicp-index-66d2eeddc57bde17" title="implementation dependencies" sort-key="implementation dependencies"}
:::

::: tp-index {ref="sicp-index-a3f0e6157dfc0e1d" title="implementation dependencies" sort-key="implementation dependencies" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-1f2c1dcceee15f58" title="sqrt" sort-key="sqrt"}
:::

::: tp-index {ref="sicp-index-e2331800791dc8e8" title="implemented by procedure call" sort-key="implemented by procedure call" parent="sicp-index-b89d42c750ee33b6"}
:::

::: tp-index {ref="sicp-index-b89d42c750ee33b6" title="iterative process" sort-key="iterative process"}
:::

::: tp-index {ref="sicp-index-48b8a3dd61c58e39" title="looping constructs" sort-key="looping constructs" see-also='[{"ref":"while loop","label":"while loop"}]'}
:::

::: tp-index {ref="sicp-index-87d8288fc800582e" title="why a special form" sort-key="why a special form" parent="sicp-index-a068e24fffa8ce41"}
:::

::: tp-index {ref="sicp-index-9696853ff29256dd" title="need for" sort-key="need for" parent="sicp-index-12cea9739e8e67c1"}
:::

::: tp-index {ref="sicp-index-4a2ef462e55494e9" title="by Newton's method" sort-key="Newton" parent="sicp-index-0a4f31908c9e28c4"}
:::

::: tp-index {ref="sicp-index-0a4f31908c9e28c4" title="cube root" sort-key="cube root"}
:::

::: tp-index {ref="sicp-index-1ffff0fdc190b2ea" title="for cube roots" sort-key="cube" parent="sicp-index-d2bcc299a7054a32"}
:::

::: tp-index {ref="sicp-index-cd70ed056a0f72aa" title="recursive procedure definition" sort-key="recursive procedure definition" parent="sicp-index-42fcc3fc45423ff4"}
:::

::: tp-index {ref="sicp-index-42fcc3fc45423ff4" title="recursive procedure" sort-key="recursive procedure"}
:::

::: tp-index {ref="sicp-index-4688dd489b942891" title="decomposition of program into parts" sort-key="decomposition of program into parts"}
:::

::: tp-index {ref="sicp-index-07753d8862961356" title="as black box" sort-key="black" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-abd4407e5814243c" title="black box" sort-key="black box"}
:::

::: tp-index {ref="sicp-index-747032b2135f0f35" title="procedural abstraction" sort-key="procedural abstraction"}
:::

::: tp-index {ref="sicp-index-7870868dd695c311" title="procedural" sort-key="procedural" parent="sicp-index-eb8122c38b11ff0d"}
:::

::: tp-index {ref="sicp-index-eb8122c38b11ff0d" title="abstraction" sort-key="abstraction" see-also='[{"ref":"sicp-index-4a40eeae7f71e681","label":"data abstraction"},{"ref":"sicp-index-fd19fdd469d78def","label":"higher-order functions"},{"ref":"sicp-index-b94aef7f49d4b31b","label":"means of abstraction"}]'}
:::

::: tp-index {ref="sicp-index-1243699589949094" title="local name" sort-key="local name"}
:::

::: tp-index {ref="sicp-index-0eef19b359051f2d" title="names of" sort-key="names of" parent="sicp-index-55ac146439c1edce"}
:::

::: tp-index {ref="sicp-index-55ac146439c1edce" title="parameters" sort-key="parameters"}
:::

::: tp-index {ref="sicp-index-cbe7613f5d248fc9" title="of a parameter" sort-key="parameter" parent="sicp-index-1c429aa3f7749956"}
:::

::: tp-index {ref="sicp-index-90da33fd8a1bfbd3" title="bound variable" sort-key="bound variable"}
:::

::: tp-index {ref="sicp-index-31e0a293e1c55738" title="bound" sort-key="bound" parent="sicp-index-9efa72aafde12ec2"}
:::

::: tp-index {ref="sicp-index-683a2cf92be344a7" title="bind" sort-key="bind"}
:::

::: tp-index {ref="sicp-index-41013a9d5a9ec56f" title="free variable" sort-key="free variable"}
:::

::: tp-index {ref="sicp-index-b90612d43f91877d" title="free" sort-key="free" parent="sicp-index-9efa72aafde12ec2"}
:::

::: tp-index {ref="sicp-index-31740f0adac86a5f" title="scope of a variable" sort-key="scope of a variable"}
:::

::: tp-index {ref="sicp-index-c4655ddc1d6b0bd7" title="scope of" sort-key="scope of" parent="sicp-index-9efa72aafde12ec2"}
:::

::: tp-index {ref="sicp-index-b8ed081690f3b306" title="scope of" sort-key="scope of" parent="sicp-index-e7b6b257d12358e9"}
:::

::: tp-index {ref="sicp-index-4254e5cc3985dd79" title="scope of formal parameters" sort-key="scope of formal parameters" parent="sicp-index-fa298470d7055223"}
:::

::: tp-index {ref="sicp-index-bb8b884b0eb63796" title="procedure's formal parameters" sort-key="procedure's formal parameters" parent="sicp-index-31740f0adac86a5f"}
:::

::: tp-index {ref="sicp-index-19fc61136e0d14d3" title="capturing a free variable" sort-key="capturing a free variable"}
:::

::: tp-index {ref="sicp-index-fe4ac19aee8ce312" title="capturing a free variable" sort-key="capturing a free variable" parent="sicp-index-2932bf4a5d9a5047"}
:::

::: tp-index {ref="sicp-index-2932bf4a5d9a5047" title="bug" sort-key="bug"}
:::

::: tp-index {ref="sicp-index-aef461f9c52f6c69" title="capturing" sort-key="capturing" parent="sicp-index-41013a9d5a9ec56f"}
:::

::: tp-index {ref="sicp-index-3ff8a7acf61a77f3" title="block structure" sort-key="block structure"}
:::

::: tp-index {ref="sicp-index-5127cc331aba67f7" title="internal definition" sort-key="internal definition"}
:::

::: tp-index {ref="sicp-index-7330f5966479861f" title="free variable in" sort-key="free variable in" parent="sicp-index-5127cc331aba67f7"}
:::

::: tp-index {ref="sicp-index-6ad23135c16ea975" title="in internal definition" sort-key="internal" parent="sicp-index-41013a9d5a9ec56f"}
:::

::: tp-index {ref="sicp-index-0c32dde05b5b9540" title="lexical scoping" sort-key="lexical scoping" see-also='[{"ref":"sicp-index-fa17e8987e51210c","label":"scope of a name"}]'}
:::

::: tp-index {ref="sicp-index-efdb8ca5ebc91801" title="lexical scoping and" sort-key="lexical scoping and" parent="sicp-index-79e277f7ff25d2fd"}
:::

::: tp-index {ref="sicp-index-fd4a47e3fcdc8741" title="block structured" sort-key="block structured" parent="sicp-index-1f2c1dcceee15f58"}
:::

::: tp-index {ref="sicp-index-b2d61c57d6a0a2b6" title="position of" sort-key="position of" parent="sicp-index-5127cc331aba67f7"}
:::

::: tp-index {ref="sicp-index-ae18bda42ffe6e9b" title="block structure" sort-key="block structure" parent="sicp-index-37af96d094a4129e"}
:::

::: tp-index {ref="sicp-index-37af96d094a4129e" title="Algol" sort-key="Algol"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="STO77" label="Stoy 1977" id="bib-sto77"}
Stoy, Joseph E. 1977. *Denotational Semantics.* Cambridge, MA: MIT Press.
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
