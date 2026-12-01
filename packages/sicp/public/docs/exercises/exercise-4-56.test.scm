; SICP Exercise 4.56
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.56")
(test-equal "Program scenario" "(3 2 3)" tp-test-program-output)
(test-equal "Unknown supervisor" '0
  (length (answers '(supervisor ?x Nobody))))
(test-equal "One known salary" '1
  (length (answers '(salary (Bitdiddle Ben) 60000))))
(test-end "SICP Exercise 4.56")
