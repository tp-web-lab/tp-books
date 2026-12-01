; SICP Exercise 4.32
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.32")
(test-equal "Program scenario" "7" tp-test-program-output)
(test-equal "Plain lazy repeats effects" '2
  (actual-value '(begin (define n 0) ((lambda((x lazy)) (+ x x)) (begin (set! n (+ n 1)) n)) n) (setup-environment)))
(test-equal "Memoized lazy forces once" '1
  (actual-value '(begin (define n 0) ((lambda((x lazy-memo)) (+ x x)) (begin (set! n (+ n 1)) n)) n) (setup-environment)))
(test-end "SICP Exercise 4.32")
