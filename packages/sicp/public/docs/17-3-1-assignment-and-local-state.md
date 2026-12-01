---
exerciseNumbering:
  enabled: true
  start: 1
  prefix: "3."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [3, 1]
math: latexmath
---

## Assignment and Local State:tp-ref:{href="!sicp-index-72e5d30a6fb1ed4d" silent id="index-occ-1530" data-index-range="start"}:tp-ref:{href="!sicp-index-dbceb5731e483162" silent id="index-occ-1531" data-index-range="start"} {#3.1-assignment-and-local-state}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 222](original/sicp.pdf#page=222)

We ordinarily view the world as populated by independent objects, each of which has a state that changes over time. An object is said to "have state" if its behavior is influenced by its history. A bank account, for example, has state in that the answer to the question "Can I withdraw \$100?" depends upon the history of deposit and withdrawal transactions. We can characterize an object's state by one or more:tp-ref:{href="!sicp-index-c29ac346023fbf2c" silent id="index-occ-1532"} *state variables*, which among them maintain enough information about history to determine the object's current behavior. In a simple banking system, we could characterize the state of an account by a current balance rather than by remembering the entire history of account transactions.

In a system composed of many objects, the objects are rarely completely independent. Each may influence the states of others through interactions, which serve to couple the state variables of one object to those of other objects. Indeed, the view that a system is composed of separate objects is most useful when the state variables of the system can be grouped into closely coupled subsystems that are only loosely coupled to other subsystems.

This view of a system can be a powerful framework for organizing computational models of the system. For such a model to be modular, it should be decomposed into computational objects that model the actual objects in the system. Each computational object must have its own *local state variables* describing the actual object's state. Since the states of objects in the system being modeled change over time, the state variables of the corresponding computational objects must also change. If we choose to model the flow of time in the system by the elapsed time in the computer, then we must have a way to construct computational objects whose behaviors change as our programs run. In particular, if we wish to model state variables by ordinary symbolic names in the programming language, then the language must provide an:tp-ref:{href="!sicp-index-5a103dec18db3d28" silent id="index-occ-1533"} *assignment operator* to enable us to change the value associated with a name.

### Local State Variables:tp-ref:{href="!sicp-index-bf71b8782b939717" silent id="index-occ-1534" data-index-range="start"}:tp-ref:{href="!sicp-index-a656d6ef1f7f84e8" silent id="index-occ-1535" data-index-range="start"} {#3.1.1-local-state-variables}

To illustrate what we mean by having a computational object with:tp-ref:{href="!sicp-index-795040fc47efb626" silent id="index-occ-1536"} time-varying state, let us model the situation of withdrawing money from a:tp-ref:{href="!sicp-index-7933d1cd29dce6eb" silent id="index-occ-1537"} bank account. We will do this using a procedure`withdraw`, which takes as argument an `amount` to be withdrawn. If there is enough money in the account to accommodate the withdrawal, then `withdraw` should return the balance remaining after the withdrawal. Otherwise, `withdraw` should return the message *Insufficient funds.* For example, if we begin with \$100 in the account, we should obtain the following sequence of responses using `withdraw`:

::: tp-scheme {mode="simple" id="example-059" title="Example 59" filename="example-059.scm" src="examples/example-059.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
75
50
"Insufficient funds"
35
```

</details>

Observe that the expression `(withdraw 25)`, evaluated twice, yields different values. This is a new kind of behavior for a procedure. Until now, all our procedures could be viewed as specifications for computing mathematical functions. A call to a procedure computed the value of the function applied to the given arguments, and two calls to the same procedure with the same arguments always produced the same result.:tp-ref:{href="^3-1"}

To implement `withdraw`, we can use a variable `balance` to indicate the balance of money in the account and define `withdraw` as a procedure that accesses `balance`. The `withdraw`procedure checks to see if `balance` is at least as large as the requested `amount`. If so, `withdraw` decrements `balance` by `amount` and returns the new value of `balance`. Otherwise, `withdraw` returns the *Insufficient funds* message. Here are the definitions of `balance` and `withdraw`::tp-ref:{href="!sicp-index-1212d69c9a55cbf8" silent id="index-occ-1541"}

```scheme
(define balance 100)

(define (withdraw amount)
   (if (>= balance amount)
     (begin (set! balance (- balance amount))
            balance)
     "Insufficient funds"))
```

Decrementing `balance` is accomplished by the expression

```scheme
(set! balance (- balance amount))
```

This uses the `set!` special form, whose syntax is

(set! :latexmath:`\langle \textit{name} \rangle` :latexmath:`\langle \textit{new-value}\rangle`)

Here :latexmath:`\langle \textit{name} \rangle` is a symbol and :latexmath:`\langle \textit{new-value} \rangle` is any expression. `Set!` changes :latexmath:`\langle \textit{name} \rangle` so that its value is the result obtained by evaluating :latexmath:`\langle \textit{new-value}\rangle`. In the case at hand, we are changing `balance` so that its new value will be the result of subtracting `amount` from the previous value of `balance`.:tp-ref:{href="^3-2"}:tp-ref:{href="!sicp-index-0be1a1d6a5bed3dc" silent id="index-occ-1546"}

`Withdraw` also uses the `begin` special form to cause two expressions to be evaluated in the case where the `if` test is true: first decrementing `balance` and then returning the value of `balance`. In general, evaluating the expression

```scheme
(begin $\textit{exp}_{1}$ $\textit{exp}_{2}$ $\ldots$ $\textit{exp}_{k}$)
```

causes the expressions :latexmath:`\textit{exp}_{1}` through :latexmath:`\textit{exp}_{k}` to be evaluated in sequence and the value of the final expression :latexmath:`\textit{exp}_{k}` to be returned as the value of the entire `begin` form.:tp-ref:{href="^3-3"}

Although `withdraw` works as desired, the variable `balance` presents a problem. As specified above, `balance` is a name defined in the global environment and is freely accessible to be examined or modified by any procedure. It would be much better if we could somehow make `balance` internal to `withdraw`, so that `withdraw` would be the only procedure that could access `balance` directly and any other procedure could access `balance` only indirectly (through calls to `withdraw`). This would more accurately model the notion that `balance` is a local state variable used by `withdraw` to keep track of the state of the account.

We can make `balance` internal to `withdraw` by rewriting the definition as follows::tp-ref:{href="!sicp-index-3e2fc54f07f70657" silent id="index-occ-1549"}

```scheme
(define new-withdraw
  (let ((balance 100))
    (lambda (amount)
      (if (>= balance amount)
        (begin (set! balance (- balance amount))
               balance)
        "Insufficient funds"))))
```

What we have done here is use `let` to establish an environment with a local variable `balance`, bound to the initial value 100. Within this local environment, we use `lambda` to create a procedure that takes `amount` as an argument and behaves like our previous `withdraw` procedure. This procedure—returned as the result of evaluating the `let` expression—is `new-withdraw`, which behaves in precisely the same way as `withdraw` but whose variable `balance` is not accessible by any other procedure.:tp-ref:{href="^3-4"}

Combining `set!` with local variables is the general programming technique we will use for constructing computational objects with local state. Unfortunately, using this technique raises a serious problem: When we first introduced procedures, we also introduced the substitution model of evaluation (section 1.1.5) to provide an interpretation of what procedure application means. We said that applying a procedure should be interpreted as evaluating the body of the procedure with the formal parameters replaced by their values. The trouble is that, as soon as we introduce assignment into our language, substitution is no longer an adequate model of procedure application. (We will see why this is so in section 3.1.3.) As a consequence, we technically have at this point no way to understand why the `new-withdraw`procedure behaves as claimed above. In order to really understand a procedure such as `new-withdraw`, we will need to develop a new model of procedure application. In section 3.2 we will introduce such a model, together with an explanation of `set!` and local variables. First, however, we examine some variations on the theme established by `new-withdraw`.

The following procedure, `make-withdraw`, creates "withdrawal processors." The formal parameter `balance` in `make-withdraw` specifies the initial amount of money in the account.:tp-ref:{href="^3-5"}:tp-ref:{href="!sicp-index-7c9998b2829599b3" silent id="index-occ-1554"}

```scheme
(define (make-withdraw balance)
   (lambda (amount)
      (if (>= balance amount)
         (begin (set! balance (- balance amount))
                balance)
         "Insufficient funds")))
```

`Make-withdraw` can be used as follows to create two objects `W1` and `W2`:

```scheme
(define W1 (make-withdraw 100))
(define W2 (make-withdraw 100))
```

::: tp-scheme {mode="simple" id="example-060" title="Example 60" filename="example-060.scm" src="examples/example-060.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
50
30
"Insufficient funds"
10
```

</details>

Observe that `W1` and `W2` are completely independent objects, each with its own local state variable `balance`. Withdrawals from one do not affect the other.

We can also create objects that handle:tp-ref:{href="!sicp-index-812be456b260c39c" silent id="index-occ-1555"} deposits as well as withdrawals, and thus we can represent simple bank accounts. Here is a procedure that returns a "bank-account object" with a specified initial balance::tp-ref:{href="!sicp-index-4e38a1bfc9739da5" silent id="index-occ-1556"}

```scheme
(define (make-account balance)
   (define (withdraw amount)
      (if (>= balance amount)
         (begin (set! balance (- balance amount))
                balance)
            "Insufficient funds"))
   (define (deposit amount)
      (set! balance (+ balance amount))
      balance)
   (define (dispatch m)
      (cond ((eq? m 'withdraw) withdraw)
            ((eq? m 'deposit) deposit)
            (else (error "Unknown request - - MAKE-ACCOUNT"
                   m))))
   dispatch)
```

Each call to `make_account` sets up an environment with a local state variable `balance`. Within this environment, `make_account` defines procedures`deposit` and `withdraw` that access `balance` and an additional procedure`dispatch` that takes a "message" as input and returns one of the two local procedures. The `dispatch`procedure itself is returned as the value that represents the bank-account object. This is precisely the:tp-ref:{href="!sicp-index-ca168c6b61d93ab4" silent id="index-occ-1557"} *message-passing* style of programming that we saw in section 2.4.3, although here we are using it in conjunction with the ability to modify local variables.

`Make-account` can be used as follows:

```scheme
(define acc (make-account 100))
```

::: tp-scheme {mode="simple" id="example-061" title="Example 61" filename="example-061.scm" src="examples/example-061.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
50
"Insufficient funds"
90
30
```

</details>

Each call to `acc` returns the locally defined `deposit` or `withdraw`procedure, which is then applied to the specified `amount`. As was the case with `make-withdraw`, another call to `make-account`

```scheme
(define acc2 (make-account 100))
```

will produce a completely separate account object, which maintains its own local `balance`.

::: tp-scheme-interpreter-question {id="sicp-exercise-3-1" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-1.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-2" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-2.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-3" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-3.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-4" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-4.md"}
:::

:tp-ref:{href="!sicp-index-bf71b8782b939717" silent id="index-occ-1565" data-index-range="end"}:tp-ref:{href="!sicp-index-a656d6ef1f7f84e8" silent id="index-occ-1566" data-index-range="end"}

::::: tp-note {ref="3-1" number="1" id="note-3-1"}
Actually, this is not quite true. One exception was the:tp-ref:{href="!sicp-index-94c5a14792a92d0b" silent id="index-occ-1538"}:tp-ref:{href="!sicp-index-32fcd676efccfdcd" silent id="index-occ-1539"}  random-number generator in section 1.2.6. Another exception involved the:tp-ref:{href="!sicp-index-85fcd9491e7e7c73" silent id="index-occ-1540"}  operation/type tables we introduced in section 2.4.3, where the values of two calls to `get` with the same arguments depended on intervening calls to `put`. On the other hand, until we introduce assignment, we have no way to create such procedures ourselves.
:::::

::::: tp-note {ref="3-2" number="2" id="note-3-2"}
:tp-ref:{href="!sicp-index-efed406af1262a27" silent id="index-occ-1542"}The value of a `set!` expression is implementation-dependent. `Set!` should be used only for its effect, not for its value.:tp-ref:{href="!sicp-index-7c9cf84828695a1d" silent id="index-occ-1543"}:tp-ref:{href="!sicp-index-7684a4e7e8f5db58" silent id="index-occ-1544"}:tp-ref:{href="!sicp-index-22a4e8eede0c741b" silent id="index-occ-1545"}  The name `set!` reflects a naming convention used in Scheme: Operations that change the values of variables (or that change data structures, as we will see in section 3.3) are given names that end with an exclamation point. This is similar to the convention of designating predicates by names that end with a question mark.
:::::

::::: tp-note {ref="3-3" number="3" id="note-3-3"}
We have already used:tp-ref:{href="!sicp-index-c05cf6de6fc3879c" silent id="index-occ-1547"} `cond` and in `begin` implicitly in our programs, because in Scheme the body of a procedure can be a sequence of expressions. Also, the *consequent* part of each clause in a:tp-ref:{href="!sicp-index-2921479f4ed531be" silent id="index-occ-1548"} `cond` expression can be a sequence of expressions rather than a single expression.
:::::

::::: tp-note {ref="3-4" number="4" id="note-3-4"}
In programming-language jargon, the variable `balance` is said to be:tp-ref:{href="!sicp-index-343dac953af335e8" silent id="index-occ-1550"}:tp-ref:{href="!sicp-index-7c1779a21837fe9e" silent id="index-occ-1551"} *encapsulated* within the `new-withdraw` procedure. Encapsulation reflects the general system-design principle known as the:tp-ref:{href="!sicp-index-f5c9f4a552141445" silent id="index-occ-1552"}:tp-ref:{href="!sicp-index-032d74fc387feb61" silent id="index-occ-1553"} *hiding principle*: One can make a system more modular and robust by protecting parts of the system from each other; that is, by providing information access only to those parts of the system that have a "need to know."
:::::

::::: tp-note {ref="3-5" number="5" id="note-3-5"}
In contrast with `new-withdraw` above, we do not have to use `let` to make `balance` a local variable, since formal parameters are already local. This will be clearer after the discussion of the environment model of evaluation in section 3.2. (See also exercise 3.10.)
:::::

### The Benefits of Introducing Assignment:tp-ref:{href="!sicp-index-1703d695db7c7195" silent id="index-occ-1567" data-index-range="start"} {#3.1.2-the-benefits-of-introducing-assignment}

As we shall see, introducing assignment into our programming language leads us into a thicket of difficult conceptual issues. Nevertheless, viewing systems as:tp-ref:{href="!sicp-index-e1bd50a92f2cab76" silent id="index-occ-1568"} collections of objects with local state is a powerful technique for maintaining a:tp-ref:{href="!sicp-index-0cb307be582e318d" silent id="index-occ-1569"} modular design. As a simple example, consider the design of a procedure`rand` that, whenever it is called, returns an integer chosen at random.

It is not at all clear what is meant by "chosen at random." What we presumably want is for successive calls to:tp-ref:{href="!sicp-index-32fcd676efccfdcd" silent id="index-occ-1570"} `rand` to produce a sequence of numbers that has statistical properties of uniform distribution. We will not discuss methods for generating suitable sequences here. Rather, let us assume that we have a procedure`rand-update` that has the property that if we start with a given number :latexmath:`x_{1}` and form

:latexmath:`x_{2}` = (rand-update :latexmath:`x_{1}`) :latexmath:`x_{3}` = (rand-update :latexmath:`x_{2}`)

then the sequence of values :latexmath:`x_1, x_2, x_3, \ldots`, will have the desired statistical properties.:tp-ref:{href="^3-6"}

We can implement `rand` as a procedure with a local state variable `x` that is initialized to some fixed value `random-init`. Each call to `rand` computes `rand-update` of the current value of `x`, returns this as the random number, and also stores this as the new value of `x`.:tp-ref:{href="!sicp-index-e5b199742fdbfbe8" silent id="index-occ-1576"}

```scheme
(define rand
  (let ((x random-init))
    (lambda ()
      (set! x (rand-update x))
      x)))
```

Of course, we could generate the same sequence of random numbers without using assignment by simply calling `rand-update` directly. However, this would mean that any part of our program that used random numbers would have to explicitly remember the current value of `x` to be passed as an argument to `rand-update`. To realize what an annoyance this would be, consider using random numbers to implement a technique called:tp-ref:{href="!sicp-index-a044a5558be26297" silent id="index-occ-1577"}:tp-ref:{href="!sicp-index-161e1110b26fa1a1" silent id="index-occ-1578"} *Monte Carlo simulation*.

The Monte Carlo method consists of choosing sample experiments at random from a large set and then making deductions on the basis of the probabilities estimated from tabulating the results of those experiments. For example, we can approximate:tp-ref:{href="!sicp-index-3ac669086dbdc4c2" silent id="index-occ-1579"} :latexmath:`\pi` using the fact that :latexmath:`6/\pi^2` is the probability that two integers chosen at random will have no factors in common; that is, that their greatest common divisor will be 1.:tp-ref:{href="^3-7"} To obtain the approximation to :latexmath:`\pi`, we perform a large number of experiments. In each experiment we choose two integers at random and perform a test:tp-ref:{href="!sicp-index-22f4563283ad2964" silent id="index-occ-1582"} to see if their GCD is 1. The fraction of times that the test is passed gives us our estimate of :latexmath:`6/\pi^2`, and from this we obtain our approximation to :latexmath:`\pi`.

The heart of our program is a procedure`monte-carlo`, which takes as arguments the number of times to try an experiment, together with the experiment, represented as a no-argument procedure that will return either true or false each time it is run. `Monte-carlo` runs the experiment for the designated number of trials and returns a number telling the fraction of the trials in which the experiment was found to be true.:tp-ref:{href="!sicp-index-2e8e3b25399c5197" silent id="index-occ-1583"}:tp-ref:{href="!sicp-index-44f9f961176294ec" silent id="index-occ-1584"}:tp-ref:{href="!sicp-index-4d2ff5ec8e595029" silent id="index-occ-1585"}

```scheme
(define (estimate-pi trials)
  (sqrt (/ 6 (monte-carlo trials cesaro-test))))

(define (cesaro-test)
  (= (gcd (rand) (rand)) 1))

(define (monte-carlo trials experiment)
  (define (iter trials-remaining trials-passed)
    (cond ((= trials-remaining 0)
           (/ trials-passed trials))
          ((experiment)
           (iter (- trials-remaining 1) (+ trials-passed 1)))
          (else
           (iter (- trials-remaining 1) trials-passed))))
  (iter trials 0))
```

Now let us try the same computation using `rand-update` directly rather than `rand`, the way we would be forced to proceed if we did not use assignment to model local state::tp-ref:{href="!sicp-index-2e8e3b25399c5197" silent id="index-occ-1586"}

```scheme
(define (estimate-pi trials)
  (sqrt (/ 6 (random-gcd-test trials random-init))))

(define (random-gcd-test trials initial-x)
  (define (iter trials-remaining trials-passed x)
    (let ((x1 (rand-update x)))
      (let ((x2 (rand-update x1)))
        (cond ((= trials-remaining 0)   
               (/ trials-passed trials))
              ((= (gcd x1 x2) 1)
               (iter (- trials-remaining 1)
                     (+ trials-passed 1)
                     x2))
              (else
               (iter (- trials-remaining 1)
                     trials-passed
                     x2))))))
  (iter trials 0 initial-x))
```

While the program is still simple, it betrays some painful breaches of modularity. In our first version of the program, using `rand`, we can express the Monte Carlo method directly as a general `monte-carlo`procedure that takes as an argument an arbitrary `experiment`procedure. In our second version of the program, with no local state for the random-number generator, `random-gcd-test` must explicitly manipulate the random numbers `x1` and `x2` and recycle `x2` through the iterative loop as the new input to `rand-update`. This explicit handling of the random numbers intertwines the structure of accumulating test results with the fact that our particular experiment uses two random numbers, whereas other Monte Carlo experiments might use one random number or three. Even the top-level procedure`estimate-pi` has to be concerned with supplying an initial random number. The fact that the random-number generator's insides are leaking out into other parts of the program makes it difficult for us to isolate the Monte Carlo idea so that it can be applied to other tasks. In the first version of the program, assignment encapsulates the state of the random-number generator within the `rand`procedure, so that the details of random-number generation remain independent of the rest of the program.

The general phenomenon illustrated by the Monte Carlo example is this: From the point of view of one part of a complex process, the other parts appear to change with time. They have hidden time-varying local state. If we wish to write computer programs whose structure reflects this decomposition, we make computational objects (such as bank accounts and random-number generators) whose behavior changes with time. We model state with local state variables, and we model the changes of state with assignments to those variables.

It is tempting to conclude this discussion by saying that, by introducing assignment and the technique of hiding state in local variables, we are able to structure systems in a more modular fashion than if all state had to be manipulated explicitly, by passing additional parameters. Unfortunately, as we shall see, the story is not so simple.

::: tp-scheme-interpreter-question {id="sicp-exercise-3-5" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-5.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-6" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-6.md"}
:::

:tp-ref:{href="!sicp-index-1703d695db7c7195" silent id="index-occ-1597" data-index-range="end"}

::::: tp-note {ref="3-6" number="6" id="note-3-6"}
One common way to implement `rand-update` is to use the rule that :latexmath:`x` is updated to :latexmath:`ax+b` modulo :latexmath:`m`, where :latexmath:`a`, :latexmath:`b`, and :latexmath:`m` are appropriately chosen integers. Chapter 3 of:tp-ref:{href="!sicp-index-30be2dfec7d91c0a" silent id="index-occ-1571"} :tp-ref:{href="@KNU97B" label="Knuth 1997b"} includes an extensive discussion of techniques for generating sequences of random numbers and establishing their statistical properties. Notice that the `rand-update`procedure computes a mathematical function: Given the same input twice, it produces the same output. Therefore, the number sequence produced by `rand-update` certainly is not "random," if by "random" we insist that each number in the sequence is unrelated to the preceding number. The relation between "real randomness" and so-called:tp-ref:{href="!sicp-index-a56da4e3a2eecf2c" silent id="index-occ-1572"} *pseudo-random* sequences, which are produced by well-determined computations and yet have suitable statistical properties, is a complex question involving difficult issues in mathematics and philosophy.:tp-ref:{href="!sicp-index-8357a403911847d4" silent id="index-occ-1573"}  Kolmogorov,:tp-ref:{href="!sicp-index-8c5e3923dfaf5905" silent id="index-occ-1574"}  Solomonoff, and:tp-ref:{href="!sicp-index-300d905a149d922d" silent id="index-occ-1575"}  Chaitin have made great progress in clarifying these issues; a discussion can be found in :tp-ref:{href="@CHA75" label="Chaitin 1975"}.
:::::

::::: tp-note {ref="3-7" number="7" id="note-3-7"}
This theorem is due to G.:tp-ref:{href="!sicp-index-9dabaa6a5024fe03" silent id="index-occ-1580"}  Lejeune Dirichlet. See section 4.5.2 of:tp-ref:{href="!sicp-index-30be2dfec7d91c0a" silent id="index-occ-1581"} :tp-ref:{href="@KNU97B" label="Knuth 1997b"} for a discussion and a proof.
:::::

::::: tp-note {ref="3-8" number="8" id="note-3-8"}
MIT Scheme:tp-ref:{href="!sicp-index-da451d44233f9a41" silent id="index-occ-1591"}  provides such a procedure. If:tp-ref:{href="!sicp-index-d33dbdab38d43a17" silent id="index-occ-1592"}:tp-ref:{href="!sicp-index-a6225e676f0e2989" silent id="index-occ-1593"} `random` is given an exact integer (as in section 1.2.6) it returns an exact integer, but if it is given a decimal value (as in this exercise) it returns a decimal value.
:::::

### The Costs of Introducing Assignment:tp-ref:{href="!sicp-index-214749cbf5c61ab9" silent id="index-occ-1598" data-index-range="start"} {#3.1.3-the-costs-of-introducing-assignment}

As we have seen, the `set!` operation enables us to model objects that have local state. However, this advantage comes at a price. Our programming language can no longer be interpreted in terms of the substitution model of procedure application that we introduced in section 1.1.5. Moreover, no simple model with "nice" mathematical properties can be an adequate framework for dealing with objects and assignment in programming languages.

So long as we do not use assignments, two evaluations of the same procedure with the same arguments will produce the same result, so that procedures can be viewed as computing mathematical functions. Programming without any use of assignments, as we did throughout the first two chapters of this book, is accordingly known as:tp-ref:{href="!sicp-index-06a3939225039b27" silent id="index-occ-1599"} *functional programming*.:tp-ref:{href="!sicp-index-8e7f87d2b98093a8" silent id="index-occ-1600" data-index-range="start"}

To understand how assignment complicates matters, consider a simplified version of the `make_withdraw`procedure of section 3.1.1 that does not bother to check for an insufficient amount::tp-ref:{href="!sicp-index-8f4f61b3df30374a" silent id="index-occ-1601"}

```scheme
(define (make-simplified-withdraw balance)
  (lambda (amount)
    (set! balance (- balance amount))
    balance))
```

```scheme
(define W (make-simplified-withdraw 25))
```

::: tp-scheme {mode="simple" id="example-065" title="Example 65" filename="example-065.scm" src="examples/example-065.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
5
-5
```

</details>

Compare this procedure with the following `make_decrementer`procedure, which does not use `set!`::tp-ref:{href="!sicp-index-93a087516b12c4b0" silent id="index-occ-1602"}

```scheme
(define (make-decrementer balance)
            (lambda (amount)
            (- balance amount)))
```

`make-decrementer` returns a procedure that subtracts its input from a designated amount `balance`, but there is no accumulated effect over successive calls, as with `make_simplified_withdraw`:

```scheme
(define D (make-decrementer 25))
```

::: tp-scheme {mode="simple" id="example-066" title="Example 66" filename="example-066.scm" src="examples/example-066.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
5
15
```

</details>

We can use the substitution model to explain how `make_decrementer` works. For instance, let us analyze the evaluation of the expression

```scheme
((make-decrementer 25) 20)
```

We first simplify the operator of the combination by substituting :latexmath:`25` for `balance` in the body of `make-decrementer`. This reduces the expression to

```scheme
((lambda (amount) (- 25 amount)) 20)
```

Now we apply the operator by substituting 20 for `amount` in the body of the `lambda` expression:

```scheme
(- 25 20)
```

The final answer is 5.

Observe, however, what happens if we attempt a similar substitution analysis with `make_simplified_withdraw`:

```scheme
((make-simplified-withdraw 25) 20)
```

We first simplify the operator by substituting 25 for `balance` in the body of`make_simplified_withdraw`. This reduces the expression to:tp-ref:{href="^3-9"}

```scheme
((lambda (amount) (set! balance (- 25 amount)) 25) 20)
```

Now we apply the operator by substituting 20 for `amount` in the body of the `lambda` expression:

```scheme
(set! balance (- 25 20)) 25
```

If we adhered to the substitution model, we would have to say that the meaning of the procedure application is to first set `balance` to 5 and then return 25 as the value of the expression. This gets the wrong answer. In order to get the correct answer, we would have to somehow distinguish the first occurrence of `balance` (before the effect of the `set!`) from the second occurrence of `balance` (after the effect of the `set!`), and the substitution model cannot do this.

The trouble here is that substitution is based ultimately on the notion that the symbols in our language are essentially names for values. But as soon as we introduce `set!` and the idea that the value of a variable can change, a variable can no longer be simply a name. Now a variable somehow refers to a place where a value can be stored, and the value stored at this place can change.:tp-ref:{href="!sicp-index-8e7f87d2b98093a8" silent id="index-occ-1603" data-index-range="end"} In section 3.2 we will see how environments play this role of "place" in our computational model.

#### Sameness and change:tp-ref:{href="!sicp-index-203ba50868afd22f" silent id="index-occ-1604" data-index-range="start"}:tp-ref:{href="!sicp-index-61032292357ceced" silent id="index-occ-1605" data-index-range="start"} {.unnumbered}

The issue surfacing here is more profound than the mere breakdown of a particular model of computation. As soon as we introduce change into our computational models, many notions that were previously straightforward become problematical. Consider the concept of two things being "the same."

Suppose we call `make-decrementer` twice with the same argument to create two procedures:

```scheme
(define D1 (make-decrementer 25))

(define D2 (make-decrementer 25))
```

Are `D1` and `D2` the same? An acceptable answer is yes, because `D1` and `D2` have the same computational behavior—each is a procedure that subtracts its input from 25. In fact, `D1` could be substituted for `D2` in any computation without changing the result.

Contrast this with making two calls to `make-simplified-withdraw`:

```scheme
(define W1 (make-simplified-withdraw 25))

(define W2 (make-simplified-withdraw 25))
```

Are `W1` and `W2` the same? Surely not, because calls to `W1` and `W2` have distinct effects, as shown by the following sequence of interactions:

::: tp-scheme {mode="simple" id="example-067" title="Example 67" filename="example-067.scm" src="examples/example-067.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
5
-15
5
```

</details>

Even though `W1` and `W2` are "equal" in the sense that they are both created by evaluating the same expression, `(make-simplified-withdraw 25)`, it is not true that `W1` could be substituted for `W2` in any expression without changing the result of evaluating the expression.

A language that supports the concept that "equals can be substituted for equals" in an expression without changing the value of the expression is said to be:tp-ref:{href="!sicp-index-5092510f53f3d420" silent id="index-occ-1606"}:tp-ref:{href="!sicp-index-f688fce62dd014e3" silent id="index-occ-1607"}:tp-ref:{href="!sicp-index-27d04f51776315a0" silent id="index-occ-1608"} *referentially transparent*. Referential transparency is violated when we include `set!` in our computer language. This makes it tricky to determine when we can simplify expressions by substituting equivalent expressions. Consequently, reasoning about programs that use assignment becomes drastically more difficult.

Once we forgo referential transparency, the notion of what it means for computational objects to be "the same" becomes difficult to capture in a formal way. Indeed, the meaning of "same" in the real world that our programs model is hardly clear in itself. In general, we can determine that two apparently identical objects are indeed "the same one" only by modifying one object and then observing whether the other object has changed in the same way. But how can we tell if an object has "changed" other than by observing the "same" object twice and seeing whether some property of the object differs from one observation to the next? Thus, we cannot determine "change" without some a priori notion of "sameness," and we cannot determine sameness without observing the effects of change.

As an example of how this issue arises in programming, consider the situation where Peter and Paul have a:tp-ref:{href="!sicp-index-464ad201324e0487" silent id="index-occ-1609"} bank account with \$100 in it. There is a substantial difference between modeling this as

```scheme
(define peter-acc (make-account 100))
(define paul-acc (make-account 100))
```

and modeling it as

```scheme
(define peter-acc (make-account 100))
(define paul-acc peter-acc)
```

In the first situation, the two bank accounts are distinct. Transactions made by Peter will not affect Paul's account, and vice versa. In the second situation, however, we have defined `paul-acc` to be *the same thing* as `peter-acc`. In effect, Peter and Paul now have a joint bank account, and if Peter makes a withdrawal from `peter-acc` Paul will observe less money in `paul-acc`. These two similar but distinct situations can cause confusion in building computational models. With the shared account, in particular, it can be especially confusing that there is one object (the bank account) that has two different names (`peter-acc` and `paul-acc`); if we are searching for all the places in our program where `paul-acc` can be changed, we must remember to look also at things that change `peter-acc`.:tp-ref:{href="^3-10"}

With reference to the above remarks on "sameness" and "change," observe that if Peter and Paul could only examine their bank balances, and could not perform operations that changed the balance, then the issue of whether the two accounts are distinct would be moot. In general, so long as we never modify data objects, we can regard a compound data object to be precisely the totality of its pieces. For example, a rational number is determined by giving its numerator and its denominator. But this view is no longer valid in the presence of change, where a compound data object has an "identity" that is something different from the pieces of which it is composed. A bank account is still "the same" bank account even if we change the balance by making a withdrawal; conversely, we could have two different bank accounts with the same state information. This complication is a consequence, not of our programming language, but of our perception of a bank account as an object. We do not, for example, ordinarily regard a rational number as a changeable object with identity, such that we could change the numerator and still have "the same" rational number.:tp-ref:{href="!sicp-index-203ba50868afd22f" silent id="index-occ-1618" data-index-range="end"}:tp-ref:{href="!sicp-index-61032292357ceced" silent id="index-occ-1619" data-index-range="end"}

#### Pitfalls of imperative programming {.unnumbered}

In contrast to functional programming, programming that makes extensive use of assignment is known as:tp-ref:{href="!sicp-index-07eda3915197e4f2" silent id="index-occ-1620"}:tp-ref:{href="!sicp-index-4fb7bec0e84c0b76" silent id="index-occ-1621"} *imperative programming*. In addition to raising complications about computational models, programs written in imperative style are susceptible to bugs that cannot occur in functional programs. For example, recall the iterative factorial program from section 1.2.1:

```scheme
(define (factorial n)
  (define (iter product counter)
    (if (> counter n)
        product
        (iter (* counter product)
              (+ counter 1))))
  (iter 1 1))
```

Instead of passing arguments in the internal iterative loop, we could adopt a more imperative style by using explicit assignment to update the values of the variables `product` and `counter`::tp-ref:{href="!sicp-index-dc44ee3ee5ccbaf7" silent id="index-occ-1622"}

```scheme
(define (factorial n)
  (let ((product 1)
        (counter 1))
    (define (iter)
      (if (> counter n)
          product
          (begin (set! product (* counter product))
                 (set! counter (+ counter 1))
                 (iter))))
    (iter)))
```

This does not change the results produced by the program, but it does introduce a subtle trap. How do we decide the order of the assignments? As it happens, the program is correct as written. But writing the assignments in the opposite order

```scheme
(set! counter (+ counter 1))
(set! product (* counter product))
```

would have produced a different,:tp-ref:{href="!sicp-index-649b640d01141653" silent id="index-occ-1623"}:tp-ref:{href="!sicp-index-072bfc1c06b0a0c9" silent id="index-occ-1624"} incorrect result. In general, programming with assignment forces us to carefully consider the relative orders of the assignments to make sure that each statement is using the correct version of the variables that have been changed. This issue simply does not arise in functional programs.:tp-ref:{href="^3-11"}

The complexity of imperative programs becomes even worse if we consider applications in which several processes execute concurrently. We will return to this in section 3.4. First, however, we will address the issue of providing a computational model for expressions that involve assignment, and explore the uses of objects with local state in designing simulations.

::: tp-scheme-interpreter-question {id="sicp-exercise-3-7" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-7.md"}
:::



::: tp-scheme-interpreter-question {id="sicp-exercise-3-8" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-8.md"}
:::

:tp-ref:{href="!sicp-index-72e5d30a6fb1ed4d" silent id="index-occ-1630" data-index-range="end"}:tp-ref:{href="!sicp-index-dbceb5731e483162" silent id="index-occ-1631" data-index-range="end"}:tp-ref:{href="!sicp-index-214749cbf5c61ab9" silent id="index-occ-1632" data-index-range="end"}

::::: tp-note {ref="3-9" number="9" id="note-3-9"}
We don't substitute for the occurrence of `balance` in the `set!` expression because the *name* in a `set!` is not evaluated. If we did substitute for it, we would get `(set! 25 (- 25 amount))`, which makes no sense.
:::::

::::: tp-note {ref="3-10" number="10" id="note-3-10"}
The phenomenon of a single computational object being accessed by more than one name is known as:tp-ref:{href="!sicp-index-5870a7e74e609c16" silent id="index-occ-1610"} *aliasing*. The joint bank account situation illustrates a very simple example of an alias. In section 3.3 we will see much more complex examples, such as "distinct" compound data structures that share parts. Bugs can occur in our programs if we forget that a change to an object may also, as a:tp-ref:{href="!sicp-index-b355880638742ec4" silent id="index-occ-1611"}:tp-ref:{href="!sicp-index-3529567a27ba0801" silent id="index-occ-1612"}:tp-ref:{href="!sicp-index-072bfc1c06b0a0c9" silent id="index-occ-1613"} "side effect," change a "different" object because the two "different" objects are actually a single object appearing under different aliases. These so-called *side-effect bugs* are so difficult to locate and to analyze that some people have proposed that programming languages be designed in such a way as to not allow side effects or aliasing:tp-ref:{href="!sicp-index-1887d909b6e38875" silent id="index-occ-1614"}:tp-ref:{href="!sicp-index-83fdb8b0cf270cf9" silent id="index-occ-1615"}:tp-ref:{href="!sicp-index-bd2f23e69ff2d0ec" silent id="index-occ-1616"}:tp-ref:{href="!sicp-index-e721dc4186434eda" silent id="index-occ-1617"}  (:tp-ref:{href="@LAM81" label="Lampson et al. 1981"}; :tp-ref:{href="@MOR80" label="Morris, Schmidt, and Wadler 1980"}).
:::::

::::: tp-note {ref="3-11" number="11" id="note-3-11"}
In view of this, it is ironic that introductory programming is most often taught in a highly imperative style. This may be a vestige of a belief, common throughout the 1960s and 1970s, that programs that call procedures must inherently be less efficient than programs that perform assignments. (:tp-ref:{href="@STE77" label="Steele (1977)"}:tp-ref:{href="!sicp-index-351ac48a9bf3b1fa" silent id="index-occ-1625"} debunks this argument.) Alternatively it may reflect a view that step-by-step assignment is easier for beginners to visualize than procedure call. Whatever the reason, it often saddles beginning programmers with "should I set this variable before or after that one" concerns that can complicate programming and obscure the important ideas.
:::::



::: tp-index {ref="sicp-index-72e5d30a6fb1ed4d" title="assignment" sort-key="assignment"}
:::

::: tp-index {ref="sicp-index-dbceb5731e483162" title="local state" sort-key="local state"}
:::

::: tp-index {ref="sicp-index-c29ac346023fbf2c" title="state variable" sort-key="state variable"}
:::

::: tp-index {ref="sicp-index-5a103dec18db3d28" title="assignment operator" sort-key="assignment operator"}
:::

::: tp-index {ref="sicp-index-bf71b8782b939717" title="local state variable" sort-key="local state variable"}
:::

::: tp-index {ref="sicp-index-a656d6ef1f7f84e8" title="local" sort-key="local" parent="sicp-index-c29ac346023fbf2c"}
:::

::: tp-index {ref="sicp-index-795040fc47efb626" title="with time-varying state" sort-key="with time varying state" parent="sicp-index-051d6fc61895332d"}
:::

::: tp-index {ref="sicp-index-051d6fc61895332d" title="object(s)" sort-key="object(s)"}
:::

::: tp-index {ref="sicp-index-7933d1cd29dce6eb" title="bank account" sort-key="bank account"}
:::

::: tp-index {ref="sicp-index-94c5a14792a92d0b" title="assignment needed for" sort-key="assignment needed for" parent="sicp-index-ab32bfa3fb29b1a2"}
:::

::: tp-index {ref="sicp-index-ab32bfa3fb29b1a2" title="math_random (primitive function)" sort-key="math random"}
:::

::: tp-index {ref="sicp-index-32fcd676efccfdcd" title="random-number generator" sort-key="random number generator"}
:::

::: tp-index {ref="sicp-index-85fcd9491e7e7c73" title="assignment needed for" sort-key="assignment needed for" parent="sicp-index-5d49f82bb87275cc"}
:::

::: tp-index {ref="sicp-index-5d49f82bb87275cc" title="operation-and-type table" sort-key="operation and type table"}
:::

::: tp-index {ref="sicp-index-1212d69c9a55cbf8" title="withdraw" sort-key="withdraw"}
:::

::: tp-index {ref="sicp-index-efed406af1262a27" title="set!" sort-key="set" parent="sicp-index-ec92b21b63f87caf"}
:::

::: tp-index {ref="sicp-index-ec92b21b63f87caf" title="unspecified values" sort-key="unspecified values"}
:::

::: tp-index {ref="sicp-index-7c9cf84828695a1d" title="! for assignment and mutation" sort-key="!" parent="sicp-index-dfc5d079232ff4ee"}
:::

::: tp-index {ref="sicp-index-dfc5d079232ff4ee" title="naming conventions" sort-key="naming conventions"}
:::

::: tp-index {ref="sicp-index-7684a4e7e8f5db58" title="exclamation point in names" sort-key="exclamation point in names"}
:::

::: tp-index {ref="sicp-index-22a4e8eede0c741b" title="in names" sort-key="in names" parent="sicp-index-82d5f7e9bdec0175"}
:::

::: tp-index {ref="sicp-index-82d5f7e9bdec0175" title="!" sort-key="!"}
:::

::: tp-index {ref="sicp-index-0be1a1d6a5bed3dc" title="begin" sort-key="begin" parent="sicp-index-47051f00fd7aa158"}
:::

::: tp-index {ref="sicp-index-47051f00fd7aa158" title="special forms (those marked ns are not in the IEEE Scheme standard)" sort-key="special forms (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-c05cf6de6fc3879c" title="implicit in consequent of conditional" sort-key="implicit in consequent of conditional" parent="sicp-index-e451afc197d505ce"}
:::

::: tp-index {ref="sicp-index-e451afc197d505ce" title="begin" sort-key="begin"}
:::

::: tp-index {ref="sicp-index-2921479f4ed531be" title="implicit begin in consequent" sort-key="implicit begin" parent="sicp-index-dacf877f24ae8282"}
:::

::: tp-index {ref="sicp-index-dacf877f24ae8282" title="cond" sort-key="cond"}
:::

::: tp-index {ref="sicp-index-3e2fc54f07f70657" title="new_withdraw" sort-key="new withdraw"}
:::

::: tp-index {ref="sicp-index-343dac953af335e8" title="encapsulated name" sort-key="encapsulated name"}
:::

::: tp-index {ref="sicp-index-7c1779a21837fe9e" title="encapsulated" sort-key="encapsulated" parent="sicp-index-1c429aa3f7749956"}
:::

::: tp-index {ref="sicp-index-1c429aa3f7749956" title="name" sort-key="name" see='[{"ref":"constant","label":"constant"},{"ref":"sicp-index-1243699589949094","label":"local name"},{"ref":"sicp-index-9efa72aafde12ec2","label":"variable"}]'}
:::

::: tp-index {ref="sicp-index-f5c9f4a552141445" title="hiding principle" sort-key="hiding principle"}
:::

::: tp-index {ref="sicp-index-032d74fc387feb61" title="hiding principle" sort-key="hiding principle" parent="sicp-index-5ac6f57eb5fb50e5"}
:::

::: tp-index {ref="sicp-index-5ac6f57eb5fb50e5" title="modularity" sort-key="modularity"}
:::

::: tp-index {ref="sicp-index-7c9998b2829599b3" title="make_withdraw" sort-key="make withdraw"}
:::

::: tp-index {ref="sicp-index-812be456b260c39c" title="deposit message for bank account" sort-key="deposit"}
:::

::: tp-index {ref="sicp-index-4e38a1bfc9739da5" title="make_account" sort-key="make account"}
:::

::: tp-index {ref="sicp-index-ca168c6b61d93ab4" title="in bank account" sort-key="in bank account" parent="sicp-index-0aed9dfbedaafd81"}
:::

::: tp-index {ref="sicp-index-0aed9dfbedaafd81" title="message passing" sort-key="message passing"}
:::

::: tp-index {ref="sicp-index-f8b2ff94e3ba7eda" title="accumulator" sort-key="accumulator"}
:::

::: tp-index {ref="sicp-index-d1fc32180d0af0d5" title="make_accumulator" sort-key="make accumulator"}
:::

::: tp-index {ref="sicp-index-741fc4d7b70b2ca4" title="make_monitored" sort-key="make monitored"}
:::

::: tp-index {ref="sicp-index-df2c4585683c8c2f" title="monitored procedure" sort-key="monitored procedure"}
:::

::: tp-index {ref="sicp-index-1614e33c75f8dae1" title="monitored" sort-key="monitored" parent="sicp-index-42cfa850acddcc82"}
:::

::: tp-index {ref="sicp-index-42cfa850acddcc82" title="function (Scheme)" sort-key="function (Scheme)"}
:::

::: tp-index {ref="sicp-index-cef5af7d288bd98a" title="password-protected" sort-key="password protected" parent="sicp-index-7933d1cd29dce6eb"}
:::

::: tp-index {ref="sicp-index-9da0aaec88470d25" title="password-protected bank account" sort-key="password protected bank account"}
:::

::: tp-index {ref="sicp-index-1703d695db7c7195" title="benefits of" sort-key="benefits of" parent="sicp-index-72e5d30a6fb1ed4d"}
:::

::: tp-index {ref="sicp-index-e1bd50a92f2cab76" title="benefits of modeling with" sort-key="benefits of modeling with" parent="sicp-index-051d6fc61895332d"}
:::

::: tp-index {ref="sicp-index-0cb307be582e318d" title="through modeling with objects" sort-key="through modeling with objects" parent="sicp-index-5ac6f57eb5fb50e5"}
:::

::: tp-index {ref="sicp-index-30be2dfec7d91c0a" title="Knuth, Donald E." sort-key="Knuth, Donald E."}
:::

::: tp-index {ref="sicp-index-a56da4e3a2eecf2c" title="pseudo-random sequence" sort-key="pseudo random sequence"}
:::

::: tp-index {ref="sicp-index-8357a403911847d4" title="Kolmogorov, A. N." sort-key="Kolmogorov, A. N."}
:::

::: tp-index {ref="sicp-index-8c5e3923dfaf5905" title="Solomonoff, Ray" sort-key="Solomonoff, Ray"}
:::

::: tp-index {ref="sicp-index-300d905a149d922d" title="Chaitin, Gregory" sort-key="Chaitin, Gregory"}
:::

::: tp-index {ref="sicp-index-e5b199742fdbfbe8" title="rand" sort-key="rand"}
:::

::: tp-index {ref="sicp-index-a044a5558be26297" title="Monte Carlo simulation" sort-key="Monte Carlo simulation"}
:::

::: tp-index {ref="sicp-index-161e1110b26fa1a1" title="in Monte Carlo simulation" sort-key="in Monte Carlo simulation" parent="sicp-index-32fcd676efccfdcd"}
:::

::: tp-index {ref="sicp-index-3ac669086dbdc4c2" title="Dirichlet estimate for" sort-key="Dirichlet estimate for" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-3b6a7d63f871e788" title="π (pi)" sort-key="pi"}
:::

::: tp-index {ref="sicp-index-9dabaa6a5024fe03" title="Dirichlet, Peter Gustav Lejeune" sort-key="Dirichlet, Peter Gustav Lejeune"}
:::

::: tp-index {ref="sicp-index-22f4563283ad2964" title="used to estimate π" sort-key="used-estimate" parent="sicp-index-0c09be80a4ecfa09"}
:::

::: tp-index {ref="sicp-index-0c09be80a4ecfa09" title="greatest common divisor" sort-key="greatest common divisor" see-also='[{"ref":"sicp-index-0c39746ee9cf8a3c","label":"gcd"}]'}
:::

::: tp-index {ref="sicp-index-2e8e3b25399c5197" title="estimate_pi" sort-key="estimate pi"}
:::

::: tp-index {ref="sicp-index-44f9f961176294ec" title="dirichlet_test" sort-key="dirichlet test"}
:::

::: tp-index {ref="sicp-index-4d2ff5ec8e595029" title="monte_carlo" sort-key="monte carlo"}
:::

::: tp-index {ref="sicp-index-9f63866501a0bfa7" title="Monte Carlo integration" sort-key="Monte Carlo integration"}
:::

::: tp-index {ref="sicp-index-b7b22b26abe8970c" title="approximation with Monte Carlo integration" sort-key="approximation with Monte Carlo integration" parent="sicp-index-3b6a7d63f871e788"}
:::

::: tp-index {ref="sicp-index-f68601798aba066a" title="estimated with Monte Carlo simulation" sort-key="estimated with Monte Carlo simulation" parent="sicp-index-24ab931a4ec13a7d"}
:::

::: tp-index {ref="sicp-index-24ab931a4ec13a7d" title="definite integral" sort-key="definite integral"}
:::

::: tp-index {ref="sicp-index-7909c7519c9fbfb5" title="estimate_integral" sort-key="estimate integral"}
:::

::: tp-index {ref="sicp-index-da451d44233f9a41" title="random" sort-key="random" parent="sicp-index-22307e4abf1b8ad1"}
:::

::: tp-index {ref="sicp-index-22307e4abf1b8ad1" title="MIT Scheme" sort-key="MIT Scheme"}
:::

::: tp-index {ref="sicp-index-d33dbdab38d43a17" title="random (primitive function) MIT Scheme" sort-key="random"}
:::

::: tp-index {ref="sicp-index-a6225e676f0e2989" title="random" sort-key="random" parent="sicp-index-e889631f03229221"}
:::

::: tp-index {ref="sicp-index-e889631f03229221" title="primitive procedures (those marked ns are not in the IEEE Scheme standard)" sort-key="primitive procedures (those marked ns are not in the IEEE Scheme standard)"}
:::

::: tp-index {ref="sicp-index-92d5979ae4f2ac5c" title="random_in_range" sort-key="random in range"}
:::

::: tp-index {ref="sicp-index-27c12c1b50c78bea" title="with reset" sort-key="with reset" parent="sicp-index-32fcd676efccfdcd"}
:::

::: tp-index {ref="sicp-index-23e188a42ab89188" title="with reset" sort-key="with reset" parent="sicp-index-e5b199742fdbfbe8"}
:::

::: tp-index {ref="sicp-index-214749cbf5c61ab9" title="costs of" sort-key="costs of" parent="sicp-index-72e5d30a6fb1ed4d"}
:::

::: tp-index {ref="sicp-index-06a3939225039b27" title="functional programming" sort-key="functional programming"}
:::

::: tp-index {ref="sicp-index-8e7f87d2b98093a8" title="inadequacy of" sort-key="inadequacy of" parent="sicp-index-8b66aea20c5ea177"}
:::

::: tp-index {ref="sicp-index-8b66aea20c5ea177" title="substitution model of procedure application" sort-key="substitution model of procedure application"}
:::

::: tp-index {ref="sicp-index-8f4f61b3df30374a" title="make_simplified_withdraw" sort-key="make simplified withdraw"}
:::

::: tp-index {ref="sicp-index-93a087516b12c4b0" title="make_decrementer" sort-key="make decrementer"}
:::

::: tp-index {ref="sicp-index-203ba50868afd22f" title="meaning of" sort-key="meaning of" parent="sicp-index-d085a7cbea50b1d2"}
:::

::: tp-index {ref="sicp-index-d085a7cbea50b1d2" title="sameness and change" sort-key="sameness and change"}
:::

::: tp-index {ref="sicp-index-61032292357ceced" title="meaning of" sort-key="meaning of" parent="sicp-index-ce7aa46235d8267b"}
:::

::: tp-index {ref="sicp-index-ce7aa46235d8267b" title="change and sameness" sort-key="change and sameness"}
:::

::: tp-index {ref="sicp-index-5092510f53f3d420" title="referential transparency" sort-key="referential transparency"}
:::

::: tp-index {ref="sicp-index-f688fce62dd014e3" title="transparency, referential" sort-key="transparency, referential"}
:::

::: tp-index {ref="sicp-index-27d04f51776315a0" title="referential transparency and" sort-key="referential transparency and" parent="sicp-index-e924864a25fceb13"}
:::

::: tp-index {ref="sicp-index-e924864a25fceb13" title="equality" sort-key="equality"}
:::

::: tp-index {ref="sicp-index-464ad201324e0487" title="joint" sort-key="joint" parent="sicp-index-7933d1cd29dce6eb"}
:::

::: tp-index {ref="sicp-index-5870a7e74e609c16" title="aliasing" sort-key="aliasing"}
:::

::: tp-index {ref="sicp-index-b355880638742ec4" title="side-effect bug" sort-key="side effect bug"}
:::

::: tp-index {ref="sicp-index-3529567a27ba0801" title="side effect with aliasing" sort-key="side effect with aliasing" parent="sicp-index-2932bf4a5d9a5047"}
:::

::: tp-index {ref="sicp-index-2932bf4a5d9a5047" title="bug" sort-key="bug"}
:::

::: tp-index {ref="sicp-index-072bfc1c06b0a0c9" title="bugs associated with" sort-key="bugs associated with" parent="sicp-index-72e5d30a6fb1ed4d"}
:::

::: tp-index {ref="sicp-index-1887d909b6e38875" title="Lampson, Butler" sort-key="Lampson, Butler"}
:::

::: tp-index {ref="sicp-index-83fdb8b0cf270cf9" title="Morris, J. H." sort-key="Morris, J. H."}
:::

::: tp-index {ref="sicp-index-bd2f23e69ff2d0ec" title="Schmidt, Eric" sort-key="Schmidt, Eric"}
:::

::: tp-index {ref="sicp-index-e721dc4186434eda" title="Wadler, Philip" sort-key="Wadler, Philip"}
:::

::: tp-index {ref="sicp-index-07eda3915197e4f2" title="imperative programming" sort-key="imperative programming"}
:::

::: tp-index {ref="sicp-index-4fb7bec0e84c0b76" title="imperative" sort-key="imperative" parent="sicp-index-e3c35837fabfaa0d"}
:::

::: tp-index {ref="sicp-index-e3c35837fabfaa0d" title="programming" sort-key="programming"}
:::

::: tp-index {ref="sicp-index-dc44ee3ee5ccbaf7" title="with assignment" sort-key="with assignment" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-57b3d915dafe4c1d" title="factorial" sort-key="factorial" see-also='[{"ref":"sicp-index-57b3d915dafe4c1d","label":"factorial"}]'}
:::

::: tp-index {ref="sicp-index-649b640d01141653" title="order of assignments" sort-key="order of assignments" parent="sicp-index-2932bf4a5d9a5047"}
:::

::: tp-index {ref="sicp-index-351ac48a9bf3b1fa" title="Steele, Guy Lewis Jr." sort-key="Steele, Guy Lewis Jr."}
:::

::: tp-index {ref="sicp-index-208e3773a1392aa7" title="make_joint" sort-key="make joint"}
:::

::: tp-index {ref="sicp-index-7fd2a5db7ad853a6" title="in JavaScript" sort-key="JavaScript" parent="sicp-index-0259c3451d6b408c"}
:::

::: tp-index {ref="sicp-index-0259c3451d6b408c" title="order of evaluation" sort-key="order of evaluation"}
:::

::: tp-index {ref="sicp-index-8f16caacbb7295ec" title="assignment and" sort-key="assignment and" parent="sicp-index-0259c3451d6b408c"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="KNU97B" label="Knuth 1997b" id="bib-knu97b"}
Knuth, Donald E. 1997b. *Seminumerical Algorithms.* Volume 2 of *The Art of Computer Programming.* 3rd edition. Reading, MA: Addison-Wesley.
:::

::: tp-biblio {ref="CHA75" label="Chaitin 1975" id="bib-cha75"}
Chaitin, Gregory J. 1975. Randomness and mathematical proof. *Scientific American* 232(5):47–52.
:::

::: tp-biblio {ref="LAM81" label="Lampson 1981" id="bib-lam81"}
Lampson, Butler, J. J. Horning, R. London, J. G. Mitchell, and G. K. Popek. 1981. Report on the programming language Euclid. Technical report, Computer Systems Research Group, University of Toronto.
:::

::: tp-biblio {ref="MOR80" label="Morris 1980" id="bib-mor80"}
Morris, J. H., Eric Schmidt, and Philip Wadler. 1980. Experience with an applicative string processing language. In *Proceedings of the 7th Annual ACM SIGACT/SIGPLAN Symposium on the Principles of Programming Languages.*
:::

::: tp-biblio {ref="STE77" label="Steele 1977" id="bib-ste77"}
Steele, Guy Lewis, Jr. 1977. Debunking the "expensive procedure call" myth. In *Proceedings of the National Conference of the ACM,* pp. 153–162.
:::

::: tp-listof {selector="tp-biblio"}
:::

<!-- tp-local-lists:start -->

## Examples on this page {.unnumbered}

<tp-listof selector='tp-scheme[id^="example-"]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
