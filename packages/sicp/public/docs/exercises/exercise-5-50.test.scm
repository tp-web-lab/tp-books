; SICP Exercise 5.50
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.50")
(test-equal "Program scenario" "(120 7)" tp-test-program-output)
(test-equal "Compiled metacircular base case" '1
  (compiled-meta-eval '(factorial 0)))
(test-equal "Compiled metacircular second input" '6
  (compiled-meta-eval '(factorial 3)))
(test-equal "Compiled metacircular unused branch" '9
  (compiled-meta-eval '(if false (/ 1 0) 9)))
(test-end "SICP Exercise 5.50")
