; SICP Exercise 4.30
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.30")
(test-equal "Program scenario" "1" tp-test-program-output)
(test-equal "Memoized argument used three times" '1
  (actual-value '(begin (define count 0) (define (id x) (set! count (+ count 1)) x) (define (triple x) (+ x x x)) (triple (id 4)) count) (setup-environment)))
(test-equal "Unused argument has no effect" '0
  (actual-value '(begin (define count 0) ((lambda(x) 7) (begin (set! count 1) 9)) count) (setup-environment)))
(test-end "SICP Exercise 4.30")
