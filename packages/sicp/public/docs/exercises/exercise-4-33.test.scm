; SICP Exercise 4.33
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.33")
(test-equal "Program scenario" "7" tp-test-program-output)
(test-equal "Head does not force tail" '4
  (lazy-car (lazy-pair 4 (/ 1 0))))
(test-equal "Tail does not force head" '()
  (lazy-cdr (lazy-pair (/ 1 0) '())))
(test-end "SICP Exercise 4.33")
