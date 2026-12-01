; SICP Exercise 5.23
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.23")
(test-equal "Program scenario" "9" tp-test-program-output)
(test-equal "Empty let" '8
  (interpreted-value '(let () 8)))
(test-equal "Cond fallback" '3
  (interpreted-value '(cond (false 1) (else 3))))
(test-end "SICP Exercise 5.23")
