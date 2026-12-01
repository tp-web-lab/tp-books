(load-project "/reference.scm")

; Exercise 4.22: write your solution here.
; Complete run-exercise with a test of your procedures, or replace the query.
; Source excerpts from the exercise (comments, not expected-output code):
; ((lambda (n)
;     ((lambda (fact)
;         (fact fact n))
;      (lambda (ft k)
;         (if (= k 1)
;             1
;             (* k (ft ft (- k 1)))))))
;  10)
;
; (define (f x)
;    (define (even? n)
;       (if (= n 0)
;           true
;       (odd? (- n 1))))
;    (define (odd? n)
;       (if (= n 0)
;           false
;           (even? (- n 1))))
;    (even? x))
;
; (define (f x)
;    ((lambda (even? odd?)
;   (even? even? odd? x))
;     (lambda (ev? od? n)
;   (if (= n 0) true (od? ?? ?? ??)))
;     (lambda (ev? od? n)
;   (if (= n 0) false (ev? ?? ?? ??)))))

(define (run-exercise)
  (error "Exercise 4.22: implement the requested program and a test query."))

(run-exercise)
