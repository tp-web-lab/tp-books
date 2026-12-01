import {solution} from './registry.mjs';
const s=(n,c,q,e)=>solution('2.'+n,c,q,e);
const rational=`(define (make-rat n d)
 (if (= d 0) (error "Zero denominator")
  (let* ((g (gcd (abs n) (abs d))) (sign (if (< d 0) -1 1))) (cons (* sign (/ n g)) (* sign (/ d g))))))
(define numer car)
(define denom cdr)`;
s(1,rational, '(list (make-rat 2 -4) (make-rat -2 -4) (make-rat 0 -5))','((-1 . 2) (1 . 2) (0 . 1))');
const geometry=`(define make-point cons)
(define x-point car)
(define y-point cdr)
(define make-segment cons)
(define start-segment car)
(define end-segment cdr)
(define (midpoint-segment s)
 (make-point (/ (+ (x-point (start-segment s)) (x-point (end-segment s))) 2)
             (/ (+ (y-point (start-segment s)) (y-point (end-segment s))) 2)))`;
s(2,geometry, '(midpoint-segment (make-segment (make-point 0 2) (make-point 4 6)))','(2 . 4)');
s(3,geometry+`
(define (make-rectangle origin width height) (list origin width height))
(define rectangle-width cadr)
(define rectangle-height caddr)
(define (area r) (* (rectangle-width r) (rectangle-height r)))
(define (perimeter r) (* 2 (+ (rectangle-width r) (rectangle-height r))))
(define (rectangle-from-corners a b) (make-rectangle a (abs (- (x-point b) (x-point a))) (abs (- (y-point b) (y-point a)))))`, '(let ((r (rectangle-from-corners (make-point 0 0) (make-point 3 4)))) (list (area r) (perimeter r)))','(12 14)');
s(4,`(define (procedural-cons x y) (lambda(selector)(selector x y)))
(define (procedural-car p) (p (lambda(x y)x)))
(define (procedural-cdr p) (p (lambda(x y)y)))`, `(list (procedural-car (procedural-cons 'a 'b)) (procedural-cdr (procedural-cons 'a 'b)))`,'(a b)');
s(5,`(define (arithmetic-cons a b) (* (expt 2 a) (expt 3 b)))
(define (factor-count n p) (let loop ((n n) (count 0)) (if (= (remainder n p) 0) (loop (/ n p) (+ count 1)) count)))
(define (arithmetic-car n) (factor-count n 2))
(define (arithmetic-cdr n) (factor-count n 3))`, '(let ((p (arithmetic-cons 5 7))) (list (arithmetic-car p) (arithmetic-cdr p)))','(5 7)');
s(6,`(define zero (lambda(f)(lambda(x)x)))
(define one (lambda(f)(lambda(x)(f x))))
(define two (lambda(f)(lambda(x)(f (f x)))))
(define (church-add m n) (lambda(f)(lambda(x)((m f) ((n f) x)))))
(define (church->integer n) ((n (lambda(x)(+ x 1))) 0))`, '(church->integer (church-add one two))','3');
const intervals=`; Comparison-based extrema preserve exact rational endpoints in LIPS.
(define (minimum x . xs) (if (null? xs) x (apply minimum (if (< x (car xs)) x (car xs)) (cdr xs))))
(define (maximum x . xs) (if (null? xs) x (apply maximum (if (> x (car xs)) x (car xs)) (cdr xs))))
(define (make-interval a b) (cons (minimum a b) (maximum a b)))
(define lower-bound car)
(define upper-bound cdr)
(define (add-interval x y) (make-interval (+ (car x) (car y)) (+ (cdr x) (cdr y))))
(define (sub-interval x y) (make-interval (- (car x) (cdr y)) (- (cdr x) (car y))))
(define (mul-interval x y)
 (let ((p (list (* (car x) (car y)) (* (car x) (cdr y)) (* (cdr x) (car y)) (* (cdr x) (cdr y))))) (make-interval (apply minimum p) (apply maximum p))))
(define (div-interval x y)
 (if (<= (car y) 0 (cdr y)) (error "Divisor includes zero")
  (mul-interval x (make-interval (/ 1 (cdr y)) (/ 1 (car y))))))`;
s(7,intervals, '(list (lower-bound (make-interval 4 2)) (upper-bound (make-interval 4 2)))','(2 4)');
s(8,intervals, '(sub-interval (make-interval 2 4) (make-interval 1 3))','(-1 . 3)');
s(10,intervals, '(div-interval (make-interval 2 4) (make-interval 1 2))','(1 . 4)');
s(11,intervals+`
(define (mul-fast x y)
 (let ((a (car x)) (b (cdr x)) (c (car y)) (d (cdr y)))
 (cond ((>= a 0) (cond ((>= c 0) (cons (* a c) (* b d))) ((<= d 0) (cons (* b c) (* a d))) (else (cons (* b c) (* b d)))))
 ((<= b 0) (cond ((>= c 0) (cons (* a d) (* b c))) ((<= d 0) (cons (* b d) (* a c))) (else (cons (* a d) (* a c)))))
 (else (cond ((>= c 0) (cons (* a d) (* b d))) ((<= d 0) (cons (* b c) (* a c))) (else (cons (min (* a d) (* b c)) (max (* a c) (* b d)))))))))`, `(let ((cases (list (cons 1 3) (cons -3 -1) (cons -2 4)))) (every (lambda(x)(every (lambda(y)(equal? (mul-fast x y) (mul-interval x y))) cases)) cases))`,'#t');
s(12,intervals+`
(define (make-center-percent c p) (let ((w (* (abs c) (/ p 100)))) (make-interval (- c w) (+ c w))))
(define (center i) (/ (+ (car i) (cdr i)) 2))
(define (percent i) (* 100 (/ (- (cdr i) (car i)) (* 2 (abs (center i))))))`, '(let ((i (make-center-percent 100 5))) (list i (center i) (percent i)))','((95 . 105) 100 5)');
s(14,intervals+`
(define (par1 r1 r2) (div-interval (mul-interval r1 r2) (add-interval r1 r2)))
(define (par2 r1 r2) (let ((one (make-interval 1 1))) (div-interval one (add-interval (div-interval one r1) (div-interval one r2)))))`, '(let* ((a (make-interval 9 11)) (b (make-interval 19 21)) (x (par1 a b)) (y (par2 a b))) (> (- (cdr x) (car x)) (- (cdr y) (car y))))','#t');
s(17,`(define (last-pair xs) (if (null? (cdr xs)) xs (last-pair (cdr xs))))`, "(last-pair '(23 72 149 34))",'(34)');
s(18,`(define (reverse-list xs) (let loop ((xs xs) (out '())) (if (null? xs) out (loop (cdr xs) (cons (car xs) out)))))`, "(reverse-list '(1 4 9 16 25))",'(25 16 9 4 1)');
s(19,`(define (cc amount coins)
 (cond ((= amount 0) 1) ((or (< amount 0) (null? coins)) 0)
 (else (+ (cc amount (cdr coins)) (cc (- amount (car coins)) coins)))))`, "(list (cc 10 '(5 2 1)) (cc 10 '(1 2 5)))",'(10 10)');
s(20,`(define (same-parity x . xs) (cons x (filter (lambda(y)(= (remainder (abs y) 2) (remainder (abs x) 2))) xs)))`, '(list (same-parity 1 2 3 4 5 6 7) (same-parity 2 3 4 5 6 7))','((1 3 5 7) (2 4 6))');
s(21,`(define (square-list xs) (if (null? xs) '() (cons (* (car xs) (car xs)) (square-list (cdr xs)))))
(define (square-list-map xs) (map (lambda(x)(* x x)) xs))`, "(list (square-list '(1 2 3)) (square-list-map '(1 2 3)))",'((1 4 9) (1 4 9))');
s(23,`(define (my-for-each f xs) (if (null? xs) #t (begin (f (car xs)) (my-for-each f (cdr xs)))))`, "(let ((total 0)) (my-for-each (lambda(x)(set! total (+ total x))) '(1 2 3)) total)",'6');
s(25,`(define first '(1 3 (5 7) 9))
(define second '((7)))
(define third '(1 (2 (3 (4 (5 (6 7)))))))`, '(list (car (cdr (car (cdr (cdr first))))) (car (car second)) (cadr (cadr (cadr (cadr (cadr (cadr third)))))))','(7 7 7)');
s(27,`(define (deep-reverse x) (if (pair? x) (map deep-reverse (reverse x)) x))`, "(deep-reverse '((1 2) (3 4)))",'((4 3) (2 1))');
s(28,`(define (fringe tree) (cond ((null? tree) '()) ((pair? tree) (append (fringe (car tree)) (fringe (cdr tree)))) (else (list tree))))`, "(fringe '((1 2) (3 4)))",'(1 2 3 4)');
s(29,`(define make-mobile list)
(define make-branch list)
(define left-branch car)
(define right-branch cadr)
(define branch-length car)
(define branch-structure cadr)
(define (weight x) (if (number? x) x (+ (weight (branch-structure (left-branch x))) (weight (branch-structure (right-branch x))))))
(define (balanced? x)
 (or (number? x)
  (let ((a (left-branch x)) (b (right-branch x)))
   (and (= (* (branch-length a) (weight (branch-structure a))) (* (branch-length b) (weight (branch-structure b))))
    (balanced? (branch-structure a)) (balanced? (branch-structure b))))))`, '(let ((m (make-mobile (make-branch 2 3) (make-branch 3 2)))) (list (weight m) (balanced? m)))','(5 #t)');
const treeMap=`(define (tree-map f tree) (cond ((null? tree) '()) ((pair? tree) (cons (tree-map f (car tree)) (tree-map f (cdr tree)))) (else (f tree))))
(define (square-tree tree) (tree-map (lambda(x)(* x x)) tree))`;
for(const n of [30,31])s(n,treeMap, "(square-tree '(1 (2 (3 4) 5) (6 7)))",'(1 (4 (9 16) 25) (36 49))');
s(32,`(define (subsets s)
 (if (null? s) (list '()) (let ((rest (subsets (cdr s)))) (append rest (map (lambda(xs)(cons (car s) xs)) rest)))))`, "(subsets '(1 2 3))",'(() (3) (2) (2 3) (1) (1 3) (1 2) (1 2 3))');
const fold=`(define (accumulate op initial xs) (if (null? xs) initial (op (car xs) (accumulate op initial (cdr xs)))))
(define (fold-left op initial xs) (if (null? xs) initial (fold-left op (op initial (car xs)) (cdr xs))))`;
s(33,fold+`
(define (map-acc p xs) (accumulate (lambda(x y)(cons (p x) y)) '() xs))
(define (append-acc a b) (accumulate cons b a))
(define (length-acc xs) (accumulate (lambda(x n)(+ n 1)) 0 xs))`, "(list (map-acc (lambda(x)(* x x)) '(1 2 3)) (append-acc '(a b) '(c)) (length-acc '(a b c)))",'((1 4 9) (a b c) 3)');
s(34,fold+`\n(define (horner-eval x coefficients) (accumulate (lambda(a higher)(+ a (* x higher))) 0 coefficients))`, "(horner-eval 2 '(1 3 0 5 0 1))",'79');
s(35,fold+`
(define (count-leaves tree)
 (accumulate + 0 (map (lambda(x)(cond ((null? x) 0) ((pair? x) (count-leaves x)) (else 1))) tree)))`, "(count-leaves '((1 2) (3 4) ()))",'4');
const matrix=fold+`
(define (accumulate-n op initial seqs)
 (if (or (null? seqs) (null? (car seqs))) '()
  (cons (accumulate op initial (map car seqs)) (accumulate-n op initial (map cdr seqs)))))
(define (dot-product a b) (accumulate + 0 (map * a b)))
(define (matrix-*-vector m v) (map (lambda(row)(dot-product row v)) m))
(define (transpose m) (accumulate-n cons '() m))
(define (matrix-*-matrix a b) (let ((columns (transpose b))) (map (lambda(row)(map (lambda(column)(dot-product row column)) columns)) a)))`;
s(36,matrix, "(accumulate-n + 0 '((1 2 3) (4 5 6) (7 8 9) (10 11 12)))",'(22 26 30)');
s(37,matrix, "(matrix-*-matrix '((1 2) (3 4)) '((5 6) (7 8)))",'((19 22) (43 50))');
s(39,fold+`
(define (reverse-right xs) (accumulate (lambda(x y)(append y (list x))) '() xs))
(define (reverse-left xs) (fold-left (lambda(x y)(cons y x)) '() xs))`, "(list (reverse-right '(1 2 3)) (reverse-left '(1 2 3)))",'((3 2 1) (3 2 1))');
const enumeration=`(define (enumerate low high) (if (> low high) '() (cons low (enumerate (+ low 1) high))))
(define (flatmap f xs) (apply append (map f xs)))
(define (unique-pairs n) (flatmap (lambda(i)(map (lambda(j)(list i j)) (enumerate 1 (- i 1)))) (enumerate 1 n)))
(define (prime? n) (and (> n 1) (let loop ((d 2)) (or (> (* d d) n) (and (not (= (remainder n d) 0)) (loop (+ d 1)))))))`;
s(40,enumeration+`\n(define (prime-sum-pairs n) (map (lambda(p)(list (car p) (cadr p) (+ (car p) (cadr p)))) (filter (lambda(p)(prime? (+ (car p) (cadr p)))) (unique-pairs n))))`, '(prime-sum-pairs 4)','((2 1 3) (3 2 5) (4 1 5) (4 3 7))');
s(41,enumeration+`
(define (triples n sum)
 (filter (lambda(t)(= (apply + t) sum))
  (flatmap (lambda(i)(flatmap (lambda(j)(map (lambda(k)(list i j k)) (enumerate 1 (- j 1)))) (enumerate 1 (- i 1)))) (enumerate 1 n))))`, '(triples 6 10)','((5 3 2) (5 4 1) (6 3 1))');
s(42,enumeration+`
(define (safe? row rows distance)
 (or (null? rows) (and (not (= row (car rows))) (not (= (abs (- row (car rows))) distance)) (safe? row (cdr rows) (+ distance 1)))))
(define (queens n)
 (let place ((k 0)) (if (= k n) (list '())
  (flatmap (lambda(rows)(map (lambda(row)(cons row rows)) (filter (lambda(row)(safe? row rows 1)) (enumerate 1 n)))) (place (+ k 1))))))`, '(length (queens 8))','92');
const vectors=`(define make-vect cons)
(define xcor-vect car)
(define ycor-vect cdr)
(define (add-vect a b) (cons (+ (car a) (car b)) (+ (cdr a) (cdr b))))
(define (sub-vect a b) (cons (- (car a) (car b)) (- (cdr a) (cdr b))))
(define (scale-vect k v) (cons (* k (car v)) (* k (cdr v))))
(define make-frame list)
(define origin-frame car)
(define edge1-frame cadr)
(define edge2-frame caddr)
(define make-segment cons)
(define start-segment car)
(define end-segment cdr)`;
const painters=vectors+`
; A painter returns its transformed segments; draw displays them as SVG.
(define unit-frame (make-frame (make-vect 0 0) (make-vect 1 0) (make-vect 0 1)))
(define (frame-map frame v)
 (add-vect (origin-frame frame) (add-vect (scale-vect (car v) (edge1-frame frame)) (scale-vect (cdr v) (edge2-frame frame)))))
(define (segments->painter segments)
 (lambda(frame)(map (lambda(s)(make-segment (frame-map frame (car s)) (frame-map frame (cdr s)))) segments)))
(define (transform-painter painter origin corner1 corner2)
 (lambda(frame)
  (let ((o (frame-map frame origin)))
   (painter (make-frame o (sub-vect (frame-map frame corner1) o) (sub-vect (frame-map frame corner2) o))))))
(define (beside a b)
 (let ((left (transform-painter a '(0 . 0) '(1/2 . 0) '(0 . 1)))
       (right (transform-painter b '(1/2 . 0) '(1 . 0) '(1/2 . 1))))
  (lambda(frame)(append (left frame) (right frame)))))
(define (below a b)
 (let ((bottom (transform-painter a '(0 . 0) '(1 . 0) '(0 . 1/2)))
       (top (transform-painter b '(0 . 1/2) '(1 . 1/2) '(0 . 1))))
  (lambda(frame)(append (bottom frame) (top frame)))))
(define (split first second)
 (letrec ((recur (lambda(painter n)(if (= n 0) painter (let ((smaller (recur painter (- n 1)))) (first painter (second smaller smaller))))))) recur))
(define right-split (split beside below))
(define up-split (split below beside))
(define (flip-horiz p) (transform-painter p '(1 . 0) '(0 . 0) '(1 . 1)))
(define (flip-vert p) (transform-painter p '(0 . 1) '(1 . 1) '(0 . 0)))
(define (rotate90 p) (transform-painter p '(1 . 0) '(1 . 1) '(0 . 0)))
(define (rotate180 p) (transform-painter p '(1 . 1) '(0 . 1) '(1 . 0)))
(define (rotate270 p) (transform-painter p '(0 . 1) '(0 . 0) '(1 . 1)))
(define (polyline points)
 (if (or (null? points) (null? (cdr points))) '() (cons (cons (car points) (cadr points)) (polyline (cdr points)))))
(define outline (segments->painter (polyline '((0 . 0) (1 . 0) (1 . 1) (0 . 1) (0 . 0)))))
(define x-painter (segments->painter (list (cons '(0 . 0) '(1 . 1)) (cons '(0 . 1) '(1 . 0)))))
(define diamond (segments->painter (polyline '((0 . 1/2) (1/2 . 1) (1 . 1/2) (1/2 . 0) (0 . 1/2)))))
(define wave (segments->painter
 (append (polyline '((0 . 0.65) (0.15 . 0.4) (0.3 . 0.6) (0.4 . 0.55) (0.25 . 0) (0.4 . 0) (0.5 . 0.3) (0.6 . 0) (0.75 . 0) (0.6 . 0.5) (1 . 0.15)))
         (polyline '((1 . 0.35) (0.6 . 0.7) (0.65 . 0.85) (0.6 . 1)))
         (polyline '((0.4 . 1) (0.35 . 0.85) (0.4 . 0.7) (0.3 . 0.65) (0.15 . 0.6) (0 . 0.85))))))
(define (draw painter)
 (let ((svg (document.createElementNS "http://www.w3.org/2000/svg" "svg")))
  (svg.setAttribute "viewBox" "-0.02 -0.02 1.04 1.04") (svg.setAttribute "width" "300")
  (for-each (lambda(s)
   (let ((line (document.createElementNS "http://www.w3.org/2000/svg" "line")))
    (line.setAttribute "x1" (number->string (exact->inexact (caar s))))
    (line.setAttribute "y1" (number->string (- 1.0 (cdar s))))
    (line.setAttribute "x2" (number->string (exact->inexact (cadr s))))
    (line.setAttribute "y2" (number->string (- 1.0 (cddr s))))
    (line.setAttribute "stroke" "currentColor") (line.setAttribute "stroke-width" "0.01") (svg.append line))) (painter unit-frame))
  (document.body.append svg) 'drawn))`;
for(const n of [44,45])s(n,painters,'(length ((up-split outline 2) unit-frame))','28');
s(46,vectors, "(list (add-vect '(1 . 2) '(3 . 4)) (sub-vect '(3 . 4) '(1 . 2)) (scale-vect 3 '(1 . 2)))",'((4 . 6) (2 . 2) (3 . 6))');
s(47,vectors+`\n(define (make-frame-pair o e1 e2) (cons o (cons e1 e2)))
(define origin-pair car)
(define edge1-pair cadr)
(define edge2-pair cddr)`, "(list (edge2-frame (make-frame '(0 . 0) '(1 . 0) '(0 . 1))) (edge2-pair (make-frame-pair '(0 . 0) '(1 . 0) '(0 . 1))))",'((0 . 1) (0 . 1))');
s(48,vectors, "(start-segment (make-segment '(1 . 2) '(3 . 4)))",'(1 . 2)');
s(49,painters,'(map (lambda(p)(length (p unit-frame))) (list outline x-painter diamond))','(4 2 4)');
s(50,painters,'(equal? ((rotate180 (rotate180 outline)) unit-frame) (outline unit-frame))','#t');
s(51,painters+`\n(define (below-rotated a b) (rotate90 (beside (rotate270 a) (rotate270 b))))`, '(equal? ((below outline x-painter) unit-frame) ((below-rotated outline x-painter) unit-frame))','#t');
s(52,painters+`
(define smiling-wave
 (let ((smile (segments->painter (polyline '((0.43 . 0.8) (0.5 . 0.77) (0.57 . 0.8))))))
  (lambda(frame)(append (wave frame) (smile frame)))))
(define (corner-split p n)
 (if (= n 0) p
  (beside (below p (up-split p (- n 1))) (below (right-split p (- n 1)) (corner-split p (- n 1))))))
(define (square-limit p n)
 (let* ((quarter (corner-split p n)) (half (beside quarter (flip-horiz quarter)))) (below half (flip-vert half))))`, '(> (length ((square-limit smiling-wave 1) unit-frame)) (length (wave unit-frame)))','#t');
s(54,`(define (symbol-list-equal? a b)
 (cond ((and (pair? a) (pair? b)) (and (symbol-list-equal? (car a) (car b)) (symbol-list-equal? (cdr a) (cdr b))))
 ((or (pair? a) (pair? b)) #f) (else (eq? a b))))`, "(list (symbol-list-equal? '(this is (a list)) '(this is (a list))) (symbol-list-equal? '(this is a list) '(this (is a) list)))",'(#t #f)');
const deriv=`(define (make-sum a b) (cond ((equal? a 0) b) ((equal? b 0) a) ((and (number? a) (number? b)) (+ a b)) (else (list '+ a b))))
(define (make-product a b) (cond ((or (equal? a 0) (equal? b 0)) 0) ((equal? a 1) b) ((equal? b 1) a) ((and (number? a) (number? b)) (* a b)) (else (list '* a b))))
(define (make-power a n) (cond ((= n 0) 1) ((= n 1) a) (else (list '** a n))))
(define (remaining operator operands) (if (null? (cdr operands)) (car operands) (cons operator operands)))
(define (deriv exp var)
 (cond ((number? exp) 0) ((symbol? exp) (if (eq? exp var) 1 0))
 ((eq? (car exp) '+) (make-sum (deriv (cadr exp) var) (deriv (remaining '+ (cddr exp)) var)))
 ((eq? (car exp) '*) (let ((a (cadr exp)) (b (remaining '* (cddr exp)))) (make-sum (make-product a (deriv b var)) (make-product (deriv a var) b))))
 ((eq? (car exp) '**) (let ((u (cadr exp)) (n (caddr exp))) (make-product n (make-product (make-power u (- n 1)) (deriv u var)))))
 (else (error "Unknown expression" exp))))`;
s(56,deriv, "(deriv '(** x 3) 'x)",'(* 3 (** x 2))');
s(57,deriv, "(deriv '(* x y (+ x 3)) 'x)",'(+ (* x y) (* y (+ x 3)))');
s(58,deriv+`
(define (infix->prefix expression)
 (if (not (pair? expression)) expression
  (let split ((operators '(+ *)))
   (if (null? operators)
    (if (null? (cdr expression)) (infix->prefix (car expression)) (error "Invalid infix expression" expression))
    (let scan ((xs expression) (left '()))
     (cond ((null? xs) (split (cdr operators)))
      ((eq? (car xs) (car operators)) (list (car operators) (infix->prefix (reverse left)) (infix->prefix (cdr xs))))
      (else (scan (cdr xs) (cons (car xs) left)))))))))`, "(deriv (infix->prefix '(x + 3 * (x + y + 2))) 'x)",'4');
const sets=`(define (element-of-set? x set) (and (member x set) #t))
(define (adjoin-set x set) (if (element-of-set? x set) set (cons x set)))
(define (union-set a b) (if (null? a) b (union-set (cdr a) (adjoin-set (car a) b))))
(define (intersection-set a b) (filter (lambda(x)(element-of-set? x b)) a))`;
s(59,sets, "(sort (union-set '(1 2 3) '(2 3 4)) <)",'(1 2 3 4)');
s(60,sets+`\n(define (adjoin-set x set) (cons x set))
(define (union-set a b) (append a b))`, "(list (adjoin-set 1 '(1 2)) (union-set '(1 2) '(2 3)) (intersection-set '(1 2 2) '(2 3)))",'((1 1 2) (1 2 2 3) (2 2))');
const ordered=`(define (adjoin-ordered x xs) (cond ((null? xs) (list x)) ((= x (car xs)) xs) ((< x (car xs)) (cons x xs)) (else (cons (car xs) (adjoin-ordered x (cdr xs))))))
(define (union-ordered a b)
 (cond ((null? a) b) ((null? b) a) ((= (car a) (car b)) (cons (car a) (union-ordered (cdr a) (cdr b))))
 ((< (car a) (car b)) (cons (car a) (union-ordered (cdr a) b))) (else (cons (car b) (union-ordered a (cdr b))))))
(define (intersection-ordered a b)
 (cond ((or (null? a) (null? b)) '()) ((= (car a) (car b)) (cons (car a) (intersection-ordered (cdr a) (cdr b))))
 ((< (car a) (car b)) (intersection-ordered (cdr a) b)) (else (intersection-ordered a (cdr b)))))`;
s(61,ordered, "(adjoin-ordered 3 '(1 2 4 5))",'(1 2 3 4 5)');
s(62,ordered, "(union-ordered '(1 3 5) '(2 3 4))",'(1 2 3 4 5)');
const trees=ordered+`
(define (tree->list tree) (if (null? tree) '() (append (tree->list (cadr tree)) (list (car tree)) (tree->list (caddr tree)))))
(define (list->tree xs)
 (define (partial xs n)
  (if (= n 0) (cons '() xs)
   (let* ((left-size (quotient (- n 1) 2)) (left (partial xs left-size)) (rest (cdr left))
          (right (partial (cdr rest) (- n left-size 1))))
    (cons (list (car rest) (car left) (car right)) (cdr right)))))
 (car (partial xs (length xs))))`;
s(65,trees+`
(define (union-tree a b) (list->tree (union-ordered (tree->list a) (tree->list b))))
(define (intersection-tree a b) (list->tree (intersection-ordered (tree->list a) (tree->list b))))`, "(tree->list (union-tree (list->tree '(1 3 5)) (list->tree '(2 3 4))))",'(1 2 3 4 5)');
s(66,`(define (lookup key tree)
 (if (null? tree) #f (let ((record (car tree)))
  (cond ((= key (car record)) record) ((< key (car record)) (lookup key (cadr tree))) (else (lookup key (caddr tree)))))))`, "(lookup 3 '((2 . b) ((1 . a) () ()) ((3 . c) () ())))",'(3 . c)');
const huffman=`(define (make-leaf symbol weight) (list 'leaf symbol weight))
(define (leaf? tree) (eq? (car tree) 'leaf))
(define (symbols tree) (if (leaf? tree) (list (cadr tree)) (caddr tree)))
(define (weight tree) (if (leaf? tree) (caddr tree) (cadddr tree)))
(define (make-code-tree a b) (list a b (append (symbols a) (symbols b)) (+ (weight a) (weight b))))
(define (encode-symbol symbol tree)
 (cond ((leaf? tree) (if (eq? symbol (cadr tree)) '() (error "Unknown symbol" symbol)))
 ((memq symbol (symbols (car tree))) (cons 0 (encode-symbol symbol (car tree))))
 ((memq symbol (symbols (cadr tree))) (cons 1 (encode-symbol symbol (cadr tree)))) (else (error "Unknown symbol" symbol))))
(define (encode message tree) (apply append (map (lambda(s)(if (leaf? tree) (if (eq? s (cadr tree)) '(0) (error "Unknown symbol" s)) (encode-symbol s tree))) message)))
(define (decode bits tree)
 (if (leaf? tree) (map (lambda(bit)(if (= bit 0) (cadr tree) (error "Invalid bit" bit))) bits)
  (let loop ((bits bits) (branch tree))
   (if (null? bits) (if (eq? branch tree) '() (error "Incomplete code"))
    (let ((next (case (car bits) ((0) (car branch)) ((1) (cadr branch)) (else (error "Invalid bit")))))
     (if (leaf? next) (cons (cadr next) (loop (cdr bits) tree)) (loop (cdr bits) next)))))))
(define (generate-huffman-tree pairs)
 (let loop ((trees (sort (map (lambda(p)(make-leaf (car p) (cadr p))) pairs) (lambda(a b)(< (weight a) (weight b))))))
  (cond ((null? trees) (error "Empty alphabet")) ((null? (cdr trees)) (car trees))
   (else (loop (sort (cons (make-code-tree (car trees) (cadr trees)) (cddr trees)) (lambda(a b)(< (weight a) (weight b)))))))))`;
for(const n of [68,69])s(n,huffman, "(let ((tree (generate-huffman-tree '((A 4) (B 2) (C 1) (D 1))))) (decode (encode '(A D A B B C A) tree) tree))",'(A D A B B C A)');
s(73,deriv+`
(define derivative-methods '())
(define (put-derivative operator method) (set! derivative-methods (cons (cons operator method) derivative-methods)))
(define direct-deriv deriv)
(define (deriv exp variable)
 (if (pair? exp)
  (let ((method (assq (car exp) derivative-methods))) (if method ((cdr method) (cdr exp) variable) (error "No derivative rule" exp)))
  (direct-deriv exp variable)))
(for-each (lambda(operator)(put-derivative operator (lambda(operands variable)(direct-deriv (cons operator operands) variable)))) '(+ * **))`, "(deriv '(** (+ x 1) 3) 'x)",'(* 3 (** (+ x 1) 2))');
s(74,`(define adapters '())
(define (install-division! name search salary) (set! adapters (cons (list name search salary) adapters)))
(define (get-record employee file)
 (let* ((adapter (assq (car file) adapters)) (record ((cadr adapter) employee (cdr file)))) (and record (cons (car file) record))))
(define (get-salary record) ((caddr (assq (car record) adapters)) (cdr record)))
(define (find-employee-record employee files)
 (if (null? files) #f (or (get-record employee (car files)) (find-employee-record employee (cdr files)))))
(install-division! 'east (lambda(name rows)(assoc name rows)) cadr)
(install-division! 'west (lambda(name rows)(let ((r (find (lambda(r)(equal? name (vector-ref r 1))) rows))) r)) (lambda(r)(vector-ref r 0)))`, "(get-salary (find-employee-record 'Ben (list '(east (Alyssa 500)) (cons 'west (list (vector 600 'Ben))))))",'600');
s(75,`(define (make-from-mag-ang r a)
 (lambda(op) (case op ((real-part) (* r (cos a))) ((imag-part) (* r (sin a))) ((magnitude) r) ((angle) a) (else (error "Unknown operation" op)))))`, "(let ((z (make-from-mag-ang 2 0))) (list (z 'real-part) (z 'imag-part) (z 'magnitude)))",'(2.0 0.0 2)');
s(78,`(define (attach-tag type value) (if (eq? type 'scheme-number) value (cons type value)))
(define (type-tag value) (cond ((number? value) 'scheme-number) ((pair? value) (car value)) (else (error "Invalid value" value))))
(define (contents value) (if (number? value) value (cdr value)))`, "(list (type-tag 42) (contents 42) (attach-tag 'scheme-number 42))",'(scheme-number 42 42)');
const tower=`(define (integer-number n) (list 'integer n))
(define (rational-number n d)
 (if (= d 0) (error "Zero denominator"))
 (let ((g (* (gcd n d) (if (< d 0) -1 1)))) (list 'rational (/ n g) (/ d g))))
(define (real-number x) (list 'real x))
(define (complex-number re im) (list 'complex re im))
(define tag car)
(define (level x) (case (tag x) ((integer) 0) ((rational) 1) ((real) 2) ((complex) 3)))
(define (real-value x)
 (case (tag x) ((integer real) (cadr x)) ((rational) (/ (cadr x) (caddr x))) (else (error "Not real" x))))
(define (raise-number x)
 (case (tag x) ((integer) (rational-number (cadr x) 1)) ((rational) (real-number (real-value x)))
 ((real) (complex-number x (real-number 0))) (else (error "Already at top" x))))
(define (raise-to x target) (if (= (level x) target) x (raise-to (raise-number x) target)))
(define (equ? a b)
 (let* ((height (max (level a) (level b))) (a (raise-to a height)) (b (raise-to b height)))
  (if (= height 3) (and (equ? (cadr a) (cadr b)) (equ? (caddr a) (caddr b))) (= (real-value a) (real-value b)))))
(define (=zero? x) (equ? x (integer-number 0)))
(define (project-number x)
 (case (tag x) ((complex) (cadr x)) ((real) (let ((v (cadr x))) (rational-number (numerator v) (denominator v))))
 ((rational) (integer-number (quotient (cadr x) (caddr x)))) (else #f)))
(define (drop-number x)
 (let ((lower (project-number x))) (if (and lower (equ? x (raise-number lower))) (drop-number lower) x)))
(define methods '())
(define (put op tags proc) (set! methods (cons (cons (cons op tags) proc) methods)))
(define (get op tags) (let ((entry (assoc (cons op tags) methods))) (and entry (cdr entry))))
(define (apply-generic op . args)
 (let try ((height (apply max (map level args))))
  (if (> height 3) (error "No method" op (map tag args))
   (let* ((raised (map (lambda(x)(raise-to x height)) args)) (method (get op (map tag raised))))
    (if method (apply method raised) (try (+ height 1)))))))
(put 'add '(integer integer) (lambda(a b)(integer-number (+ (cadr a) (cadr b)))))
(put 'add '(rational rational) (lambda(a b)(rational-number (+ (* (cadr a) (caddr b)) (* (cadr b) (caddr a))) (* (caddr a) (caddr b)))))
(put 'add '(real real) (lambda(a b)(real-number (+ (real-value a) (real-value b)))))
(put 'add '(complex complex) (lambda(a b)(complex-number (apply-generic 'add (cadr a) (cadr b)) (apply-generic 'add (caddr a) (caddr b)))))
(define (square-root x) (real-number (sqrt (real-value x))))
(define (sine x) (real-number (sin (real-value x))))
(define (cosine x) (real-number (cos (real-value x))))
(define (multiply-real a b) (real-number (* (real-value a) (real-value b))))
(define (complex-magnitude z) (square-root (apply-generic 'add (multiply-real (cadr z) (cadr z)) (multiply-real (caddr z) (caddr z)))))`;
s(79,tower,'(equ? (rational-number 2 4) (real-number 1/2))','#t');
s(80,tower,'(list (=zero? (complex-number (rational-number 0 3) (integer-number 0))) (=zero? (integer-number 1)))','(#t #f)');
s(81,tower, "(try (apply-generic 'missing (integer-number 1) (integer-number 2)) (catch (e) 'no-method))",'no-method');
s(82,tower+`\n(put 'sum-three '(complex complex complex) (lambda(a b c)(apply-generic 'add (apply-generic 'add a b) c)))`, "(equ? (apply-generic 'sum-three (integer-number 1) (rational-number 3 2) (integer-number 2)) (real-number 9/2))",'#t');
s(83,tower,'(list (raise-number (integer-number 2)) (raise-number (rational-number 1 2)))','((rational 2 1) (real 1/2))');
s(84,tower, "(apply-generic 'add (integer-number 2) (rational-number 1 2))",'(rational 5 2)');
s(85,tower,'(list (drop-number (complex-number (real-number 2) (real-number 0))) (drop-number (rational-number 3 2)))','((integer 2) (rational 3 2))');
s(86,tower,'(equ? (complex-magnitude (complex-number (rational-number 3 1) (integer-number 4))) (integer-number 5))','#t');
import {readFileSync} from 'node:fs';
const polynomials=readFileSync(new URL('polynomials.scm',import.meta.url),'utf8');
s(87,polynomials, "(pzero? (make-polynomial 'x (list (list 2 (make-polynomial 'y '((1 0)))) (list 0 0))))",'#t');
s(88,polynomials, "(univariate-terms (p- (make-polynomial 'x '((2 3) (0 2))) (make-polynomial 'x '((2 1) (1 4)))) 'x)",'((2 2) (1 -4) (0 2))');
const dense=`(define (normalize-dense coefficients) (if (and (pair? coefficients) (= (car coefficients) 0)) (normalize-dense (cdr coefficients)) coefficients))
(define (dense-first coefficients) (list (- (length coefficients) 1) (car coefficients)))
(define (dense-rest coefficients) (normalize-dense (cdr coefficients)))
(define (dense-adjoin term coefficients)
 (let ((order (car term)) (value (cadr term)))
  (cond ((= value 0) coefficients) ((< order (length coefficients)) (error "Term order must increase" term))
   ((= order (length coefficients)) (cons value coefficients))
   (else (dense-adjoin term (cons 0 coefficients))))))
(define (dense->sparse coefficients)
 (if (null? coefficients) '()
  (if (= (car coefficients) 0) (dense->sparse (cdr coefficients)) (cons (dense-first coefficients) (dense->sparse (cdr coefficients))))))
(define (sparse->dense terms)
 (if (null? terms) '() (dense-adjoin (car terms) (sparse->dense (cdr terms)))))`;
s(89,dense, "(dense-adjoin '(4 3) '(2 1))",'(3 0 0 2 1)');
s(90,polynomials+dense+`
(define (term-list->sparse terms) (case (car terms) ((dense) (dense->sparse (cdr terms))) ((sparse) (cdr terms)) (else (error "Unknown term representation"))))
(define (add-term-lists a b)
 (cons 'sparse (univariate-terms (p+ (make-polynomial 'x (term-list->sparse a)) (make-polynomial 'x (term-list->sparse b))) 'x)))`, "(add-term-lists '(dense 1 0 2) '(sparse (2 2) (1 3)))",'(sparse (2 3) (1 3) (0 2))');
s(91,polynomials, "(map (lambda(p)(univariate-terms p 'x)) (poly-divide (make-polynomial 'x '((5 1) (0 -1))) (make-polynomial 'x '((2 1) (0 -1))) 'x))",'(((3 1) (1 1)) ((1 1) (0 -1)))');
s(92,polynomials, "(let* ((x (make-polynomial 'x '((1 1)))) (y (make-polynomial 'y '((1 1)))) (p (p* (p+ x y) (p- x y)))) (list (p= p (p- (p* x x) (p* y y))) (poly-evaluate p '((x . 3) (y . 2)))))",'(#t 5)');
s(93,polynomials, "(let* ((n (make-polynomial 'x '((2 1) (0 1)))) (d (make-polynomial 'x '((1 1) (0 1)))) (r (make-rational-function n d))) (rf-evaluate (rf+ r r) '((x . 2))))",'10/3');
s(94,polynomials, "(univariate-terms (poly-gcd (make-polynomial 'x '((4 1) (3 -1) (2 -2) (1 2))) (make-polynomial 'x '((3 1) (1 -1))) 'x) 'x)",'((2 1) (1 -1))');
const gcdExample=`(define p1 (make-polynomial 'x '((2 1) (1 -2) (0 1))))
(define p2 (make-polynomial 'x '((2 11) (0 7))))
(define p3 (make-polynomial 'x '((1 13) (0 5))))
(define q1 (p* p1 p2))
(define q2 (p* p1 p3))`;
s(95,polynomials+gcdExample, "(p= (poly-gcd q1 q2 'x) p1)",'#t');
s(96,polynomials+gcdExample, "(p= (integer-poly-gcd q1 q2 'x) p1)",'#t');
s(97,polynomials+gcdExample, "(let ((reduced (reduce-polynomials q1 q2 'x))) (list (p= (car reduced) p2) (p= (cadr reduced) p3)))",'(#t #t)');
