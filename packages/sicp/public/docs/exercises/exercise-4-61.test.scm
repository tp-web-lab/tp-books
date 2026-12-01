; SICP Exercise 4.61
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.61")
(test-equal "Program scenario" "4" tp-test-program-output)
(test-equal "No self neighbors" '0
  (length (answers '(neighbors-once (Bitdiddle Ben) (Bitdiddle Ben)))))
(test-equal "Different towns cannot be neighbors" '0
  (length (answers '(neighbors-once (Bitdiddle Ben) (Fect Cy D)))))
(test-end "SICP Exercise 4.61")
