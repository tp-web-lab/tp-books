(load-project "/reference.scm")

(define (permutations xs)
 (if (null? xs) (list '())
  (apply-in-underlying-scheme append (map (lambda(x) (map (lambda(rest)(cons x rest)) (permutations (filter (lambda(y)(not (equal? x y))) xs)))) xs))))
(define (office-valid? assignment omit-adjacency?)
 (let ((alyssa (list-ref assignment 0)) (ben (list-ref assignment 1)) (cy (list-ref assignment 2)) (lem (list-ref assignment 3)) (louis (list-ref assignment 4)))
  (and (not (= alyssa 5)) (not (= ben 1)) (not (= cy 1)) (not (= cy 5)) (> lem ben)
   (or omit-adjacency? (not (= (abs (- louis cy)) 1))) (not (= (abs (- cy ben)) 1)))))
(define (office-solutions omit?) (filter (lambda(p)(office-valid? p omit?)) (permutations '(1 2 3 4 5))))

(define (run-exercise)
  (office-solutions #f))

(run-exercise)
