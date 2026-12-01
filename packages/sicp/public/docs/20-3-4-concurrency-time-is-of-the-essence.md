---
exerciseNumbering:
  enabled: true
  start: 38
  prefix: "3."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [3, 4]
figureNumbering:
  enabled: true
  start: 29
  prefix: "3."
math: latexmath
---

## Concurrency: Time Is of the Essence:tp-ref:{href="!sicp-index-cee1ed48ad757ca8" silent id="index-occ-1939" data-index-range="start"} {#3.4-concurrency%3A-time-is-of-the-essence}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 292](original/sicp.pdf#page=292)

We've seen the power of computational objects with local state as tools for modeling. Yet, as section 3.1.3 warned, this power extracts a price: the loss of referential transparency, giving rise to a thicket of questions about sameness and change, and the need to abandon the substitution model of evaluation in favor of the more intricate environment model.

The central issue lurking beneath the complexity of state, sameness, and change is that by introducing assignment we are forced to admit:tp-ref:{href="!sicp-index-60e02c92417eb382" silent id="index-occ-1940"} *time* into our computational models. Before we introduced assignment, all our programs were timeless, in the sense that any expression that has a value always has the same value. In contrast, recall the example of modeling withdrawals from a bank account and returning the resulting balance, introduced at the beginning of section 3.1.1:

::: tp-scheme {mode="simple" id="example-085" title="Example 85" filename="example-085.scm" src="examples/example-085.scm" tracer query="(run-example)"}
:::

<details>
<summary>Expected result in the source</summary>

```text
75
50
```

</details>

Here successive evaluations of the same expression yield different values. This behavior arises from the fact that the execution of assignments (in this case, assignments to the variable `balance`) delineates *moments in time* when values change. The result of evaluating an expression depends not only on the expression itself, but also on whether the evaluation occurs before or after these moments. Building models in terms of computational objects with local state forces us to confront time as an essential concept in programming.

We can go further in structuring computational models to match our perception of the physical world. Objects in the world do not change one at a time in sequence. Rather we perceive them as acting *concurrently*—all at once. So it is often natural to model systems as collections of computational processes that execute concurrently. Just as we can make our programs modular by organizing models in terms of objects with separate local state, it is often appropriate to divide computational models into parts that evolve separately and concurrently. Even if the programs are to be executed on a sequential computer, the practice of writing programs as if they were to be executed concurrently forces the programmer to avoid inessential timing constraints and thus makes programs more modular.

In addition to making programs more modular, concurrent computation can provide a speed advantage over sequential computation. Sequential computers execute only one operation at a time, so the amount of time it takes to perform a task is proportional to the total number of operations performed.:tp-ref:{href="^3-35"} However, if it is possible to decompose a problem into pieces that are relatively independent and need to communicate only rarely, it may be possible to allocate pieces to separate computing processors, producing a speed advantage proportional to the number of processors available.

Unfortunately, the complexities introduced by assignment become even more problematic in the presence of concurrency. The fact of concurrent execution, either because the world operates in parallel or because our computers do, entails additional complexity in our understanding of time.

::::: tp-note {ref="3-35" number="35" id="note-3-35"}
Most real processors actually execute a few operations at a time, following a strategy called:tp-ref:{href="!sicp-index-d12a0fda552c1952" silent id="index-occ-1941"} *pipelining*. Although this technique greatly improves the effective utilization of the hardware, it is used only to speed up the execution of a sequential instruction stream, while retaining the behavior of the sequential program.
:::::

### The Nature of Time in Concurrent Systems:tp-ref:{href="!sicp-index-e0ebf3e8a4d8c026" silent id="index-occ-1942" data-index-range="start"} {#3.4.1-the-nature-of-time-in-concurrent-systems}

On the surface, time seems straightforward. It is an ordering imposed on events.:tp-ref:{href="^3-36"} For any events :latexmath:`A` and :latexmath:`B`, either :latexmath:`A` occurs before :latexmath:`B`, :latexmath:`A` and :latexmath:`B` are simultaneous, or :latexmath:`A` occurs after :latexmath:`B`. For instance, returning to the bank account example, suppose that Peter withdraws \$10 and Paul withdraws \$25 from a:tp-ref:{href="!sicp-index-f0c11f2058a751c0" silent id="index-occ-1944"} joint account that initially contains \$100, leaving \$65 in the account. Depending on the order of the two withdrawals, the sequence of balances in the account is either :latexmath:`\$100 \rightarrow \$90 \rightarrow\$65` or :latexmath:`\$100 \rightarrow \$75 \rightarrow\$65`. In a computer implementation of the banking system, this changing sequence of balances could be modeled by successive assignments to a variable `balance`.

In complex situations, however, such a view can be problematic. Suppose that Peter and Paul, and other people besides, are accessing the same bank account through a network of banking machines distributed all over the world. The actual sequence of balances in the account will depend critically on the detailed timing of the accesses and the details of the communication among the machines.

This:tp-ref:{href="!sicp-index-bcdd9b8c153a3548" silent id="index-occ-1945"} indeterminacy in the order of events can pose serious problems in the design of concurrent systems. For instance, suppose that the withdrawals made by Peter and Paul are implemented as two separate processes sharing a common variable `balance`, each process specified by the procedure given in section 3.1.1:

```scheme
(define (withdraw amount)
   (if (>= balance amount)
     (begin (set! balance (- balance amount))
            balance)
     "Insufficient funds"))
```

If the two processes operate independently, then Peter might test the balance and attempt to withdraw a legitimate amount.:tp-ref:{href="!sicp-index-fa8eb3ebf7026d05" silent id="index-occ-1946"} However, Paul might withdraw some funds in between the time that Peter checks the balance and the time Peter completes the withdrawal, thus invalidating Peter's test.

Things can be worse still. Consider the expression

```scheme
(set! balance (- balance amount))
```

executed as part of each withdrawal process. This consists of three steps: (1) accessing the value of the `balance` variable; (2) computing the new balance; (3) setting `balance` to this new value. If Peter and Paul's withdrawals execute this statement concurrently, then the two withdrawals might interleave the order in which they access `balance` and set it to the new value.



:::::::: figure {id="sicp-figure-3-29" data-sicp-figure data-numbering="figure"}
:tp-ref:{href="!sicp-index-e5ce6cabc135d021" silent id="index-occ-1947"}

![](docs/img_original/ch3-Z-G-31.svg)

::::::: figcaption
Timing diagram showing how interleaving the order of events in two banking withdrawals can lead to an incorrect final balance.
:::::::
::::::::



The timing diagram in figure 3.29 depicts an order of events where `balance` starts at 100, Peter withdraws 10, Paul withdraws 25, and yet the final value of `balance` is 75. As shown in the diagram, the reason for this anomaly is that Paul's assignment of 75 to `balance` is made under the assumption that the value of `balance` to be decremented is 100. That assumption, however, became invalid when Peter changed `balance` to 90. This is a catastrophic failure for the banking system, because the total amount of money in the system is not conserved. Before the transactions, the total amount of money was \$100. Afterwards, Peter has \$10, Paul has \$25, and the bank has \$75.:tp-ref:{href="^3-37"}

The general phenomenon illustrated here is that several processes may:tp-ref:{href="!sicp-index-dfb608617f0711a1" silent id="index-occ-1949"}:tp-ref:{href="!sicp-index-ccba4450492fd1a7" silent id="index-occ-1950"} share a common state variable. What makes this complicated is that more than one process may be trying to manipulate the shared state at the same time. For the bank account example, during each transaction, each customer should be able to act as if the other customers did not exist. When a customer changes the balance in a way that depends on the balance, he must be able to assume that, just before the moment of change, the balance is still what he thought it was.

#### Correct behavior of concurrent programs:tp-ref:{href="!sicp-index-b536c8dc4e673bb7" silent id="index-occ-1951" data-index-range="start"} {.unnumbered}

The above example typifies the subtle bugs that can creep into concurrent programs. The root of this complexity lies in the assignments to variables that are shared among the different processes. We already know that we must be careful in writing programs that use `set!`, because the results of a computation depend on the order in which the assignments occur.:tp-ref:{href="^3-38"} With concurrent processes we must be especially careful about assignments, because we may not be able to control the order of the assignments made by the different processes. If several such changes might be made concurrently (as with two depositors accessing a joint account) we need some way to ensure that our system behaves correctly. For example, in the case of withdrawals from a joint bank account, we must ensure that money is conserved. To make concurrent programs behave correctly, we may have to place some restrictions on concurrent execution.

One possible restriction on concurrency would stipulate that no two operations that change any shared state variables can occur at the same time. This is an extremely stringent requirement. For distributed banking, it would require the system designer to ensure that only one transaction could proceed at a time. This would be both inefficient and overly conservative. Figure 3.30 shows Peter and Paul sharing a bank account, where Paul has a private account as well. The diagram illustrates two withdrawals from the shared account (one by Peter and one by Paul) and a deposit to Paul's private account.:tp-ref:{href="^3-39"} The two withdrawals from the shared account must not be concurrent (since both access and update the same account), and Paul's deposit and withdrawal must not be concurrent (since both access and update the amount in Paul's wallet). But there should be no problem permitting Paul's deposit to his private account to proceed concurrently with Peter's withdrawal from the shared account.



:::::::: figure {id="sicp-figure-3-30" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig3.30.svg)

::::::: figcaption
Concurrent deposits and withdrawals from a joint account in Bank1 and a private account in Bank2.
:::::::
::::::::



A less stringent restriction on concurrency would ensure that a concurrent system produces the same result as if the processes had run sequentially in some order. There are two important aspects to this requirement. First, it does not require the processes to actually run sequentially, but only to produce results that are the same *as if* they had run sequentially. For the example in figure 3.30, the designer of the bank account system can safely allow Paul's deposit and Peter's withdrawal to happen concurrently, because the net result will be the same as if the two operations had happened sequentially. Second, there may be more than one possible "correct" result produced by a concurrent program, because we require only that the result be the same as for *some* sequential order. For example, suppose that Peter and Paul's joint account starts out with \$100, and Peter deposits \$40 while Paul concurrently withdraws half the money in the account. Then sequential execution could result in the account balance being either \$70 or \$90 (see exercise 3.38).:tp-ref:{href="^3-40"}

There are still weaker requirements for correct execution of concurrent programs. A program for simulating:tp-ref:{href="!sicp-index-63c22f5520d39ccc" silent id="index-occ-1953"} diffusion (say, the flow of heat in an object) might consist of a large number of processes, each one representing a small volume of space, that update their values concurrently. Each process repeatedly changes its value to the average of its own value and its neighbors' values. This algorithm converges to the right answer independent of the order in which the operations are done; there is no need for any restrictions on concurrent use of the shared values.


:strong:` `{id="sicp-exercise-3-38" data-sicp-exercise data-numbering="exercise"} Suppose that:tp-ref:{href="!sicp-index-aa05327604612902" silent id="index-occ-1954"} Peter, Paul, and Mary share a joint bank account that initially contains \$100. Concurrently, Peter deposits \$10, Paul withdraws \$20, and Mary withdraws half the money in the account, by executing the following commands:

| Peter: | `(set! balance (+ balance 10))` |
| --- | --- |
| Paul: | `(set! balance (- balance 20))` |
| Mary: | `(set! balance (- balance (/ balance 2)))` |

a. List all the different possible values for `balance` after these three transactions have been completed, assuming that the banking system forces the three processes to run sequentially in some order.
b. What are some other values that could be produced if the system allows the processes to be interleaved? Draw timing diagrams like the one in figure ?? to explain how these values can occur.
:tp-ref:{href="!sicp-index-e0ebf3e8a4d8c026" silent id="index-occ-1955" data-index-range="end"}:tp-ref:{href="!sicp-index-b536c8dc4e673bb7" silent id="index-occ-1956" data-index-range="end"}

::::: tp-note {ref="3-36" number="36" id="note-3-36"}
To quote some graffiti seen on a building wall in Cambridge, Massachusetts: "Time:tp-ref:{href="!sicp-index-b1d303e5b4ff5e2b" silent id="index-occ-1943"}  is a device that was invented to keep everything from happening at once."
:::::

::::: tp-note {ref="3-37" number="37" id="note-3-37"}
An even worse failure for this system could occur if the two `set!` operations attempt to change the balance simultaneously, in which case the actual data appearing in memory might end up being a random combination of the information being written by the two processes. Most computers have interlocks on the primitive memory-write operations, which protect against such simultaneous access. Even this seemingly simple kind of protection, however, raises implementation challenges in the design of multiprocessing computers, where elaborate:tp-ref:{href="!sicp-index-60617508884bba7c" silent id="index-occ-1948"} *cache-coherence* protocols are required to ensure that the various processors will maintain a consistent view of memory contents, despite the fact that data may be replicated ("cached") among the different processors to increase the speed of memory access.
:::::

::::: tp-note {ref="3-38" number="38" id="note-3-38"}
The factorial program in section 3.1.3 illustrates this for a single sequential process.
:::::

::::: tp-note {ref="3-39" number="39" id="note-3-39"}
The columns show the contents of Peter's wallet, the joint account (in Bank1), Paul's wallet, and Paul's private account (in Bank2), before and after each withdrawal (W) and deposit (D). Peter withdraws \$10 from Bank1; Paul deposits \$5 in Bank2, then withdraws \$25 from Bank1.
:::::

::::: tp-note {ref="3-40" number="40" id="note-3-40"}
A more formal way to express this idea is to say that concurrent programs are inherently:tp-ref:{href="!sicp-index-2bd798c7bd577f57" silent id="index-occ-1952"} *nondeterministic*. That is, they are described not by single-valued functions, but by functions whose results are sets of possible values. In section 4.3 we will study a language for expressing nondeterministic computations.
:::::

### Mechanisms for Controlling Concurrency:tp-ref:{href="!sicp-index-5d625b15d53a8847" silent id="index-occ-1957" data-index-range="start"} {#3.4.2-mechanisms-for-controlling-concurrency}

We've seen that the difficulty in dealing with concurrent processes is rooted in the need to consider the interleaving of the order of events in the different processes. For example, suppose we have two processes, one with three ordered events :latexmath:`(a,b,c)` and one with three ordered events :latexmath:`(x,y,z)`. If the two processes run concurrently, with no constraints on how their execution is interleaved, then there are 20 different possible orderings for the events that are consistent with the individual orderings for the two processes:



```latexmath
\begin{array}{cccc}
(a,b,c,x,y,z) & (a,x,b,y,c,z) & (x,a,b,c,y,z) & (x,a,y,z,b,c)\\
(a,b,x,c,y,z) & (a,x,b,y,z,c) & (x,a,b,y,c,z) & (x,y,a,b,c,z)\\
(a,b,x,y,c,z) & (a,x,y,b,c,z) & (x,a,b,y,z,c) & (x,y,a,b,z,c)\\
(a,b,x,y,z,c) & (a,x,y,b,z,c) & (x,a,y,b,c,z) & (x,y,a,z,b,c)\\
(a,x,b,c,y,z) & (a,x,y,z,b,c) & (x,a,y,b,z,c) & (x,y,z,a,b,c)
\end{array}
```



As programmers designing this system, we would have to consider the effects of each of these 20 orderings and check that each behavior is acceptable. Such an approach rapidly becomes unwieldy as the numbers of processes and events increase.

A more practical approach to the design of concurrent systems is to devise general mechanisms that allow us to constrain the interleaving of concurrent processes so that we can be sure that the program behavior is correct. Many mechanisms have been developed for this purpose. In this section, we describe one of them, the * serializer*.

#### Serializing access to shared state:tp-ref:{href="!sicp-index-6ae7281146b0a890" silent id="index-occ-1958" data-index-range="start"} {.unnumbered}

Serialization implements the following idea: Processes will execute concurrently, but there will be certain collections of procedures that cannot be executed concurrently. More precisely, serialization creates distinguished sets of procedures such that only one execution of a procedure in each serialized set is permitted to happen at a time. If some procedure in the set is being executed, then a process that attempts to execute any procedure in the set will be forced to wait until the first execution has finished.

We can use serialization to control access to shared variables. For example, if we want to update a shared variable based on the previous value of that variable, we put the access to the previous value of the variable and the assignment of the new value to the variable in the same procedure. We then ensure that no other procedure that assigns to the variable can run concurrently with this procedure by serializing all of these procedures with the same serializer. This guarantees that the value of the variable cannot be changed between an access and the corresponding assignment.

#### Serializers in Scheme {.unnumbered}

To make the above mechanism more concrete, suppose that we have extended Scheme to include a procedure called `parallel-execute`:

(parallel-execute p:latexmath:`_{1}` p:latexmath:`_{2}` :latexmath:`\ldots` p:latexmath:`_{k}`)

Each *p* must be a procedure of no arguments. Parallel-execute creates a separate process for each *p*, which applies *p* (to no arguments). These processes all run concurrently.:tp-ref:{href="^3-41"}

As an example of how this is used, consider

```scheme
(define x 10)

(parallel-execute (lambda () (set! x (* x x)))
  (lambda () (set! x (+ x 1))))
```

This creates two concurrent processes—:latexmath:`P_1`, which sets `x` to `x` times `x`, and :latexmath:`P_2`, which increments `x`. After execution is complete, `x` will be left with one of five possible values, depending on the interleaving of the events of :latexmath:`P_1` and :latexmath:`P_2`:

| 101: | :latexmath:`P_1` sets `x` to 100 and then :latexmath:`P_2` increments `x` to 101. |
| --- | --- |
| 121: | :latexmath:`P_2` increments `x` to 11 and then :latexmath:`P_1` sets `x` to `x` times `x`. |
| 110: | :latexmath:`P_2` changes `x` from 10 to 11 between the two times that :latexmath:`P_1` |
| | accesses the value of `x` during the evaluation of `(* x x)`. |
| 11: | :latexmath:`P_2` accesses `x`, then :latexmath:`P_1` sets `x` to 100, then :latexmath:`P_2` sets `x`. |
| 100: | :latexmath:`P_1` accesses `x` (twice), then :latexmath:`P_2` sets `x` to 11, then :latexmath:`P_1` sets `x`. |

We can constrain the concurrency by using serialized procedures, which are created by *serializers*. Serializers are constructed by `make-serializer`, whose implementation is given below. A serializer takes a procedure as argument and returns a serialized procedure that behaves like the original procedure. All calls to a given serializer return serialized procedures in the same set.

Thus, in contrast to the example above, executing

```scheme
(define x 10)

(define s (make-serializer))

(parallel-execute (s (lambda () (set! x (* x x))))
                  (s (lambda () (set! x (+ x 1)))))
```

can produce only two possible values for `x`, 101 or 121. The other possibilities are eliminated, because the execution of :latexmath:`P_1` and :latexmath:`P_2` cannot be interleaved.

Here is a version of the `make-account`procedure from section 3.1.1, where the deposits and withdrawals have been:tp-ref:{href="!sicp-index-970e1e2fa89c0f01" silent id="index-occ-1959"} serialized::tp-ref:{href="!sicp-index-cbf4854d3bba4139" silent id="index-occ-1960"}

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
  (let ((protected (make-serializer)))
    (define (dispatch m)
      (cond ((eq? m 'withdraw) (protected withdraw))
            ((eq? m 'deposit) (protected deposit))
            ((eq? m 'balance) balance)
            (else (error "Unknown request - - MAKE-ACCOUNT"
                         m))))
    dispatch))
```

With this implementation, two processes cannot be withdrawing from or depositing into a single account concurrently. This eliminates the source of the error illustrated in figure ??, where Peter changes the account balance between the times when Paul accesses the balance to compute the new value and when Paul actually performs the assignment. On the other hand, each account has its own serializer, so that deposits and withdrawals for different accounts can proceed concurrently.


:strong:` `{id="sicp-exercise-3-39" data-sicp-exercise data-numbering="exercise"} Which of the five possibilities in the parallel execution shown above remain if we instead serialize execution as follows:

```scheme
(define x 10)

(define s (make-serializer))

(parallel-execute (lambda () (set! x ((s (lambda () (* x x))))))
                  (s (lambda () (set! x (+ x 1)))))
```



:strong:` `{id="sicp-exercise-3-40" data-sicp-exercise data-numbering="exercise"} Give all possible values of `x` that can result from executing

```scheme
(define x 10)

(parallel-execute (lambda () (set! x (* x x)))
                  (lambda () (set! x (* x x x))))
```

Which of these possibilities remain if we instead use serialized procedures:

```scheme
(define x 10)

(define s (make-serializer))

(parallel-execute (s (lambda () (set! x (* x x))))
                  (s (lambda () (set! x (* x x x)))))
```



:strong:` `{id="sicp-exercise-3-41" data-sicp-exercise data-numbering="exercise"} Ben Bitdiddle worries that it would be better to implement the bank account as follows (where the commented line has been changed)::tp-ref:{href="!sicp-index-cbf4854d3bba4139" silent id="index-occ-1961"}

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
  (let ((protected (make-serializer)))
    (define (dispatch m)
      (cond ((eq? m 'withdraw) (protected withdraw))
            ((eq? m 'deposit) (protected deposit))
            ((eq? m 'balance)
            ((protected (lambda () balance)))) ; serialized
            (else (error "Unknown request - - MAKE-ACCOUNT"
                         m))))
    dispatch))
```

because allowing unserialized access to the bank balance can result in anomalous behavior. Do you agree? Is there any scenario that demonstrates Ben's concern?



:strong:` `{id="sicp-exercise-3-42" data-sicp-exercise data-numbering="exercise"} Ben Bitdiddle suggests that it's a waste of time to create a new serialized procedure in response to every `withdraw` and `deposit` message. He says that `make-account` could be changed so that the calls to `protected` are done outside the `dispatch`procedure. That is, an account would return the same serialized procedure (which was created at the same time as the account) each time it is asked for a withdrawal procedure.:tp-ref:{href="!sicp-index-cbf4854d3bba4139" silent id="index-occ-1962"}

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
  (let ((protected (make-serializer)))
        (let ((protected-withdraw (protected withdraw))
              (protected-deposit (protected deposit)))
          (define (dispatch m)
            (cond ((eq? m 'withdraw) protected-withdraw)
                  ((eq? m 'deposit) protected-deposit)
                  ((eq? m 'balance) balance)
                  (else (error "Unknown request - - MAKE-ACCOUNT"
                               m))))
  dispatch)))
```

Is this a safe change to make? In particular, is there any difference in what concurrency is allowed by these two versions of `make-account`?
:tp-ref:{href="!sicp-index-6ae7281146b0a890" silent id="index-occ-1963" data-index-range="end"}

#### Complexity of using multiple shared resources:tp-ref:{href="!sicp-index-ff071131f7133f2e" silent id="index-occ-1964" data-index-range="start"}:tp-ref:{href="!sicp-index-687645b7235f0e33" silent id="index-occ-1965" data-index-range="start"} {.unnumbered}

Serializers provide a powerful abstraction that helps isolate the complexities of concurrent programs so that they can be dealt with carefully and (hopefully) correctly. However, while using serializers is relatively straightforward when there is only a single shared resource (such as a single bank account), concurrent programming can be treacherously difficult when there are multiple shared resources.

To illustrate one of the difficulties that can arise, suppose we wish to:tp-ref:{href="!sicp-index-0d5b29acc64a1ac1" silent id="index-occ-1966"} swap the balances in two bank accounts. We access each account to find the balance, compute the difference between the balances, withdraw this difference from one account, and deposit it in the other account. We could implement this as follows::tp-ref:{href="^3-42"}:tp-ref:{href="!sicp-index-ebeef2ba4cfdc9e6" silent id="index-occ-1967"}

```scheme
(define (exchange account1 account2)
  (let ((difference (- (account1 'balance)
                       (account2 'balance))))
       ((account1 'withdraw) difference)
    ((account2 'deposit) difference)))
```

This procedure works well when only a single process is trying to do the exchange. Suppose, however, that Peter and Paul both have access to accounts :latexmath:`a_1`, :latexmath:`a_2`, and :latexmath:`a_3`, and that Peter exchanges :latexmath:`a_1` and :latexmath:`a_2` while Paul concurrently exchanges :latexmath:`a_1` and :latexmath:`a_3`. Even with account deposits and withdrawals serialized for individual accounts (as in the `make-account`procedure shown above in this section), `exchange` can still produce incorrect results. For example, Peter might compute the difference in the balances for :latexmath:`a_1` and :latexmath:`a_2`, but then Paul might change the balance in :latexmath:`a_1` before Peter is able to complete the exchange.:tp-ref:{href="^3-43"} For correct behavior, we must arrange for the `exchange`procedure to lock out any other concurrent accesses to the accounts during the entire time of the exchange.

One way we can accomplish this is by using both accounts' serializers to serialize the entire `exchange`procedure. To do this, we will arrange for access to an account's serializer. Note that we are deliberately breaking the modularity of the bank-account object by exposing the serializer. The following version of `make-account` is identical to the original version given in section 3.1.1, except that a serializer is provided to protect the balance variable, and the serializer is exported via message passing::tp-ref:{href="!sicp-index-6e0bca50a95e57e7" silent id="index-occ-1968"}

```scheme
(define (make-account-and-serializer balance)
  (define (withdraw amount)
    (if (>= balance amount)
        (begin (set! balance (- balance amount))
          balance)
        "Insufficient funds"))
  (define (deposit amount)
    (set! balance (+ balance amount))
    balance)
  (let ((balance-serializer (make-serializer)))
    (define (dispatch m)
      (cond ((eq? m 'withdraw) withdraw)
            ((eq? m 'deposit) deposit)
            ((eq? m 'balance) balance)
            ((eq? m 'serializer) balance-serializer)
            (else (error "Unknown request - - MAKE-ACCOUNT"
                         m))))
    dispatch))
```

We can use this to do serialized deposits and withdrawals. However, unlike our earlier serialized account, it is now the responsibility of each user of bank-account objects to explicitly manage the serialization, for example as follows::tp-ref:{href="^3-44"}:tp-ref:{href="!sicp-index-6758e9ecb925f6c4" silent id="index-occ-1969"}

```scheme
(define (deposit account amount)
  (let ((s (account 'serializer))
        (d (account 'deposit)))
    ((s d) amount)))
```

Exporting the serializer in this way gives us enough flexibility to implement a serialized exchange program. We simply serialize the original `exchange`procedure with the serializers for both accounts::tp-ref:{href="!sicp-index-1063af535b6dc7ef" silent id="index-occ-1970"}

```scheme
(define (serialized-exchange account1 account2)
  (let ((serializer1 (account1 'serializer))
        (serializer2 (account2 'serializer)))
    ((serializer1 (serializer2 exchange))
     account1
     account2)))
```


:strong:` `{id="sicp-exercise-3-43" data-sicp-exercise data-numbering="exercise"} Suppose that the balances in three accounts start out as \$10, \$20, and \$30, and that multiple processes run, exchanging the balances in the accounts. Argue that if the processes are run sequentially, after any number of concurrent exchanges, the account balances should be \$10, \$20, and \$30 in some order. Draw a timing diagram like the one in figure ?? to show how this condition can be violated if the exchanges are implemented using the first version of the account-exchange program in this section. On the other hand, argue that even with this `exchange` program, the sum of the balances in the accounts will be preserved. Draw a timing diagram to show how even this condition would be violated if we did not serialize the transactions on individual accounts.



:strong:` `{id="sicp-exercise-3-44" data-sicp-exercise data-numbering="exercise"} Consider the problem of:tp-ref:{href="!sicp-index-e5e80a1ce2486422" silent id="index-occ-1971"} transferring an amount from one account to another. Ben Bitdiddle claims that this can be accomplished with the following procedure, even if there are multiple people concurrently transferring money among multiple accounts, using any account mechanism that serializes deposit and withdrawal transactions, for example, the version of `make-account` in the text above.

```scheme
(define (transfer from-account to-account amount)
  ((from-account 'withdraw) amount)
  ((to-account 'deposit) amount))
```

Louis Reasoner claims that there is a problem here, and that we need to use a more sophisticated method, such as the one required for dealing with the exchange problem. Is Louis right? If not, what is the essential difference between the transfer problem and the exchange problem? (You should assume that the balance in `from-account` is at least `amount`.)



:strong:` `{id="sicp-exercise-3-45" data-sicp-exercise data-numbering="exercise"} Louis Reasoner thinks our bank-account system is unnecessarily complex and error-prone now that deposits and withdrawals aren't automatically serialized. He suggests that `make-account-and-serializer` should have exported the serializer (for use by such procedures as `serialized-exchange`) in addition to (rather than instead of) using it to serialize accounts and deposits as `make-account` did. He proposes to redefine accounts as follows:

```scheme
(define (make-account-and-serializer balance)
  (define (withdraw amount)
    (if (>= balance amount)
      (begin (set! balance (- balance amount))
        balance)
      "Insufficient funds"))
  (define (deposit amount)
    (set! balance (+ balance amount))
    balance)
  (let ((balance-serializer (make-serializer)))
    (define (dispatch m)
      (cond ((eq? m 'withdraw) (balance-serializer withdraw))
            ((eq? m 'deposit) (balance-serializer deposit))
            ((eq? m 'balance) balance)
            ((eq? m 'serializer) balance-serializer)
            (else (error "Unknown request - - MAKE-ACCOUNT"
                         m))))
    dispatch))
```

Then deposits are handled as with the original `make-account`:

```scheme
(define (deposit account amount)
  ((account 'deposit) amount))
```

Explain what is wrong with Louis's reasoning. In particular, consider what happens when `serialized-exchange` is called.
:tp-ref:{href="!sicp-index-ff071131f7133f2e" silent id="index-occ-1972" data-index-range="end"}:tp-ref:{href="!sicp-index-687645b7235f0e33" silent id="index-occ-1973" data-index-range="end"}

#### Implementing serializers:tp-ref:{href="!sicp-index-459e80edc55f6bc5" silent id="index-occ-1974" data-index-range="start"} {.unnumbered}

We implement serializers in terms of a more primitive synchronization mechanism called a:tp-ref:{href="!sicp-index-9094a0aae19a1860" silent id="index-occ-1975"} *mutex*. A mutex is an object that supports two operations—the mutex can be:tp-ref:{href="!sicp-index-34b619c90a800121" silent id="index-occ-1976"} *acquired*, and the mutex can be:tp-ref:{href="!sicp-index-30c825cbbff2de66" silent id="index-occ-1977"} *released*. Once a mutex has been acquired, no other acquire operations on that mutex may proceed until the mutex is released.:tp-ref:{href="^3-45"} In our implementation, each serializer has an associated mutex. Given a procedure `p`, the serializer returns a procedure that acquires the mutex, runs `p`, and then releases the mutex. This ensures that only one of the procedures produced by the serializer can be running at once, which is precisely the serialization property that we need to guarantee.:tp-ref:{href="!sicp-index-c6f080a12026f6e6" silent id="index-occ-1985"}

```scheme
(define (make-serializer)
  (let ((mutex (make-mutex)))
    (lambda (p)
      (define (serialized-p . args)
        (mutex 'acquire)
        (let ((val (apply p args)))
          (mutex 'release)
          val))
      serialized-p)))
```

The mutex is a mutable object (here we'll use a one-element list, which we'll refer to as a:tp-ref:{href="!sicp-index-e657f09f12b02176" silent id="index-occ-1986"} *cell*) that can hold the value true or false. When the value is false, the mutex is available to be acquired. When the value is true, the mutex is unavailable, and any process that attempts to acquire the mutex must wait.

Our mutex constructor `make-mutex` begins by initializing the cell contents to false. To acquire the mutex, we test the cell. If the mutex is available, we set the cell contents to true and proceed. Otherwise, we wait in a loop, attempting to acquire over and over again, until we find that the mutex is available.:tp-ref:{href="^3-46"} To release the mutex, we set the cell contents to false.:tp-ref:{href="!sicp-index-5e4dd32e9ba9bc52" silent id="index-occ-1989"}

```scheme
(define (make-mutex)
  (let ((cell (list false)))            
    (define (the-mutex m)
      (cond ((eq? m 'acquire)
             (if (test-and-set! cell)
                 (the-mutex 'acquire))) ; retry
                 ((eq? m 'release) (clear! cell))))
    the-mutex))

(define (clear! cell)
  (set-car! cell false))
```

`Test-and-set!` tests the cell and returns the result of the test. In addition, if the test was false, `test-and-set!` sets the cell contents to true before returning false. We can express this behavior as the following procedure::tp-ref:{href="!sicp-index-43e966187900b585" silent id="index-occ-1990"}

```scheme
(define (test-and-set! cell)
  (if (car cell)
      true
      (begin (set-car! cell true)
        false)))
```

However, this implementation of `test-and-set!` does not suffice as it stands. There is a crucial subtlety here, which is the essential place where concurrency control enters the system: The `test-and-set!` operation must be performed:tp-ref:{href="!sicp-index-555a207a282690c9" silent id="index-occ-1991"} *atomically*. That is, we must guarantee that, once a process has tested the cell and found it to be false, the cell contents will actually be set to true before any other process can test the cell. If we do not make this guarantee, then the mutex can fail in a way similar to the bank-account failure in figure ??. (See exercise 3.46.)

The actual implementation of `test-and-set!` depends on the details of how our system runs concurrent processes. For example, we might be executing concurrent processes on a sequential processor using a:tp-ref:{href="!sicp-index-5f8568f57185f547" silent id="index-occ-1992"} time-slicing mechanism that cycles through the processes, permitting each process to run for a short time before interrupting it and moving on to the next process. In that case, `test-and-set!` can work by disabling time slicing during the testing and setting.:tp-ref:{href="^3-47"} Alternatively, multiprocessing computers provide instructions that support atomic operations directly in hardware.:tp-ref:{href="^3-48"}


:strong:` `{id="sicp-exercise-3-46" data-sicp-exercise data-numbering="exercise"} Suppose that we implement `test-and-set!` using an ordinary procedure as shown in the text, without attempting to make the operation atomic. Draw a timing diagram like the one in figure ?? to demonstrate how the mutex implementation can fail by allowing two processes to acquire the mutex at the same time.


::: tp-scheme-interpreter-question {id="sicp-exercise-3-47" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-47.md"}
:::

:tp-ref:{href="!sicp-index-459e80edc55f6bc5" silent id="index-occ-2002" data-index-range="end"}

#### Deadlock:tp-ref:{href="!sicp-index-1f3eb5b53020e66b" silent id="index-occ-2003" data-index-range="start"}:tp-ref:{href="!sicp-index-bd3b5ca26028074e" silent id="index-occ-2004" data-index-range="start"} {.unnumbered}

Now that we have seen how to implement serializers, we can see that account exchanging still has a problem, even with the `serialized-exchange`procedure above. Imagine that Peter attempts to exchange :latexmath:`a_1` with :latexmath:`a_2` while Paul concurrently attempts to exchange :latexmath:`a_2` with :latexmath:`a_1`. Suppose that Peter's process reaches the point where it has entered a serialized procedure protecting :latexmath:`a_1` and, just after that, Paul's process enters a serialized procedure protecting :latexmath:`a_2`. Now Peter cannot proceed (to enter a serialized procedure protecting :latexmath:`a_2`) until Paul exits the serialized procedure protecting :latexmath:`a_2`. Similarly, Paul cannot proceed until Peter exits the serialized procedure protecting :latexmath:`a_1`. Each process is stalled forever, waiting for the other. This situation is called a *deadlock*. Deadlock is always a danger in systems that provide concurrent access to multiple shared resources.

One way to avoid the:tp-ref:{href="!sicp-index-8e251663876c5622" silent id="index-occ-2005"} deadlock in this situation is to give each account a unique identification number and rewrite `serialized-exchange` so that a process will always attempt to enter a procedure protecting the lowest-numbered account first. Although this method works well for the exchange problem, there are other situations that require more sophisticated deadlock-avoidance techniques, or where deadlock cannot be avoided at all. (See exercises 3.48 and 3.49.):tp-ref:{href="^3-49"}

::: tp-scheme-interpreter-question {id="sicp-exercise-3-48" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-3-48.md"}
:::




:strong:` `{id="sicp-exercise-3-49" data-sicp-exercise data-numbering="exercise"} Give a scenario where the deadlock-avoidance mechanism described above does not work. (Hint: In the exchange problem, each process knows in advance which accounts it will need to get access to. Consider a situation where a process must get access to some shared resources before it can know which additional shared resources it will require.)
:tp-ref:{href="!sicp-index-1f3eb5b53020e66b" silent id="index-occ-2011" data-index-range="end"}:tp-ref:{href="!sicp-index-bd3b5ca26028074e" silent id="index-occ-2012" data-index-range="end"}

#### Concurrency, time, and communication {.unnumbered}

We've seen how programming concurrent systems requires controlling the ordering of events when different processes access shared state, and we've seen how to achieve this control through judicious use of serializers. But the problems of concurrency lie deeper than this, because, from a fundamental point of view, it's not always clear what is meant by "shared state."

Mechanisms such as `test-and-set!` require processes to examine a global shared flag at arbitrary times. This is problematic and inefficient to implement in modern high-speed processors, where due to optimization techniques such as pipelining and cached memory, the contents of memory may not be in a consistent state at every instant. In contemporary multiprocessing systems, therefore, the serializer paradigm is being supplanted by new approaches to concurrency control.:tp-ref:{href="^3-50"}

The problematic aspects of shared state also arise in large, distributed systems. For instance, imagine a distributed banking system where individual branch banks maintain local values for bank balances and periodically compare these with values maintained by other branches. In such a system the value of "the account balance" would be undetermined, except right after synchronization. If Peter deposits money in an account he holds jointly with Paul, when should we say that the account balance has changed—when the balance in the local branch changes, or not until after the synchronization? And if Paul accesses the account from a different branch, what are the reasonable constraints to place on the banking system such that the behavior is "correct"? The only thing that might matter for correctness is the behavior observed by Peter and Paul individually and the "state" of the account immediately after synchronization. Questions about the "real" account balance or the order of events between synchronizations may be irrelevant or meaningless.:tp-ref:{href="^3-51"}

The basic phenomenon here is that synchronizing different processes, establishing shared state, or imposing an order on events requires communication among the processes.:tp-ref:{href="!sicp-index-b1e9d1204e072b3a" silent id="index-occ-2018"} In essence, any notion of time in concurrency control must be intimately tied to communication.:tp-ref:{href="^3-52"} It is intriguing that a similar connection between time and communication also arises in the:tp-ref:{href="!sicp-index-eb76782d70ddcfca" silent id="index-occ-2020"} Theory of Relativity, where the speed of light (the fastest signal that can be used to synchronize events) is a fundamental constant relating time and space. The complexities we encounter in dealing with time and state in our computational models may in fact mirror a fundamental complexity of the physical universe.:tp-ref:{href="!sicp-index-cee1ed48ad757ca8" silent id="index-occ-2021" data-index-range="end"}:tp-ref:{href="!sicp-index-5d625b15d53a8847" silent id="index-occ-2022" data-index-range="end"}

::::: tp-note {ref="3-41" number="41" id="note-3-41"}
`Parallel-execute` is not part of standard Scheme, but it can be implemented in MIT Scheme. In our implementation, the new concurrent processes also run concurrently with the original Scheme process. Also, in our implementation, the value returned by `parallel-execute` is a special control object that can be used to halt the newly created processes.
:::::

::::: tp-note {ref="3-42" number="42" id="note-3-42"}
We have simplified `exchange` by exploiting the fact that our `deposit` message accepts negative amounts. (This is a serious bug in our banking system!)
:::::

::::: tp-note {ref="3-43" number="43" id="note-3-43"}
If the account balances start out as \$10, \$20, and \$30, then after any number of concurrent exchanges, the balances should still be \$10, \$20, and \$30 in some order. Serializing the deposits to individual accounts is not sufficient to guarantee this. See exercise 3.43.
:::::

::::: tp-note {ref="3-44" number="44" id="note-3-44"}
Exercise 3.45 investigates why deposits and withdrawals are no longer automatically serialized by the account.
:::::

::::: tp-note {ref="3-45" number="45" id="note-3-45"}
The term "mutex" is an abbreviation for:tp-ref:{href="!sicp-index-6f3d1a39c3a20f3a" silent id="index-occ-1978"} *mutual exclusion*. The general problem of arranging a mechanism that permits concurrent processes to safely share resources is called the mutual exclusion problem. Our mutex is a simple variant of the:tp-ref:{href="!sicp-index-d49e8b42add734c4" silent id="index-occ-1979"} *semaphore* mechanism (see exercise 3.47), which was introduced in the:tp-ref:{href="!sicp-index-c1fc2a6003040fc7" silent id="index-occ-1980"} "THE" Multiprogramming System developed at the:tp-ref:{href="!sicp-index-9271c13c537dc18b" silent id="index-occ-1981"}  Technological University of Eindhoven and named for the university's initials in Dutch:tp-ref:{href="!sicp-index-15c4555c8f5e33fe" silent id="index-occ-1982"}  (:tp-ref:{href="@DIJ68A" label="Dijkstra 1968a"}). The acquire and release operations were originally called:tp-ref:{href="!sicp-index-a437745e63c08a4c" silent id="index-occ-1983"}:tp-ref:{href="!sicp-index-f3eaa527c1dba40d" silent id="index-occ-1984"}  P and V, from the Dutch words *passeren* (to pass) and *vrijgeven* (to release), in reference to the semaphores used on railroad systems. Dijkstra's classic exposition (:tp-ref:{href="@SICP-BIB-19" label="1968b"}) was one of the first to clearly present the issues of concurrency control, and showed how to use semaphores to handle a variety of concurrency problems.
:::::

::::: tp-note {ref="3-46" number="46" id="note-3-46"}
In most time-shared operating systems, processes that are:tp-ref:{href="!sicp-index-803af623b1b9824b" silent id="index-occ-1987"}  blocked by a mutex do not waste time:tp-ref:{href="!sicp-index-00406ce874897d27" silent id="index-occ-1988"} "busy-waiting" as above. Instead, the system schedules another process to run while the first is waiting, and the blocked process is awakened when the mutex becomes available.
:::::

::::: tp-note {ref="3-47" number="47" id="note-3-47"}
In MIT Scheme for a single processor, which uses a time-slicing model, `test-and-set!` can be implemented as follows::tp-ref:{href="!sicp-index-e5255ade0b6b7232" silent id="index-occ-1993"}:tp-ref:{href="!sicp-index-b7a3ccc661fa56f1" silent id="index-occ-1994"}:tp-ref:{href="!sicp-index-b222676369505bb6" silent id="index-occ-1995"} 

```scheme
(define (test-and-set! cell)
  (without-interrupts
    (lambda ()
      (if (car cell)
          true
          (begin (set-car! cell true)
            false)))))
```

 Without-interrupts disables time-slicing interrupts while its procedure argument is being executed.
:::::

::::: tp-note {ref="3-48" number="48" id="note-3-48"}
There are many variants of such:tp-ref:{href="!sicp-index-6bb83e9f357d9684" silent id="index-occ-1996"}  instructions—including test-and-set, test-and-clear, swap, compare-and-exchange, load-reserve, and store-conditional—whose design must be carefully matched to the machine's processor–memory interface. One issue that arises here is to determine what happens if two processes attempt to acquire the same resource at exactly the same time by using such an instruction. This requires some mechanism for making a decision about which process gets control. Such a mechanism is called an:tp-ref:{href="!sicp-index-16cd31c304119616" silent id="index-occ-1997"} *arbiter*. Arbiters usually boil down to some sort of hardware device. Unfortunately, it is possible to prove that one cannot physically construct a fair arbiter that works 100% of the time unless one allows the arbiter an arbitrarily long time to make its decision. The fundamental phenomenon here was originally observed by the fourteenth-century French philosopher:tp-ref:{href="!sicp-index-d3d9c2ecd0f5b91c" silent id="index-occ-1998"}  Jean Buridan in his commentary on:tp-ref:{href="!sicp-index-5ee2f073ca519a17" silent id="index-occ-1999"}  Aristotle's *De caelo*. Buridan argued that a perfectly rational:tp-ref:{href="!sicp-index-b960f54c69133d8b" silent id="index-occ-2000"}  dog placed between two equally attractive sources of food will starve to death, because it is incapable of deciding which to go to first.
:::::

::::: tp-note {ref="3-49" number="49" id="note-3-49"}
The general technique for avoiding:tp-ref:{href="!sicp-index-3da9a8c4ce76e41c" silent id="index-occ-2006"}  deadlock by numbering the shared resources and acquiring them in order is due to:tp-ref:{href="!sicp-index-4fa19b1aab428cb8" silent id="index-occ-2007"} :tp-ref:{href="@HAV68" label="Havender (1968)"}. Situations where deadlock cannot be avoided require *deadlock-recovery* methods, which entail having processes"back out" of the deadlocked state and try again. Deadlock-recovery mechanisms are widely used in data-base-management systems, a topic that is treated in detail in:tp-ref:{href="!sicp-index-17a3437008158fb1" silent id="index-occ-2008"}:tp-ref:{href="!sicp-index-fe2239a3dcb0f1ac" silent id="index-occ-2009"} :tp-ref:{href="@GRA93" label="Gray and Reuter 1993"}.
:::::

::::: tp-note {ref="3-50" number="50" id="note-3-50"}
One such alternative to serialization is called:tp-ref:{href="!sicp-index-cac6f7bfcf5cbf38" silent id="index-occ-2013"} *barrier synchronization*. The programmer permits concurrent processes to execute as they please, but establishes certain synchronization points ("barriers") through which no process can proceed until all the processes have reached the barrier. Modern processors provide machine instructions that permit programmers to establish synchronization points at places where consistency is required. The:tp-ref:{href="!sicp-index-f7fcde5a4fdb6bc8" silent id="index-occ-2014"}  PowerPC:latexmath:`^{\textrm{TM}}`, for example, includes for this purpose two instructions called:tp-ref:{href="!sicp-index-c7ea0ba5791e4cd7" silent id="index-occ-2015"}  SYNC and:tp-ref:{href="!sicp-index-5067a90b50a2e7c1" silent id="index-occ-2016"}  EIEIO (Enforced In-order Execution of Input/Output).
:::::

::::: tp-note {ref="3-51" number="51" id="note-3-51"}
This may seem like a strange point of view, but there are systems that work this way.:tp-ref:{href="!sicp-index-fb23315e6c8ac49d" silent id="index-occ-2017"}  International charges to credit-card accounts, for example, are normally cleared on a per-country basis, and the charges made in different countries are periodically reconciled. Thus the account balance may be different in different countries.
:::::

::::: tp-note {ref="3-52" number="52" id="note-3-52"}
For distributed systems, this perspective was pursued by:tp-ref:{href="!sicp-index-7333628f77bddceb" silent id="index-occ-2019"}  :tp-ref:{href="@SICP-BIB-64" label="Lamport (1978)"}, who showed how to use communication to establish "global clocks" that can be used to establish orderings on events in distributed systems.
:::::



::: tp-index {ref="sicp-index-cee1ed48ad757ca8" title="concurrency" sort-key="concurrency"}
:::

::: tp-index {ref="sicp-index-60e02c92417eb382" title="assignment and" sort-key="assignment and" parent="sicp-index-8a696a3750bb1222"}
:::

::: tp-index {ref="sicp-index-8a696a3750bb1222" title="time" sort-key="time"}
:::

::: tp-index {ref="sicp-index-d12a0fda552c1952" title="pipelining" sort-key="pipelining"}
:::

::: tp-index {ref="sicp-index-e0ebf3e8a4d8c026" title="in concurrent systems" sort-key="concurrent" parent="sicp-index-8a696a3750bb1222"}
:::

::: tp-index {ref="sicp-index-b1d303e5b4ff5e2b" title="purpose of" sort-key="purpose of" parent="sicp-index-8a696a3750bb1222"}
:::

::: tp-index {ref="sicp-index-f0c11f2058a751c0" title="joint, with concurrent access" sort-key="joint, with concurrent access" parent="sicp-index-7933d1cd29dce6eb"}
:::

::: tp-index {ref="sicp-index-7933d1cd29dce6eb" title="bank account" sort-key="bank account"}
:::

::: tp-index {ref="sicp-index-bcdd9b8c153a3548" title="indeterminacy in concurrent systems" sort-key="indeterminacy in concurrent systems" parent="sicp-index-e95e96b9e6b78d33"}
:::

::: tp-index {ref="sicp-index-e95e96b9e6b78d33" title="order of events" sort-key="order of events"}
:::

::: tp-index {ref="sicp-index-fa8eb3ebf7026d05" title="problems in concurrent system" sort-key="problems in concurrent system" parent="sicp-index-1212d69c9a55cbf8"}
:::

::: tp-index {ref="sicp-index-1212d69c9a55cbf8" title="withdraw" sort-key="withdraw"}
:::

::: tp-index {ref="sicp-index-e5ce6cabc135d021" title="timing diagram" sort-key="timing diagram"}
:::

::: tp-index {ref="sicp-index-60617508884bba7c" title="cache-coherence protocols" sort-key="cache coherence protocols"}
:::

::: tp-index {ref="sicp-index-dfb608617f0711a1" title="shared" sort-key="shared" parent="sicp-index-32fe42bfaceb7a1c"}
:::

::: tp-index {ref="sicp-index-32fe42bfaceb7a1c" title="state" sort-key="state"}
:::

::: tp-index {ref="sicp-index-ccba4450492fd1a7" title="shared state" sort-key="shared state"}
:::

::: tp-index {ref="sicp-index-b536c8dc4e673bb7" title="correctness of concurrent programs" sort-key="correctness of concurrent programs" parent="sicp-index-cee1ed48ad757ca8"}
:::

::: tp-index {ref="sicp-index-2bd798c7bd577f57" title="nondeterminism, in behavior of concurrent programs" sort-key="nondeterminism, in behavior of concurrent programs"}
:::

::: tp-index {ref="sicp-index-63c22f5520d39ccc" title="diffusion, simulation of" sort-key="diffusion, simulation of"}
:::

::: tp-index {ref="sicp-index-aa05327604612902" title="Peter, Paul and Mary" sort-key="Peter, Paul and Mary"}
:::

::: tp-index {ref="sicp-index-5d625b15d53a8847" title="mechanisms for controlling" sort-key="mechanisms for controlling" parent="sicp-index-cee1ed48ad757ca8"}
:::

::: tp-index {ref="sicp-index-6ae7281146b0a890" title="serializer" sort-key="serializer"}
:::

::: tp-index {ref="sicp-index-970e1e2fa89c0f01" title="serialized" sort-key="serialized" parent="sicp-index-7933d1cd29dce6eb"}
:::

::: tp-index {ref="sicp-index-cbf4854d3bba4139" title="with serialization" sort-key="with serialization" parent="sicp-index-4e38a1bfc9739da5"}
:::

::: tp-index {ref="sicp-index-4e38a1bfc9739da5" title="make_account" sort-key="make account"}
:::

::: tp-index {ref="sicp-index-ff071131f7133f2e" title="with multiple shared resources" sort-key="with multiple shared resources" parent="sicp-index-6ae7281146b0a890"}
:::

::: tp-index {ref="sicp-index-687645b7235f0e33" title="shared resources" sort-key="shared resources"}
:::

::: tp-index {ref="sicp-index-0d5b29acc64a1ac1" title="exchanging balances" sort-key="exchanging balances" parent="sicp-index-7933d1cd29dce6eb"}
:::

::: tp-index {ref="sicp-index-ebeef2ba4cfdc9e6" title="exchange" sort-key="exchange"}
:::

::: tp-index {ref="sicp-index-6e0bca50a95e57e7" title="make_account_and_serializer" sort-key="make account and serializer"}
:::

::: tp-index {ref="sicp-index-6758e9ecb925f6c4" title="deposit, with external serializer" sort-key="deposit"}
:::

::: tp-index {ref="sicp-index-1063af535b6dc7ef" title="serialized_exchange" sort-key="serialized exchange"}
:::

::: tp-index {ref="sicp-index-e5e80a1ce2486422" title="transferring money" sort-key="transferring money" parent="sicp-index-7933d1cd29dce6eb"}
:::

::: tp-index {ref="sicp-index-459e80edc55f6bc5" title="implementing" sort-key="implementing" parent="sicp-index-6ae7281146b0a890"}
:::

::: tp-index {ref="sicp-index-9094a0aae19a1860" title="mutex" sort-key="mutex"}
:::

::: tp-index {ref="sicp-index-34b619c90a800121" title="acquire a mutex" sort-key="acquire a mutex"}
:::

::: tp-index {ref="sicp-index-30c825cbbff2de66" title="release a mutex" sort-key="release a mutex"}
:::

::: tp-index {ref="sicp-index-6f3d1a39c3a20f3a" title="mutual exclusion" sort-key="mutual exclusion"}
:::

::: tp-index {ref="sicp-index-d49e8b42add734c4" title="semaphore" sort-key="semaphore"}
:::

::: tp-index {ref="sicp-index-c1fc2a6003040fc7" title="THE Multiprogramming System" sort-key="THE Multiprogramming System"}
:::

::: tp-index {ref="sicp-index-9271c13c537dc18b" title="Technological University of Eindhoven" sort-key="Technological University of Eindhoven"}
:::

::: tp-index {ref="sicp-index-15c4555c8f5e33fe" title="Dijkstra, Edsger Wybe" sort-key="Dijkstra, Edsger Wybe"}
:::

::: tp-index {ref="sicp-index-a437745e63c08a4c" title="P operation on semaphore" sort-key="P"}
:::

::: tp-index {ref="sicp-index-f3eaa527c1dba40d" title="V operation on semaphore" sort-key="V"}
:::

::: tp-index {ref="sicp-index-c6f080a12026f6e6" title="make_serializer" sort-key="make serializer"}
:::

::: tp-index {ref="sicp-index-e657f09f12b02176" title="cell, in serializer implementation" sort-key="cell, in serializer implementation"}
:::

::: tp-index {ref="sicp-index-803af623b1b9824b" title="blocked process" sort-key="blocked process"}
:::

::: tp-index {ref="sicp-index-00406ce874897d27" title="busy-waiting" sort-key="busy waiting"}
:::

::: tp-index {ref="sicp-index-5e4dd32e9ba9bc52" title="make_mutex" sort-key="make mutex"}
:::

::: tp-index {ref="sicp-index-43e966187900b585" title="test_and_set" sort-key="test and set"}
:::

::: tp-index {ref="sicp-index-555a207a282690c9" title="atomic requirement for test-and-set!" sort-key="atomic requirement for test and set!"}
:::

::: tp-index {ref="sicp-index-5f8568f57185f547" title="time slicing" sort-key="time slicing"}
:::

::: tp-index {ref="sicp-index-e5255ade0b6b7232" title="without_interrupts" sort-key="without interrupts"}
:::

::: tp-index {ref="sicp-index-b7a3ccc661fa56f1" title="without-interrupts" sort-key="without" parent="sicp-index-22307e4abf1b8ad1"}
:::

::: tp-index {ref="sicp-index-22307e4abf1b8ad1" title="MIT Scheme" sort-key="MIT Scheme"}
:::

::: tp-index {ref="sicp-index-b222676369505bb6" title="test-and-set!" sort-key="test-and-set!"}
:::

::: tp-index {ref="sicp-index-6bb83e9f357d9684" title="atomic operations supported in hardware" sort-key="atomic operations supported in hardware"}
:::

::: tp-index {ref="sicp-index-16cd31c304119616" title="arbiter" sort-key="arbiter"}
:::

::: tp-index {ref="sicp-index-d3d9c2ecd0f5b91c" title="Buridan, Jean" sort-key="Buridan, Jean"}
:::

::: tp-index {ref="sicp-index-5ee2f073ca519a17" title="Aristotle's De caelo (Buridan's commentary on)" sort-key="Aristotle's De caelo (Buridan's commentary on)"}
:::

::: tp-index {ref="sicp-index-b960f54c69133d8b" title="dog, perfectly rational behavior of" sort-key="dog, perfectly rational behavior of"}
:::

::: tp-index {ref="sicp-index-a076bff3f02a250b" title="of size n" sort-key="of size n" parent="sicp-index-d49e8b42add734c4"}
:::

::: tp-index {ref="sicp-index-1f3eb5b53020e66b" title="deadlock" sort-key="deadlock" parent="sicp-index-cee1ed48ad757ca8"}
:::

::: tp-index {ref="sicp-index-bd3b5ca26028074e" title="deadlock" sort-key="deadlock"}
:::

::: tp-index {ref="sicp-index-8e251663876c5622" title="avoidance" sort-key="avoidance" parent="sicp-index-bd3b5ca26028074e"}
:::

::: tp-index {ref="sicp-index-3da9a8c4ce76e41c" title="recovery" sort-key="recovery" parent="sicp-index-bd3b5ca26028074e"}
:::

::: tp-index {ref="sicp-index-4fa19b1aab428cb8" title="Havender, J." sort-key="Havender, J."}
:::

::: tp-index {ref="sicp-index-17a3437008158fb1" title="Gray, Jim" sort-key="Gray, Jim"}
:::

::: tp-index {ref="sicp-index-fe2239a3dcb0f1ac" title="Reuter, Andreas" sort-key="Reuter, Andreas"}
:::

::: tp-index {ref="sicp-index-3bb1793cc5f7293d" title="with deadlock avoidance" sort-key="with deadlock avoidance" parent="sicp-index-1063af535b6dc7ef"}
:::

::: tp-index {ref="sicp-index-cac6f7bfcf5cbf38" title="barrier synchronization" sort-key="barrier synchronization"}
:::

::: tp-index {ref="sicp-index-f7fcde5a4fdb6bc8" title="PowerPC" sort-key="PowerPC"}
:::

::: tp-index {ref="sicp-index-c7ea0ba5791e4cd7" title="SYNC" sort-key="SYNC"}
:::

::: tp-index {ref="sicp-index-5067a90b50a2e7c1" title="EIEIO" sort-key="EIEIO"}
:::

::: tp-index {ref="sicp-index-fb23315e6c8ac49d" title="credit-card accounts, international" sort-key="credit card accounts, international"}
:::

::: tp-index {ref="sicp-index-b1e9d1204e072b3a" title="communication and" sort-key="communication and" parent="sicp-index-8a696a3750bb1222"}
:::

::: tp-index {ref="sicp-index-7333628f77bddceb" title="Lamport, Leslie" sort-key="Lamport, Leslie"}
:::

::: tp-index {ref="sicp-index-eb76782d70ddcfca" title="relativity, theory of" sort-key="relativity, theory of"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="DIJ68A" label="Dijkstra 1968a" id="bib-dij68a"}
Dijkstra, Edsger W. 1968a. The structure of the "THE" multiprogramming system. *Communications of the ACM* 11(5):341–346.
:::

::: tp-biblio {ref="SICP-BIB-19" label="Dijkstra 1968b" id="bib-sicp-bib-19"}
Dijkstra, Edsger W. 1968b. Cooperating sequential processes. In *Programming Languages*, edited by F. Genuys. New York: Academic Press, pp. 43–112.
:::

::: tp-biblio {ref="HAV68" label="Havender 1968" id="bib-hav68"}
Havender, J. 1968. Avoiding deadlocks in multi-tasking systems. *IBM Systems Journal* 7(2):74–84.
:::

::: tp-biblio {ref="GRA93" label="Gray 1993" id="bib-gra93"}
Gray, Jim, and Andreas Reuter. 1993. *Transaction Processing: Concepts and Models.* San Mateo, CA: Morgan-Kaufman.
:::

::: tp-biblio {ref="SICP-BIB-64" label="Lamport 1978" id="bib-sicp-bib-64"}
Lamport, Leslie. 1978. Time, clocks, and the ordering of events in a distributed system. *Communications of the ACM* 21(7):558–565.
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
