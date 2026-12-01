

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (+ 137 349))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (- 1000 334))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (* 5 99))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (/ 10 5))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (+ 2.7 10)
)
)
