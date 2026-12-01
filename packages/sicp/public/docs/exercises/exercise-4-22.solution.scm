(load-project "/reference.scm")

(define (factorial-without-define n)
 ((lambda(f)(f f n)) (lambda(self n)(if (= n 0) 1 (* n (self self (- n 1)))))))
(define (even-without-define n)
 ((lambda(e o)(e e o n))
  (lambda(e o n)(if (= n 0) #t (o e o (- n 1))))
  (lambda(e o n)(if (= n 0) #f (e e o (- n 1))))))

(define (run-exercise)
  (list (factorial-without-define 6) (even-without-define 12) (even-without-define 7)))

(run-exercise)
