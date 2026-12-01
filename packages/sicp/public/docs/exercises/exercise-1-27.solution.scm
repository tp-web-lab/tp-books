(define (expmod b e m)
 (cond ((= e 0) 1) ((even? e) (let ((h (expmod b (/ e 2) m))) (remainder (* h h) m)))
 (else (remainder (* b (expmod b (- e 1) m)) m))))
(define (passes-fermat-for-all? n)
 (let loop ((a 1)) (or (= a n) (and (= (expmod a n n) a) (loop (+ a 1))))))

(define (run-exercise)
  (map passes-fermat-for-all? (list 17 561)))
