(load-project "/reference.scm")

(define expression '((lambda(f)(f 7)) ((lambda(x)x) (lambda(n)(* n n)))))

(define (run-exercise)
  (actual-value expression the-global-environment))

(run-exercise)
