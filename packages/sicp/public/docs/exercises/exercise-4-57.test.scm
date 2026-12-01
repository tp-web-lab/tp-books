; SICP Exercise 4.57
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.57")
(test-equal "Program scenario" "(3 6 4)" tp-test-program-output)
(test-equal "Impossible salary filter" '0
  (length (answers '(and (salary ?x ?s) (lisp-value < ?s 0)))))
(test-equal "Boundary salary match" '1
  (length (answers '(and (salary ?x ?s) (lisp-value = ?s 60000)))))
(test-end "SICP Exercise 4.57")
