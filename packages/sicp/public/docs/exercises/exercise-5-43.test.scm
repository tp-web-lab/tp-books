; SICP Exercise 5.43
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.43")
(test-equal "Program scenario" "#t" tp-test-program-output)
(test-equal "Internal recursion base" '1
  (compiled-value '((lambda(n) (define (f n) (if (= n 0) 1 (* n (f (- n 1))))) (f n)) 0)))
(test-equal "Internal recursion on different input" '6
  (compiled-value '((lambda(n) (define (f n) (if (= n 0) 1 (* n (f (- n 1))))) (f n)) 3)))
(test-end "SICP Exercise 5.43")
