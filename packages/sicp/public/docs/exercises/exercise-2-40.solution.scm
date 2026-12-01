(define (enumerate low high) (if (> low high) '() (cons low (enumerate (+ low 1) high))))
(define (flatmap f xs) (apply append (map f xs)))
(define (unique-pairs n) (flatmap (lambda(i)(map (lambda(j)(list i j)) (enumerate 1 (- i 1)))) (enumerate 1 n)))
(define (prime? n) (and (> n 1) (let loop ((d 2)) (or (> (* d d) n) (and (not (= (remainder n d) 0)) (loop (+ d 1)))))))
(define (prime-sum-pairs n) (map (lambda(p)(list (car p) (cadr p) (+ (car p) (cadr p)))) (filter (lambda(p)(prime? (+ (car p) (cadr p)))) (unique-pairs n))))

(define (run-exercise)
  (prime-sum-pairs 4))
