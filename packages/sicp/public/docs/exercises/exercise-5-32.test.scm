; SICP Exercise 5.32
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.32")
(test-equal "Program scenario" "42" tp-test-program-output)
(test-equal "Zero-argument operator" '0
  (interpreted-value '(+)))
(test-equal "Computed operator" '9
  (interpreted-value '((lambda(x) (* x x)) 3)))
(test-end "SICP Exercise 5.32")
