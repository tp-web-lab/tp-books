; SICP Exercise 4.76
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.76")
(test-equal "Program scenario" "(1 0)" tp-test-program-output)
(test-equal "Zero results is not unique" '0
  (length (answers '(unique (salary Nobody ?s)))))
(test-equal "Single exact result is unique" '1
  (length (answers '(unique (salary (Bitdiddle Ben) ?s)))))
(test-end "SICP Exercise 4.76")
