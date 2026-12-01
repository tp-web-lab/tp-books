; SICP Exercise 5.37
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.37")
(test-equal "Program scenario" "49" tp-test-program-output)
(test-equal "Nested calls preserve registers" '26
  (compiled-value '(+ (* 2 3) (* 4 5))))
(test-equal "Literal result" '0
  (compiled-value '0))
(test-end "SICP Exercise 5.37")
