(define (square y) (* y y))

(define (square x) (* x x))

;; repeated to be written by student; see EXERCISE 1.43

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (repeated f n)
  (if (= n 0) (lambda (x) x)
      (lambda (x) (f ((repeated f (- n 1)) x)))))

