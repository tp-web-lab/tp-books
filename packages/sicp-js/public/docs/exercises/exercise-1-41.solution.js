function run_exercise() {
  function inc(n) {
      return n + 1;
  }
  
  function double(f) {
      return x => f(f(x));
  }
  return (double(double(double))(inc)(5));
}
