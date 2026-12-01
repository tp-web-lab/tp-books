describe("Exercise 1.29", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("0.24999999999999992");
  });
});
