---
math: latexmath
---

Title
: Exercise 2.85

Prompt
:
    This section mentioned a method for "simplifying" a data object by lowering it in the tower of types as far as possible. Design a function<code>drop</code> that accomplishes this for the tower described in exercise <a href="../2.5.2.md#ex-2.83">2.83</a>. The key is to decide, in some general way, whether an object can be lowered. For example, the complex number <tp-math value="1.5+0i"></tp-math> can be lowered as far as <code>&#x27;real&#x27;</code>, the complex number <tp-math value="1+0i"></tp-math> can be lowered as far as <code>&#x27;integer&#x27;</code>, and the complex number <tp-math value="2+3i"></tp-math> cannot be lowered at all. Here is a plan for determining whether an object can be lowered: Begin by defining a generic operation <code>project</code> that "pushes" an object down in the tower. For example, projecting a complex number would involve throwing away the imaginary part. Then a number can be dropped if, when we <code>project</code> it and <code>promote</code> the result back to the type we started with, we end up with something equal to what we started with. Show how to implement this idea in detail, by writing a <code>drop</code>function that drops an object as far as possible. You will need to design the various projection operations<tp-ref href="^note-2.5.2-5"></tp-ref> and install <code>project</code> as a generic operation in the system. You will also need to make use of a generic equality predicate, such as described in exercise <a href="../2.5.1.md#ex-2.79">2.79</a>. Finally, use <code>drop</code> to rewrite <code>apply_generic</code> from exercise <a href="../2.5.2.md#ex-2.84">2.84</a> so that it "simplifies" its answers.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import isfinite
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [snapshot(drop(x)) for x in [('complex', 1.5 + 0j), ('complex', 1 + 0j), ('complex', 2 + 3j), ('rational', Fraction(7, 3))]]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-85.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-85.solution.py mode=raw}
    ```
