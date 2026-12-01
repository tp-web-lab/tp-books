describe("Exercise 3.19", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("true");
  });
});
