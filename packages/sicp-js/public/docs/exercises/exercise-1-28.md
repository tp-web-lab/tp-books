---
math: latexmath
---

Title
: Exercise 1.28

Prompt
:
    One variant of the Fermat test that cannot be fooled is called the <em>Miller–Rabin test</em> (<tp-ref href="@MIL76" label="Miller 1976"></tp-ref>; <tp-ref href="@RAB80" label="Rabin 1980"></tp-ref>). This starts from an alternate form of Fermat's Little Theorem, which states that if <tp-math value="n"></tp-math> is a prime number and <tp-math value="a"></tp-math> is any positive integer less than <tp-math value="n"></tp-math>, then <tp-math value="a"></tp-math> raised to the <tp-math value="(n-1)"></tp-math>st power is congruent to 1 modulo <tp-math value="n"></tp-math>. To test the primality of a number <tp-math value="n"></tp-math> by the Miller–Rabin test, we pick a random number <tp-math value="a &lt; n"></tp-math> and raise <tp-math value="a"></tp-math> to the <tp-math value="(n-1)"></tp-math>st power modulo <tp-math value="n"></tp-math> using the <code>expmod</code>function. However, whenever we perform the squaring step in <code>expmod</code>, we check to see if we have discovered a "nontrivial square root of 1 modulo <tp-math value="n"></tp-math>," that is, a number not equal to 1 or <tp-math value="n-1"></tp-math> whose square is equal to 1 modulo <tp-math value="n"></tp-math>. It is possible to prove that if such a nontrivial square root of 1 exists, then <tp-math value="n"></tp-math> is not prime. It is also possible to prove that if <tp-math value="n"></tp-math> is an odd number that is not prime, then, for at least half the numbers <tp-math value="a &lt; n"></tp-math>, computing <tp-math value="a^{n-1}"></tp-math> in this way will reveal a nontrivial square root of 1 modulo <tp-math value="n"></tp-math>. (This is why the Miller–Rabin test cannot be fooled.) Modify the <code>expmod</code>function to signal if it discovers a nontrivial square root of 1, and use this to implement the Miller–Rabin test with a function analogous to <code>fermat_test</code>. Check your function by testing various known primes and non-primes. Hint: One convenient way to make <code>expmod</code> signal is to have it return 0.

    ::: tp-biblio {ref="MIL76" label="Miller 1976"}
    Miller, Gary L. 1976. Riemann's Hypothesis and tests for primality. <em>Journal of Computer and System Sciences</em> 13(3):300–317.
    :::

    ::: tp-biblio {ref="RAB80" label="Rabin 1980"}
    Rabin, Michael O. 1980. Probabilistic algorithm for testing primality. <em>Journal of Number Theory</em> 12:128–138.
    :::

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
: `exercise-1-28.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-28.solution.js mode=raw}
    ```

    <span id="example-1.2.6-15"></span>
    
    
    
    ```javascript
    function random(n) {
        return math_floor(math_random() * n);
    }
    function miller_rabin_test(n) {
        function expmod(base, exp, m) {
            return exp === 0
                   ? 1
                   : is_even(exp)
                   ? square(trivial_test(expmod(base,
                                                exp / 2,
                                                m), 
                                         m))
                     % m
                   : (base * expmod(base, exp - 1, m)) 
                     % m;
        }
        function trivial_test(r, m) {
            return r === 1 || r === m - 1
                   ? r
                   : square(r) % m === 1
                   ? 0
                   : r;
        }
        function try_it(a) {
            return expmod(a, n - 1, n) === 1;
        }
        return try_it(1 + random(n - 1));
    }
    function do_miller_rabin_test(n, times) {
        return times === 0
               ? true
               : miller_rabin_test(n)
               ? do_miller_rabin_test(n, times - 1)
               : false;
    }
    ```
