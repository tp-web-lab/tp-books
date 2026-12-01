; SICP Exercise 4.25
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.25")
(test-equal "Program scenario" "#t" tp-test-program-output)
(test-equal "Zero benchmark executions" '#t
  (let ((t (benchmark '7 0))) (and (= (length t) 2) (>= (car t) 0) (>= (cadr t) 0))))
(test-equal "Analyzed expression on another input" '12
  ((analyze '(* 3 4)) (setup-environment)))
(test-end "SICP Exercise 4.25")
