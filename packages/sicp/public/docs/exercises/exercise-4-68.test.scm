; SICP Exercise 4.68
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.68")
(test-equal "Program scenario" "()" tp-test-program-output)
(test-equal "Loop rejected for another constant" '()
  (answers '(loop b)))
(test-equal "Finite query unaffected" '1
  (length (answers '(salary (Bitdiddle Ben) ?s))))
(test-end "SICP Exercise 4.68")
