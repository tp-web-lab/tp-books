---
exerciseNumbering:
  enabled: true
  start: 1
  prefix: "5."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [5, 1]
figureNumbering:
  enabled: true
  start: 1
  prefix: "5."
math: latexmath
---

## Designing Register Machines:tp-ref:{href="!sicp-index-0228c95078781dc5" silent id="index-occ-2966" data-index-range="start"}:tp-ref:{href="!sicp-index-9879b7bb209f2682" silent id="index-occ-2967" data-index-range="start"}:tp-ref:{href="!sicp-index-dc02f7b7517adcdc" silent id="index-occ-2968" data-index-range="start"}:tp-ref:{href="!sicp-index-9898bf7e07eb84c6" silent id="index-occ-2969" data-index-range="start"}:tp-ref:{href="!sicp-index-08fe003318594cce" silent id="index-occ-2970" data-index-range="start"}:tp-ref:{href="!sicp-index-775df60fa4414c27" silent id="index-occ-2971" data-index-range="start"} {#5.1-designing-register-machines}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 470](original/sicp.pdf#page=470)

To design a register machine, we must design its *data paths* (registers and operations) and the *controller* that sequences these operations. To illustrate the design of a simple register machine, let us examine Euclid's Algorithm, which is used to compute:tp-ref:{href="!sicp-index-c3f8965db377b7df" silent id="index-occ-2972" data-index-range="start"} the greatest common divisor (GCD) of two integers. As we saw in section 1.2.5,:tp-ref:{href="!sicp-index-1ca5c2184339b6de" silent id="index-occ-2973"} Euclid's Algorithm can be carried out by an iterative process, as specified by the following procedure:

```scheme
(define (gcd a b)
  (if (= b 0)
      a
      (gcd b (remainder a b))))
```

A machine to carry out this algorithm must keep track of two numbers, :latexmath:`a` and :latexmath:`b`, so let us assume that these numbers are stored in two registers with those names. The basic operations required are testing whether the contents of register `b` is zero and computing the remainder of the contents of register `a` divided by the contents of register `b`. The remainder operation is a complex process, but assume for the moment that we have a primitive device that computes remainders. On each cycle of the GCD algorithm, the contents of register `a` must be replaced by the contents of register `b`, and the contents of `b` must be replaced by the remainder of the old contents of `a` divided by the old contents of `b`. It would be convenient if these replacements could be done simultaneously, but in our model of register machines we will assume that only one register can be assigned a new value at each step. To accomplish the replacements, our machine will use a third "temporary" register, which we call `t`. (First the remainder will be placed in `t`, then the contents of `b` will be placed in `a`, and finally the remainder stored in `t` will be placed in `b`.)

We can illustrate the registers and operations required for this machine by using the:tp-ref:{href="!sicp-index-efa165bf734ad132" silent id="index-occ-2974"}:tp-ref:{href="!sicp-index-66e7ca25f6e8cd28" silent id="index-occ-2975"} data-path diagram shown in figure 5.1. In this diagram, the registers (`a`, `b`, and `t`) are represented by rectangles. Each way to assign a value to a register is indicated by an arrow with an `X` behind the head, pointing from the source of data to the register. We can think of the `X` as a button that, when pushed, allows the value at the source to "flow" into the designated register. The label next to each button is the name we will use to refer to the button. The names are arbitrary, and can be chosen to have mnemonic value (for example, `a<-b` denotes pushing the button that assigns the contents of register `b` to register `a`). The source of data for a register can be another register (as in the `a<-b` assignment), an operation result (as in the `t<-r` assignment), or a constant (a built-in value that cannot be changed, represented in a data-path diagram by a triangle containing the constant).

An operation that computes a value from constants and the contents of registers is represented in a data-path diagram by a trapezoid containing a name for the operation. For example, the box marked `rem` in figure 5.1 represents an operation that computes the remainder of the contents of the registers `a` and `b` to which it is attached. Arrows (without buttons) point from the input registers and constants to the box, and arrows connect the operation's output value to registers. A test is represented by a circle containing a name for the test. For example, our GCD machine has an operation that tests whether the contents of register `b` is zero. A:tp-ref:{href="!sicp-index-0013910b3a389801" silent id="index-occ-2976"}:tp-ref:{href="!sicp-index-641dc22bcb7dde49" silent id="index-occ-2977"} test also has arrows from its input registers and constants, but it has no output arrows; its value is used by the controller rather than by the data paths. Overall, the data-path diagram shows the registers and operations that are required for the machine and how they must be connected. If we view the arrows as wires and the `X` buttons as switches, the data-path diagram is very like the wiring diagram for a machine that could be constructed from electrical components.



:::::::: figure {id="sicp-figure-5-1" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig5.1a.std.svg)

::::::: figcaption
Data paths for a GCD machine.
:::::::
::::::::



In order for the data paths to actually compute GCDs, the buttons must be pushed in the correct sequence. We will describe this sequence in terms of a:tp-ref:{href="!sicp-index-9f5ea3cc6f1c01f3" silent id="index-occ-2978"}:tp-ref:{href="!sicp-index-e83f698022570c1a" silent id="index-occ-2979"} controller diagram, as illustrated in figure 5.2. The elements of the controller diagram indicate how the data-path components should be operated. The rectangular boxes in the controller diagram identify data-path buttons to be pushed, and the arrows describe the sequencing from one step to the next. The diamond in the diagram represents a decision. One of the two sequencing arrows will be followed, depending on the value of the data-path test identified in the diamond. We can interpret the controller in terms of a physical analogy: Think of the diagram as a maze in which a marble is rolling. When the marble rolls into a box, it pushes the data-path button that is named by the box. When the marble rolls into a decision node (such as the test for `b`:latexmath:`\, =0`), it leaves the node on the path determined by the result of the indicated test. Taken together, the data paths and the controller completely describe a machine for computing GCDs. We start the controller (the rolling marble) at the place marked `start`, after placing numbers in registers `a` and `b`. When the controller reaches `done`, we will find the value of the GCD in register `a`.:tp-ref:{href="!sicp-index-c3f8965db377b7df" silent id="index-occ-2980" data-index-range="end"}


:strong:` `{id="sicp-exercise-5-1" data-sicp-exercise data-numbering="exercise"} Design a register machine to compute:tp-ref:{href="!sicp-index-c4226787db1f358e" silent id="index-occ-2981"} factorials using the iterative algorithm specified by the following procedure. Draw data-path and controller diagrams for this machine.

```scheme
(define (factorial n)
  (define (iter product counter)
    (if (> counter n)
        product
        (iter (* counter product)
              (+ counter 1))))
  (iter 1 1))
```
:tp-ref:{href="!sicp-index-9898bf7e07eb84c6" silent id="index-occ-2982" data-index-range="end"}:tp-ref:{href="!sicp-index-08fe003318594cce" silent id="index-occ-2983" data-index-range="end"}:tp-ref:{href="!sicp-index-9879b7bb209f2682" silent id="index-occ-2984" data-index-range="end"}:tp-ref:{href="!sicp-index-dc02f7b7517adcdc" silent id="index-occ-2985" data-index-range="end"}:tp-ref:{href="!sicp-index-775df60fa4414c27" silent id="index-occ-2986" data-index-range="end"}

### A Language for Describing Register Machines:tp-ref:{href="!sicp-index-38f2fe4e4868e2f9" silent id="index-occ-2987" data-index-range="start"} {#5.1.1-a-language-for-describing-register-machines}

Data-path and controller diagrams are adequate for representing simple machines such as GCD, but they are unwieldy for describing large machines such as a Lisp interpreter. To make it possible to deal with complex machines, we will create a language that presents, in textual form, all the information given by the data-path and controller diagrams. We will start with a notation that directly mirrors the diagrams.

We define the data paths of a machine by describing the registers and the operations. To describe a register, we give it a name and specify the buttons that control assignment to it. We give each of these buttons a name and specify the source of the data that enters the register under the button's control. (The source is a register, a constant, or an operation.) To describe an operation, we give it a name and specify its inputs (registers or constants).

We define the controller of a machine as a sequence of:tp-ref:{href="!sicp-index-bb6fe55d4d1c8ad1" silent id="index-occ-2988"} *instructions* together with:tp-ref:{href="!sicp-index-cfb973c75deaa789" silent id="index-occ-2989"} *labels* that identify:tp-ref:{href="!sicp-index-b29694a1d1a04c18" silent id="index-occ-2990"} *entry points* in the sequence. An instruction is one of the following:
- The name of a data-path button to push to assign a value to a register. (This corresponds to a box in the controller diagram.)
- A:tp-ref:{href="!sicp-index-80c3b80d152da222" silent id="index-occ-2991"}:tp-ref:{href="!sicp-index-cea6a9b78f1e4c73" silent id="index-occ-2992"} `test` instruction, which performs a specified test.
- A:tp-ref:{href="!sicp-index-e0812636cb4f6b80" silent id="index-occ-2993"}:tp-ref:{href="!sicp-index-3ff4f5f2e2003ca0" silent id="index-occ-2994"}:tp-ref:{href="!sicp-index-cfb973c75deaa789" silent id="index-occ-2995"}:tp-ref:{href="!sicp-index-16cf1eea8e158202" silent id="index-occ-2996"} conditional branch (`branch` instruction) to a location indicated by a controller label, based on the result of the previous test. (The test and branch together correspond to a diamond in the controller diagram.) If the test is false, the controller should continue with the next instruction in the sequence. Otherwise, the controller should continue with the instruction after the label.
- An:tp-ref:{href="!sicp-index-7c2166dc0d98b50b" silent id="index-occ-2997"}:tp-ref:{href="!sicp-index-a82ebae44a15703a" silent id="index-occ-2998"} unconditional branch (`goto` instruction) naming a controller label at which to continue execution.



:::::::: figure {id="sicp-figure-5-2" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig5.2.std.svg)

::::::: figcaption
Controller for a GCD machine.
:::::::
::::::::



The machine starts at the beginning of the controller instruction sequence and stops when execution reaches the end of the sequence. Except when a branch changes the flow of control, instructions are executed in the order in which they are listed.

Figure 5.3 shows the GCD machine described in this way. This example only hints at the generality of these descriptions, since the GCD machine is a very simple case: Each register has only one button, and each button and test is used only once in the controller.

Unfortunately, it is difficult to read such a description. In order to understand the controller instructions we must constantly refer back to the definitions of the button names and the operation names, and to understand what the buttons do we may have to refer to the definitions of the operation names. We will thus transform our notation to combine the information from the data-path and controller descriptions so that we see it all together.

To obtain this form of description, we will replace the arbitrary button and operation names by the definitions of their behavior. That is, instead of saying (in the controller) "Push button `t<-r`" and separately saying (in the data paths) "Button `t<-r` assigns the value of the `rem` operation to register `t`" and "The `rem` operation's inputs are the contents of registers:tp-ref:{href="!sicp-index-fb4ac2b0f334d2f9" silent id="index-occ-2999"}:tp-ref:{href="!sicp-index-24f6910dc29df02a" silent id="index-occ-3000"}:tp-ref:{href="!sicp-index-89336e3a74258d08" silent id="index-occ-3001"}:tp-ref:{href="!sicp-index-b08467976672ddfe" silent id="index-occ-3002"}:tp-ref:{href="!sicp-index-a48c956cba438739" silent id="index-occ-3003"}:tp-ref:{href="!sicp-index-a6174fba6e4b7474" silent id="index-occ-3004"} `a` and `b`," we will say (in the controller) "Push the button that assigns to register `t` the value of the `rem` operation on the contents of registers `a` and `b`." Similarly, instead of saying (in the controller) "Perform the `=` test" and separately saying (in the data paths) "The `=` test operates on the contents of register `b` and the constant 0," we will say "Perform the `=` test on the:tp-ref:{href="!sicp-index-1fd954ee5cf7f37c" silent id="index-occ-3005"}:tp-ref:{href="!sicp-index-daa673063804b320" silent id="index-occ-3006"} contents of register `b` and the constant 0." We will omit the data-path description, leaving only the controller sequence. Thus, the GCD machine is described as follows:

```scheme
(controller
 test-b
   (test (op =) (reg b) (const 0))
   (branch (label gcd-done))
   (assign t (op rem) (reg a) (reg b))
   (assign a (reg b))
   (assign b (reg t))
   (goto (label test-b))
 gcd-done)
```

This form of description is easier to read than the kind illustrated in figure 5.3, but it also has disadvantages:
- It is more verbose for large machines, because complete descriptions of the data-path elements are repeated whenever the elements are mentioned in the controller instruction sequence. (This is not a problem in the GCD example, because each operation and button is used only once.) Moreover, repeating the data-path descriptions obscures the actual data-path structure of the machine; it is not obvious for a large machine how many registers, operations, and buttons there are and how they are interconnected.
- Because the controller instructions in a machine definition look like Lisp expressions, it is easy to forget that they are not arbitrary Lisp expressions. They can notate only legal machine operations. For example, operations can operate directly only on constants and the contents of registers, not on the results of other operations.
In spite of these disadvantages, we will use this register-machine language throughout this chapter, because we will be more concerned with understanding controllers than with understanding the elements and connections in data paths. We should keep in mind, however, that data-path design is crucial in designing real machines.

::: tp-scheme-playground-question {id="sicp-exercise-5-2" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-2.md"}
:::



#### Actions:tp-ref:{href="!sicp-index-68b8ed7819f0b1ba" silent id="index-occ-3008" data-index-range="start"}:tp-ref:{href="!sicp-index-9360bd69d4d744a0" silent id="index-occ-3009" data-index-range="start"} {.unnumbered}

Let us modify the GCD machine so that we can type in the numbers whose GCD we want and get the answer printed at our terminal. We will not discuss how to make a machine that can read and print, but will assume (as we do when we use `read` and `display` in Scheme) that they are available as primitive operations.:tp-ref:{href="^5-1"}

`Read` is like the operations we have been using in that it produces a value that can be stored in a register. But `read` does not take inputs from any registers; its value depends on something that happens outside the parts of the machine we are designing. We will allow our machine's operations to have such behavior, and thus will draw and notate the use of `read` just as we do any other operation that computes a value.



:::::::: figure {id="sicp-figure-5-3" data-sicp-figure data-numbering="figure"}
```scheme
(data-paths
 (registers
  ((name a)
   (buttons ((name a<-b) (source (register b)))))
  ((name b)
   (buttons ((name b<-t) (source (register t)))))
  ((name t)
   (buttons ((name t<-r) (source (operation rem))))))

 (operations
  ((name rem)
   (inputs (register a) (register b)))
  ((name =)
   (inputs (register b) (constant 0)))))

(controller
  test-b                           ; label
    (test =)                       ; test
    (branch (label gcd-done))      ; conditional branch
    (t<-r)                         ; button push
    (a<-b)                         ; button push
    (b<-t)                         ; button push
    (goto (label test-b))          ; unconditional branch
  gcd-done)                        ; label
```

::::::: figcaption
A specification of the GCD machine.
:::::::
::::::::



`Print`, on the other hand, differs from the operations we have been using in a fundamental way: It does not produce an output value to be stored in a register. Though it has an effect, this effect is not on a part of the machine we are designing. We will refer to this kind of operation as an *action*. We will represent an action in a data-path diagram just as we represent an operation that computes a value—as a trapezoid that contains the name of the action. Arrows point to the action box from any inputs (registers or constants). We also associate a button with the action. Pushing the button makes the action happen. To make a controller push an action button we use a new kind of instruction called:tp-ref:{href="!sicp-index-610afa99e8ff2a4c" silent id="index-occ-3010"}:tp-ref:{href="!sicp-index-67ef93d42986f8bd" silent id="index-occ-3011"} `perform`. Thus, the action of printing the contents of register `a` is represented in a controller sequence by the instruction

```scheme
(perform (op print) (reg a))
```

Figure 5.4 shows the data paths and controller for the new GCD machine. Instead of having the machine stop after printing the answer, we have made it start over, so that it repeatedly reads a pair of numbers, computes their GCD, and prints the result. This structure is like the driver loops we used in the interpreters of chapter 4.



:::::::: figure {id="sicp-figure-5-4" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig5.4c.std.svg)

```scheme
(controller
 gcd-loop
   (assign a (op read))
   (assign b (op read))
 test-b
   (test (op =) (reg b) (const 0))
   (branch (label gcd-done))
   (assign t (op rem) (reg a) (reg b))
   (assign a (reg b))
   (assign b (reg t))
   (goto (label test-b))
 gcd-done
   (perform (op print) (reg a))
   (goto (label gcd-loop)))
```

::::::: figcaption
A GCD machine that reads inputs and prints results.
:::::::
::::::::

:tp-ref:{href="!sicp-index-38f2fe4e4868e2f9" silent id="index-occ-3012" data-index-range="end"}:tp-ref:{href="!sicp-index-68b8ed7819f0b1ba" silent id="index-occ-3013" data-index-range="end"}:tp-ref:{href="!sicp-index-9360bd69d4d744a0" silent id="index-occ-3014" data-index-range="end"}

::::: tp-note {ref="5-1" number="1" id="note-5-1"}
This assumption glosses over a great deal of complexity. Usually a large portion of the implementation of a Lisp system is dedicated to making reading and printing work.
:::::

### Abstraction in Machine Design:tp-ref:{href="!sicp-index-fcbe4d5229de13c6" silent id="index-occ-3015" data-index-range="start"} {#5.1.2-abstraction-in-machine-design}

We will often define a machine to include "primitive" operations that are actually very complex. For example, in sections 5.4 and 5.5 we will treat Scheme's environment manipulations as primitive. Such abstraction is valuable because it allows us to ignore the details of parts of a machine so that we can concentrate on other aspects of the design. The fact that we have swept a lot of complexity under the rug, however, does not mean that a machine design is unrealistic. We can always replace the complex "primitives" by simpler primitive operations.

Consider the GCD machine. The machine has an instruction that computes the remainder of the contents of registers `a` and `b` and assigns the result to register `t`. If we want to construct the GCD machine without using a primitive remainder operation, we must specify how to compute remainders in terms of simpler operations, such as subtraction. Indeed, we can write a Scheme procedure that finds remainders in this way:

```scheme
(define (remainder n d)
  (if (< n d)
      n
      (remainder (- n d) d)))
```

We can thus replace the remainder operation in the GCD machine's data paths with a subtraction operation and a comparison test. Figure 5.5 shows the data paths and controller for the elaborated machine. The instruction



:::::::: figure {id="sicp-figure-5-5" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig5.5b.std.svg)

::::::: figcaption
Data paths and controller for the elaborated GCD machine.
:::::::
::::::::



```scheme
(assign t (op rem) (reg a) (reg b))
```

in the GCD controller definition is replaced by a sequence of instructions that contains a loop, as shown in figure 5.6.



:::::::: figure {id="sicp-figure-5-6" data-sicp-figure data-numbering="figure"}
```scheme
(controller
 test-b
   (test (op =) (reg b) (const 0))
   (branch (label gcd-done))
   (assign t (reg a))
 rem-loop
   (test (op <) (reg t) (reg b))
   (branch (label rem-done))
   (assign t (op -) (reg t) (reg b))
   (goto (label rem-loop))
 rem-done
   (assign a (reg b))
   (assign b (reg t))
   (goto (label test-b))
 gcd-done)
```

::::::: figcaption
Controller instruction sequence for the GCD machine in figure 5.5.
:::::::
::::::::



::: tp-scheme-playground-question {id="sicp-exercise-5-3" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-3.md"}
:::

:tp-ref:{href="!sicp-index-fcbe4d5229de13c6" silent id="index-occ-3017" data-index-range="end"}

### Subroutines:tp-ref:{href="!sicp-index-f96241f7b00c16e3" silent id="index-occ-3018" data-index-range="start"}:tp-ref:{href="!sicp-index-9152d5627f251acd" silent id="index-occ-3019" data-index-range="start"} {#5.1.3-subroutines}

When designing a machine to perform a computation, we would often prefer to arrange for components to be shared by different parts of the computation rather than duplicate the components. Consider a machine that includes two GCD computations—one that finds the GCD of the contents of registers `a` and `b` and one that finds the GCD of the contents of registers `c` and `d`. We might start by assuming we have a primitive `gcd` operation, then expand the two instances of `gcd` in terms of more primitive operations. Figure 5.7 shows just the GCD portions of the resulting machine's data paths, without showing how they connect to the rest of the machine. The figure also shows the corresponding portions of the machine's controller sequence.



:::::::: figure {id="sicp-figure-5-7" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig5.7b.std.svg)

::::::: figcaption
Portions of the data paths and controller sequence for a machine with two GCD computations.
:::::::
::::::::



This machine has two remainder operation boxes and two boxes for testing equality. If the duplicated components are complicated, as is the remainder box, this will not be an economical way to build the machine. We can avoid duplicating the data-path components by using the same components for both GCD computations, provided that doing so will not affect the rest of the larger machine's computation. If the values in registers `a` and `b` are not needed by the time the controller gets to `gcd-2` (or if these values can be moved to other registers for safekeeping), we can change the machine so that it uses registers `a` and `b`, rather than registers `c` and `d`, in computing the second GCD as well as the first. If we do this, we obtain the controller sequence shown in figure 5.8.

We have removed the duplicate data-path components (so that the data paths are again as in figure 5.1), but the controller now has two GCD sequences that differ only in their entry-point labels. It would be better to replace these two sequences by branches to a single sequence—a `gcd`*subroutine*—at the end of which we branch back to the correct place in the main instruction sequence. We can accomplish this as follows: Before branching to `gcd`, we place a distinguishing value (such as 0 or 1) into a special register,:tp-ref:{href="!sicp-index-007f3969c837b817" silent id="index-occ-3020"} `continue`. At the end of the `gcd` subroutine we return either to `after-gcd-1` or to `after-gcd-2`, depending on the value of the `continue` register. Figure 5.9 shows the relevant portion of the resulting controller sequence, which includes only a single copy of the `gcd` instructions.



:::::::: figure {id="sicp-figure-5-8" data-sicp-figure data-numbering="figure"}
gcd-1 (test (op =) (reg b) (const 0)) (branch (label after-gcd-1)) (assign t (op rem) (reg a) (reg b)) (assign a (reg b)) (assign b (reg t)) (goto (label gcd-1)) after-gcd-1 :latexmath:`\vdots` gcd-2 (test (op =) (reg b) (const 0)) (branch (label after-gcd-2)) (assign t (op rem) (reg a) (reg b)) (assign a (reg b)) (assign b (reg t)) (goto (label gcd-2)) after-gcd-2

::::::: figcaption
Portions of the controller sequence for a machine that uses the same data-path components for two different GCD computations.
:::::::
::::::::





:::::::: figure {id="sicp-figure-5-9" data-sicp-figure data-numbering="figure"}
gcd (test (op =) (reg b) (const 0)) (branch (label gcd-done)) (assign t (op rem) (reg a) (reg b)) (assign a (reg b)) (assign b (reg t)) (goto (label gcd)) gcd-done (test (op =) (reg continue) (const 0)) (branch (label after-gcd-1)) (goto (label after-gcd-2)) :latexmath:`\vdots` ;; Before branching to gcd from the first place where ;; it is needed, we place :latexmath:`0` in the continue register (assign continue (const 0)) (goto (label gcd)) after-gcd-1 :latexmath:`\vdots` ;; Before the second use of gcd, we place :latexmath:`1` in the continue register (assign continue (const 1)) (goto (label gcd)) after-gcd-2

::::::: figcaption
Using a `continue` register to avoid the duplicate controller sequence in figure 5.8.
:::::::
::::::::



This is a reasonable approach for handling small problems, but it would be awkward if there were many instances of GCD computations in the controller sequence. To decide where to continue executing after the `gcd` subroutine, we would need tests in the data paths and branch instructions in the controller for all the places that use `gcd`. A more powerful method for implementing subroutines is to have the `continue` register hold the label of the entry point in the controller sequence at which execution should continue when the subroutine is finished. Implementing this strategy requires a new kind of connection between the data paths and the controller of a register machine: There must be a way to assign to a register a label in the controller sequence in such a way that this value can be fetched from the register and used to continue execution at the designated entry point.

To reflect this ability, we will extend the:tp-ref:{href="!sicp-index-7817526b3b6ec753" silent id="index-occ-3021"} `assign` instruction of the register-machine language to allow a register to be assigned as value a label from the controller sequence (as a special kind of constant). We will also extend the `goto` instruction to allow execution to continue at the entry point described by the contents of a register rather than only at an entry point described by a constant label. Using these new constructs we can terminate the `gcd` subroutine with a branch to the location stored in the `continue` register. This leads to the controller sequence shown in figure 5.10.



:::::::: figure {id="sicp-figure-5-10" data-sicp-figure data-numbering="figure"}
gcd (test (op =) (reg b) (const 0)) (branch (label gcd-done)) (assign t (op rem) (reg a) (reg b)) (assign a (reg b)) (assign b (reg t)) (goto (label gcd)) gcd-done (goto (reg continue)) :latexmath:`\vdots` ;; Before calling gcd, we assign to continue ;; the label to which gcd should return. (assign continue (label after-gcd-1)) (goto (label gcd)) after-gcd-1 :latexmath:`\vdots` ;; Here is the second call to gcd, with a different continuation. (assign continue (label after-gcd-2)) (goto (label gcd)) after-gcd-2

::::::: figcaption
Assigning labels to the `continue` register simplifies and generalizes the strategy shown in figure 5.9.
:::::::
::::::::



A machine with more than one subroutine could use multiple continuation registers (e.g., `gcd-continue`, `factorial-continue`) or we could have all subroutines share a single `continue` register. Sharing is more economical, but we must be careful if we have a subroutine (`sub1`) that calls another subroutine (`sub2`). Unless `sub1` saves the contents of `continue` in some other register before setting up `continue` for the call to `sub2`, `sub1` will not know where to go when it is finished. The mechanism developed in the next section to handle recursion also provides a better solution to this problem of nested subroutine calls.:tp-ref:{href="!sicp-index-f96241f7b00c16e3" silent id="index-occ-3022" data-index-range="end"}:tp-ref:{href="!sicp-index-9152d5627f251acd" silent id="index-occ-3023" data-index-range="end"}

### Using a Stack to Implement Recursion:tp-ref:{href="!sicp-index-50824181d3c8f761" silent id="index-occ-3024" data-index-range="start"}:tp-ref:{href="!sicp-index-417af95edc08c292" silent id="index-occ-3025" data-index-range="start"}:tp-ref:{href="!sicp-index-40c2a73200e6191c" silent id="index-occ-3026" data-index-range="start"} {#5.1.4-using-a-stack-to-implement-recursion}

With the ideas illustrated so far, we can implement any:tp-ref:{href="!sicp-index-d522989edd0b0d25" silent id="index-occ-3027"} iterative process by specifying a register machine that has a register corresponding to each state variable of the process. The machine repeatedly executes a controller loop, changing the contents of the registers, until some termination condition is satisfied. At each point in the controller sequence, the state of the machine (representing the state of the iterative process) is completely determined by the contents of the registers (the values of the state variables).

Implementing:tp-ref:{href="!sicp-index-3960d7f979186031" silent id="index-occ-3028"}:tp-ref:{href="!sicp-index-84b26694dca1b6bd" silent id="index-occ-3029"}:tp-ref:{href="!sicp-index-d91ea504c003ffe7" silent id="index-occ-3030" data-index-range="start"} recursive processes, however, requires an additional mechanism. Consider the following recursive method for computing factorials, which we first examined in section 1.2.1:

```scheme
(define (factorial n)
  (if (= n 1)
      1
      (* (factorial (- n 1)) n)))
```

As we see from the procedure, computing :latexmath:`n!` requires computing :latexmath:`(n-1)!`. Our GCD machine, modeled on the procedure

```scheme
(define (gcd a b)
  (if (= b 0)
      a
      (gcd b (remainder a b))))
```

similarly had to compute another GCD. But there is an important difference between the `gcd`procedure, which reduces the original computation to a new GCD computation, and `factorial`, which requires computing another factorial as a subproblem. In GCD, the answer to the new GCD computation is the answer to the original problem. To compute the next GCD, we simply place the new arguments in the input registers of the GCD machine and reuse the machine's data paths by executing the same controller sequence. When the machine is finished solving the final GCD problem, it has completed the entire computation.

In the case of factorial (or any recursive process) the answer to the new factorial subproblem is not the answer to the original problem. The value obtained for :latexmath:`(n-1)!` must be multiplied by :latexmath:`n` to get the final answer. If we try to imitate the GCD design, and solve the factorial subproblem by decrementing the `n` register and rerunning the factorial machine, we will no longer have available the old value of `n` by which to multiply the result. We thus need a second factorial machine to work on the subproblem. This second factorial computation itself has a factorial subproblem, which requires a third factorial machine, and so on. Since each factorial machine contains another factorial machine within it, the total machine contains an infinite nest of similar machines and hence cannot be constructed from a fixed, finite number of parts.

Nevertheless, we can implement the factorial process as a register machine if we can arrange to use the same components for each nested instance of the machine. Specifically, the machine that computes :latexmath:`n!` should use the same components to work on the subproblem of computing :latexmath:`(n-1)!`, on the subproblem for :latexmath:`(n-2)!`, and so on. This is plausible because, although the factorial process dictates that an unbounded number of copies of the same machine are needed to perform a computation, only one of these copies needs to be active at any given time. When the machine encounters a recursive subproblem, it can suspend work on the main problem, reuse the same physical parts to work on the subproblem, then continue the suspended computation.

In the subproblem, the contents of the registers will be different than they were in the main problem. (In this case the `n` register is decremented.) In order to be able to continue the suspended computation, the machine must save the contents of any registers that will be needed after the subproblem is solved so that these can be restored to continue the suspended computation. In the case of factorial, we will save the old value of `n`, to be restored when we are finished computing the factorial of the decremented `n` register.:tp-ref:{href="^5-2"}

Since there is no a priori limit on the depth of nested recursive calls, we may need to save an arbitrary number of register values. These values must be restored in the reverse of the order in which they were saved, since in a nest of recursions the last subproblem to be entered is the first to be finished. This dictates the use of a *stack*, or "last in, first out" data structure, to save register values. We can extend the register-machine language to include a stack by adding two kinds of instructions: Values are placed on the stack using a:tp-ref:{href="!sicp-index-8e99b95c68820398" silent id="index-occ-3031"}:tp-ref:{href="!sicp-index-2ee9e47387bc750a" silent id="index-occ-3032"} `save` instruction and restored from the stack using a:tp-ref:{href="!sicp-index-22222081ccac7188" silent id="index-occ-3033"}:tp-ref:{href="!sicp-index-1f20c013a1cdb7ee" silent id="index-occ-3034"} `restore` instruction. After a sequence of values has been `save`d on the stack, a sequence of `restore`s will retrieve these values in reverse order.:tp-ref:{href="^5-3"}

With the aid of the stack, we can reuse a single copy of the factorial machine's data paths for each factorial subproblem. There is a similar design issue in reusing the controller sequence that operates the data paths. To reexecute the factorial computation, the controller cannot simply loop back to the beginning, as with an iterative process, because after solving the :latexmath:`(n-1)!` subproblem the machine must still multiply the result by :latexmath:`n`. The controller must suspend its computation of :latexmath:`n!`, solve the :latexmath:`(n-1)!` subproblem, then continue its computation of :latexmath:`n!`. This view of the factorial computation suggests the use of the subroutine mechanism described in section 5.1.3, which has the controller use a:tp-ref:{href="!sicp-index-250d70844772a485" silent id="index-occ-3035"} `continue` register to transfer to the part of the sequence that solves a subproblem and then continue where it left off on the main problem. We can thus make a factorial subroutine that returns to the entry point stored in the `continue` register. Around each subroutine call, we save and restore `continue` just as we do the `n` register, since each "level" of the factorial computation will use the same `continue` register. That is, the factorial subroutine must put a new value in `continue` when it calls itself for a subproblem, but it will need the old value in order to return to the place that called it to solve a subproblem.



:::::::: figure {id="sicp-figure-5-11" data-sicp-figure data-numbering="figure"}
:tp-ref:{href="!sicp-index-d91ea504c003ffe7" silent id="index-occ-3036"}

![](docs/img_javascript/Fig5.11b.std.svg)

::::::: figcaption
A recursive factorial machine.
:::::::
::::::::



Figure 5.12 shows the data paths and controller for a machine that implements the recursive `factorial`procedure. The machine has a stack and three registers, called `n`, `val`, and `continue`. To simplify the data-path diagram, we have not named the register-assignment buttons, only the stack-operation buttons (`sc` and `sn` to save registers, `rc` and `rn` to restore registers). To operate the machine, we put in register `n` the number whose factorial we wish to compute and start the machine. When the machine reaches `fact-done`, the computation is finished and the answer will be found in the `val` register. In the controller sequence, `n` and `continue` are saved before each recursive call and restored upon return from the call. Returning from a call is accomplished by branching to the location stored in `continue`. `Continue` is initialized when the machine starts so that the last return will go to `fact-done`. The `val` register, which holds the result of the factorial computation, is not saved before the recursive call, because the old contents of `val` is not useful after the subroutine returns. Only the new value, which is the value produced by the subcomputation, is needed.:tp-ref:{href="!sicp-index-d91ea504c003ffe7" silent id="index-occ-3037" data-index-range="end"}

Although in principle the factorial computation requires an infinite machine, the machine in figure 5.12 is actually finite except for the stack, which is potentially unbounded. Any particular physical implementation of a stack, however, will be of finite size, and this will limit the depth of recursive calls that can be handled by the machine. This implementation of factorial illustrates the general strategy for realizing recursive algorithms as ordinary register machines augmented by stacks. When a recursive subproblem is encountered, we save on the stack the registers whose current values will be required after the subproblem is solved, solve the recursive subproblem, then restore the saved registers and continue execution on the main problem. The `continue` register must always be saved. Whether there are other registers that need to be saved depends on the particular machine, since not all recursive computations need the original values of registers that are modified during solution of the subproblem (see exercise 5.4).

#### A double recursion {.unnumbered}

Let us examine a more complex recursive process, the tree-recursive computation of the:tp-ref:{href="!sicp-index-25edebc8f2ed90b0" silent id="index-occ-3038"} Fibonacci numbers, which we introduced in section 1.2.2:

```scheme
(define (fib n)
  (if (< n 2)
      n
      (+ (fib (- n 1)) (fib (- n 2)))))
```

Just as with factorial, we can implement the recursive Fibonacci computation as a register machine with registers `n`, `val`, and `continue`. The machine is more complex than the one for factorial, because there are two places in the controller sequence where we need to perform recursive calls—once to compute Fib:latexmath:`(n-1)` and once to compute Fib:latexmath:`(n-2)`. To set up for each of these calls, we save the registers whose values will be needed later, set the `n` register to the number whose Fib we need to compute recursively (:latexmath:`n-1` or :latexmath:`n-2`), and assign to `continue` the entry point in the main sequence to which to return (`afterfib-n-1` or `afterfib-n-2`, respectively). We then go to `fib-loop`. When we return from the recursive call, the answer is in `val`. Figure 5.13 shows the controller sequence for this machine.



:::::::: figure {id="sicp-figure-5-12" data-sicp-figure data-numbering="figure"}
:tp-ref:{href="!sicp-index-d91ea504c003ffe7" silent id="index-occ-3039"}

![](docs/img_original/Fig5.11b.std.svg)

```scheme
(controller
   (assign continue (label fact-done))     ; set up final return address
 fact-loop
   (test (op =) (reg n) (const 1))
   (branch (label base-case))
   ;; Set up for the recursive call by saving n and continue.
   ;; Set up continue so that the computation will continue
   ;; at after-fact when the subroutine returns.
   (save continue)
   (save n)
   (assign n (op -) (reg n) (const 1))
   (assign continue (label after-fact))
   (goto (label fact-loop))
 after-fact
   (restore n)
   (restore continue)
   (assign val (op *) (reg n) (reg val))   ; val now contains $n(n-1)!$
   (goto (reg continue))                   ; return to caller
 base-case
   (assign val (const 1))                  ; base case: $1!=1$
   (goto (reg continue))                   ; return to caller
 fact-done)
```

::::::: figcaption
A recursive factorial machine.
:::::::
::::::::





:::::::: figure {id="sicp-figure-5-13" data-sicp-figure data-numbering="figure"}
:tp-ref:{href="!sicp-index-25edebc8f2ed90b0" silent id="index-occ-3040"}

(controller (assign continue (label fib-done)) fib-loop (test (op <) (reg n) (const 2)) (branch (label immediate-answer)) ;; set up to compute :latexmath:`{\textrm{Fib}}(n-1)` (save continue) (assign continue (label afterfib-n-1)) (save n) ; save old value of :latexmath:`n` (assign n (op -) (reg n) (const 1)) ; clobber :latexmath:`n` to :latexmath:`n-1` (goto (label fib-loop)) ; perform recursive call afterfib-n-1 ; upon return, val contains :latexmath:`{\textrm{Fib}}(n-1)` (restore n) (restore continue) ;; set up to compute :latexmath:`{\textrm{Fib}}(n-2)` (assign n (op -) (reg n) (const 2)) (save continue) (assign continue (label afterfib-n-2)) (save val) ; save :latexmath:`{\textrm{Fib}}(n-1)` (goto (label fib-loop)) afterfib-n-2 ; upon return, val contains :latexmath:`{\textrm{Fib}}(n-2)` (assign n (reg val)) ; :latexmath:`n` now contains :latexmath:`{\textrm{Fib}}(n-2)` (restore val) ; val now contains :latexmath:`{\textrm{Fib}}(n-1)` (restore continue) (assign val ; :latexmath:`{\textrm{Fib}}(n-1)+{\textrm{Fib}}(n-2)` (op +) (reg val) (reg n)) (goto (reg continue)) ; return to caller, answer is in val immediate-answer (assign val (reg n)) ; base case: :latexmath:`{\textrm{Fib}}(n)=n` (goto (reg continue)) fib-done)

::::::: figcaption
Controller for a machine to compute Fibonacci numbers.
:::::::
::::::::



::: tp-scheme-playground-question {id="sicp-exercise-5-4" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-4.md"}
:::




:strong:` `{id="sicp-exercise-5-5" data-sicp-exercise data-numbering="exercise"} Hand-simulate the factorial and Fibonacci machines, using some nontrivial input (requiring execution of at least one recursive call). Show the contents of the stack at each significant point in the execution.


::: tp-scheme-playground-question {id="sicp-exercise-5-6" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-6.md"}
:::

:tp-ref:{href="!sicp-index-50824181d3c8f761" silent id="index-occ-3042" data-index-range="end"}:tp-ref:{href="!sicp-index-417af95edc08c292" silent id="index-occ-3043" data-index-range="end"}:tp-ref:{href="!sicp-index-40c2a73200e6191c" silent id="index-occ-3044" data-index-range="end"}

::::: tp-note {ref="5-2" number="2" id="note-5-2"}
One might argue that we don't need to save the old `n`; after we decrement it and solve the subproblem, we could simply increment it to recover the old value. Although this strategy works for factorial, it cannot work in general, since the old value of a register cannot always be computed from the new one.
:::::

::::: tp-note {ref="5-3" number="3" id="note-5-3"}
In section 5.3 we will see how to implement a stack in terms of more primitive operations.
:::::

### Instruction Summary:tp-ref:{href="!sicp-index-bb6fe55d4d1c8ad1" silent id="index-occ-3045"}:tp-ref:{href="!sicp-index-2b88d310cc50d6e9" silent id="index-occ-3046" data-index-range="start"} {#5.1.5-instruction-summary}

A controller instruction in our register-machine language has one of the following forms, where each *input*:latexmath:`_i` is either:tp-ref:{href="!sicp-index-a48c956cba438739" silent id="index-occ-3047"}:tp-ref:{href="!sicp-index-1fd954ee5cf7f37c" silent id="index-occ-3048"} `(reg register-name)` or `(const constant-value)`.

These instructions were introduced in section 5.1.1::tp-ref:{href="!sicp-index-7c2166dc0d98b50b" silent id="index-occ-3049"}:tp-ref:{href="!sicp-index-fb4ac2b0f334d2f9" silent id="index-occ-3050"}:tp-ref:{href="!sicp-index-89336e3a74258d08" silent id="index-occ-3051"}:tp-ref:{href="!sicp-index-610afa99e8ff2a4c" silent id="index-occ-3052"}:tp-ref:{href="!sicp-index-cea6a9b78f1e4c73" silent id="index-occ-3053"}:tp-ref:{href="!sicp-index-e0812636cb4f6b80" silent id="index-occ-3054"}:tp-ref:{href="!sicp-index-cfb973c75deaa789" silent id="index-occ-3055"}

(assign :latexmath:`register-name` (reg :latexmath:`register-name`)) (assign :latexmath:`register-name` (const :latexmath:`constant-value`)) (assign :latexmath:`register-name` (op :latexmath:`operation-name`) :latexmath:`input_{1}` :latexmath:`\ldots` :latexmath:`input_{n}`) (perform (op :latexmath:`operation-name`) :latexmath:`input_{1}` :latexmath:`\ldots` :latexmath:`input_{n}`) (test (op :latexmath:`operation-name`) :latexmath:`input_{1}` :latexmath:`\ldots` :latexmath:`input_{n}`) (branch (label :latexmath:`label-name`)) (goto (label :latexmath:`label-name`))

The use of registers to hold labels was introduced in section 5.1.3:

(assign :latexmath:`register-name` (label :latexmath:`label-name`)) (goto (reg :latexmath:`register-name`))

Instructions to use the stack were introduced in section 5.1.4::tp-ref:{href="!sicp-index-8e99b95c68820398" silent id="index-occ-3056"}:tp-ref:{href="!sicp-index-22222081ccac7188" silent id="index-occ-3057"}

(save :latexmath:`register-name`) (restore :latexmath:`register-name`)

The only kind of:tp-ref:{href="!sicp-index-1fd954ee5cf7f37c" silent id="index-occ-3058"}:tp-ref:{href="!sicp-index-caea286611087db9" silent id="index-occ-3059"} :latexmath:`\langle constant-value \rangle` we have seen so far is a number, but later we will use strings, symbols, and lists. For example, `(const "abc")` is the string `"abc"`, `(const abc)` is the symbol `abc`, `(const (a b c))` is the list `(a b c)`, and `(const ())` is the empty list.:tp-ref:{href="!sicp-index-0228c95078781dc5" silent id="index-occ-3060" data-index-range="end"}:tp-ref:{href="!sicp-index-2b88d310cc50d6e9" silent id="index-occ-3061" data-index-range="end"}



::: tp-index {ref="sicp-index-0228c95078781dc5" title="design of" sort-key="design of" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-73afcf57e535a553" title="register machine" sort-key="register machine"}
:::

::: tp-index {ref="sicp-index-9879b7bb209f2682" title="data paths" sort-key="data paths" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-dc02f7b7517adcdc" title="controller" sort-key="controller" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-9898bf7e07eb84c6" title="data paths for register machine" sort-key="data paths for register machine"}
:::

::: tp-index {ref="sicp-index-08fe003318594cce" title="controller for register machine" sort-key="controller for register machine" see-also='[{"ref":"sicp-index-2b88d310cc50d6e9","label":"register-machine language"}]'}
:::

::: tp-index {ref="sicp-index-775df60fa4414c27" title="in register machine" sort-key="in register machine" parent="sicp-index-8b5af50e6be2454c"}
:::

::: tp-index {ref="sicp-index-8b5af50e6be2454c" title="operation" sort-key="operation"}
:::

::: tp-index {ref="sicp-index-c3f8965db377b7df" title="register machine for" sort-key="register machine for" parent="sicp-index-169956c6fa1b4f13"}
:::

::: tp-index {ref="sicp-index-169956c6fa1b4f13" title="gcd" sort-key="gcd"}
:::

::: tp-index {ref="sicp-index-1ca5c2184339b6de" title="Euclid's Algorithm" sort-key="Euclid's Algorithm" see-also='[{"ref":"sicp-index-0c09be80a4ecfa09","label":"greatest common divisor"}]'}
:::

::: tp-index {ref="sicp-index-efa165bf734ad132" title="data-path diagram" sort-key="data path diagram" parent="sicp-index-9898bf7e07eb84c6"}
:::

::: tp-index {ref="sicp-index-66e7ca25f6e8cd28" title="data-path diagram" sort-key="data path diagram" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-0013910b3a389801" title="test operation in register machine" sort-key="test operation in register machine"}
:::

::: tp-index {ref="sicp-index-641dc22bcb7dde49" title="test operation" sort-key="test operation" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-9f5ea3cc6f1c01f3" title="controller diagram" sort-key="controller diagram" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-e83f698022570c1a" title="controller diagram" sort-key="controller diagram" parent="sicp-index-08fe003318594cce"}
:::

::: tp-index {ref="sicp-index-c4226787db1f358e" title="register machine for (iterative)" sort-key="register machine for (iterative)" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-57b3d915dafe4c1d" title="factorial" sort-key="factorial" see-also='[{"ref":"sicp-index-57b3d915dafe4c1d","label":"factorial"}]'}
:::

::: tp-index {ref="sicp-index-38f2fe4e4868e2f9" title="language for describing" sort-key="language for describing" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-bb6fe55d4d1c8ad1" title="instructions" sort-key="instructions" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-2b88d310cc50d6e9" title="register-machine language" sort-key="register machine language"}
:::

::: tp-index {ref="sicp-index-cfb973c75deaa789" title="label" sort-key="label" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-b29694a1d1a04c18" title="entry point" sort-key="entry point" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-80c3b80d152da222" title="test (in register machine)" sort-key="test"}
:::

::: tp-index {ref="sicp-index-cea6a9b78f1e4c73" title="test" sort-key="test" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-e0812636cb4f6b80" title="branch" sort-key="branch" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-3ff4f5f2e2003ca0" title="branch (in register machine)" sort-key="branch"}
:::

::: tp-index {ref="sicp-index-16cf1eea8e158202" title="label (in register machine)" sort-key="label"}
:::

::: tp-index {ref="sicp-index-7c2166dc0d98b50b" title="goto" sort-key="goto" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-a82ebae44a15703a" title="goto (in register machine)" sort-key="goto"}
:::

::: tp-index {ref="sicp-index-fb4ac2b0f334d2f9" title="assign" sort-key="assign" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-24f6910dc29df02a" title="assign (in register machine)" sort-key="assign"}
:::

::: tp-index {ref="sicp-index-89336e3a74258d08" title="op" sort-key="op" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-b08467976672ddfe" title="op (in register machine)" sort-key="op"}
:::

::: tp-index {ref="sicp-index-a48c956cba438739" title="reg" sort-key="reg" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-a6174fba6e4b7474" title="reg (in register machine)" sort-key="reg"}
:::

::: tp-index {ref="sicp-index-1fd954ee5cf7f37c" title="constant" sort-key="constant" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-daa673063804b320" title="constant (in register machine)" sort-key="constant"}
:::

::: tp-index {ref="sicp-index-68b8ed7819f0b1ba" title="actions, in register machine" sort-key="actions, in register machine"}
:::

::: tp-index {ref="sicp-index-9360bd69d4d744a0" title="actions" sort-key="actions" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-610afa99e8ff2a4c" title="perform" sort-key="perform" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-67ef93d42986f8bd" title="perform (in register machine)" sort-key="perform"}
:::

::: tp-index {ref="sicp-index-fcbe4d5229de13c6" title="in register-machine design" sort-key="register" parent="sicp-index-eb8122c38b11ff0d"}
:::

::: tp-index {ref="sicp-index-eb8122c38b11ff0d" title="abstraction" sort-key="abstraction" see-also='[{"ref":"sicp-index-4a40eeae7f71e681","label":"data abstraction"},{"ref":"sicp-index-fd19fdd469d78def","label":"higher-order functions"},{"ref":"sicp-index-b94aef7f49d4b31b","label":"means of abstraction"}]'}
:::

::: tp-index {ref="sicp-index-dc61b4096c7b8d81" title="register machine for" sort-key="register machine for" parent="sicp-index-1f2c1dcceee15f58"}
:::

::: tp-index {ref="sicp-index-1f2c1dcceee15f58" title="sqrt" sort-key="sqrt"}
:::

::: tp-index {ref="sicp-index-f96241f7b00c16e3" title="subroutine" sort-key="subroutine" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-9152d5627f251acd" title="subroutine in register machine" sort-key="subroutine in register machine"}
:::

::: tp-index {ref="sicp-index-007f3969c837b817" title="continue register" sort-key="continue"}
:::

::: tp-index {ref="sicp-index-7817526b3b6ec753" title="storing label in register" sort-key="storing label in register" parent="sicp-index-24f6910dc29df02a"}
:::

::: tp-index {ref="sicp-index-50824181d3c8f761" title="for recursion in register machine" sort-key="recursion" parent="sicp-index-330740803fbcad84"}
:::

::: tp-index {ref="sicp-index-330740803fbcad84" title="stack" sort-key="stack"}
:::

::: tp-index {ref="sicp-index-417af95edc08c292" title="stack" sort-key="stack" parent="sicp-index-73afcf57e535a553"}
:::

::: tp-index {ref="sicp-index-40c2a73200e6191c" title="register machine for" sort-key="register machine for" parent="sicp-index-38ca1ef1ff3af7f4"}
:::

::: tp-index {ref="sicp-index-38ca1ef1ff3af7f4" title="recursive process" sort-key="recursive process"}
:::

::: tp-index {ref="sicp-index-d522989edd0b0d25" title="register machine for" sort-key="register machine for" parent="sicp-index-b89d42c750ee33b6"}
:::

::: tp-index {ref="sicp-index-b89d42c750ee33b6" title="iterative process" sort-key="iterative process"}
:::

::: tp-index {ref="sicp-index-3960d7f979186031" title="iterative process vs." sort-key="iterative process vs." parent="sicp-index-38ca1ef1ff3af7f4"}
:::

::: tp-index {ref="sicp-index-84b26694dca1b6bd" title="recursive process vs." sort-key="recursive process vs." parent="sicp-index-b89d42c750ee33b6"}
:::

::: tp-index {ref="sicp-index-d91ea504c003ffe7" title="register machine for (recursive)" sort-key="register machine for (recursive)" parent="sicp-index-57b3d915dafe4c1d"}
:::

::: tp-index {ref="sicp-index-8e99b95c68820398" title="save" sort-key="save" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-2ee9e47387bc750a" title="save (in register machine)" sort-key="save"}
:::

::: tp-index {ref="sicp-index-22222081ccac7188" title="restore" sort-key="restore" parent="sicp-index-2b88d310cc50d6e9"}
:::

::: tp-index {ref="sicp-index-1f20c013a1cdb7ee" title="restore (in register machine)" sort-key="restore"}
:::

::: tp-index {ref="sicp-index-250d70844772a485" title="recursion and" sort-key="recursion and" parent="sicp-index-007f3969c837b817"}
:::

::: tp-index {ref="sicp-index-25edebc8f2ed90b0" title="register machine for (tree-recursive)" sort-key="register machine for (tree recursive)" parent="sicp-index-d1a9adb7f322dd07"}
:::

::: tp-index {ref="sicp-index-d1a9adb7f322dd07" title="fib" sort-key="fib"}
:::

::: tp-index {ref="sicp-index-d760ed90eb22750d" title="register machine for" sort-key="register machine for" parent="sicp-index-baed923bcb86e0df"}
:::

::: tp-index {ref="sicp-index-baed923bcb86e0df" title="expt" sort-key="expt"}
:::

::: tp-index {ref="sicp-index-caea286611087db9" title="syntax of" sort-key="syntax of" parent="sicp-index-daa673063804b320"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::

<!-- tp-local-lists:start -->

## Figures on this page {.unnumbered}

<tp-listof selector='figure[data-sicp-figure]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
