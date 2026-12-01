---
math: latexmath
---

Title
: Exercise 2.42

Prompt
:
    The "eight-queens puzzle" asks how to place eight queens on a chessboard so that no queen is in check from any other (i.e., no two queens are in the same row, column, or diagonal). One possible solution is shown in figure <a href="../2.2.3.md#fig-2.8">2.8</a>. One way to solve the puzzle is to work across the board, placing a queen in each column. Once we have placed <tp-math value="k-1"></tp-math> queens, we must place the <tp-math value="k"></tp-math>th queen in a position where it does not check any of the queens already on the board. We can formulate this approach recursively: Assume that we have already generated the sequence of all possible ways to place <tp-math value="k-1"></tp-math> queens in the first <tp-math value="k-1"></tp-math> columns of the board. For each of these ways, generate an extended set of positions by placing a queen in each row of the <tp-math value="k"></tp-math>th column. Now filter these, keeping only the positions for which the queen in the <tp-math value="k"></tp-math>th column is safe with respect to the other queens. This produces the sequence of all ways to place <tp-math value="k"></tp-math> queens in the first <tp-math value="k"></tp-math> columns. By continuing this process, we will produce not only one solution, but all solutions to the puzzle. 
    
    <span id="p18"></span>We implement this solution as a function<code>queens</code>, which returns a sequence of all solutions to the problem of placing <tp-math value="n"></tp-math> queens on an <tp-math value="n\times n"></tp-math> chessboard. The function <code>queens</code> has an internal function<code>queens_cols</code> that returns the sequence of all ways to place queens in the first <tp-math value="k"></tp-math> columns of the board. 
    
    <span id="example-2.2.3-53"></span>
    
    
    
    ```javascript
    function queens(board_size) {
        function queen_cols(k) {
            return k === 0
                   ? list(empty_board)
                   : filter(positions => is_safe(k, positions),
                            flatmap(rest_of_queens =>
                                      map(new_row =>
                                            adjoin_position(new_row, k,
                                                            rest_of_queens),
                                          enumerate_interval(1, board_size)),
                                    queen_cols(k - 1)));
        }
        return queen_cols(board_size);
    }
    ```
    
     In this function<code>rest_of_queens</code> is a way to place <tp-math value="k-1"></tp-math> queens in the first <tp-math value="k-1"></tp-math> columns, and <code>new_row</code> is a proposed row in which to place the queen for the <tp-math value="k"></tp-math>th column. Complete the program by implementing the representation for sets of board positions, including the function<code>adjoin_position</code>, which adjoins a new row-column position to a set of positions, and <code>empty_board</code>, which represents an empty set of positions. You must also write the function<code>is_safe</code>, which determines for a set of positions whether the queen in the <tp-math value="k"></tp-math>th column is safe with respect to the others. (Note that we need only check whether the new queen is safe—the other queens are already guaranteed safe with respect to each other.)

Program
:
    ```javascript
    function run_exercise() {
      throw new Error("Implement this exercise");
    }
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-42.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-42.solution.js mode=raw}
    ```

    <span id="example-2.2.3-54"></span>
    
    
    
    ```javascript
    function adjoin_position(row, col, rest) {
        return pair(pair(row, col), rest);
    }
    ```
    
    
    
    <span id="example-2.2.3-55"></span>
    
    
    
    ```javascript
    const empty_board = null;
    ```
    
    
    
    <span id="example-2.2.3-56"></span>
    
    
    
    ```javascript
    function is_safe(k, positions) {
        const first_row = head(head(positions));
        const first_col = tail(head(positions));
        return accumulate((pos, so_far) => {
                             const row = head(pos);
                             const col = tail(pos);
                             return so_far &&
                                    first_row - first_col !==
                                    row - col &&
                                    first_row + first_col !==
                                    row + col &&
                                    first_row !== row;
                          },
                          true, 
                          tail(positions));
    }
    ```
    
     Putting it all together: 
    
    <span id="example-2.2.3-57"></span>
    
    
    
    ```javascript
    // click here to see all solutions
    ```
