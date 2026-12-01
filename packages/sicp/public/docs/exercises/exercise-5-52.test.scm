; SICP Exercise 5.52
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.52")
(test-equal "Program scenario" "#t" tp-test-program-output)
(test-equal "Literal C program includes entry point" '#t
  (let ((source (scheme->c '7))) (let loop ((i 0)) (cond ((> (+ i 8) (string-length source)) #f) ((string=? (substring source i (+ i 8)) "int main") #t) (else (loop (+ i 1)))))))
(test-equal "Different expressions generate different C" '#t
  (not (equal? (scheme->c '(+ 2 3)) (scheme->c '(* 2 3)))))
(test-end "SICP Exercise 5.52")
