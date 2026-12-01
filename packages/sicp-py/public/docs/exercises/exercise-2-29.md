---
math: latexmath
---

Title
: Exercise 2.29

Prompt
:
    A binary mobile consists of two branches, a left branch and a right branch. Each branch is a rod of a certain length, from which hangs either a weight or another binary mobile. We can represent a binary mobile using compound data by constructing it from two branches (for example, using <code>llist</code>): 
    
    ```python
    def make_mobile(left, right):
        return llist(left, right)
    ```
    
     A branch is constructed from a <code>length</code> (which must be a number) together with a <code>structure</code>, which may be either a number (representing a simple weight) or another mobile: 
    
    ```python
    def make_branch(length, structure):
        return llist(length, structure)
    ```
    
    
    
    <ol><li> Write the corresponding selectors <code>left_branch</code> and <code>right_branch</code>, which return the branches of a mobile, and <code>branch_length</code> and <code>branch_structure</code>, which return the components of a branch. </li><li> Using your selectors, define a function<code>total_weight</code> that returns the total weight of a mobile. </li><li> A mobile is said to be <em>balanced</em> if the torque applied by its top-left branch is equal to that applied by its top-right branch (that is, if the length of the left rod multiplied by the weight hanging from that rod is equal to the corresponding product for the right side) and if each of the submobiles hanging off its branches is balanced. Design a predicate that tests whether a binary mobile is balanced. </li><li> Suppose we change the representation of mobiles so that the constructors are 
    
    ```python
    def make_mobile(left, right):
        return pair(left, right)
    def make_branch(length, structure):
        return pair(length, structure)
    ```
    
     How much do you need to change your programs to convert to the new representation? </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        m = make_mobile(make_branch(10, make_mobile(make_branch(10, 2), make_branch(4, 5))), make_branch(10, 23))
        return total_weight(m)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-29.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-29.solution.py mode=raw}
    ```
