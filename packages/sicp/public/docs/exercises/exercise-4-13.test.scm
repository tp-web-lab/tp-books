; SICP Exercise 4.13
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.13")
(test-equal "Program scenario" "7" tp-test-program-output)
(test-equal "Outer binding survives local removal" '9
  (eval '(begin (define x 9) ((lambda(x) (make-unbound! x) x) 1)) (setup-environment)))
(test-equal "Missing local binding raises" '#t
  (try (begin (eval '(make-unbound! absent) (setup-environment)) #f) (catch (e) #t)))
(test-end "SICP Exercise 4.13")
