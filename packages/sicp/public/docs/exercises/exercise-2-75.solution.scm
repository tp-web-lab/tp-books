(define (make-from-mag-ang r a)
 (lambda(op) (case op ((real-part) (* r (cos a))) ((imag-part) (* r (sin a))) ((magnitude) r) ((angle) a) (else (error "Unknown operation" op)))))

(define (run-exercise)
  (let ((z (make-from-mag-ang 2 0))) (list (z 'real-part) (z 'imag-part) (z 'magnitude))))
