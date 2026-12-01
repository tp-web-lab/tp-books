(define nil '())

(define (filter predicate sequence)
  (cond ((null? sequence) nil)
        ((predicate (car sequence))
          (cons (car sequence)
                (filter predicate (cdr sequence))))
        (else (filter predicate (cdr sequence)))))

(define false #f)

(define (even? n)
  (= (remainder n 2) 0))

; Restored from the supplied PDF, page 375.
(define (odd? n)
(if (= n 0)
false
(even? (- n 1))))

(define (odd? n)
  (= (remainder n 2) 1))
