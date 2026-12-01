function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function display(x) { console.log(x); return x; }
  
  let v = -0.5;
  function f(x) {
      v = x + v;
      return v;
  }
  
  // try these separately
  display(f(0) + f(1)); // returns 0
  return (display(f(1) + f(0)));
}
