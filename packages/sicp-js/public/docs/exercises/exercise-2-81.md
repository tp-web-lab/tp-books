---
math: latexmath
---

Title
: Exercise 2.81

Prompt
:
    Louis Reasoner has noticed that <code>apply_generic</code> may try to coerce the arguments to each other's type even if they already have the same type. Therefore, he reasons, we need to put functions in the coercion table to "coerce" arguments of each type to their own type. For example, in addition to the <code>javascript_number_to_complex</code> coercion shown above, he would do: 
    
    <span id="example-2.5.2-5"></span>
    
    
    
    ```javascript
    function javascript_number_to_javascript_number(n) { return n; }
    	
    function complex_to_complex(n) { return n; }
    
    put_coercion("javascript_number", "javascript_number",
                 javascript_number_to_javascript_number);
    put_coercion("complex", "complex", complex_to_complex);
    ```
    
    
    
    <ol><li> With Louis's coercion functions installed, what happens if <code>apply_generic</code> is called with two arguments of type <code>&quot;complex&quot;</code> or two arguments of type <code>&quot;javascript_number&quot;</code> for an operation that is not found in the table for those types? For example, assume that we've defined a generic exponentiation operation: 
    
    <span id="example-2.5.2-6"></span>
    
    
    
    ```javascript
    function exp(x, y) {
        return apply_generic("exp", list(x, y));
    }
    ```
    
     and have put a function for exponentiation in the JavaScript-number package but not in any other package: 
    
    <p></p><p>// following added to JavaScript-number package</p><p>put(&quot;exp&quot;, list(&quot;javascript_number&quot;, &quot;javascript_number&quot;),</p><p>    (x, y) =&gt; tag(math_exp(x, y))); // using primitive <tp-math value="\texttt{math\char`_exp}"></tp-math></p>
    
     What happens if we call <code>exp</code> with two complex numbers as arguments? </li><li> Is Louis correct that something had to be done about coercion with arguments of the same type, or does <code>apply_generic</code> work correctly as is? </li><li> Modify <code>apply_generic</code> so that it doesn't try coercion if the two arguments have the same type. </li></ol>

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
: `exercise-2-81.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-81.solution.js mode=raw}
    ```

    <ol><li>If Louis puts the coercion functions into the operations table, <code>apply_generic</code> will enter an infinite loop </li><li> Louis's code does not work. <code>apply_generic</code> works correctly as is. But we could modify it to exit with an error before attempting any same-type coercions. </li><li>
    
    <span id="example-2.5.2-7"></span>
    
    
    
    ```javascript
    function apply_generic(op, args) {
        const type_tags = map(type_tag, args);
        const fun = get(op, type_tags);
        if (! is_undefined(fun)) {
            return apply(fun, map(contents, args));
        } else {
            if (length(args) === 2) {
                const type1 = head(type_tags);
                const type2 = head(tail(type_tags));
                const a1 = head(args);
                const a2 = head(tail(args));
                const t1_to_t2 = get_coercion(type1, type2);
                const t2_to_t1 = get_coercion(type2, type1);
                return type1 === type2
                       ? error(list(op, type_tags),
                                    "no method for these types")
                       : ! is_undefined(t1_to_t2)
                       ? apply_generic(op, list(t1_to_t2(a1), a2))
                       : ! is_undefined(t2_to_t1)
                       ? apply_generic(op, list(a1, t2_to_t1(a2)))
                       : error(list(op, type_tags),
                               "no method for these types");
            } else {
                return error(list(op, type_tags),
                             "no method for these types");
            }
        }
    }
    ```
    
    </li></ol>
