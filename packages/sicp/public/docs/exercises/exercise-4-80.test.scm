; SICP Exercise 4.80
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.80")
(test-equal "Program scenario" "(((ancestor alice bob) (ancestor alice carol)) 1 ())" tp-test-program-output)
(test-equal "No matching fact" '()
  (scoped-query '(parent Nobody ?x) family))
(test-equal "Occurs check rejects cyclic binding" 'failed
  (let ((v (vector 'x))) (scope-unify v (cons 'a v) '())))
(test-equal "Distinct invocations do not share variables" '#f
  (eq? ((make-scope) '?x) ((make-scope) '?x)))
(test-end "SICP Exercise 4.80")
