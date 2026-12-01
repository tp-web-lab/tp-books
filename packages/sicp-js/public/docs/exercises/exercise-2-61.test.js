describe("Exercise 2.61", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[10,[15,[20,null]]]");
  });
});
