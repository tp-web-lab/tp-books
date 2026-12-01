---
math: latexmath
---

Title
: Exercise 1.22

Prompt
:
    Assume a built-in function <code>get_time</code> of no arguments that returns the number of milliseconds that have passed since 00:00:00 UTC on Thursday, 1 January, 1970.<tp-ref href="^note-1.2.6-6"></tp-ref> The following <code>timed_prime_test</code> function, when called with an integer <tp-math value="n"></tp-math>, prints <tp-math value="n"></tp-math> and checks to see if <tp-math value="n"></tp-math> is prime. If <tp-math value="n"></tp-math> is prime, the function prints three asterisks<tp-ref href="^note-1.2.6-7"></tp-ref> followed by the amount of time used in performing the test. 
    
    ```python
    def timed_prime_test(n):
        print(n)
        return start_prime_test(n, get_time())
    
    def start_prime_test(n, start_time):
        return (report_prime(get_time() - start_time) if is_prime(n)
                else False)
    
    def report_prime(elapsed_time):
        print(' *** ')
        print(elapsed_time)
        return True
    ```
    
     Using this function, write a function<code>search_for_primes</code> that checks the primality of consecutive odd integers in a specified range. Use your function to find the three smallest primes larger than 1000; larger than 10,000; larger than 100,000; larger than 1,000,000. Note the time needed to test each prime. Since the testing algorithm has order of growth of <tp-math value="\Theta(\sqrt{n})"></tp-math>, you should expect that testing for primes around 10,000 should take about <tp-math value="\sqrt{10}"></tp-math> times as long as testing for primes around 1000. Do your timing data bear this out? How well do the data for 100,000 and 1,000,000 support the <tp-math value="\sqrt{n}"></tp-math> prediction? Is your result compatible with the notion that programs on your machine run in time proportional to the number of steps required for the computation?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        from time import perf_counter
        get_time = lambda: perf_counter() * 1000
        return search_for_primes(10000, 3)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-22.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-1-22.solution.py mode=raw}
    ```
