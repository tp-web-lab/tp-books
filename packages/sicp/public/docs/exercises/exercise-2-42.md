---
math: latexmath
---

Title
: Exercise

Prompt
:
    The:tp-ref:{href="!sicp-index-da3b964d62728971" silent id="index-occ-0999"}:tp-ref:{href="!sicp-index-6ebd7a71032b4ad7" silent id="index-occ-1000"}:tp-ref:{href="!sicp-index-c2f7303d6b1e61c2" silent id="index-occ-1001"} "eight-queens puzzle" asks how to place eight queens on a chessboard so that no queen is in check from any other (i.e., no two queens are in the same row, column, or diagonal). One possible solution is shown in figure 2.8. One way to solve the puzzle is to work across the board, placing a queen in each column. Once we have placed :latexmath:`k-1` queens, we must place the :latexmath:`k`th queen in a position where it does not check any of the queens already on the board. We can formulate this approach recursively: Assume that we have already generated the sequence of all possible ways to place :latexmath:`k-1` queens in the first :latexmath:`k-1` columns of the board. For each of these ways, generate an extended set of positions by placing a queen in each row of the :latexmath:`k`th column. Now filter these, keeping only the positions for which the queen in the :latexmath:`k`th column is safe with respect to the other queens. This produces the sequence of all ways to place :latexmath:`k` queens in the first :latexmath:`k` columns. By continuing this process, we will produce not only one solution, but all solutions to the puzzle.
    
    We implement this solution as a procedure`queens`, which returns a sequence of all solutions to the problem of placing :latexmath:`n` queens on an :latexmath:`n\times n` chessboard. `Queens` has an internal procedure`queen-cols` that returns the sequence of all ways to place queens in the first :latexmath:`k` columns of the board.:tp-ref:{href="!sicp-index-4bf44cdc81db824f" silent id="index-occ-1002"}
    
    ```scheme
    (define (queens board-size)
      (define (queen-cols k)
        (if (= k 0)
          (list empty-board)
          (filter
            (lambda (positions) (safe? k positions))
            (flatmap
              (lambda (rest-of-queens)
                (map (lambda (new-row)
                       (adjoin-position new-row k rest-of-queens))
                     (enumerate-interval 1 board-size)))
              (queen-cols (- k 1))))))
      (queen-cols board-size))
    ```
    
    In this procedure`rest-of-queens` is a way to place :latexmath:`k-1` queens in the first :latexmath:`k-1` columns, and `new-row` is a proposed row in which to place the queen for the :latexmath:`k`th column. Complete the program by implementing the representation for sets of board positions, including the procedure`adjoin-position`, which adjoins a new row-column position to a set of positions, and `empty-board`, which represents an empty set of positions. You must also write the procedure`safe?`, which determines for a set of positions whether the queen in the :latexmath:`k`th column is safe with respect to the others. (Note that we need only check whether the new queen is safe—the other queens are already guaranteed safe with respect to each other.)

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.42: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (queens board-size)
    ;   (define (queen-cols k)
    ;     (if (= k 0)
    ;       (list empty-board)
    ;       (filter
    ;         (lambda (positions) (safe? k positions))
    ;         (flatmap
    ;           (lambda (rest-of-queens)
    ;             (map (lambda (new-row)
    ;                    (adjoin-position new-row k rest-of-queens))
    ;                  (enumerate-interval 1 board-size)))
    ;           (queen-cols (- k 1))))))
    ;   (queen-cols board-size))
    
    (define (run-exercise)
      (error "Exercise 2.42: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-42.test.scm

Solution
:
    **TP proposed solution**
    
    Represent a queen by (row,column) and a board as a list of such pairs. For column k, append each row choice to each solution for columns 1…k-1. The new queen is safe iff no previous row agrees and no previous queen has equal absolute row and column differences. The empty board is the sole solution at size zero. There are 92 solutions for size eight when symmetric boards are counted separately.
    
    ```scheme
    ::include{exercise-2-42.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    92
    ```
