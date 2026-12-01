---
math: latexmath
---

Title
: Exercise 3.21

Prompt
:
    Ben Bitdiddle decides to test the queue implementation described above. He types in the functions to the Python interpreter and proceeds to try them out: 
    
    ```python
    q1 = make_queue()
    ```
    
    
    
    ```python
    print(insert_queue(q1, 'a'))
    ```
    
    
    
    ```text
    [['a', None], ['a', None]]
    ```
    
    
    
    ```python
    print(insert_queue(q1, 'b'))
    ```
    
    
    
    ```text
    [['a', ['b', None]], ['b', None]]
    ```
    
    
    
    ```python
    print(delete_queue(q1))
    ```
    
    
    
    ```text
    [['b', None], ['b', None]]
    ```
    
    
    
    ```python
    print(delete_queue(q1))
    ```
    
    
    
    ```text
    [None, ['b', None]]
    ```
    
    "It's all wrong!" he complains. "The interpreter's response shows that the last item is inserted into the queue twice. And when I delete both items, the second <code>b</code> is still there, so the queue isn't empty, even though it's supposed to be." Eva Lu Ator suggests that Ben has misunderstood what is happening. "It's not that the items are going into the queue twice," she explains. "It's just that the standard Python printer doesn't know how to make sense of the queue representation. If you want to see the queue printed correctly, you'll have to define your own print function for queues." Explain what Eva Lu is talking about. In particular, show why Ben's examples produce the printed results that they do. Define a function<code>print_queue</code> that takes a queue as input and prints the sequence of items in the queue.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        q1 = make_queue()
        print_queue(q1)
        insert_queue(q1, 'a')
        print_queue(q1)
        insert_queue(q1, 'b')
        print_queue(q1)
        delete_queue(q1)
        return print_queue(q1)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-21.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-21.solution.py mode=raw}
    ```
