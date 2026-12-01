---
math: latexmath
---

Title
: Exercise 3.21

Prompt
:
    Ben Bitdiddle decides to test the queue implementation described above. He types in the functions to the JavaScript interpreter and proceeds to try them out: 
    
    <span id="example-3.3.2-7"></span>
    
    
    
    ```javascript
    const q1 = make_queue();
    ```
    
    
    
    <span id="example-3.3.2-8"></span>
    
    
    
    ```javascript
    insert_queue(q1, "a");
    ```
    
    
    
    ```text
    [["a", null], ["a", null]]
    ```
    
    
    
    <span id="example-3.3.2-9"></span>
    
    
    
    ```javascript
    insert_queue(q1, "b");
    ```
    
    
    
    ```text
    [["a", ["b", null]], ["b", null]]
    ```
    
    
    
    <span id="example-3.3.2-10"></span>
    
    
    
    ```javascript
    delete_queue(q1);
    ```
    
    
    
    ```text
    [["b", null], ["b", null]]
    ```
    
    
    
    <span id="example-3.3.2-11"></span>
    
    
    
    ```javascript
    delete_queue(q1);
    ```
    
    
    
    ```text
    [null, ["b", null]]
    ```
    
    "It's all wrong!" he complains. "The interpreter's response shows that the last item is inserted into the queue twice. And when I delete both items, the second <code>b</code> is still there, so the queue isn't empty, even though it's supposed to be." Eva Lu Ator suggests that Ben has misunderstood what is happening. "It's not that the items are going into the queue twice," she explains. "It's just that the standard JavaScript printer doesn't know how to make sense of the queue representation. If you want to see the queue printed correctly, you'll have to define your own print function for queues." Explain what Eva Lu is talking about. In particular, show why Ben's examples produce the printed results that they do. Define a function<code>print_queue</code> that takes a queue as input and prints the sequence of items in the queue.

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
: `exercise-3-21.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-21.solution.js mode=raw}
    ```

    <span id="example-3.3.2-12"></span>
    
    
    
    ```javascript
    function print_queue(q) {
        return display(head(q));
    }
    ```
