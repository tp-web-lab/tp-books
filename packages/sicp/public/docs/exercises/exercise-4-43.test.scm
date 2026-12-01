; SICP Exercise 4.43
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.43")
(test-equal "Program scenario" "((3 5 2 1 4))" tp-test-program-output)
(test-equal "Xor truth table" '(#f #t #t #f)
  (list (xor #f #f) (xor #f #t) (xor #t #f) (xor #t #t)))
(test-equal "Distinct people in solution" '#t
  (let ((p (car (lunch-order)))) (equal? (sort p <) '(1 2 3 4 5))))
(test-end "SICP Exercise 4.43")
