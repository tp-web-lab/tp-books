; SICP Exercise 5.48
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.48")
(test-equal "Program scenario" "81" tp-test-program-output)
(test-equal "Define then invoke with zero" '0
  (begin (compile-and-run '(define (boundary-id x) x)) (compile-and-run '(boundary-id 0))))
(test-equal "Redefine persistent binding" '9
  (begin (compile-and-run '(define boundary-x 1)) (compile-and-run '(define boundary-x 9)) (compile-and-run 'boundary-x)))
(test-end "SICP Exercise 5.48")
