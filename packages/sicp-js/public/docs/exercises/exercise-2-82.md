---
math: latexmath
---

Title
: Exercise 2.82

Prompt
:
    Show how to generalize <code>apply_generic</code> to handle coercion in the general case of multiple arguments. One strategy is to attempt to coerce all the arguments to the type of the first argument, then to the type of the second argument, and so on. Give an example of a situation where this strategy (and likewise the two-argument version given above) is not sufficiently general. (Hint: Consider the case where there are some suitable mixed-type operations present in the table that will not be tried.)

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
: `exercise-2-82.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-82.solution.js mode=raw}
    ```

    <span id="example-2.5.2-8"></span>
    
    
    
    ```javascript
    function can_coerce_to(type_tags, target_type) {
        return accumulate((type_tag, result) =>
                            result &&
                            (type_tag === target_type ||
                             ! is_undefined(get_coercion(type_tag, target_type))),
                          true,
                          type_tags);
    }
    
    function find_coerced_type(type_tags) {
        return is_null(type_tags)
               ? undefined
               : can_coerce_to(type_tags, head(type_tags))
               ? head(type_tags)
               : find_coerced_type(tail(type_tags));
    }
    
    function coerce_all(args, target_type) {
        return map(arg => type_tag(arg) === target_type
                          ? arg
                          : get_coercion(type_tag(arg), target_type)(arg),
                   args);
    }
    
    function apply_generic(op, args) {
        const type_tags = map(type_tag, args);
        const fun = get(op, type_tags);
        if (! is_undefined(fun)) {
            return apply(fun, map(contents, args));
        } else {
            const target_type = find_coerced_type(type_tags);
            // proceed only if coercion makes progress; if the arguments are
            // already all of the target type, there is no applicable method
            if (! is_undefined(target_type) &&
                ! accumulate((t, acc) => acc && t === target_type,
                             true, type_tags)) {
                return apply_generic(op, coerce_all(args, target_type));
            } else {
                return error(list(op, type_tags),
                             "no method for these types");
            }
        }
    }
    ```
    
     A situation where this approach is not sufficient is if you have three types, A, B, C where A can be coerced to B and C can be coerced to B, and there is a registered operation for (A, B, B). Evaluating the operation for (A, B, C) will only try (A, B, C) and (B, B, B) while you can just coerce C to B and use the registered operation for (A, B, B). The condition that the arguments are not already all of <code>target_type</code> is needed to guarantee termination: without it, coercing arguments that already have the target type would leave the type tags unchanged and call <code>apply_generic</code> again with the same arguments, looping forever whenever no method is registered for that combination of types.
