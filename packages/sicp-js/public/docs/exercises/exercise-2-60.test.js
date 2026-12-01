describe("Exercise 2.60", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[10,[20,[30,[10,[15,[20,null]]]]]]");
  });
});
