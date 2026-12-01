(define (reverse-list xs) (let loop ((xs xs) (out '())) (if (null? xs) out (loop (cdr xs) (cons (car xs) out)))))

(define (run-exercise)
  (reverse-list '(1 4 9 16 25)))
