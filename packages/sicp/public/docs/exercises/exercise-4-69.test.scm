; SICP Exercise 4.69
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.69")
(test-equal "Program scenario" "((reverse-list (a b c) (c b a)))" tp-test-program-output)
(test-equal "Empty reverse" '((reverse-list () ()))
  (answers '(reverse-list () ?x)))
(test-equal "Singleton reverse" '((reverse-list (a) (a)))
  (answers '(reverse-list (a) ?x)))
(test-end "SICP Exercise 4.69")
