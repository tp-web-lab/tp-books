function run_exercise() {
  function inc(n) {
      return n + 1;
  }
  
  function square(x) {
      return x * x;
  }
  
  function compose(f, g) {
      return x => f(g(x));
  }
  return (compose(square, inc)(6));
}
