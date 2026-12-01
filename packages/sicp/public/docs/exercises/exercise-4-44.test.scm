; SICP Exercise 4.44
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.44")
(test-equal "Program scenario" "(((meta data functions state machines)) 2)" tp-test-program-output)
(test-equal "Additional condition narrows solutions" '1
  (length (checking-solutions #t)))
(test-equal "Known constrained assignment" '(meta data functions state machines)
  (car (checking-solutions #t)))
(test-end "SICP Exercise 4.44")
