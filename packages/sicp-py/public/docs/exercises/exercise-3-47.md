---
math: latexmath
---

Title
: Exercise 3.47

Prompt
:
    A semaphore (of size <tp-math value="n"></tp-math>) is a generalization of a mutex. Like a mutex, a semaphore supports acquire and release operations, but it is more general in that up to <tp-math value="n"></tp-math>threads can acquire it concurrently. Additional threads that attempt to acquire the semaphore must wait for release operations. Give implementations of semaphores 
    
    <ol><li>in terms of mutexes </li><li> in terms of atomic <code>test_and_set</code> operations. </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        results = []
        for kind in (MutexSemaphore, AtomicSemaphore):
            s = kind(2)
            tokens = []
            for _ in range(2):
                try:
                    next(s.acquire())
                except StopIteration as done:
                    tokens.append(done.value)
            waiting = s.acquire()
            results.append(next(waiting))
            if kind is AtomicSemaphore:
                s.release(tokens[0])
            else:
                s.release()
            try:
                next(waiting)
            except StopIteration:
                results.append('acquired after release')
        return results
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-47.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-47.solution.py mode=raw}
    ```
