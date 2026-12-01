; SICP Exercise 3.8
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.8")
(test-equal "Demonstration result" '(0 1) (run-exercise))
(test-equal "Fresh closure starts at zero" '0
  ((make-f) 9))
(test-equal "Previous value preserved" '(0 4 8)
  (let ((f (make-f))) (list (f 4) (f 8) (f 0))))
(test-end "SICP Exercise 3.8")
