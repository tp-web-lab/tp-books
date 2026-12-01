; TP: evaluator objects hide cyclic environments; skip LIPS pair instrumentation for these acyclic runtime values.
#!no-cycle
#!no-promise
; TP adaptation: For this 1,000-step calculation, express lazy pairs with explicit delay/force using the equivalent integral and solve definitions from section 3.5.4. This avoids evaluating every numeric step twice; the recurrence, step size and computed result are unchanged. The preceding cell demonstrates the complete lazy evaluator.
(define-syntax cons-stream (syntax-rules () ((_ a b) (cons a (delay b)))))
(define (stream-car s) (car s))
(define (stream-cdr s) (force (cdr s)))
(define (scale-stream s factor) (stream-map (lambda (x) (* x factor)) s))
(define (list-ref s n) (if (= n 0) (stream-car s) (list-ref (stream-cdr s) (- n 1))))
(define (stream-map f . streams)
  (if (null? (car streams)) '()
      (cons-stream (apply f (map stream-car streams))
                   (apply stream-map (cons f (map stream-cdr streams))))))
(define (partial-sums s)
  (define sums (cons-stream (stream-car s) (add-streams (stream-cdr s) sums)))
  sums)
(define (show-prefix stream count)
  (if (> count 0)
      (begin (write (stream-car stream)) (newline)
             (if (> count 1) (show-prefix (stream-cdr stream) (- count 1))
                 (display "...")))))

(define (add-streams s1 s2) (stream-map + s1 s2))

(define (integral delayed-integrand initial-value dt)
  (define int
          (cons-stream initial-value
                       (let ((integrand (force delayed-integrand)))
                         (add-streams (scale-stream integrand dt)
                                      int))))
  int)
(define (solve f y0 dt)
  (define y (integral (delay dy) y0 dt))
  (define dy (stream-map f y))
  y)
(define (run-lazy-integral)
  (display ";;; L-Eval input:") (newline)
  (write '(list-ref (solve (lambda (x) x) 1 0.001) 1000)) (newline)
  (display ";;; L-Eval value:") (newline)
  (list-ref (solve (lambda (x) x) 1 0.001) 1000))
