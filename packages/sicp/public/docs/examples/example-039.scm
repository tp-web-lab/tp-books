(define nil '())

(define (abs x)
  (cond ((> x 0) x)
        ((= x 0) 0)
        ((< x 0) (- x))))

(define (map proc items)
  (if (null? items)
      nil
      (cons (proc (car items))
            (map proc (cdr items)))))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (map abs (list -10 2.5 -11.6 17)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (map (lambda (x) (* x x))
     (list 1 2 3 4))
)
)
