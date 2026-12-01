; SICP Exercise 3.18
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.18")
(test-equal "Demonstration result" '(#f #t) (run-exercise))
(test-equal "Empty and improper lists" '(#f #f)
  (list (cycle? '()) (cycle? '(a . b))))
(test-equal "Single cell cycle" '#t
  (let ((x (list 'a))) (set-cdr! x x) (cycle? x)))
(test-end "SICP Exercise 3.18")
