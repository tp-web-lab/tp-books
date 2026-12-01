; SICP Exercise 4.34
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.34")
(test-equal "Program scenario" "b" tp-test-program-output)
(test-equal "Empty quoted list" '()
  (lazy-quote '()))
(test-equal "Nested quoted list" 'a
  (lazy-car (lazy-car (lazy-quote '((a) b)))))
(test-end "SICP Exercise 4.34")
