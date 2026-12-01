; SICP Exercise 2.56
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.56")
(test-equal "Demonstration result" '(* 3 (** x 2)) (run-exercise))

(test-end "SICP Exercise 2.56")
