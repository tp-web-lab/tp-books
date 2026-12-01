function run_exercise() {
  //recursive function
  function f_recursive(n) {
      return n < 3
             ? n
             : f_recursive(n - 1) +
  	     2 * f_recursive(n - 2) +
  	     3 * f_recursive(n - 3);
  }
  return (f_recursive(5));
}
