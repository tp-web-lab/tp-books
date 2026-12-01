describe("Exercise 1.16", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("8");
  });
});
