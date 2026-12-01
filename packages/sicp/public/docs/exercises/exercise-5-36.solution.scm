(load-project "/reference.scm")

(define (construct-arglist operand-codes)
 (define (collect codes)
  (if (null? codes) (empty-instruction-sequence)
   (preserving '(env)
    (preserving '(argl) (car codes)
     (make-instruction-sequence '(val argl) '(argl)
      '((assign argl (op adjoin-arg) (reg val) (reg argl)))))
    (collect (cdr codes)))))
 (append-instruction-sequences (make-instruction-sequence '() '(argl) '((assign argl (const ())))) (collect operand-codes)))
(define (compiled-value expression)
 (machine-value expression #t #f #f) (get-register-contents machine 'val))

(define (run-exercise)
  (compiled-value '(begin (define counter 0) (list (begin (set! counter (+ counter 1)) counter) (begin (set! counter (+ counter 1)) counter)))))

(run-exercise)
