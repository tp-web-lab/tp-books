; SICP Exercise 4.60
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.60")
(test-equal "Program scenario" "(2 2)" tp-test-program-output)
(test-equal "Unknown employee gets company meeting" '1
  (length (answers '(meeting-time Nobody ?when))))
(test-equal "No Sunday meetings" '0
  (length (answers '(meeting ?division (Sunday ?time)))))
(test-end "SICP Exercise 4.60")
