; SICP Exercise 4.40
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.40")
(test-equal "Program scenario" "(((3 2 4 5 1)) #t)" tp-test-program-output)
(test-equal "Unique assignment satisfies all constraints" '#t
  (office-valid? '(3 2 4 5 1) #f))
(test-equal "Top-floor restriction is enforced" '#f
  (office-valid? '(5 2 4 3 1) #f))
(test-end "SICP Exercise 4.40")
