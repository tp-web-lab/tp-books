(define (accumulate op initial sequence)
  (if (null? sequence)
    initial
    (op (car sequence)
        (accumulate op initial (cdr sequence)))))

(define (square y) (* y y))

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

(define (product-of-squares-of-odd-elements sequence)
  (accumulate *
              1
              (map square
                (filter odd? sequence))))

(define (square x) (* x x))

(define (odd? n)
  (= (remainder n 2) 1))

;; in Scheme, the operator symbol * is procedure name
