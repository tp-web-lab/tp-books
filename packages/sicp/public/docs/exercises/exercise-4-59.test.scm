; SICP Exercise 4.59
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.59")
(test-equal "Program scenario" "3" tp-test-program-output)
(test-equal "Division leader" '1
  (length (answers '(big-shot (Bitdiddle Ben) computer))))
(test-equal "Subordinate is not leader" '0
  (length (answers '(big-shot (Fect Cy D) computer))))
(test-end "SICP Exercise 4.59")
