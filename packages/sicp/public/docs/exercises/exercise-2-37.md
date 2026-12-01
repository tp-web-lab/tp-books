---
math: latexmath
---

Title
: Exercise

Prompt
:
    Suppose we represent vectors :latexmath:`v=(v_{i})` as:tp-ref:{href="!sicp-index-5b9683bc721524b5" silent id="index-occ-0972"}:tp-ref:{href="!sicp-index-0046107cb861934a" silent id="index-occ-0973"}:tp-ref:{href="!sicp-index-2e09e7cec4d52ec2" silent id="index-occ-0974"} sequences of numbers, and matrices :latexmath:`m=(m_{ij})` as sequences of vectors (the rows of the matrix). For example, the matrix
    
    
    
    ```latexmath
    \left[
    \begin{array}{llll}
    1 & 2 & 3 & 4\\
    4 & 5 & 6 & 6\\
    6 & 7 & 8 & 9\\
    \end{array}
    \right]
    ```
    
    
    
    is represented as the sequence `((1 2 3 4) (4 5 6 6) (6 7 8 9))`. With this representation, we can use sequence operations to concisely express the basic matrix and vector operations. These operations (which are described in any book on matrix algebra) are the following:
    
    | `(dot-product `:latexmath:`v` :latexmath:`w``)` | returns the sum :latexmath:`\sum_{i}v_{i} w_{i}`; |
    | --- | --- |
    | `(matrix-*-vector `:latexmath:`m`:latexmath:`v``)` | returns the vector :latexmath:`t`, where :latexmath:`t_{i} =\sum_{j}m_{ij}v_{j}`; |
    | `(matrix-*-matrix `:latexmath:`m\ n``)` | returns the matrix :latexmath:`p`, where :latexmath:`p_{ij}=\sum_{k} m_{ik}n_{kj}`; |
    | `(transpose `:latexmath:`m``)` | returns the matrix :latexmath:`n`, where :latexmath:`n_{ij}=m_{ji}`. |
    
    We can define the dot product as:tp-ref:{href="^2-17"}:tp-ref:{href="!sicp-index-5f2e626ee39a9504" silent id="index-occ-0975"}
    
    ```scheme
    (define (dot-product v w)
      (accumulate + 0 (map * v w)))
    ```
    
    Fill in the missing expressions in the following procedures for computing the other matrix operations. (The procedure`accumulate-n` is defined in exercise 2.36.):tp-ref:{href="!sicp-index-ebca79797143fee1" silent id="index-occ-0976"}:tp-ref:{href="!sicp-index-a97fefde0c1feaa3" silent id="index-occ-0977"}:tp-ref:{href="!sicp-index-306703d0661e195a" silent id="index-occ-0978"}
    
    ```scheme
    (define (matrix-*-vector m v)
      (map ?? m))
    
    (define (transpose mat)
      (accumulate-n ?? ?? mat))
    
    (define (matrix-*-matrix m n)
      (let ((cols (transpose n)))
        (map ?? m)))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.37: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (dot-product v w)
    ;   (accumulate + 0 (map * v w)))
    ;
    ; (define (matrix-*-vector m v)
    ;   (map ?? m))
    ; 
    ; (define (transpose mat)
    ;   (accumulate-n ?? ?? mat))
    ; 
    ; (define (matrix-*-matrix m n)
    ;   (let ((cols (transpose n)))
    ;     (map ?? m)))
    
    (define (run-exercise)
      (error "Exercise 2.37: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-37.test.scm

Solution
:
    **TP proposed solution**
    
    Dot product is the sum of pairwise products. Matrix-vector multiplication maps dot-product with v over the rows. Transpose is accumulate-n with cons and the empty list. For matrix-matrix multiplication, transpose the second matrix to obtain its columns, then for every row of the first matrix map dot-product over those columns. Validate compatible dimensions.
    
    ```scheme
    ::include{exercise-2-37.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((19 22) (43 50))
    ```
