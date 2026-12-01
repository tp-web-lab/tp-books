; SICP Exercise 4.8
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.8")
(test-equal "Program scenario" "120" tp-test-program-output)
(test-equal "Named let base case" '8
  (eval '(let loop ((n 0)) (if (= n 0) 8 (loop (- n 1)))) (setup-environment)))
(test-equal "Named let recursion" '6
  (eval '(let loop ((n 3) (s 0)) (if (= n 0) s (loop (- n 1) (+ s n)))) (setup-environment)))
(test-end "SICP Exercise 4.8")
