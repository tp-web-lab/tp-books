; SICP Exercise 5.25
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.25")
(test-equal "Program scenario" "1" tp-test-program-output)
(test-equal "Unused argument not forced" '8
  (interpreted-value '((lambda(x) 8) (/ 1 0))))
(test-equal "Needed argument forced" '10
  (interpreted-value '((lambda(x) (+ x x)) (+ 2 3))))
(test-end "SICP Exercise 5.25")
