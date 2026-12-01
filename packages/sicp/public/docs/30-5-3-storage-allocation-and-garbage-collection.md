---
exerciseNumbering:
  enabled: true
  start: 20
  prefix: "5."
sectionNumbering:
  enabled: true
  maxLevel: 3
  start: [5, 3]
figureNumbering:
  enabled: true
  start: 14
  prefix: "5."
math: latexmath
---

## Storage Allocation and Garbage Collection:tp-ref:{href="!sicp-index-5ddffcf654db3d31" silent id="index-occ-3173" data-index-range="start"}:tp-ref:{href="!sicp-index-63b467977eb3aad5" silent id="index-occ-3174" data-index-range="start"} {#5.3-storage-allocation-and-garbage-collection}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 506](original/sicp.pdf#page=506)

In section 5.4, we will show how to implement a Lisp evaluator as a register machine. In order to simplify the discussion, we will assume that our register machines can be equipped with a *list-structured memory*, in which the basic operations for manipulating list-structured data are primitive. Postulating the existence of such a memory is a useful abstraction when one is focusing on the mechanisms of control in a Lisp interpreter, but this does not reflect a realistic view of the actual primitive data operations of contemporary computers. To obtain a more complete picture of how a Lisp system operates, we must investigate how list structure can be represented in a way that is compatible with conventional computer memories.

There are two considerations in implementing list structure. The first is purely an issue of representation: how to represent the "box-and-pointer" structure of Lisp pairs, using only the storage and addressing capabilities of typical computer memories. The second issue concerns the management of memory as a computation proceeds. The operation of a Lisp system depends crucially on the ability to continually create new data objects. These include objects that are explicitly created by the Lisp procedures being interpreted as well as structures created by the interpreter itself, such as environments and argument lists. Although the constant creation of new data objects would pose no problem on a computer with an infinite amount of rapidly addressable memory, computer memories are available only in finite sizes (more's the pity). Lisp thus provide an:tp-ref:{href="!sicp-index-06cf8c985842337e" silent id="index-occ-3175"} *automatic storage allocation* facility to support the illusion of an infinite memory. When a data object is no longer needed, the memory allocated to it is automatically recycled and used to construct new data objects. There are various techniques for providing such automatic storage allocation. The method we shall discuss in this section is called *garbage collection*.

### Memory as Vectors {#5.3.1-memory-as-vectors}

A conventional computer memory can be thought of as an array of cubbyholes, each of which can contain a piece of information. Each cubbyhole has a unique name, called its:tp-ref:{href="!sicp-index-2e946df94c6f17f6" silent id="index-occ-3176"} *address* or:tp-ref:{href="!sicp-index-c4ddbcbad2539119" silent id="index-occ-3177"} *location*. Typical memory systems provide two primitive operations: one that fetches the data stored in a specified location and one that assigns new data to a specified location. Memory addresses can be incremented to support sequential access to some set of the cubbyholes. More generally, many important data operations require that memory addresses be treated as data, which can be stored in memory locations and manipulated in machine registers. The representation of list structure is one application of such:tp-ref:{href="!sicp-index-05d91be0a2043732" silent id="index-occ-3178"}:tp-ref:{href="!sicp-index-1e907510de863237" silent id="index-occ-3179"} *address arithmetic*.

To model computer memory, we use a new kind of data structure called a:tp-ref:{href="!sicp-index-d1164d1eebb0daaf" silent id="index-occ-3180"} *vector*. Abstractly, a vector is a compound data object whose individual elements can be accessed by means of an integer index in an amount of time that is independent of the index.:tp-ref:{href="^5-5"} In order to describe memory operations, we use two primitive Scheme procedures for manipulating vectors:
- `(vector-ref `*vector n*`)`:tp-ref:{href="!sicp-index-34028b1c1e435165" silent id="index-occ-3181"}:tp-ref:{href="!sicp-index-eb9d975eb4e64357" silent id="index-occ-3182"} returns the *n*th element of the vector.
- `(vector-set! `*vector n value*`)`:tp-ref:{href="!sicp-index-1217e72c647ace38" silent id="index-occ-3183"}:tp-ref:{href="!sicp-index-ed3000f39bc3b7f1" silent id="index-occ-3184"} sets the :latexmath:`n`th element of the vector to the designated value.
For example, if `v` is a vector, then (vector-ref v 5) gets the fifth entry in the vector `v` and (vector-set! v 5 7) changes the value of the fifth entry of the vector `v` to 7.:tp-ref:{href="^5-6"} For computer memory, this access can be implemented through the use of address arithmetic to combine a *base address* that specifies the beginning location of a vector in memory with an *index* that specifies the offset of a particular element of the vector.

#### Representing Lisp data:tp-ref:{href="!sicp-index-f62c577c6e7c7614" silent id="index-occ-3185" data-index-range="start"}:tp-ref:{href="!sicp-index-73e265edd0fd5805" silent id="index-occ-3186" data-index-range="start"} {.unnumbered}



:::::::: figure {id="sicp-figure-5-14" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig5.14b.std.svg)

::::::: figcaption
Box-and-pointer and memory-vector representations of the list `((1 2) 3 4)`.
:::::::
::::::::



We can use vectors to implement the basic pair structures required for a list-structured memory. Let us imagine that computer memory is divided into two vectors::tp-ref:{href="!sicp-index-77d8641e667fa38f" silent id="index-occ-3187"} `the-cars` and:tp-ref:{href="!sicp-index-5b8caeff94722215" silent id="index-occ-3188"} `the-cdrs`. We will represent list structure as follows: A pointer to a pair is an index into the two vectors. The `car` of the pair is the entry in `the-cars` with the designated index, and the `cdr` of the pair is the entry in `the-cdrs` with the designated index. We also need a representation for objects other than pairs (such as numbers and symbols) and a way to distinguish one kind of data from another. There are many methods of accomplishing this, but they all reduce to using:tp-ref:{href="!sicp-index-57276fc39f7efc45" silent id="index-occ-3189"}:tp-ref:{href="!sicp-index-e0dc1e460e9a57e7" silent id="index-occ-3190"} *typed pointers*, that is, to extending the notion of "pointer" to include information on data type.:tp-ref:{href="^5-7"} The data type enables the system to distinguish a pointer to a pair (which consists of the "pair" data type and an index into the memory vectors) from pointers to other kinds of data (which consist of some other data type and whatever is being used to represent data of that type). Two data objects are:tp-ref:{href="!sicp-index-d28435cba78fe0a6" silent id="index-occ-3195"} considered to be the same (`eq?` if their pointers are identical. Figure 5.14 illustrates the use of this method to represent `((1 2) 3 4)`, whose box-and-pointer diagram is also shown. We use letter prefixes to denote the data-type information. Thus, a pointer to the pair with index 5 is denoted `p5`, the empty list is denoted by the pointer `e0`, and a pointer to the number 4 is denoted `n4`. In the box-and-pointer diagram, we have indicated at the lower left of each pair the vector index that specifies where the `car` and `cdr` of the pair are stored. The blank locations in `the-cars` and `the-cdrs` may contain parts of other list structures (not of interest here).

A pointer to a number, such as `n4`, might consist of a type indicating numeric data together with the actual representation of the number 4.:tp-ref:{href="^5-8"} To deal with numbers that are too large to be represented in the fixed amount of space allocated for a single pointer, we could use a distinct:tp-ref:{href="!sicp-index-f42ab7e255849296" silent id="index-occ-3199"}:tp-ref:{href="!sicp-index-f99b05ff54ea0041" silent id="index-occ-3200"} *bignum* data type, for which the pointer designates a list in which the parts of the number are stored.:tp-ref:{href="^5-9"}

A:tp-ref:{href="!sicp-index-8ec2cd3042436fed" silent id="index-occ-3201"} symbol might be represented as a typed pointer that designates a sequence of the characters that form the symbol's printed representation. This sequence is constructed by the Lisp reader when the character string is initially encountered in input. Since we want two instances of a symbol to be recognized as the "same" symbol by `eq?` and we want:tp-ref:{href="!sicp-index-09eb3d481c80d675" silent id="index-occ-3202"}:tp-ref:{href="!sicp-index-ffaaffbc0e10aa25" silent id="index-occ-3203"} `eq?` to be a simple test for equality of pointers, we must ensure that if the reader sees the same character string twice, it will use the same pointer (to the same sequence of characters) to represent both occurrences. To accomplish this, the reader maintains a table, traditionally called the:tp-ref:{href="!sicp-index-b505d36f4beb2f35" silent id="index-occ-3204"} *obarray*, of all the symbols it has ever encountered. When the reader encounters a character string and is about to construct a symbol, it checks the obarray to see if it has ever before seen the same character string. If it has not, it uses the characters to construct a new symbol (a typed pointer to a new character sequence) and enters this pointer in the obarray. If the reader has seen the string before, it returns the symbol pointer stored in the obarray. This process of replacing character strings by unique pointers is called:tp-ref:{href="!sicp-index-3ef509098e18f931" silent id="index-occ-3205"}:tp-ref:{href="!sicp-index-1fc647a7b4afb423" silent id="index-occ-3206"} *interning* symbols.

#### Implementing the primitive list operations {.unnumbered}

Given the above representation scheme, we can replace each "primitive" list operation of a register machine with one or more primitive vector operations. We will use two registers,:tp-ref:{href="!sicp-index-e362f6f59df5998d" silent id="index-occ-3207"} `the-cars` and:tp-ref:{href="!sicp-index-a21372babce4467d" silent id="index-occ-3208"} `the-cdrs`, to identify the memory vectors, and will assume that `vector-ref` and `vector-set!` are available as primitive operations. We also assume that numeric operations on pointers (such as incrementing a pointer, using a pair pointer to index a vector, or adding two numbers) use only the index portion of the typed pointer.

For example, we can make a register machine support the instructions:tp-ref:{href="!sicp-index-0983f63ba596700e" silent id="index-occ-3209"}:tp-ref:{href="!sicp-index-328bf2ad2c8acd99" silent id="index-occ-3210"}

(assign reg:latexmath:`_{1}` (op car) (reg reg:latexmath:`_{2}`)) (assign reg:latexmath:`_{1}` (op cdr) (reg reg:latexmath:`_{2}`))

if we implement these, respectively, as

(assign reg:latexmath:`_{1}` (op vector-ref) (reg the-cars) (reg reg:latexmath:`_{2}`)) (assign reg:latexmath:`_{1}` (op vector-ref) (reg the-cdrs) (reg reg:latexmath:`_{2}`))

The instructions:tp-ref:{href="!sicp-index-a1f637955cf9c706" silent id="index-occ-3211"}:tp-ref:{href="!sicp-index-ec275d866afae754" silent id="index-occ-3212"}

(perform (op set-car!) (reg reg:latexmath:`_{1}`) (reg reg:latexmath:`_{2}`)) (perform (op set-cdr!) (reg reg:latexmath:`_{1}`) (reg reg:latexmath:`_{2}`))

are implemented as

(perform (op vector-set!) (reg the-cars) (reg reg:latexmath:`_{1}`) (reg reg:latexmath:`_{2}`)) (perform (op vector-set!) (reg the-cdrs) (reg reg:latexmath:`_{1}`) (reg reg:latexmath:`_{2}`))

`Cons` is performed by allocating an unused index and storing the arguments to `cons` in `the-cars` and `the-cdrs` at that indexed vector position. We presume that there is a special register,:tp-ref:{href="!sicp-index-d9b01c5706cb66f2" silent id="index-occ-3213"} `free`, that always holds a pair pointer containing the next available index, and that we can increment the index part of that pointer to find the next free location.:tp-ref:{href="^5-10"} For example, the instruction

(assign reg:latexmath:`_{1}` (op cons) (reg reg:latexmath:`_{2}`) (reg reg:latexmath:`_{3}`))

is implemented as the following sequence of vector operations::tp-ref:{href="^5-11"}

(perform (op vector-set!) (reg the-cars) (reg free) (reg reg:latexmath:`_{2}`)) (perform (op vector-set!) (reg the-cdrs) (reg free) (reg reg:latexmath:`_{3}`)) (assign reg:latexmath:`_{1}` (reg free)) (assign free (op +) (reg free) (const 1))

The `eq?` operation

(op eq?) (reg reg:latexmath:`_{1}`) (reg reg:latexmath:`_{2}`)

simply tests the equality of all fields in the registers, and predicates such as:tp-ref:{href="!sicp-index-34799262ad6659a1" silent id="index-occ-3215"} `pair?`,:tp-ref:{href="!sicp-index-27be273892cf62d1" silent id="index-occ-3216"}`null?`,:tp-ref:{href="!sicp-index-eb9717d94302c770" silent id="index-occ-3217"}`symbol?`, and:tp-ref:{href="!sicp-index-53d13ad70e815389" silent id="index-occ-3218"} `number?`, need only check the type field.

#### Implementing stacks:tp-ref:{href="!sicp-index-e1a121860e148186" silent id="index-occ-3219"} {.unnumbered}

Although our register machines use stacks, we need do nothing special here, since stacks can be modeled in terms of lists. The stack can be a list of the saved values, pointed to by a special register `the-stack`. Thus, `(save reg)` can be implemented as:tp-ref:{href="!sicp-index-cf72e58c1e53d6c6" silent id="index-occ-3220"}

```scheme
(assign the-stack (op cons) (reg reg) (reg the-stack))
```

Similarly, `(restore reg)` can be implemented as:tp-ref:{href="!sicp-index-711d384dab7ad6fc" silent id="index-occ-3221"}

```scheme
(assign reg (op car) (reg the-stack))
(assign the-stack (op cdr) (reg the-stack))
```

and `(perform (op initialize-stack))` can be implemented as

```scheme
(assign the-stack (const ()))
```

These operations can be further expanded in terms of the vector operations given above. In conventional computer architectures, however, it is usually advantageous to allocate the stack as a separate vector. Then pushing and popping the stack can be accomplished by incrementing or decrementing an index into that vector.


:strong:` `{id="sicp-exercise-5-20" data-sicp-exercise data-numbering="exercise"} Draw the box-and-pointer representation and the memory-vector representation (as in figure 5.14) of the list structure produced by

```scheme
(define x (cons 1 2))
(define y (list x x))
```

with the `free` pointer initially `p1`. What is the final value of `free`:latexmath:`\,`? What pointers represent the values of `x` and `y`?


::: tp-scheme-playground-question {id="sicp-exercise-5-21" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-21.md"}
:::



::: tp-scheme-playground-question {id="sicp-exercise-5-22" data-sicp-exercise data-numbering="exercise" src="exercises/exercise-5-22.md"}
:::

:tp-ref:{href="!sicp-index-f62c577c6e7c7614" silent id="index-occ-3225" data-index-range="end"}:tp-ref:{href="!sicp-index-73e265edd0fd5805" silent id="index-occ-3226" data-index-range="end"}

::::: tp-note {ref="5-5" number="5" id="note-5-5"}
We could represent memory as lists of items. However, the access time would then not be independent of the index, since accessing the :latexmath:`n`th element of a list requires :latexmath:`n-1``cdr` operations.
:::::

::::: tp-note {ref="5-6" number="6" id="note-5-6"}
For completeness, we should specify a make-vector operation that constructs vectors. However, in the present application we will use vectors only to model fixed divisions of the computer memory.
:::::

::::: tp-note {ref="5-7" number="7" id="note-5-7"}
This is precisely the same:tp-ref:{href="!sicp-index-ed1b213f7a5394dd" silent id="index-occ-3191"}:tp-ref:{href="!sicp-index-3239202843bb723d" silent id="index-occ-3192"} "tagged data" idea we introduced in chapter 2 for dealing with generic operations. Here, however, the data types are included at the primitive machine level rather than constructed through the use of lists. 

 Type information may be encoded in a variety of ways, depending on the details of the machine on which the Lisp system is to be implemented. The execution efficiency of Lisp programs will be strongly dependent on how cleverly this choice is made, but it is difficult to formulate general design rules for good choices. The most straightforward way to implement typed pointers is to allocate a fixed set of bits in each pointer to be a:tp-ref:{href="!sicp-index-09eeb47cd79ba06b" silent id="index-occ-3193"} *type field* that encodes the data type. Important questions to be addressed in designing such a representation include the following: How many type bits are required? How large must the vector indices be? How efficiently can the primitive machine instructions be used to manipulate the type fields of pointers? Machines that include special hardware for the efficient handling of type fields are said to have:tp-ref:{href="!sicp-index-ed9de78fefa30a19" silent id="index-occ-3194"} *tagged architectures*.
:::::

::::: tp-note {ref="5-8" number="8" id="note-5-8"}
This decision on the representation of numbers determines whether:tp-ref:{href="!sicp-index-4ec737a86a3e1929" silent id="index-occ-3196"}:tp-ref:{href="!sicp-index-a15b6f303fbfdac9" silent id="index-occ-3197"}:tp-ref:{href="!sicp-index-531748c7908ddf63" silent id="index-occ-3198"} `eq?`, which tests equality of pointers, can be used to test for equality of numbers. If the pointer contains the number itself, then equal numbers will have the same pointer. But if the pointer contains the index of a location where the number is stored, equal numbers will be guaranteed to have equal pointers only if we are careful never to store the same number in more than one location.
:::::

::::: tp-note {ref="5-9" number="9" id="note-5-9"}
This is just like writing a number as a sequence of digits, except that each "digit" is a number between 0 and the largest number that can be stored in a single pointer.
:::::

::::: tp-note {ref="5-10" number="10" id="note-5-10"}
There are other ways of finding free storage. For example, we could link together all the unused pairs into a:tp-ref:{href="!sicp-index-db18a30150502668" silent id="index-occ-3214"} *free list*. Our free locations are consecutive (and hence can be accessed by incrementing a pointer) because we are using a compacting garbage collector, as we will see in section 5.3.2.
:::::

::::: tp-note {ref="5-11" number="11" id="note-5-11"}
This is essentially the implementation of `cons` in terms of `set-car!` and `set-cdr!`, as described in section 3.3.1. The operation `get-new-pair` used in that implementation is realized here by the `free` pointer.
:::::

### Maintaining the Illusion of Infinite Memory:tp-ref:{href="!sicp-index-94528392c78e9bce" silent id="index-occ-3227" data-index-range="start"} {#5.3.2-maintaining-the-illusion-of-infinite-memory}

The representation method outlined in section 5.3.1 solves the problem of implementing list structure, provided that we have an infinite amount of memory. With a real computer we will eventually run out of free space in which to construct new pairs.:tp-ref:{href="^5-12"} However, most of the pairs generated in a typical computation are used only to hold intermediate results. After these results are accessed, the pairs are no longer needed—they are * garbage*. For instance, the computation

```scheme
(accumulate + 0 (filter odd? (enumerate-interval 0 n)))
```

constructs two lists: the enumeration and the result of filtering the enumeration. When the accumulation is complete, these lists are no longer needed, and the allocated memory can be reclaimed. If we can arrange to collect all the garbage periodically, and if this turns out to recycle memory at about the same rate at which we construct new pairs, we will have preserved the illusion that there is an infinite amount of memory.

In order to recycle pairs, we must have a way to determine which allocated pairs are not needed (in the sense that their contents can no longer influence the future of the computation). The method we shall examine for accomplishing this is known as *garbage collection*. Garbage collection is based on the observation that, at any moment in a Lisp interpretation, the only objects that can affect the future of the computation are those that can be reached by some succession of `car` and `cdr` operations starting from the pointers that are currently in the machine registers.:tp-ref:{href="^5-13"} Any memory cell that is not so accessible may be recycled.

There are many ways to perform garbage collection. The method we shall examine here is called:tp-ref:{href="!sicp-index-a03b547d80355f91" silent id="index-occ-3228" data-index-range="start"}:tp-ref:{href="!sicp-index-97e1017e19c68ef4" silent id="index-occ-3229" data-index-range="start"} *stop-and-copy*. The basic idea is to divide memory into two halves: "working memory" and "free memory." When `cons` constructs pairs, it allocates these in working memory. When working memory is full, we perform garbage collection by locating all the useful pairs in working memory and copying these into consecutive locations in free memory. (The useful pairs are located by tracing all the `car` and `cdr` pointers, starting with the machine registers.) Since we do not copy the garbage, there will presumably be additional free memory that we can use to allocate new pairs. In addition, nothing in the working memory is needed, since all the useful pairs in it have been copied. Thus, if we interchange the roles of working memory and free memory, we can continue processing; new pairs will be allocated in the new working memory (which was the old free memory). When this is full, we can copy the useful pairs into the new free memory (which was the old working memory).:tp-ref:{href="^5-14"}

#### Implementation of a stop-and-copy garbage collector {.unnumbered}

We now use our register-machine language to describe the stop-and-copy algorithm in more detail. We will assume that there is a register called:tp-ref:{href="!sicp-index-47bd569b8c939130" silent id="index-occ-3245"} `root` that contains a pointer to a structure that eventually points at all accessible data. This can be arranged by storing the contents of all the machine registers in a preallocated list pointed at by `root` just before starting garbage collection.:tp-ref:{href="^5-15"} We also assume that, in addition to the current working memory, there is free memory available into which we can copy the useful data. The current working memory consists of vectors whose base addresses are in registers called:tp-ref:{href="!sicp-index-e362f6f59df5998d" silent id="index-occ-3246"} `the-cars` and:tp-ref:{href="!sicp-index-a21372babce4467d" silent id="index-occ-3247"} `the-cdrs`, and the free memory is in registers called:tp-ref:{href="!sicp-index-c9b297a24afd66cf" silent id="index-occ-3248"} `new-cars` and:tp-ref:{href="!sicp-index-c03fef38be481d1c" silent id="index-occ-3249"} `new-cdrs`.

Garbage collection is triggered when we exhaust the free cells in the current working memory, that is, when a `cons` operation attempts to increment the `free` pointer beyond the end of the memory vector. When the garbage-collection process is complete, the `root` pointer will point into the new memory, all objects accessible from the `root` will have been moved to the new memory, and the `free` pointer will indicate the next place in the new memory where a new pair can be allocated. In addition, the roles of working memory and new memory will have been interchanged—new pairs will be constructed in the new memory, beginning at the place indicated by `free`, and the (previous) working memory will be available as the new memory for the next garbage collection. Figure 5.15 shows the arrangement of memory just before and just after garbage collection.



:::::::: figure {id="sicp-figure-5-15" data-sicp-figure data-numbering="figure"}
![](docs/img_original/Fig5.15c.std.svg)

::::::: figcaption
Reconfiguration of memory by the garbage-collection process.
:::::::
::::::::



The state of the garbage-collection process is controlled by maintaining two pointers::tp-ref:{href="!sicp-index-d9b01c5706cb66f2" silent id="index-occ-3250"} `free` and:tp-ref:{href="!sicp-index-deb08873f71ea93f" silent id="index-occ-3251"} `scan`. These are initialized to point to the beginning of the new memory. The algorithm begins by relocating the pair pointed at by `root` to the beginning of the new memory. The pair is copied, the `root` pointer is adjusted to point to the new location, and the `free` pointer is incremented. In addition, the old location of the pair is marked to show that its contents have been moved. This marking is done as follows: In the `car` position, we place a special tag that signals that this is an already-moved object. (Such an object is traditionally called a:tp-ref:{href="!sicp-index-c0f5f4be29eb2ddc" silent id="index-occ-3252"} *broken heart*.):tp-ref:{href="^5-16"} In the `cdr` position we place a:tp-ref:{href="!sicp-index-52b4d722b637377a" silent id="index-occ-3256"} *forwarding address* that points at the location to which the object has been moved.

After relocating the root, the garbage collector enters its basic cycle. At each step in the algorithm, the `scan` pointer (initially pointing at the relocated root) points at a pair that has been moved to the new memory but whose `car` and `cdr` pointers still refer to objects in the old memory. These objects are each relocated, and the `scan` pointer is incremented. To relocate an object (for example, the object indicated by the `car` pointer of the pair we are scanning) we check to see if the object has already been moved (as indicated by the presence of a broken-heart tag in the `car` position of the object). If the object has not already been moved, we copy it to the place indicated by `free`, update `free`, set up a broken heart at the object's old location, and update the pointer to the object (in this example, the `car` pointer of the pair we are scanning) to point to the new location. If the object has already been moved, its forwarding address (found in the `cdr` position of the broken heart) is substituted for the pointer in the pair being scanned. Eventually, all accessible objects will have been moved and scanned, at which point the `scan` pointer will overtake the `free` pointer and the process will terminate.

We can specify the stop-and-copy algorithm as a sequence of instructions for a register machine. The basic step of relocating an object is accomplished by a subroutine called `relocate-old-result-in-new`. This subroutine gets its argument, a pointer to the object to be relocated, from a register named:tp-ref:{href="!sicp-index-4f0be1b9313ef886" silent id="index-occ-3257"} `old`. It relocates the designated object (incrementing `free` in the process), puts a pointer to the relocated object into a register called:tp-ref:{href="!sicp-index-34d0792d92aec520" silent id="index-occ-3258"} `new`, and returns by branching to the entry point stored in the register `relocate-continue`. To begin garbage collection, we invoke this subroutine to relocate the `root` pointer, after initializing `free` and `scan`. When the relocation of `root` has been accomplished, we install the new pointer as the new `root` and enter the main loop of the garbage collector.

```scheme
begin-garbage-collection
  (assign free (const 0))
  (assign scan (const 0))
  (assign old (reg root))
  (assign relocate-continue (label reassign-root))
  (goto (label relocate-old-result-in-new))
reassign-root
  (assign root (reg new))
  (goto (label gc-loop))
```

In the main loop of the garbage collector we must determine whether there are any more objects to be scanned. We do this by testing whether the `scan` pointer is coincident with the `free` pointer. If the pointers are equal, then all accessible objects have been relocated, and we branch to `gc-flip`, which cleans things up so that we can continue the interrupted computation. If there are still pairs to be scanned, we call the relocate subroutine to relocate the `car` of the next pair (by placing the `car` pointer in `old`). The `relocate-continue` register is set up so that the subroutine will return to update the `car` pointer.

```scheme
gc-loop
  (test (op =) (reg scan) (reg free))
  (branch (label gc-flip))
  (assign old (op vector-ref) (reg new-cars) (reg scan))
  (assign relocate-continue (label update-car))
  (goto (label relocate-old-result-in-new))
```

At `update-car`, we modify the `car` pointer of the pair being scanned, then proceed to relocate the `cdr` of the pair. We return to `update-cdr` when that relocation has been accomplished. After relocating and updating the `cdr`, we are finished scanning that pair, so we continue with the main loop.

```scheme
update-car
  (perform
  (op vector-set!) (reg new-cars) (reg scan) (reg new))
  (assign old (op vector-ref) (reg new-cdrs) (reg scan))
  (assign relocate-continue (label update-cdr))
  (goto (label relocate-old-result-in-new))

update-cdr
  (perform
  (op vector-set!) (reg new-cdrs) (reg scan) (reg new))
  (assign scan (op +) (reg scan) (const 1))
  (goto (label gc-loop))
```

The subroutine `relocate-old-result-in-new` relocates objects as follows: If the object to be relocated (pointed at by `old`) is not a pair, then we return the same pointer to the object unchanged (in `new`). (For example, we may be scanning a pair whose `car` is the number 4. If we represent the `car` by `n4`, as described in section 5.3.1, then we want the "relocated"`car` pointer to still be `n4`.) Otherwise, we must perform the relocation. If the `car` position of the pair to be relocated contains a broken-heart tag, then the pair has in fact already been moved, so we retrieve the forwarding address (from the `cdr` position of the broken heart) and return this in `new`. If the pointer in `old` points at a yet-unmoved pair, then we move the pair to the first free cell in new memory (pointed at by `free`) and set up the broken heart by storing a broken-heart tag and forwarding address at the old location. Relocate-old-result-in-new uses a register:tp-ref:{href="!sicp-index-b3697bfe145882e3" silent id="index-occ-3259"} `oldcr` to hold the `car` or the `cdr` of the object pointed at by `old`.:tp-ref:{href="^5-17"}

```scheme
relocate-old-result-in-new
  (test (op pointer-to-pair?) (reg old))
  (branch (label pair))
  (assign new (reg old))
  (goto (reg relocate-continue))
pair
  (assign oldcr (op vector-ref) (reg the-cars) (reg old))
  (test (op broken-heart?) (reg oldcr))
  (branch (label already-moved))
  (assign new (reg free)) ; new location for pair
  ;; Update free pointer.
  (assign free (op +) (reg free) (const 1))
  ;; Copy the car and cdr to new memory.
  (perform (op vector-set!)
  (reg new-cars) (reg new) (reg oldcr))
  (assign oldcr (op vector-ref) (reg the-cdrs) (reg old))
  (perform (op vector-set!)
  (reg new-cdrs) (reg new) (reg oldcr))
  ;; Construct the broken heart.
  (perform (op vector-set!)
  (reg the-cars) (reg old) (const broken-heart))
  (perform
  (op vector-set!) (reg the-cdrs) (reg old) (reg new))
  (goto (reg relocate-continue))
already-moved
  (assign new (op vector-ref) (reg the-cdrs) (reg old))
  (goto (reg relocate-continue))
```

At the very end of the garbage collection process, we interchange the role of old and new memories by interchanging pointers: interchanging `the-cars` with `new-cars`, and `the-cdrs` with `new-cdrs`. We will then be ready to perform another garbage collection the next time memory runs out.



:tp-ref:{href="!sicp-index-5ddffcf654db3d31" silent id="index-occ-3260" data-index-range="end"}:tp-ref:{href="!sicp-index-63b467977eb3aad5" silent id="index-occ-3261" data-index-range="end"}:tp-ref:{href="!sicp-index-94528392c78e9bce" silent id="index-occ-3262" data-index-range="end"}:tp-ref:{href="!sicp-index-a03b547d80355f91" silent id="index-occ-3263" data-index-range="end"}:tp-ref:{href="!sicp-index-97e1017e19c68ef4" silent id="index-occ-3264" data-index-range="end"}

```scheme
gc-flip
      (assign temp (reg the-cdrs))
      (assign the-cdrs (reg new-cdrs))
      (assign new-cdrs (reg temp))
      (assign temp (reg the-cars))
      (assign the-cars (reg new-cars))
      (assign new-cars (reg temp))
```

::::: tp-note {ref="5-12" number="12" id="note-5-12"}
This may not be true eventually, because memories may get large enough so that it would be impossible to run out of free memory in the lifetime of the computer. For example, there are about :latexmath:`3\times 10^{13}` microseconds in a year, so if we were to `cons` once per *microsecond* we would need about :latexmath:`10^{15}` cells of memory to build a machine that could operate for 30 years without running out of memory. That much memory seems absurdly large by today's standards, but it is not physically impossible. On the other hand, processors are getting faster and  a future computer may have  large numbers of processors operating in parallel on a single memory, so it may be possible to use up memory much faster than we have postulated.
:::::

::::: tp-note {ref="5-13" number="13" id="note-5-13"}
We assume here that the stack is represented as a list as described in section 5.3.1, so that items on the stack are accessible via the pointer in the stack register.
:::::

::::: tp-note {ref="5-14" number="14" id="note-5-14"}
This idea was invented and first implemented by:tp-ref:{href="!sicp-index-2162f65debc4417d" silent id="index-occ-3230"}  Minsky, as part of the implementation of:tp-ref:{href="!sicp-index-96fc57f339daa3db" silent id="index-occ-3231"}  Lisp for the PDP-1 at the:tp-ref:{href="!sicp-index-32f13dc95133a159" silent id="index-occ-3232"}  MIT Research Laboratory of Electronics. It was further developed by:tp-ref:{href="!sicp-index-b52cac816c5ad6bc" silent id="index-occ-3233"}:tp-ref:{href="!sicp-index-3ee6193016cc9568" silent id="index-occ-3234"}  :tp-ref:{href="@SICP-BIB-27" label="Fenichel and Yochelson (1969)"} for use in the Lisp implementation for the:tp-ref:{href="!sicp-index-25e7437f77be571c" silent id="index-occ-3235"}  Multics time-sharing system. Later,:tp-ref:{href="!sicp-index-f3493141f24370e3" silent id="index-occ-3236"}  :tp-ref:{href="@SICP-BIB-6" label="Baker (1978)"} developed a "real-time" version of the method, which does not require the computation to stop during garbage collection. Baker's idea was extended by:tp-ref:{href="!sicp-index-2145e9518377869b" silent id="index-occ-3237"}  Hewitt,:tp-ref:{href="!sicp-index-f0b70bda3d2bd067" silent id="index-occ-3238"}  Lieberman, and:tp-ref:{href="!sicp-index-fa447229537b2c07" silent id="index-occ-3239"}  Moon (see :tp-ref:{href="@SICP-BIB-67" label="Lieberman and Hewitt 1983"}) to take advantage of the fact that some structure is more volatile and other structure is more permanent. 



 An alternative commonly used garbage-collection technique is the:tp-ref:{href="!sicp-index-52efee60631eb0c6" silent id="index-occ-3240"}:tp-ref:{href="!sicp-index-40b4dbdc8b3e632e" silent id="index-occ-3241"} *mark-sweep* method. This consists of tracing all the structure accessible from the machine registers and marking each pair we reach. We then scan all of memory, and any location that is unmarked is "swept up" as garbage and made available for reuse. A full discussion of the mark-sweep method can be found in:tp-ref:{href="!sicp-index-006cf3d8bc0fd926" silent id="index-occ-3242"} :tp-ref:{href="@ALL78" label="Allen 1978"}. 



 The Minsky-Fenichel-Yochelson algorithm is the dominant algorithm in use for large-memory systems because it examines only the useful part of memory. This is in contrast to mark-sweep, in which the sweep phase must check all of memory. A second advantage of stop-and-copy is that it is a:tp-ref:{href="!sicp-index-058c325732431688" silent id="index-occ-3243"}:tp-ref:{href="!sicp-index-eb9f505a7fa9d7de" silent id="index-occ-3244"} *compacting* garbage collector. That is, at the end of the garbage-collection phase the useful data will have been moved to consecutive memory locations, with all garbage pairs compressed out. This can be an extremely important performance consideration in machines with virtual memory, in which accesses to widely separated memory addresses may require extra paging operations.
:::::

::::: tp-note {ref="5-15" number="15" id="note-5-15"}
This list of registers does not include the registers used by the storage-allocation  system—`root`, `the-cars`,`the-cdrs`, and the other registers that will be introduced in this section.
:::::

::::: tp-note {ref="5-16" number="16" id="note-5-16"}
The term *broken heart* was coined by:tp-ref:{href="!sicp-index-f7704b288714927a" silent id="index-occ-3253"}  David Cressey, who wrote a garbage collector for:tp-ref:{href="!sicp-index-783336fbd21abc48" silent id="index-occ-3254"}:tp-ref:{href="!sicp-index-7ce40ab33a1a9561" silent id="index-occ-3255"}  MDL, a dialect of Lisp developed at MIT during the early 1970s.
:::::

::::: tp-note {ref="5-17" number="17" id="note-5-17"}
The garbage collector uses the low-level predicate `pointer-to-pair?` instead of the list-structure `pair?` operation because in a real system there might be various things that are treated as pairs for garbage-collection purposes. For example,  in a Scheme system that conforms to the IEEE standard  a  procedure  object may be implemented as a special kind of "pair" that doesn't satisfy the `pair?` predicate. For simulation purposes, `pointer-to-pair?` can be implemented as `pair?`.
:::::



::: tp-index {ref="sicp-index-5ddffcf654db3d31" title="list-structured memory" sort-key="list structured memory"}
:::

::: tp-index {ref="sicp-index-63b467977eb3aad5" title="list-structured" sort-key="list structured" parent="sicp-index-5a7ac5a67b16697b"}
:::

::: tp-index {ref="sicp-index-5a7ac5a67b16697b" title="memory" sort-key="memory"}
:::

::: tp-index {ref="sicp-index-06cf8c985842337e" title="automatic storage allocation" sort-key="automatic storage allocation"}
:::

::: tp-index {ref="sicp-index-2e946df94c6f17f6" title="address" sort-key="address"}
:::

::: tp-index {ref="sicp-index-c4ddbcbad2539119" title="location" sort-key="location"}
:::

::: tp-index {ref="sicp-index-05d91be0a2043732" title="address arithmetic" sort-key="address arithmetic"}
:::

::: tp-index {ref="sicp-index-1e907510de863237" title="address arithmetic" sort-key="address arithmetic" parent="sicp-index-7c3db73b4aef0fba"}
:::

::: tp-index {ref="sicp-index-7c3db73b4aef0fba" title="arithmetic" sort-key="arithmetic"}
:::

::: tp-index {ref="sicp-index-d1164d1eebb0daaf" title="vector (data structure)" sort-key="vector (data structure)"}
:::

::: tp-index {ref="sicp-index-34028b1c1e435165" title="vector_ref (primitive function)" sort-key="vector ref"}
:::

::: tp-index {ref="sicp-index-eb9d975eb4e64357" title="vector_ref (ns)" sort-key="vector ref" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-16fcf0f1002abec6" title="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)" sort-key="primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)"}
:::

::: tp-index {ref="sicp-index-1217e72c647ace38" title="vector_set (primitive function)" sort-key="vector set"}
:::

::: tp-index {ref="sicp-index-ed3000f39bc3b7f1" title="vector_set (ns)" sort-key="vector set" parent="sicp-index-16fcf0f1002abec6"}
:::

::: tp-index {ref="sicp-index-f62c577c6e7c7614" title="represented using vectors" sort-key="represented using vectors" parent="sicp-index-c8c1c7968a4df47c"}
:::

::: tp-index {ref="sicp-index-c8c1c7968a4df47c" title="pair(s)" sort-key="pair(s)"}
:::

::: tp-index {ref="sicp-index-73e265edd0fd5805" title="represented using vectors" sort-key="represented using vectors" parent="sicp-index-1b63c9b31dc67c1a"}
:::

::: tp-index {ref="sicp-index-1b63c9b31dc67c1a" title="list structure" sort-key="list structure" see-also='[{"ref":"sicp-index-76bc25d6f2ecb7f2","label":"list(s)"}]'}
:::

::: tp-index {ref="sicp-index-77d8641e667fa38f" title="vector" sort-key="vector" parent="sicp-index-8632d8406b8975ad"}
:::

::: tp-index {ref="sicp-index-8632d8406b8975ad" title="the_heads" sort-key="the heads"}
:::

::: tp-index {ref="sicp-index-5b8caeff94722215" title="vector" sort-key="vector" parent="sicp-index-b62997e70c828994"}
:::

::: tp-index {ref="sicp-index-b62997e70c828994" title="the_tails" sort-key="the tails"}
:::

::: tp-index {ref="sicp-index-57276fc39f7efc45" title="typed pointer" sort-key="typed pointer"}
:::

::: tp-index {ref="sicp-index-e0dc1e460e9a57e7" title="typed" sort-key="typed" parent="sicp-index-ff0676f755b4f012"}
:::

::: tp-index {ref="sicp-index-ff0676f755b4f012" title="pointer" sort-key="pointer"}
:::

::: tp-index {ref="sicp-index-ed1b213f7a5394dd" title="tagged data" sort-key="tagged data"}
:::

::: tp-index {ref="sicp-index-3239202843bb723d" title="tagged" sort-key="tagged" parent="sicp-index-0bb0bfa71b01a039"}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-09eeb47cd79ba06b" title="type field" sort-key="type field"}
:::

::: tp-index {ref="sicp-index-ed9de78fefa30a19" title="tagged architecture" sort-key="tagged architecture"}
:::

::: tp-index {ref="sicp-index-d28435cba78fe0a6" title="as equality of pointers" sort-key="equality" parent="sicp-index-568f93bb519e3bea"}
:::

::: tp-index {ref="sicp-index-568f93bb519e3bea" title="===" sort-key="==="}
:::

::: tp-index {ref="sicp-index-4ec737a86a3e1929" title="as numeric equality operator" sort-key="numeric" parent="sicp-index-568f93bb519e3bea"}
:::

::: tp-index {ref="sicp-index-a15b6f303fbfdac9" title="of numbers" sort-key="numbers" parent="sicp-index-e924864a25fceb13"}
:::

::: tp-index {ref="sicp-index-e924864a25fceb13" title="equality" sort-key="equality"}
:::

::: tp-index {ref="sicp-index-531748c7908ddf63" title="equality of" sort-key="equality of" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-30744f19e46f474f" title="number(s)" sort-key="number(s)"}
:::

::: tp-index {ref="sicp-index-f42ab7e255849296" title="bignum" sort-key="bignum"}
:::

::: tp-index {ref="sicp-index-f99b05ff54ea0041" title="bignum" sort-key="bignum" parent="sicp-index-30744f19e46f474f"}
:::

::: tp-index {ref="sicp-index-8ec2cd3042436fed" title="representation of" sort-key="representation of" parent="sicp-index-c46a7ab6da73fc5b"}
:::

::: tp-index {ref="sicp-index-c46a7ab6da73fc5b" title="symbol(s)" sort-key="symbol(s)"}
:::

::: tp-index {ref="sicp-index-09eb3d481c80d675" title="as symbol comparison operator" sort-key="symbol" parent="sicp-index-56edb1616906d78a"}
:::

::: tp-index {ref="sicp-index-56edb1616906d78a" title="eq?" sort-key="eq?"}
:::

::: tp-index {ref="sicp-index-ffaaffbc0e10aa25" title="of symbols" sort-key="symbols" parent="sicp-index-e924864a25fceb13"}
:::

::: tp-index {ref="sicp-index-b505d36f4beb2f35" title="obarray" sort-key="obarray"}
:::

::: tp-index {ref="sicp-index-3ef509098e18f931" title="interning strings" sort-key="interning strings"}
:::

::: tp-index {ref="sicp-index-1fc647a7b4afb423" title="interning" sort-key="interning" parent="sicp-index-2c36f339a167bbd4"}
:::

::: tp-index {ref="sicp-index-2c36f339a167bbd4" title="string(s)" sort-key="string(s)"}
:::

::: tp-index {ref="sicp-index-e362f6f59df5998d" title="register" sort-key="register" parent="sicp-index-8632d8406b8975ad"}
:::

::: tp-index {ref="sicp-index-a21372babce4467d" title="register" sort-key="register" parent="sicp-index-b62997e70c828994"}
:::

::: tp-index {ref="sicp-index-0983f63ba596700e" title="implemented with vectors" sort-key="implemented with vectors" parent="sicp-index-0e4da0b714698886"}
:::

::: tp-index {ref="sicp-index-0e4da0b714698886" title="head (primitive function)" sort-key="head"}
:::

::: tp-index {ref="sicp-index-328bf2ad2c8acd99" title="implemented with vectors" sort-key="implemented with vectors" parent="sicp-index-a3f2dea41167d79b"}
:::

::: tp-index {ref="sicp-index-a3f2dea41167d79b" title="tail (primitive function)" sort-key="tail"}
:::

::: tp-index {ref="sicp-index-a1f637955cf9c706" title="implemented with vectors" sort-key="implemented with vectors" parent="sicp-index-3b7d737bc7cf7a15"}
:::

::: tp-index {ref="sicp-index-3b7d737bc7cf7a15" title="set_head (primitive function)" sort-key="set head"}
:::

::: tp-index {ref="sicp-index-ec275d866afae754" title="implemented with vectors" sort-key="implemented with vectors" parent="sicp-index-1c9d5f2db64023f6"}
:::

::: tp-index {ref="sicp-index-1c9d5f2db64023f6" title="set_tail (primitive function)" sort-key="set tail"}
:::

::: tp-index {ref="sicp-index-d9b01c5706cb66f2" title="free register" sort-key="free"}
:::

::: tp-index {ref="sicp-index-db18a30150502668" title="free list" sort-key="free list"}
:::

::: tp-index {ref="sicp-index-34799262ad6659a1" title="implemented with typed pointers" sort-key="implemented with typed pointers" parent="sicp-index-d07b56122ce5ac1e"}
:::

::: tp-index {ref="sicp-index-d07b56122ce5ac1e" title="is_pair (primitive function)" sort-key="is pair"}
:::

::: tp-index {ref="sicp-index-27be273892cf62d1" title="implemented with typed pointers" sort-key="implemented with typed pointers" parent="sicp-index-2a436b9b2eb120bc"}
:::

::: tp-index {ref="sicp-index-2a436b9b2eb120bc" title="is_null (primitive function)" sort-key="is null"}
:::

::: tp-index {ref="sicp-index-eb9717d94302c770" title="implemented with typed pointers" sort-key="implemented with typed pointers" parent="sicp-index-a5e169e8c856850f"}
:::

::: tp-index {ref="sicp-index-a5e169e8c856850f" title="is_string (primitive function)" sort-key="is string"}
:::

::: tp-index {ref="sicp-index-53d13ad70e815389" title="implemented with typed pointers" sort-key="implemented with typed pointers" parent="sicp-index-0f60496e9cf107ff"}
:::

::: tp-index {ref="sicp-index-0f60496e9cf107ff" title="is_number (primitive function)" sort-key="is number"}
:::

::: tp-index {ref="sicp-index-e1a121860e148186" title="representing" sort-key="representing" parent="sicp-index-330740803fbcad84"}
:::

::: tp-index {ref="sicp-index-330740803fbcad84" title="stack" sort-key="stack"}
:::

::: tp-index {ref="sicp-index-cf72e58c1e53d6c6" title="implementing" sort-key="implementing" parent="sicp-index-2ee9e47387bc750a"}
:::

::: tp-index {ref="sicp-index-2ee9e47387bc750a" title="save (in register machine)" sort-key="save"}
:::

::: tp-index {ref="sicp-index-711d384dab7ad6fc" title="implementing" sort-key="implementing" parent="sicp-index-1f20c013a1cdb7ee"}
:::

::: tp-index {ref="sicp-index-1f20c013a1cdb7ee" title="restore (in register machine)" sort-key="restore"}
:::

::: tp-index {ref="sicp-index-374dbca4dacd4c0d" title="as register machine" sort-key="as register machine" parent="sicp-index-3f973b79492e3d59"}
:::

::: tp-index {ref="sicp-index-3f973b79492e3d59" title="count_leaves" sort-key="count leaves"}
:::

::: tp-index {ref="sicp-index-351cd01363b18be2" title="as register machine" sort-key="register" parent="sicp-index-bb4736ae3e84d59e"}
:::

::: tp-index {ref="sicp-index-bb4736ae3e84d59e" title="append" sort-key="append"}
:::

::: tp-index {ref="sicp-index-e50341021b5668ef" title="as register machine" sort-key="as register machine" parent="sicp-index-92fb50ac26863d65"}
:::

::: tp-index {ref="sicp-index-92fb50ac26863d65" title="append_mutator" sort-key="append mutator"}
:::

::: tp-index {ref="sicp-index-94528392c78e9bce" title="garbage collection" sort-key="garbage collection"}
:::

::: tp-index {ref="sicp-index-a03b547d80355f91" title="stop-and-copy garbage collector" sort-key="stop and copy garbage collector"}
:::

::: tp-index {ref="sicp-index-97e1017e19c68ef4" title="stop-and-copy" sort-key="stop and copy" parent="sicp-index-795b27b9fcfcf167"}
:::

::: tp-index {ref="sicp-index-795b27b9fcfcf167" title="garbage collector" sort-key="garbage collector"}
:::

::: tp-index {ref="sicp-index-2162f65debc4417d" title="Minsky, Marvin Lee" sort-key="Minsky, Marvin Lee"}
:::

::: tp-index {ref="sicp-index-96fc57f339daa3db" title="on DEC PDP-1" sort-key="DEC" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-189978f242316d45" title="Lisp" sort-key="Lisp" see-also='[{"ref":"sicp-index-23d392b91288cef9","label":"Scheme"}]'}
:::

::: tp-index {ref="sicp-index-32f13dc95133a159" title="Research Laboratory of Electronics" sort-key="Research Laboratory of Electronics" parent="sicp-index-24843607822ab72d"}
:::

::: tp-index {ref="sicp-index-24843607822ab72d" title="MIT" sort-key="MIT"}
:::

::: tp-index {ref="sicp-index-b52cac816c5ad6bc" title="Fenichel, Robert" sort-key="Fenichel, Robert"}
:::

::: tp-index {ref="sicp-index-3ee6193016cc9568" title="Yochelson, Jerome C." sort-key="Yochelson, Jerome C."}
:::

::: tp-index {ref="sicp-index-25e7437f77be571c" title="Multics time-sharing system" sort-key="Multics time sharing system"}
:::

::: tp-index {ref="sicp-index-f3493141f24370e3" title="Baker, Henry G., Jr." sort-key="Baker, Henry G., Jr."}
:::

::: tp-index {ref="sicp-index-2145e9518377869b" title="Hewitt, Carl Eddie" sort-key="Hewitt, Carl Eddie"}
:::

::: tp-index {ref="sicp-index-f0b70bda3d2bd067" title="Lieberman, Henry" sort-key="Lieberman, Henry"}
:::

::: tp-index {ref="sicp-index-fa447229537b2c07" title="Moon, David A." sort-key="Moon, David A."}
:::

::: tp-index {ref="sicp-index-52efee60631eb0c6" title="mark-sweep garbage collector" sort-key="mark sweep garbage collector"}
:::

::: tp-index {ref="sicp-index-40b4dbdc8b3e632e" title="mark-sweep" sort-key="mark sweep" parent="sicp-index-795b27b9fcfcf167"}
:::

::: tp-index {ref="sicp-index-006cf3d8bc0fd926" title="Allen, John" sort-key="Allen, John"}
:::

::: tp-index {ref="sicp-index-058c325732431688" title="compacting garbage collector" sort-key="compacting garbage collector"}
:::

::: tp-index {ref="sicp-index-eb9f505a7fa9d7de" title="compacting" sort-key="compacting" parent="sicp-index-795b27b9fcfcf167"}
:::

::: tp-index {ref="sicp-index-47bd569b8c939130" title="root register" sort-key="root"}
:::

::: tp-index {ref="sicp-index-c9b297a24afd66cf" title="new_heads register" sort-key="new heads"}
:::

::: tp-index {ref="sicp-index-c03fef38be481d1c" title="new_tails register" sort-key="new tails"}
:::

::: tp-index {ref="sicp-index-deb08873f71ea93f" title="scan register" sort-key="scan"}
:::

::: tp-index {ref="sicp-index-c0f5f4be29eb2ddc" title="broken heart" sort-key="broken heart"}
:::

::: tp-index {ref="sicp-index-f7704b288714927a" title="Cressey, David" sort-key="Cressey, David"}
:::

::: tp-index {ref="sicp-index-783336fbd21abc48" title="MDL" sort-key="MDL"}
:::

::: tp-index {ref="sicp-index-7ce40ab33a1a9561" title="MDL dialect of" sort-key="MDL dialect of" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-52b4d722b637377a" title="forwarding address" sort-key="forwarding address"}
:::

::: tp-index {ref="sicp-index-4f0be1b9313ef886" title="old register" sort-key="old"}
:::

::: tp-index {ref="sicp-index-34d0792d92aec520" title="new register" sort-key="new"}
:::

::: tp-index {ref="sicp-index-b3697bfe145882e3" title="oldcr register" sort-key="oldcr"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="SICP-BIB-27" label="Fenichel 1969" id="bib-sicp-bib-27"}
Fenichel, R., and J. Yochelson. 1969. A Lisp garbage collector for virtual memory computer systems. *Communications of the ACM* 12(11):611–612.
:::

::: tp-biblio {ref="SICP-BIB-6" label="Baker 1978" id="bib-sicp-bib-6"}
Baker, Henry G., Jr. 1978. List processing in real time on a serial computer. *Communications of the ACM* 21(4):280–293.
:::

::: tp-biblio {ref="SICP-BIB-67" label="Lieberman 1983" id="bib-sicp-bib-67"}
Lieberman, Henry, and Carl E. Hewitt. 1983. A real-time garbage collector based on the lifetimes of objects. *Communications of the ACM* 26(6):419–429.
:::

::: tp-biblio {ref="ALL78" label="Allen 1978" id="bib-all78"}
Allen, John. 1978. *Anatomy of Lisp.* New York: McGraw-Hill.
:::

::: tp-listof {selector="tp-biblio"}
:::

<!-- tp-local-lists:start -->

## Figures on this page {.unnumbered}

<tp-listof selector='figure[data-sicp-figure]'></tp-listof>

## Exercises on this page {.unnumbered}

<tp-listof selector='[data-sicp-exercise]'></tp-listof>

<!-- tp-local-lists:end -->
