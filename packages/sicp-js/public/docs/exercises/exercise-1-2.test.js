describe("Exercise 1.2", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("-0.24666666666666667");
  });
});
