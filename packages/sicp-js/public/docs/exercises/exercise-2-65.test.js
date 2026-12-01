describe("Exercise 2.65", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[3,[8,null]]");
  });
});
