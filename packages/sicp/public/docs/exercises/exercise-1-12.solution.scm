(define (pascal row col)
 (cond ((or (< col 0) (> col row)) 0) ((or (= col 0) (= col row)) 1)
       (else (+ (pascal (- row 1) (- col 1)) (pascal (- row 1) col)))))

(define (run-exercise)
  (map (lambda (c) (pascal 4 c)) (list 0 1 2 3 4)))
