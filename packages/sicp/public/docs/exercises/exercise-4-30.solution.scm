(load-project "/reference.scm")

(define (memoization-example)
 (actual-value '(begin (define count 0) (define (id x) (set! count (+ count 1)) x) (define (square x) (* x x)) (square (id 10))) the-global-environment)
 (actual-value 'count the-global-environment))

(define (run-exercise)
  (memoization-example))

(run-exercise)
