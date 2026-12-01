(load-project "/reference.scm")

(define (compiled-value expression)
 (machine-value expression #t #f #f) (get-register-contents machine 'val))
(define (compile-and-run expression) (compiled-value expression))

(define (run-exercise)
  (begin (compile-and-run '(define (square x)(* x x))) (compile-and-run '(square 9))))

(run-exercise)
