(define (cc amount coins)
 (cond ((= amount 0) 1) ((or (< amount 0) (null? coins)) 0)
 (else (+ (cc amount (cdr coins)) (cc (- amount (car coins)) coins)))))

(define (run-exercise)
  (list (cc 10 '(5 2 1)) (cc 10 '(1 2 5))))
