(define (new-if predicate then-clause else-clause)
  (cond (predicate then-clause)
        (else else-clause)))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (new-if (= 2 3) 0 5))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (new-if (= 1 1) 0 5)
)
)
