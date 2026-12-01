describe("Exercise 1.45", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("2.000001512995761");
  });
});
