; SICP Exercise 4.58
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.58")
(test-equal "Program scenario" "(2 1 1)" tp-test-program-output)
(test-equal "Self replacement forbidden" '0
  (length (answers '(can-replace (Fect Cy D) (Fect Cy D)))))
(test-equal "Peer replacement allowed" '1
  (length (answers '(can-replace (Hacker Alyssa P) (Fect Cy D)))))
(test-end "SICP Exercise 4.58")
