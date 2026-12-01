; SICP Exercise 4.75
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.75")
(test-equal "Program scenario" "1" tp-test-program-output)
(test-equal "Empty filter result" '0
  (length (answers '(and (salary ?x ?s) (lisp-value < ?s 0)))))
(test-equal "Negation excludes known employee" '0
  (length (answers '(and (salary (Bitdiddle Ben) ?s) (not (job (Bitdiddle Ben) (computer wizard)))))))
(test-end "SICP Exercise 4.75")
