---
math: latexmath
---

Title
: Exercise 2.78

Prompt
:
    The internal functions in the <code>python_number</code> package are essentially nothing more than calls to the primitive functions<code>+</code>, <code>-</code>, etc. It was not possible to use the primitives of the language directly because our type-tag system requires that each data object have a type attached to it. In fact, however, all Python implementations do have a type system, which they use internally. Primitive predicates such as <code>is_string</code> and <code>is_number</code> determine whether data objects have particular types. Modify the definitions of <code>type_tag</code>,<code>contents</code>, and <code>attach_tag</code> from section <a href="../2.4.2.md">2.4.2</a> so that our generic system takes advantage of Python's internal type system. That is to say, the system should work as before except that ordinary numbers should be represented simply as Python numbers rather than as pairs whose <code>head</code> is the string <code>&#x27;python_number&#x27;</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from numbers import Number
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = attach_tag('python_number', 5)
        b = attach_tag('rational', (2, 3))
        return [a, type_tag(a), contents(a), type_tag(b), contents(b)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-78.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-78.solution.py mode=raw}
    ```
