; SICP Exercise 4.17
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.17")
(test-equal "Program scenario" "#t" tp-test-program-output)
(test-equal "No internal definitions" '5
  (eval '((lambda(x) (+ x 1)) 4) (setup-environment)))
(test-equal "Premature internal reference raises" '#t
  (try (begin (eval '((lambda() (define x y) (define y 1) x)) (setup-environment)) #f) (catch (e) #t)))
(test-end "SICP Exercise 4.17")
