describe("Exercise 1.39", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("-2.8271597168564594e-16");
  });
});
