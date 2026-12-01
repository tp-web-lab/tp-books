describe("Exercise 1.40", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("1.5615528128102987");
  });
});
