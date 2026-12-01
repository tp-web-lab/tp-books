; SICP Exercise 4.78
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.78")
(test-equal "Program scenario" "1" tp-test-program-output)
(test-equal "Delayed filter yields no result" '0
  (length (answers '(and (lisp-value < ?s 0) (salary ?x ?s)))))
(test-equal "Delayed filter boundary" '1
  (length (answers '(and (lisp-value = ?s 60000) (salary ?x ?s)))))
(test-end "SICP Exercise 4.78")
