(define (make-f)
 (let ((previous 0)) (lambda(x)(let ((result previous)) (set! previous x) result))))

(define (run-exercise)
  (let ((left (make-f)) (right (make-f))) (list (+ (left 0) (left 1)) (+ (right 1) (right 0)))))
