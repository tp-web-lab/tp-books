(define x (cons (list 1 2) (list 3 4)))

(define (count-leaves x)
  (cond ((null? x) 0)
    ((not (pair? x)) 1)
    (else (+ (count-leaves (car x))
             (count-leaves (cdr x))))))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (length x))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (count-leaves x))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (list x x))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (length (list x x)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (count-leaves (list x x))
)
)
