---
math: latexmath
---

Title
: Exercise 2.65

Prompt
:
    Use the results of exercises <a href="../2.3.3.md#ex-2.63">2.63</a> and <a href="../2.3.3.md#ex-2.64">2.64</a> to give <tp-math value="\Theta(n)"></tp-math> implementations of <code>union_set</code> and <code>intersection_set</code> for sets implemented as (balanced) binary trees.<tp-ref href="^note-2.3.3-5"></tp-ref>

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
: `exercise-2-65.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-65.solution.js mode=raw}
    ```

    <span id="example-2.3.3-13"></span>
    
    
    
    ```javascript
    function union_set_as_tree(set1, set2) {
        const list1 = tree_to_list_2(set1);
        const list2 = tree_to_list_2(set2);
        return list_to_tree(union_set(list1, list2));
    }
    ```
    
    
    
    <span id="example-2.3.3-14"></span>
    
    
    
    ```javascript
    function intersection_set_as_tree(set1, set2) {
        const list1=tree_to_list_2(set1);
        const list2=tree_to_list_2(set2);
        return list_to_tree(intersection_set(list1, list2));
    }
    ```
