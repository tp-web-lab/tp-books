; SICP Exercise 5.39
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.39")
(test-equal "Program scenario" "7" tp-test-program-output)
(test-equal "Outer lexical frame" '8
  (let ((env (extend-environment '(a) '(1) (extend-environment '(b) '(8) the-global-environment)))) (lexical-address-lookup '(1 0) env)))
(test-equal "Unassigned lexical cell raises" '#t
  (try (begin (lexical-address-lookup '(0 0) (extend-environment '(a) '(*unassigned*) the-global-environment)) #f) (catch (e) #t)))
(test-end "SICP Exercise 5.39")
