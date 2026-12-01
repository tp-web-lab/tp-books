(define (accumulate op initial sequence)
  (if (null? sequence)
    initial
    (op (car sequence)
        (accumulate op initial (cdr sequence)))))

(define nil '())

;; in Scheme, the operator symbol + is procedure name

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (accumulate + 0 (list 1 2 3 4 5)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (accumulate * 1 (list 1 2 3 4 5)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (accumulate cons nil (list 1 2 3 4 5))
)
)
