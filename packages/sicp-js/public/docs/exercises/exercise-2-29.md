---
math: latexmath
---

Title
: Exercise 2.29

Prompt
:
    A binary mobile consists of two branches, a left branch and a right branch. Each branch is a rod of a certain length, from which hangs either a weight or another binary mobile. We can represent a binary mobile using compound data by constructing it from two branches (for example, using <code>list</code>): 
    
    <span id="example-2.2.2-30"></span>
    
    
    
    ```javascript
    function make_mobile(left, right) {
        return list(left, right);
    }
    ```
    
     A branch is constructed from a <code>length</code> (which must be a number) together with a <code>structure</code>, which may be either a number (representing a simple weight) or another mobile: 
    
    <span id="example-2.2.2-31"></span>
    
    
    
    ```javascript
    function make_branch(length, structure) {
        return list(length, structure);
    }
    ```
    
    
    
    <ol><li> Write the corresponding selectors <code>left_branch</code> and <code>right_branch</code>, which return the branches of a mobile, and <code>branch_length</code> and <code>branch_structure</code>, which return the components of a branch. </li><li> Using your selectors, define a function<code>total_weight</code> that returns the total weight of a mobile. </li><li> A mobile is said to be <em>balanced</em> if the torque applied by its top-left branch is equal to that applied by its top-right branch (that is, if the length of the left rod multiplied by the weight hanging from that rod is equal to the corresponding product for the right side) and if each of the submobiles hanging off its branches is balanced. Design a predicate that tests whether a binary mobile is balanced. </li><li> Suppose we change the representation of mobiles so that the constructors are 
    
    <span id="example-2.2.2-32"></span>
    
    
    
    ```javascript
    function make_mobile(left, right) {
        return pair(left, right);
    }
    function make_branch(length, structure) {
        return pair(length, structure);
    }
    ```
    
     How much do you need to change your programs to convert to the new representation? </li></ol>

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
: `exercise-2-29.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-29.solution.js mode=raw}
    ```

    <ol><li>
    
    <span id="example-2.2.2-33"></span>
    
    
    
    ```javascript
    function left_branch(m) {
        return head(m);
    }
    function right_branch(m) {
        return head(tail(m));
    }
    function branch_length(b) {
        return head(b);
    }
    function branch_structure(b) {
        return head(tail(b));
    }
    ```
    
    </li><li>
    
    <span id="example-2.2.2-34"></span>
    
    
    
    ```javascript
    function is_weight(x){
        return is_number(x);
    }
    function total_weight(x) {
        return is_weight(x)
            ? x
            : total_weight(branch_structure(
                             left_branch(x))) +
              total_weight(branch_structure(
                             right_branch(x)));
    }
    ```
    
    </li><li>
    
    <span id="example-2.2.2-35"></span>
    
    
    
    ```javascript
    function is_balanced(x) {
        return is_weight(x) ||
            ( is_balanced(branch_structure(
                                      left_branch(x))) &&
              is_balanced(branch_structure(
                                      right_branch(x))) &&
              total_weight(branch_structure(
                                      left_branch(x))) 
              * branch_length(left_branch(x))
              ===
              total_weight(branch_structure(
                                      right_branch(x))) 
              * branch_length(right_branch(x))
            );
    }
    ```
    
    </li><li> With this alternative representation, the selector functions for mobile and branch need to change as follows: 
    
    <span id="example-2.2.2-36"></span>
    
    
    
    ```javascript
    function left_branch(m) {
      return head(m);
    }
    function right_branch(m) {
      return tail(m);
    }
    function branch_length(b) {
      return head(b);
    }
    function branch_structure(b) {
      return tail(b);
    }
    ```
    
    </li></ol>
