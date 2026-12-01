describe("Exercise 3.35", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("\"done\"");
  });
});
