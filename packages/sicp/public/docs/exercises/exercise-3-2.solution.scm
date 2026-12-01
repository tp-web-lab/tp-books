(define (make-monitored f)
 (let ((count 0)) (lambda(arg)
  (case arg ((how-many-calls?) count) ((reset-count) (set! count 0))
   (else (set! count (+ count 1)) (f arg))))))

(define (run-exercise)
  (let ((f (make-monitored sqrt))) (f 100) (f 25) (f 'how-many-calls?)))
