(define (last-pair x)
  (if (null? (cdr x))
      x
      (last-pair (cdr x))))

(define (append! x y)
  (set-cdr! (last-pair x) y)
            x)

(define x (list 'a 'b))

(define y (list 'c 'd))

(define w (append! x y))

(define z (append x y))

(define (append x y)
  (if (null? x)
    y
    (cons (car x) (append (cdr x) y))))

z

(cdr x)

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result w)) (if (not (eq? result #void)) (begin (write result) (newline))))
  (cdr x)
)
)
