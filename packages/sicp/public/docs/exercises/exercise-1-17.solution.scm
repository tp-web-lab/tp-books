(define (fast-mul a b)
 (cond ((= b 0) 0) ((< b 0) (- (fast-mul a (- b))))
 ((even? b) (fast-mul (+ a a) (/ b 2))) (else (+ a (fast-mul a (- b 1))))))

(define (run-exercise)
  (list (fast-mul 13 17) (fast-mul 5 -6)))
