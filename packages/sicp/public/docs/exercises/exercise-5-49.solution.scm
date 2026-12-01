(load-project "/reference.scm")

(define (compiled-value expression)
 (machine-value expression #t #f #f) (get-register-contents machine 'val))
(define (read-compile-execute-print)
 (let loop ()
  (let ((expression (read)))
   (if (not (eof-object? expression)) (begin (write (compiled-value expression)) (newline) (loop))))))
(define (compile-session expressions) (map compiled-value expressions))

(define (run-exercise)
  (compile-session '((define (double x)(+ x x)) (double 21) (double 3))))

(run-exercise)
