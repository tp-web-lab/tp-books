---
math: latexmath
---

Title
: Exercise 3.26

Prompt
:
    To search a table as implemented above, one needs to scan through the list of records. This is basically the unordered list representation of section <a href="../2.3.3.md">2.3.3</a>. For large tables, it may be more efficient to structure the table in a different manner. Describe a table implementation where the (key, value) records are organized using a binary tree, assuming that keys can be ordered in some way (e.g., numerically or alphabetically). (Compare exercise <a href="../2.3.3.md#ex-2.66">2.66</a> of chapter <a href="../2.md">2</a>.)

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
: `exercise-3-26.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-26.solution.js mode=raw}
    ```

    <span id="example-3.3.3-12"></span>
    
    
    
    ```javascript
    // provided by GitHub user devinryu
    
    function entry(tree) { return head(tree); }
    function left_branch(tree) { return head(tail(tree)); }
    function right_branch(tree) { return head(tail(tail(tree))); }
    function make_tree(entry, left, right) { 
        return list(entry, left, right);
    }
    
    // kv is list(key, value)
    function adjoin_set(kv, set) {
        return is_null(set)
               ? make_tree(kv, null, null)
               : head(kv) === head(entry(set))
               ? set
               : head(kv) < head(entry(set))
               ? make_tree(entry(set),
                           adjoin_set(kv, left_branch(set)),
                           right_branch(set))
               : make_tree(entry(set),
                           left_branch(set),
                           adjoin_set(kv, right_branch(set)));
    }
    
    function make_table() {
        let local_table = null;
        function lookup(given_key, tree_of_records) {
            if (is_null(tree_of_records)) {
                return null;
            } else {
                const this_entry = entry(tree_of_records);
                const this_key = head(this_entry);
                return given_key === this_key 
                       ? this_entry
                       : given_key < this_key
                       ? lookup(given_key, 
                                left_branch(tree_of_records))
                       : lookup(given_key, 
                                right_branch(tree_of_records));
            }
        }
        function insert(k, v) {
            let record = lookup(k, local_table);
            if (is_null(record)) {
                local_table = adjoin_set(list(k, v), local_table);
            } else {
                set_tail(record, list(v));
            }
        }
        function get(k) {
            return head(tail(lookup(k, local_table)));
        }
        function print() {
            return display(local_table);
        }
        function dispatch(m) {
            return m === "lookup"
            ? get
            : m === "insert"
            ? insert
            : m  === "print"
            ? print
            : error(m, "error");
        }
        return dispatch;
    }
    ```
