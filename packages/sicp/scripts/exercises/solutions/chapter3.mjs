import {solution} from './registry.mjs';
const s=(n,c,q,e)=>solution('3.'+n,c,q,e);
s(1,`(define (make-accumulator initial) (lambda(amount)(set! initial (+ initial amount)) initial))`, '(let ((a (make-accumulator 5))) (list (a 10) (a 10)))','(15 25)');
s(2,`(define (make-monitored f)
 (let ((count 0)) (lambda(arg)
  (case arg ((how-many-calls?) count) ((reset-count) (set! count 0))
   (else (set! count (+ count 1)) (f arg))))))`, "(let ((f (make-monitored sqrt))) (f 100) (f 25) (f 'how-many-calls?))",'2');
const accounts=`(define (make-account balance password)
 (let ((failures 0))
  (define (withdraw amount) (if (>= balance amount) (begin (set! balance (- balance amount)) balance) "Insufficient funds"))
  (define (deposit amount) (set! balance (+ balance amount)) balance)
  (lambda(supplied operation)
   (if (not (eq? supplied password))
    (begin (set! failures (+ failures 1)) (lambda(amount)(if (> failures 7) "Call the cops" "Incorrect password")))
    (begin (set! failures 0) (case operation ((withdraw) withdraw) ((deposit) deposit) ((authenticate) (lambda(ignored)#t)) (else (error "Unknown operation" operation))))))))`;
s(3,accounts, "(let ((a (make-account 100 'secret))) (list ((a 'wrong 'withdraw) 10) ((a 'secret 'withdraw) 40)))",'("Incorrect password" 60)');
s(4,accounts, "(let ((a (make-account 100 'secret))) (let loop ((n 8)) (let ((message ((a 'wrong 'withdraw) 1))) (if (= n 1) message (loop (- n 1))))))",'"Call the cops"');
const random=`(define (make-random seed)
 (let ((state seed)) (lambda(command . args)
  (case command ((reset) (set! state (car args)))
   ((generate) (set! state (modulo (+ (* 48271 state) 1) 2147483647)) state)
   (else (error "Unknown random command" command))))))
(define random-source (make-random 12345))
(define (random-unit) (/ (exact->inexact (random-source 'generate)) 2147483647.0))`;
s(5,random+`
(define (monte-carlo trials experiment)
 (let loop ((remaining trials) (passed 0))
  (if (= remaining 0) (/ passed trials) (loop (- remaining 1) (+ passed (if (experiment) 1 0))))))
(define (estimate-integral predicate x1 x2 y1 y2 trials)
 (* (- x2 x1) (- y2 y1) (monte-carlo trials
  (lambda()(predicate (+ x1 (* (- x2 x1) (random-unit))) (+ y1 (* (- y2 y1) (random-unit))))))))`, '(let ((estimate (estimate-integral (lambda(x y)(<= (+ (* x x) (* y y)) 1)) -1 1 -1 1 200))) (< (abs (- estimate 3.14159)) 0.4))','#t');
s(6,random, "(let ((r (make-random 1))) (let ((first (r 'generate))) (r 'generate) (r 'reset 1) (= first (r 'generate))))",'#t');
s(7,accounts+`
(define (make-joint account old-password new-password)
 (if (not (eq? ((account old-password 'authenticate) 0) #t)) (error "Incorrect original password")
  (lambda(password operation)(account (if (eq? password new-password) old-password password) operation))))`, "(let* ((original (make-account 100 'rosebud)) (joint (make-joint original 'rosebud 'new))) (list ((joint 'new 'withdraw) 20) ((original 'rosebud 'deposit) 5)))",'(80 85)');
s(8,`(define (make-f)
 (let ((previous 0)) (lambda(x)(let ((result previous)) (set! previous x) result))))`, '(let ((left (make-f)) (right (make-f))) (list (+ (left 0) (left 1)) (+ (right 1) (right 0))))','(0 1)');
s(17,`(define (count-pairs structure)
 (let ((seen (new WeakSet)))
  (define (walk x)
   (if (or (not (pair? x)) (seen.has x)) 0
    (begin (seen.add x) (+ 1 (walk (car x)) (walk (cdr x))))))
  (walk structure)))`, "(let* ((a (cons 'a '())) (b (cons a a))) (set-cdr! a b) (count-pairs b))",'2');
s(18,`(define (cycle? xs)
 (let ((seen (new WeakSet)))
  (let loop ((xs xs))
   (cond ((not (pair? xs)) #f) ((seen.has xs) #t) (else (seen.add xs) (loop (cdr xs)))))))`, "(let ((x (list 1 2 3))) (list (cycle? x) (begin (set-cdr! (cddr x) x) (cycle? x))))",'(#f #t)');
s(19,`(define (cycle? xs)
 (let loop ((slow xs) (fast xs))
  (if (or (not (pair? fast)) (not (pair? (cdr fast)))) #f
   (let ((s (cdr slow)) (f (cddr fast))) (or (eq? s f) (loop s f))))))`, "(let ((x (list 1 2 3))) (list (cycle? x) (begin (set-cdr! (cddr x) x) (cycle? x))))",'(#f #t)');
const queue=`(define (make-queue)
 (let ((front '()) (rear '()))
  (lambda(message . args)
   (case message
    ((empty?) (null? front)) ((contents) (append front '()))
    ((front) (if (null? front) (error "Empty queue") (car front)))
    ((insert!) (let ((node (list (car args)))) (if (null? front) (set! front node) (set-cdr! rear node)) (set! rear node)))
    ((delete!) (if (null? front) (error "Empty queue") (begin (set! front (cdr front)) (if (null? front) (set! rear '())))))
    (else (error "Unknown queue message" message))))))
(define (print-queue q) (write (q 'contents)) (newline))`;
for(const n of [21,22])s(n,queue, "(let ((q (make-queue))) (q 'insert! 'a) (q 'insert! 'b) (q 'delete!) (list (q 'front) (q 'contents)))",'(b (b))');
s(23,`(define (make-deque)
 (let ((front #f) (rear #f))
  ; Node closures keep circular links private.
  (define (make-node value)
   (let ((previous #f) (next #f))
    (lambda(message . args)
     (case message ((value) value) ((previous) previous) ((next) next)
      ((set-previous!) (set! previous (car args))) ((set-next!) (set! next (car args)))))))
  (define (insert! value at-front?)
   (let ((node (make-node value)))
    (cond ((not front) (set! front node) (set! rear node))
     (at-front? (node 'set-next! front) (front 'set-previous! node) (set! front node))
     (else (node 'set-previous! rear) (rear 'set-next! node) (set! rear node)))))
  (define (delete! at-front?)
   (if (not front) (error "Empty deque")
    (let ((node (if at-front? front rear)))
     (if at-front? (begin (set! front (node 'next)) (if front (front 'set-previous! #f) (set! rear #f)))
      (begin (set! rear (node 'previous)) (if rear (rear 'set-next! #f) (set! front #f))))
     (node 'value))))
  (lambda(message . args)
   (case message ((front-insert!) (insert! (car args) #t)) ((rear-insert!) (insert! (car args) #f))
    ((front-delete!) (delete! #t)) ((rear-delete!) (delete! #f))
    ((front) (if front (front 'value) (error "Empty deque")))
    ((rear) (if rear (rear 'value) (error "Empty deque"))) ((empty?) (not front))
    (else (error "Unknown deque message" message))))))`, "(let ((d (make-deque))) (d 'rear-insert! 2) (d 'front-insert! 1) (d 'rear-insert! 3) (list (d 'front-delete!) (d 'rear-delete!) (d 'front)))",'(1 3 2)');
s(24,`(define (make-table same-key?)
 (let ((records '()))
  (define (find key) (let loop ((xs records)) (cond ((null? xs) #f) ((same-key? key (caar xs)) (car xs)) (else (loop (cdr xs))))))
  (lambda(message key . values)
   (let ((record (find key)))
    (case message ((lookup) (if record (cdr record) #f))
     ((insert!) (if record (set-cdr! record (car values)) (set! records (cons (cons key (car values)) records))))
     (else (error "Unknown table message" message)))))))`, "(let ((t (make-table (lambda(a b)(< (abs (- a b)) 0.1))))) (t 'insert! 1.0 'near) (t 'lookup 1.05))",'near');
s(25,`(define (make-table)
 (let ((root (vector #f #f '())))
  ; A trie node stores has-value?, value and child associations.
  (define (node keys create?)
   (let loop ((current root) (keys keys))
    (if (null? keys) current
     (let ((entry (assoc (car keys) (vector-ref current 2))))
      (cond (entry (loop (cdr entry) (cdr keys)))
       (create? (let ((child (vector #f #f '()))) (vector-set! current 2 (cons (cons (car keys) child) (vector-ref current 2))) (loop child (cdr keys))))
       (else #f))))))
  (lambda(message keys . values)
   (let ((n (node keys (eq? message 'insert!))))
    (case message ((lookup) (if (and n (vector-ref n 0)) (vector-ref n 1) #f))
     ((insert!) (vector-set! n 0 #t) (vector-set! n 1 (car values)))
     (else (error "Unknown message" message)))))))`, "(let ((t (make-table))) (t 'insert! '(a) 1) (t 'insert! '(a b) 2) (list (t 'lookup '(a)) (t 'lookup '(a b))))",'(1 2)');
s(26,`(define (make-tree-table less?)
 (let ((root #f))
  (define (insert node key value)
   (if (not node) (vector key value #f #f)
    (begin (cond ((less? key (vector-ref node 0)) (vector-set! node 2 (insert (vector-ref node 2) key value)))
     ((less? (vector-ref node 0) key) (vector-set! node 3 (insert (vector-ref node 3) key value)))
     (else (vector-set! node 1 value))) node)))
  (define (lookup node key)
   (cond ((not node) #f) ((less? key (vector-ref node 0)) (lookup (vector-ref node 2) key))
    ((less? (vector-ref node 0) key) (lookup (vector-ref node 3) key)) (else (vector-ref node 1))))
  (lambda(message key . values)
   (case message ((insert!) (set! root (insert root key (car values)))) ((lookup) (lookup root key)) (else (error "Unknown message" message))))))`, "(let ((t (make-tree-table <))) (t 'insert! 4 'd) (t 'insert! 2 'b) (t 'insert! 6 'f) (list (t 'lookup 2) (t 'lookup 9)))",'(b #f)');
const circuits=`(define current-time 0)
(define agenda '())
(define (after-delay delay action)
 (let ((event (cons (+ current-time delay) action)))
  (define (insert events)
   (cond ((null? events) (list event)) ((< (car event) (caar events)) (cons event events)) (else (cons (car events) (insert (cdr events))))))
  (set! agenda (insert agenda))))
(define (propagate)
 (if (not (null? agenda))
  (let ((event (car agenda))) (set! agenda (cdr agenda)) (set! current-time (car event)) ((cdr event)) (propagate))))
(define (make-wire)
 (let ((signal 0) (actions '()))
  (lambda(message . args)
   (case message ((get) signal)
    ((set!) (if (not (= signal (car args))) (begin (set! signal (car args)) (for-each (lambda(f)(f)) actions))))
    ((add!) (set! actions (cons (car args) actions)) ((car args))) (else (error "Unknown wire message" message))))))
(define (gate operation delay inputs output)
 (define (action) (let ((next (apply operation (map (lambda(w)(w 'get)) inputs)))) (after-delay delay (lambda()(output 'set! next)))))
 (for-each (lambda(w)(w 'add! action)) inputs))
(define (inverter a out) (gate (lambda(x)(- 1 x)) 2 (list a) out))
(define (and-gate a b out) (gate (lambda(x y)(if (and (= x 1) (= y 1)) 1 0)) 3 (list a b) out))
(define (or-gate a b out) (gate (lambda(x y)(if (or (= x 1) (= y 1)) 1 0)) 5 (list a b) out))
(define (half-adder a b sum carry)
 (let ((d (make-wire)) (e (make-wire))) (or-gate a b d) (and-gate a b carry) (inverter carry e) (and-gate d e sum)))
(define (full-adder a b carry-in sum carry-out)
 (let ((s (make-wire)) (c1 (make-wire)) (c2 (make-wire))) (half-adder b carry-in s c1) (half-adder a s sum c2) (or-gate c1 c2 carry-out)))`;
s(28,circuits, "(let ((a (make-wire)) (b (make-wire)) (out (make-wire))) (or-gate a b out) (propagate) (let ((first (out 'get))) (b 'set! 1) (propagate) (list first (out 'get))))",'(0 1)');
s(29,circuits+`
(define (or-gate a b output)
 (let ((na (make-wire)) (nb (make-wire)) (both (make-wire))) (inverter a na) (inverter b nb) (and-gate na nb both) (inverter both output)))`, "(let ((a (make-wire)) (b (make-wire)) (o (make-wire))) (or-gate a b o) (propagate) (a 'set! 1) (propagate) (o 'get))",'1');
s(30,circuits+`
; Lists are least-significant-bit first.
(define (ripple-carry-adder a b sums carry-in carry-out)
 (if (null? (cdr a)) (full-adder (car a) (car b) carry-in (car sums) carry-out)
  (let ((next (make-wire))) (full-adder (car a) (car b) carry-in (car sums) next) (ripple-carry-adder (cdr a) (cdr b) (cdr sums) next carry-out))))`, "(let ((a (list (make-wire) (make-wire))) (b (list (make-wire) (make-wire))) (s (list (make-wire) (make-wire))) (cin (make-wire)) (cout (make-wire))) (ripple-carry-adder a b s cin cout) ((car a) 'set! 1) ((cadr a) 'set! 1) ((car b) 'set! 1) (propagate) (list ((car s) 'get) ((cadr s) 'get) (cout 'get)))",'(0 0 1)');
const connectors=`(define (make-connector)
 (let ((value #f) (informant #f) (constraints '()))
  (define (notify exception message) (for-each (lambda(c)(if (not (eq? c exception)) (c message))) constraints))
  (lambda(message . args)
   (case message ((has?) (and informant #t)) ((value) value)
    ((set!) (let ((new (car args)) (setter (cadr args)))
      (cond ((not informant) (set! value new) (set! informant setter) (notify setter 'new))
       ((not (= value new)) (error "Contradiction" value new)))))
    ((forget!) (if (eq? informant (car args)) (begin (set! informant #f) (notify (car args) 'lost))))
    ((connect!) (let ((c (car args))) (if (not (memq c constraints)) (set! constraints (cons c constraints))) (if informant (c 'new))))
    (else (error "Unknown connector message" message))))))
(define (relation a b c forward solve-a solve-b)
 (define (new)
  (cond ((and (a 'has?) (b 'has?)) (c 'set! (forward (a 'value) (b 'value)) me))
   ((and (b 'has?) (c 'has?)) (a 'set! (solve-a (c 'value) (b 'value)) me))
   ((and (a 'has?) (c 'has?)) (b 'set! (solve-b (c 'value) (a 'value)) me))))
 (define (me message)
  (if (eq? message 'lost) (begin (a 'forget! me) (b 'forget! me) (c 'forget! me))) (new))
 (a 'connect! me) (b 'connect! me) (c 'connect! me) me)
(define (adder a b c) (relation a b c + - -))
(define (multiplier a b c) (relation a b c * / /))
(define (constant n c) (define (me message) 'ok) (c 'connect! me) (c 'set! n me))
(define (cv n) (let ((c (make-connector))) (constant n c) c))
(define (c+ a b) (let ((c (make-connector))) (adder a b c) c))
(define (c- a b) (let ((c (make-connector))) (adder c b a) c))
(define (c* a b) (let ((c (make-connector))) (multiplier a b c) c))
(define (c/ a b) (let ((c (make-connector))) (multiplier c b a) c))`;
s(33,connectors+`\n(define (averager a b c) (let ((sum (c+ a b))) (multiplier c (cv 2) sum)))`, "(let ((a (make-connector)) (b (make-connector)) (c (make-connector))) (averager a b c) (a 'set! 10 'user) (c 'set! 15 'user) (b 'value))",'20');
s(35,connectors+`
(define (squarer a b)
 (define (new)
  (cond ((b 'has?) (if (< (b 'value) 0) (error "Negative square") (a 'set! (sqrt (b 'value)) me)))
        ((a 'has?) (b 'set! (* (a 'value) (a 'value)) me))))
 (define (me message) (if (eq? message 'lost) (begin (a 'forget! me) (b 'forget! me))) (new))
 (a 'connect! me) (b 'connect! me) me)`, "(let ((a (make-connector)) (b (make-connector))) (squarer a b) (b 'set! 49 'user) (a 'value))",'7');
s(37,connectors+`\n(define (celsius->fahrenheit c) (c+ (c* (c/ (cv 9) (cv 5)) c) (cv 32)))`, "(let* ((c (make-connector)) (f (celsius->fahrenheit c))) (f 'set! 212 'user) (c 'value))",'100');
s(47,`(define (make-semaphore capacity)
 (if (< capacity 1) (error "Positive capacity required"))
 (let ((available capacity))
  ; Each message is an atomic operation in this single-threaded interpreter.
  (lambda(message)
   (case message ((try-acquire) (if (= available 0) #f (begin (set! available (- available 1)) #t)))
    ((release) (if (= available capacity) (error "Unmatched release") (set! available (+ available 1))))
    ((available) available) (else (error "Unknown semaphore message" message))))))`, "(let ((s (make-semaphore 2))) (list (s 'try-acquire) (s 'try-acquire) (s 'try-acquire) (begin (s 'release) (s 'try-acquire))))",'(#t #t #f #t)');
s(48,`(define next-account-id 0)
(define (make-serialized-account balance)
 (set! next-account-id (+ next-account-id 1))
 (let ((id next-account-id) (locked? #f))
  (define (serialize f) (lambda args
   (if locked? (error "Account already locked" id))
   (dynamic-wind (lambda()(set! locked? #t)) (lambda()(apply f args)) (lambda()(set! locked? #f)))))
  (lambda(message . args)
   (case message ((id) id) ((balance) balance) ((set!) (set! balance (car args))) ((serializer) serialize)))))
(define (serialized-exchange a b)
 (if (not (eq? a b))
  (let* ((first (if (< (a 'id) (b 'id)) a b)) (second (if (eq? first a) b a)))
   (((first 'serializer) ((second 'serializer) (lambda()(let ((value (a 'balance))) (a 'set! (b 'balance)) (b 'set! value)))))))))`, "(let ((a (make-serialized-account 10)) (b (make-serialized-account 20))) (serialized-exchange b a) (list (a 'balance) (b 'balance)))",'(20 10)');
const streams=`(define-syntax cons-stream (syntax-rules () ((_ head tail) (cons head (delay tail)))))
(define stream-car car)
(define (stream-cdr s) (force (cdr s)))
(define stream-null? null?)
(define (stream-map f . streams)
 (if (or (null? streams) (member #t (map null? streams))) '()
  (cons-stream (apply f (map stream-car streams)) (apply stream-map f (map stream-cdr streams)))))
(define (stream-filter keep? s)
 (cond ((null? s) '()) ((keep? (car s)) (cons-stream (car s) (stream-filter keep? (stream-cdr s))))
  (else (stream-filter keep? (stream-cdr s)))))
(define (stream-take s n)
 (if (or (= n 0) (null? s)) '() (cons (car s) (if (= n 1) '() (stream-take (stream-cdr s) (- n 1))))))
(define (stream-ref s n) (if (= n 0) (car s) (stream-ref (stream-cdr s) (- n 1))))
(define (list->stream xs) (if (null? xs) '() (cons-stream (car xs) (list->stream (cdr xs)))))
(define (integers-from n) (cons-stream n (integers-from (+ n 1))))
(define integers (integers-from 1))
(define ones (cons-stream 1 ones))
(define (add-streams a b) (stream-map + a b))
(define (mul-streams a b) (stream-map * a b))
(define (scale-stream s k) (stream-map (lambda(x)(* k x)) s))
(define (interleave a b) (if (null? a) b (cons-stream (car a) (interleave b (stream-cdr a)))))
(define (merge a b)
 (cond ((null? a) b) ((null? b) a) ((< (car a) (car b)) (cons-stream (car a) (merge (stream-cdr a) b)))
 ((> (car a) (car b)) (cons-stream (car b) (merge a (stream-cdr b)))) (else (cons-stream (car a) (merge (stream-cdr a) (stream-cdr b))))))`;
s(50,streams, '(stream-take (stream-map + integers integers integers) 5)','(3 6 9 12 15)');
s(54,streams+`\n(define factorials (cons-stream 1 (mul-streams factorials (integers-from 2))))`, '(stream-take factorials 6)','(1 2 6 24 120 720)');
const partial=`(define (partial-sums s)
 (define sums (cons-stream (car s) (add-streams (stream-cdr s) sums))) sums)`;
s(55,streams+partial,'(stream-take (partial-sums integers) 5)','(1 3 6 10 15)');
s(56,streams+`\n(define hamming (cons-stream 1 (merge (scale-stream hamming 2) (merge (scale-stream hamming 3) (scale-stream hamming 5)))))`, '(stream-take hamming 15)','(1 2 3 4 5 6 8 9 10 12 15 16 18 20 24)');
const series=streams+`
(define (integrate-series s) (stream-map / s integers))
(define exp-series (cons-stream 1 (integrate-series exp-series)))
(define cosine-series (cons-stream 1 (scale-stream (integrate-series sine-series) -1)))
(define sine-series (cons-stream 0 (integrate-series cosine-series)))
(define (mul-series a b)
 (cons-stream (* (car a) (car b))
  (add-streams (scale-stream (stream-cdr b) (car a)) (mul-series (stream-cdr a) b))))
(define (invert-unit-series s)
 (if (not (= (car s) 1)) (error "Unit constant required"))
 (define inverse (cons-stream 1 (scale-stream (mul-series (stream-cdr s) inverse) -1))) inverse)
(define (div-series numerator denominator)
 (if (= (car denominator) 0) (error "Zero constant in denominator"))
 (let ((factor (/ 1 (car denominator)))) (scale-stream (mul-series numerator (invert-unit-series (scale-stream denominator factor))) factor)))`;
s(59,series,'(list (stream-take sine-series 5) (stream-take cosine-series 5))','((0 1 0 -1/6 0) (1 0 -1/2 0 1/24))');
s(60,series, '(stream-take (add-streams (mul-series sine-series sine-series) (mul-series cosine-series cosine-series)) 6)','(1 0 0 0 0 0)');
s(61,series, '(stream-take (mul-series exp-series (invert-unit-series exp-series)) 5)','(1 0 0 0 0)');
s(62,series, '(stream-take (div-series sine-series cosine-series) 6)','(0 1 0 1/3 0 2/15)');
s(64,streams+`
(define (stream-limit s tolerance)
 (let ((a (car s)) (b (car (stream-cdr s))))
  (if (< (abs (- a b)) tolerance) b (stream-limit (stream-cdr s) tolerance))))
(define (sqrt-stream x) (define guesses (cons-stream 1.0 (stream-map (lambda(g)(/ (+ g (/ x g)) 2)) guesses))) guesses)`, '(< (abs (- (stream-limit (sqrt-stream 2) 1e-10) (sqrt 2))) 1e-9)','#t');
s(65,streams+partial+`
(define ln2-stream (partial-sums (stream-map (lambda(n)(/ (if (odd? n) 1.0 -1.0) n)) integers)))
(define (euler-transform s)
 (let* ((a (stream-ref s 0)) (b (stream-ref s 1)) (c (stream-ref s 2)) (den (+ a (* -2 b) c)))
  (cons-stream (if (= den 0) c (- c (/ (* (- c b) (- c b)) den))) (euler-transform (stream-cdr s)))))
(define (tableau transform s) (cons-stream s (tableau transform (transform s))))
(define (accelerated-sequence transform s) (stream-map stream-car (tableau transform s)))`, '(< (abs (- (stream-ref (accelerated-sequence euler-transform ln2-stream) 5) (log 2))) 1e-8)','#t');
const pairs=`(define (pairs a b)
 (cons-stream (list (car a) (car b))
  (interleave (stream-map (lambda(x)(list (car a) x)) (stream-cdr b)) (pairs (stream-cdr a) (stream-cdr b)))))
(define (all-pairs a b)
 (cons-stream (list (car a) (car b))
  (interleave (stream-map (lambda(x)(list (car a) x)) (stream-cdr b))
   (interleave (stream-map (lambda(x)(list x (car b))) (stream-cdr a)) (all-pairs (stream-cdr a) (stream-cdr b))))))`;
s(67,streams+pairs, '(let ((xs (stream-take (all-pairs integers integers) 20))) (and (member (list 1 2) xs) (member (list 2 1) xs) #t))','#t');
s(69,streams+pairs+`
(define (triples a b c)
 (cons-stream (list (car a) (car b) (car c))
  (interleave (stream-map (lambda(pair)(cons (car a) pair)) (stream-cdr (pairs b c)))
   (triples (stream-cdr a) (stream-cdr b) (stream-cdr c)))))
(define pythagorean (stream-filter (lambda(t)(= (+ (* (car t) (car t)) (* (cadr t) (cadr t))) (* (caddr t) (caddr t)))) (triples integers integers integers)))`, '(stream-take pythagorean 1)','((3 4 5))');
const weighted=streams+`
(define (merge-weighted a b weight)
 (cond ((null? a) b) ((null? b) a)
 ((<= (weight (car a)) (weight (car b))) (cons-stream (car a) (merge-weighted (stream-cdr a) b weight)))
 (else (cons-stream (car b) (merge-weighted a (stream-cdr b) weight)))))
(define (weighted-pairs a b weight)
 (cons-stream (list (car a) (car b))
  (merge-weighted (stream-map (lambda(x)(list (car a) x)) (stream-cdr b)) (weighted-pairs (stream-cdr a) (stream-cdr b) weight) weight)))
(define (equal-weight-groups s weight minimum-count)
 (let collect ((rest (stream-cdr s)) (group (list (car s))) (w (weight (car s))))
  (if (= (weight (car rest)) w) (collect (stream-cdr rest) (cons (car rest) group) w)
   (if (>= (length group) minimum-count)
    (cons-stream (cons w (reverse group)) (equal-weight-groups rest weight minimum-count))
    (equal-weight-groups rest weight minimum-count)))))`;
s(70,weighted+`
(define (sum-weight p) (+ (car p) (cadr p)))
(define special-integers (stream-filter (lambda(n)(and (not (= (remainder n 2) 0)) (not (= (remainder n 3) 0)) (not (= (remainder n 5) 0)))) integers))
(define (special-weight p) (+ (* 2 (car p)) (* 3 (cadr p)) (* 5 (car p) (cadr p))))`, '(stream-take (weighted-pairs special-integers special-integers special-weight) 3)','((1 1) (1 7) (1 11))');
s(71,weighted+`
(define (cube-weight p) (+ (expt (car p) 3) (expt (cadr p) 3)))
(define ramanujan (equal-weight-groups (weighted-pairs integers integers cube-weight) cube-weight 2))`, '(car (stream-car ramanujan))','1729');
s(72,weighted+`
(define (square-weight p) (+ (* (car p) (car p)) (* (cadr p) (cadr p))))
(define three-squares (equal-weight-groups (weighted-pairs integers integers square-weight) square-weight 3))`, '(car (stream-car three-squares))','325');
const integral=streams+`
(define (integral delayed-integrand initial dt)
 (cons-stream initial
  (let ((integrand (force delayed-integrand)))
   (if (null? integrand) '() (integral (delay (stream-cdr integrand)) (+ initial (* dt (car integrand))) dt)))))`;
s(73,integral+`
(define (RC resistance capacitance dt)
 (lambda(current initial-voltage)
  (add-streams (scale-stream current resistance) (integral (delay (scale-stream current (/ 1 capacitance))) initial-voltage dt))))`, '(stream-take ((RC 5 1 1/2) ones 0) 3)','(5 11/2 6)');
const zeroCrossings=streams+`
(define (sign-change current previous)
 (cond ((and (< previous 0) (>= current 0)) 1) ((and (>= previous 0) (< current 0)) -1) (else 0)))
(define (zero-crossings s) (stream-map sign-change s (cons-stream 0 s)))
(define (smooth s) (stream-map (lambda(a b)(/ (+ a b) 2)) s (cons-stream 0 s)))`;
s(74,zeroCrossings, '(stream-take (zero-crossings (list->stream (list 1 2 -1 -2 3))) 5)','(0 0 -1 0 1)');
s(75,zeroCrossings+`
(define (smoothed-zero-crossings input previous-raw previous-average)
 (if (null? input) '()
  (let ((average (/ (+ (car input) previous-raw) 2)))
   (cons-stream (sign-change average previous-average) (smoothed-zero-crossings (stream-cdr input) (car input) average)))))`, '(stream-take (smoothed-zero-crossings (list->stream (list 1 2 -1 -2 3)) 0 0) 5)','(0 0 0 -1 1)');
s(76,zeroCrossings, '(stream-take (zero-crossings (smooth (list->stream (list 1 2 -1 -2 3)))) 5)','(0 0 0 -1 1)');
const solve=integral+`
(define (solve f y0 dt)
 (define y (integral (delay dy) y0 dt))
 (define dy (stream-map f y)) y)`;
s(77,solve, '(stream-take (solve (lambda(y)y) 1 1/10) 4)','(1 11/10 121/100 1331/1000)');
s(78,integral+`
(define (solve-2nd a b y0 dy0 dt)
 (define y (integral (delay dy) y0 dt))
 (define dy (integral (delay ddy) dy0 dt))
 (define ddy (add-streams (scale-stream dy a) (scale-stream y b))) y)`, '(stream-take (solve-2nd 0 -1 1 0 1/10) 4)','(1 1 99/100 97/100)');
s(79,integral+`
(define (solve-2nd f y0 dy0 dt)
 (define y (integral (delay dy) y0 dt))
 (define dy (integral (delay ddy) dy0 dt))
 (define ddy (stream-map f dy y)) y)`, '(stream-take (solve-2nd (lambda(dy y)(- y)) 1 0 1/10) 4)','(1 1 99/100 97/100)');
s(80,integral+`
(define (RLC resistance inductance capacitance dt)
 (lambda(initial-voltage initial-current)
  (define voltage (integral (delay dv) initial-voltage dt))
  (define current (integral (delay di) initial-current dt))
  (define dv (scale-stream current (- (/ 1 capacitance))))
  (define di (add-streams (scale-stream voltage (/ 1 inductance)) (scale-stream current (- (/ resistance inductance)))))
  (cons voltage current)))`, '(let ((r ((RLC 1 1 1 1/10) 10 0))) (list (stream-take (car r) 3) (stream-take (cdr r) 3)))','((10 10 99/10) (0 1 19/10))');
s(81,streams+`
(define (rand-update state) (modulo (+ (* 48271 state) 1) 2147483647))
(define (random-stream requests seed)
 (if (null? requests) '()
  (let* ((request (car requests)) (next (if (eq? request 'generate) (rand-update seed) (if (and (pair? request) (eq? (car request) 'reset)) (cadr request) (error "Invalid request" request)))))
   (cons-stream next (random-stream (stream-cdr requests) next)))))`, "(let ((values (stream-take (random-stream (list->stream '(generate (reset 1) generate)) 1) 3))) (= (car values) (caddr values)))",'#t');
s(82,streams+random+`
(define (monte-carlo-stream experiment)
 (let loop ((trials 1) (passed 0))
  (let ((successes (+ passed (if (experiment) 1 0))))
   (cons-stream (/ successes trials) (loop (+ trials 1) successes)))))
(define (estimate-integral-stream predicate x1 x2 y1 y2)
 (scale-stream (monte-carlo-stream
  (lambda()(predicate (+ x1 (* (- x2 x1) (random-unit))) (+ y1 (* (- y2 y1) (random-unit))))))
  (* (- x2 x1) (- y2 y1))))`, '(let ((estimate (stream-ref (estimate-integral-stream (lambda(x y)(<= (+ (* x x) (* y y)) 1)) -1 1 -1 1) 199))) (< (abs (- estimate 3.14159)) 0.4))','#t');
