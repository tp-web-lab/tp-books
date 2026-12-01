; SICP Exercise 5.21
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.21")
(test-equal "Program scenario" "4" tp-test-program-output)
(test-equal "Empty tree" '0
  (begin (m 'set 'tree '()) (m 'start) (m 'get 'val)))
(test-equal "Atomic leaf" '1
  (begin (m 'set 'tree 'a) (m 'start) (m 'get 'val)))
(test-equal "Nested empty branches" '2
  (begin (m 'set 'tree '(() (a ()) b)) (m 'start) (m 'get 'val)))
(test-end "SICP Exercise 5.21")
