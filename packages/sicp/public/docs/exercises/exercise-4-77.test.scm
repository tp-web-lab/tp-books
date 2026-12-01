; SICP Exercise 4.77
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.77")
(test-equal "Program scenario" "3" tp-test-program-output)
(test-equal "Incompatible joins" '0
  (length (answers '(and (salary (Bitdiddle Ben) ?s) (salary (Fect Cy D) ?s)))))
(test-equal "Empty conjunction" '1
  (length (answers '(and))))
(test-end "SICP Exercise 4.77")
