; SICP Exercise 4.22
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.22")
(test-equal "Program scenario" "(720 #t #f)" tp-test-program-output)
(test-equal "Factorial base case" '1
  (factorial-without-define 0))
(test-equal "Parity boundary and odd" '(#t #f #t)
  (list (even-without-define 0) (even-without-define 1) (even-without-define 4)))
(test-end "SICP Exercise 4.22")
