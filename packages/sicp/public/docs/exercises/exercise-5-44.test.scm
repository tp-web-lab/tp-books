; SICP Exercise 5.44
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.44")
(test-equal "Program scenario" "5" tp-test-program-output)
(test-equal "Shadowed multiply" '9
  (compiled-value '((lambda(*) (* 7 2)) (lambda(a b) (+ a b)))))
(test-equal "Unshadowed arithmetic" '9
  (compiled-value '(+ 7 2)))
(test-end "SICP Exercise 5.44")
