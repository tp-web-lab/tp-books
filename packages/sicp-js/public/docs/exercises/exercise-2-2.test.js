describe("Exercise 2.2", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("\"(0.5, 0.5)\"");
  });
});
