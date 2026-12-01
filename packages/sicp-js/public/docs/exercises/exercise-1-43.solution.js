function run_exercise() {
  function compose(f, g) {
      return x => f(g(x));
  }
  
  function square(x) {
      return x * x;
  }
  
  function repeated(f, n) {
      return n === 0
             ? x => x
             : compose(f, repeated(f, n - 1));
  }
  return (repeated(square, 2)(5));
}
