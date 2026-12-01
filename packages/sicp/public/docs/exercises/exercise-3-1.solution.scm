(define (make-accumulator initial) (lambda(amount)(set! initial (+ initial amount)) initial))

(define (run-exercise)
  (let ((a (make-accumulator 5))) (list (a 10) (a 10))))
