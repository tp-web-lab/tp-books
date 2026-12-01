function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function display(x) { console.log(x); return x; }
  
  const math_log = Math.log;
  
  function abs(x) {
      return x >= 0 ? x : - x;
  }
  
  const tolerance = 0.00001;
  function fixed_point(f, first_guess) {
      function close_enough(x, y) {
          return abs(x - y) < tolerance;
      }
      function try_with(guess) {
          display(guess);
          const next = f(guess);
          return close_enough(guess, next)
                 ? next
                 : try_with(next);
      }
      return try_with(first_guess);
  }
  return (fixed_point(x => math_log(1000) / math_log(x), 2.0));
}
