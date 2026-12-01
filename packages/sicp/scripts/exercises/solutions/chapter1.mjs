import {solution as s} from './registry.mjs';
s('1.2','', '(/ (+ 5 4 (- 2 (- 3 (+ 6 (/ 4 5))))) (* 3 (- 6 2) (- 2 7)))','37/-150');
s('1.3',`(define (sum-two-largest a b c)
  (let ((m (min a b c))) (- (+ (* a a) (* b b) (* c c)) (* m m))))`, '(list (sum-two-largest 1 2 3) (sum-two-largest -3 -2 -1) (sum-two-largest 2 2 1))','(13 5 8)');
const root=`(define (iterative-improve good? improve)
  (lambda (guess)
    (let loop ((old guess))
      (let ((next (improve old)))
        (if (good? old next) next (loop next))))))
(define (close? a b) (or (= a b) (< (abs (- a b)) (* 1e-12 (max 1e-300 (abs b))))))`;
s('1.7',root+`\n(define (new-sqrt x)
 (if (= x 0) 0 ((iterative-improve close? (lambda (g) (/ (+ g (/ x g)) 2))) 1.0)))`, '(list (< (abs (- (new-sqrt 1e-20) 1e-10)) 1e-20) (< (abs (- (new-sqrt 1e20) 1e10)) 1))','(#t #t)');
s('1.8',root+`\n(define (cube-root x)
 (if (= x 0) 0 ((iterative-improve close? (lambda (g) (/ (+ (/ x (* g g)) (* 2 g)) 3))) (if (< x 0) -1.0 1.0))))`, '(list (< (abs (- (cube-root 27) 3)) 1e-9) (< (abs (+ (cube-root -8) 2)) 1e-9))','(#t #t)');
s('1.11',`(define (f-rec n) (if (< n 3) n (+ (f-rec (- n 1)) (* 2 (f-rec (- n 2))) (* 3 (f-rec (- n 3))))))
(define (f-iter n)
 (let loop ((a 2) (b 1) (c 0) (k n))
  (if (= k 0) c (loop (+ a (* 2 b) (* 3 c)) a b (- k 1)))))`, '(list (f-rec 8) (f-iter 8))','(335 335)');
s('1.12',`(define (pascal row col)
 (cond ((or (< col 0) (> col row)) 0) ((or (= col 0) (= col row)) 1)
       (else (+ (pascal (- row 1) (- col 1)) (pascal (- row 1) col)))))`, '(map (lambda (c) (pascal 4 c)) (list 0 1 2 3 4))','(1 4 6 4 1)');
s('1.16',`(define (fast-expt b n)
 (let loop ((b b) (n n) (a 1))
  (cond ((= n 0) a) ((even? n) (loop (* b b) (/ n 2) a))
        (else (loop b (- n 1) (* a b))))))`, '(list (fast-expt 2 10) (fast-expt 7 0))','(1024 1)');
for(const n of ['1.17','1.18'])s(n,`(define (fast-mul a b)
 ${n==='1.17'?`(cond ((= b 0) 0) ((< b 0) (- (fast-mul a (- b))))
 ((even? b) (fast-mul (+ a a) (/ b 2))) (else (+ a (fast-mul a (- b 1))))))`:`(let loop ((a (if (< b 0) (- a) a)) (b (abs b)) (sum 0))
 (cond ((= b 0) sum) ((even? b) (loop (+ a a) (/ b 2) sum))
 (else (loop a (- b 1) (+ sum a))))))`}`, '(list (fast-mul 13 17) (fast-mul 5 -6))','(221 -30)');
s('1.19',`(define (fib n)
 (let loop ((a 1) (b 0) (p 0) (q 1) (n n))
  (cond ((= n 0) b)
   ((even? n) (loop a b (+ (* p p) (* q q)) (+ (* 2 p q) (* q q)) (/ n 2)))
   (else (loop (+ (* b q) (* a q) (* a p)) (+ (* b p) (* a q)) p q (- n 1))))))`, '(list (fib 0) (fib 10) (fib 20))','(0 55 6765)');
const primes=`(define (smallest-divisor n)
 (let loop ((d 2)) (cond ((> (* d d) n) n) ((= (remainder n d) 0) d) (else (loop (next-divisor d))))))
(define (prime? n) (and (> n 1) (= n (smallest-divisor n))))
(define (first-primes start count)
 (let loop ((n start) (remaining count) (answer '()))
  (cond ((= remaining 0) (reverse answer)) ((prime? n) (loop (+ n 1) (- remaining 1) (cons n answer)))
  (else (loop (+ n 1) remaining answer)))))`;
for(const n of ['1.22','1.23'])s(n,`(define (next-divisor d) ${n==='1.22'?'(+ d 1)':'(if (= d 2) 3 (+ d 2))'})\n`+primes+`
(define (timed-prime-test n)
 (let ((start (Date.now)))
  (let ((answer (prime? n))) (list n answer (- (Date.now) start)))))`, '(first-primes 1000 3)','(1009 1013 1019)');
const expmod=`(define (expmod b e m)
 (cond ((= e 0) 1) ((even? e) (let ((h (expmod b (/ e 2) m))) (remainder (* h h) m)))
 (else (remainder (* b (expmod b (- e 1) m)) m))))`;
s('1.24',expmod+`
(define (fermat-prime? n trials)
 (and (> n 1) (let loop ((k trials))
  (or (= k 0) (let ((a (+ 1 (inexact->exact (floor (* (Math.random) (- n 1))))))) (and (= (expmod a n n) a) (loop (- k 1))))))))
(define (timed-fermat n) (let ((start (Date.now))) (let ((answer (fermat-prime? n 20))) (list n answer (- (Date.now) start)))))`, '(list (fermat-prime? 1009 20) (fermat-prime? 1013 20))','(#t #t)');
s('1.27',expmod+`
(define (passes-fermat-for-all? n)
 (let loop ((a 1)) (or (= a n) (and (= (expmod a n n) a) (loop (+ a 1))))))`, '(map passes-fermat-for-all? (list 17 561))','(#t #t)');
s('1.28',`(define (expmod-checked b e m)
 (cond ((= e 0) 1)
 ((even? e) (let* ((x (expmod-checked b (/ e 2) m)) (y (remainder (* x x) m)))
  (if (and (= y 1) (not (= x 1)) (not (= x (- m 1)))) 0 y)))
 (else (remainder (* b (expmod-checked b (- e 1) m)) m))))
(define (miller-rabin-all? n)
 (and (> n 1) (let loop ((a 1)) (or (= a n) (and (= (expmod-checked a (- n 1) n) 1) (loop (+ a 1)))))))`, '(map miller-rabin-all? (list 17 561 1105 1729))','(#t #f #f #f)');
s('1.29',`(define (simpson f a b n)
 (if (or (<= n 0) (odd? n)) (error "n must be positive and even")
  (let ((h (/ (- b a) n)))
   (* (/ h 3) (let loop ((k 0) (sum 0))
    (if (> k n) sum (loop (+ k 1) (+ sum (* (cond ((or (= k 0) (= k n)) 1) ((odd? k) 4) (else 2)) (f (+ a (* k h))))))))))))`, '(simpson (lambda (x) (* x x x)) 0 1 100)','1/4');
const accum=`(define (accumulate combine zero term a next b)
 (if (> a b) zero (combine (term a) (accumulate combine zero term (next a) next b))))
(define (accumulate-iter combine zero term a next b)
 (let loop ((a a) (result zero)) (if (> a b) result (loop (next a) (combine result (term a))))))
(define (inc x) (+ x 1))
(define (identity x) x)`;
s('1.30',accum+`\n(define (sum term a next b) (accumulate-iter + 0 term a next b))`, '(sum identity 1 inc 100)','5050');
s('1.31',accum+`\n(define (product term a next b) (accumulate * 1 term a next b))
(define (product-iter term a next b) (accumulate-iter * 1 term a next b))
(define (pi-product n) (* 4.0 (product-iter (lambda (k) (/ (* 4.0 k (+ k 1)) (* (+ (* 2 k) 1) (+ (* 2 k) 1)))) 1 inc n)))`, '(list (product identity 1 inc 6) (product-iter identity 1 inc 6) (< (abs (- (pi-product 1000) 3.14159265)) 0.01))','(720 720 #t)');
s('1.32',accum, '(list (accumulate + 0 identity 1 inc 10) (accumulate-iter * 1 identity 1 inc 5))','(55 120)');
s('1.33',`(define (filtered-accumulate keep? combine zero term a next b)
 (if (> a b) zero (combine (if (keep? a) (term a) zero) (filtered-accumulate keep? combine zero term (next a) next b))))
(define (prime? n) (and (> n 1) (let loop ((d 2)) (or (> (* d d) n) (and (not (= (remainder n d) 0)) (loop (+ d 1)))))))`, '(list (filtered-accumulate prime? + 0 (lambda (x) (* x x)) 2 (lambda(x)(+ x 1)) 10) (filtered-accumulate (lambda(x)(= (gcd x 10) 1)) * 1 (lambda(x)x) 1 (lambda(x)(+ x 1)) 9))','(87 189)');
const fp=root+`\n(define (fixed-point f first) ((iterative-improve close? f) first))`;
s('1.35',fp, '(< (abs (- (fixed-point (lambda (x) (+ 1 (/ 1 x))) 1.0) (/ (+ 1 (sqrt 5)) 2))) 1e-9)','#t');
s('1.36',fp+`\n(define (trace-fixed-point f guess)
 (fixed-point (lambda(x) (display x) (newline) (f x)) guess))`, '(< (abs (- (fixed-point (lambda (x) (/ (+ x (/ (log 1000) (log x))) 2)) 2.0) 4.555535705195128)) 1e-8)','#t');
const cf=`(define (cont-frac n d k)
 (let loop ((i k) (result 0)) (if (= i 0) result (loop (- i 1) (/ (n i) (+ (d i) result))))))
(define (cont-frac-rec n d k)
 (let loop ((i 1)) (if (> i k) 0 (/ (n i) (+ (d i) (loop (+ i 1)))))))`;
s('1.37',cf, '(list (< (abs (- (cont-frac (lambda(i)1.0) (lambda(i)1.0) 20) (/ 2 (+ 1 (sqrt 5))))) 1e-8) (= (cont-frac (lambda(i)1) (lambda(i)1) 10) (cont-frac-rec (lambda(i)1) (lambda(i)1) 10)))','(#t #t)');
s('1.38',cf+`\n(define (e-approx k) (+ 2 (cont-frac (lambda(i)1.0) (lambda(i)(if (= (remainder i 3) 2) (* 2 (/ (+ i 1) 3)) 1)) k)))`, '(< (abs (- (e-approx 20) (exp 1))) 1e-10)','#t');
s('1.39',cf+`\n(define (tan-cf x k) (cont-frac (lambda(i)(if (= i 1) x (- (* x x)))) (lambda(i)(- (* 2 i) 1)) k))`, '(< (abs (- (tan-cf 0.7 20) (tan 0.7))) 1e-10)','#t');
s('1.40',fp+`\n(define (cubic a b c) (lambda(x)(+ (* x x x) (* a x x) (* b x) c)))
(define (newtons-method f guess)
 (fixed-point (lambda(x)(- x (/ (f x) (/ (- (f (+ x 1e-6)) (f x)) 1e-6)))) guess))`, '(< (abs (newtons-method (cubic 0 0 -8) 1.0)) 2.000001)','#t');
s('1.41',`(define (double f) (lambda(x)(f (f x))))
(define (inc x) (+ x 1))`, '(((double (double double)) inc) 5)','21');
const compose=`(define (compose f g) (lambda(x)(f (g x))))
(define (repeated f n)
 (if (= n 0) (lambda(x)x) (compose f (repeated f (- n 1)))))`;
s('1.42',compose, '((compose (lambda(x)(* x x)) (lambda(x)(+ x 1))) 6)','49');
s('1.43',compose, '((repeated (lambda(x)(* x x)) 2) 5)','625');
s('1.44',compose+`\n(define dx 1e-5)
(define (smooth f) (lambda(x)(/ (+ (f (- x dx)) (f x) (f (+ x dx))) 3)))
(define (n-fold-smooth f n) ((repeated smooth n) f))`, '(< (abs (- ((n-fold-smooth (lambda(x)(* x x)) 4) 2) 4)) 1e-8)','#t');
s('1.45',fp+'\n'+compose+`\n(define (average-damp f) (lambda(x)(/ (+ x (f x)) 2)))
(define (nth-root x n)
 (fixed-point ((repeated average-damp (inexact->exact (floor (/ (log n) (log 2))))) (lambda(y)(/ x (expt y (- n 1))))) 1.0))`, '(list (< (abs (- (nth-root 32 5) 2)) 1e-8) (< (abs (- (nth-root 256 8) 2)) 1e-8))','(#t #t)');
s('1.46',fp+`\n(define (sqrt-improved x) ((iterative-improve close? (lambda(g)(/ (+ g (/ x g)) 2))) 1.0))`, '(list (< (abs (- (sqrt-improved 9) 3)) 1e-9) (< (abs (- (fixed-point cos 1.0) 0.739085133215)) 1e-9))','(#t #t)');
