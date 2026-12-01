---
math: latexmath
---

Title
: Exercise 1.22

Prompt
:
    Assume a primitive function <code>get_time</code> of no arguments that returns the number of milliseconds that have passed since 00:00:00 UTC on Thursday, 1 January, 1970.<tp-ref href="^note-1.2.6-6"></tp-ref> The following <code>timed_prime_test</code> function, when called with an integer <tp-math value="n"></tp-math>, prints <tp-math value="n"></tp-math> and checks to see if <tp-math value="n"></tp-math> is prime. If <tp-math value="n"></tp-math> is prime, the function prints three asterisks<tp-ref href="^note-1.2.6-7"></tp-ref> followed by the amount of time used in performing the test. 
    
    <span id="example-1.2.6-7"></span>
    
    
    
    ```javascript
    function timed_prime_test(n) {
        display(n);
        return start_prime_test(n, get_time());
    }
    
    function start_prime_test(n, start_time) {
        return is_prime(n)
               ? report_prime(get_time() - start_time)
               : false;
    }
    
    function report_prime(elapsed_time) {
        display(" *** ");
        display(elapsed_time);
        return true;
    }
    ```
    
     Using this function, write a function<code>search_for_primes</code> that checks the primality of consecutive odd integers in a specified range. Use your function to find the three smallest primes larger than 1000; larger than 10,000; larger than 100,000; larger than 1,000,000. Note the time needed to test each prime. Since the testing algorithm has order of growth of <tp-math value="\Theta(\sqrt{n})"></tp-math>, you should expect that testing for primes around 10,000 should take about <tp-math value="\sqrt{10}"></tp-math> times as long as testing for primes around 1000. Do your timing data bear this out? How well do the data for 100,000 and 1,000,000 support the <tp-math value="\sqrt{n}"></tp-math> prediction? Is your result compatible with the notion that programs on your machine run in time proportional to the number of steps required for the computation?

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
: `exercise-1-22.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-22.solution.js mode=raw}
    ```

    <span id="example-1.2.6-8"></span>
    
    
    
    ```javascript
    function search_for_primes(start, times) {
        return times === 0
               ? true
               : start > 2 && start % 2 === 0
               ? search_for_primes(start + 1, times)
               // if we get true, it's a prime
               : timed_prime_test(start)
               ? search_for_primes(start + 2, times - 1)
               : search_for_primes(start + 2, times);
    }
    ```
    
     The timing data quite clearly supports the <tp-math value="\sqrt{n}"></tp-math> for prediction that is sufficiently big, such as 100,000 and 1,000,000.
