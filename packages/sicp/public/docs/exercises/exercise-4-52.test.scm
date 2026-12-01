; SICP Exercise 4.52
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.52")
(test-equal "Program scenario" "((3) 3)" tp-test-program-output)
(test-equal "Ordinary assignment rolls back" '0
  (begin (amb-load '(define boundary-counter 0)) (amb-values '(begin (set! boundary-counter 8) (amb)) 20) (lookup-variable-value 'boundary-counter the-global-environment)))
(test-equal "Permanent assignment survives failure" '8
  (begin (amb-load '(define boundary-counter 0)) (amb-values '(begin (permanent-set! boundary-counter 8) (amb)) 20) (lookup-variable-value 'boundary-counter the-global-environment)))
(test-end "SICP Exercise 4.52")
