; SICP Exercise 5.10
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.10")
(test-equal "Program scenario" "3" tp-test-program-output)
(test-equal "Empty controller" '()
  (translate-controller (list)))
(test-equal "All replacement instructions" '(here (assign x (const 1)) (save x) (restore x) (goto (label here)))
  (translate-controller '(here (set x (const 1)) (push x) (pop x) (jump (label here)))))
(test-end "SICP Exercise 5.10")
