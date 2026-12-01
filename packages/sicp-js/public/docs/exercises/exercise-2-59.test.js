describe("Exercise 2.59", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[30,[10,[15,[20,null]]]]");
  });
});
