; SICP Exercise 5.36
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.36")
(test-equal "Program scenario" "(1 2)" tp-test-program-output)
(test-equal "No operands" '()
  (compiled-value '(list)))
(test-equal "Three arguments evaluated left to right" '(1 2 3)
  (compiled-value '(begin (define c 0) (list (begin (set! c (+ c 1)) c) (begin (set! c (+ c 1)) c) (begin (set! c (+ c 1)) c)))))
(test-end "SICP Exercise 5.36")
