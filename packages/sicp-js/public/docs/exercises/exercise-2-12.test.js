describe("Exercise 2.12", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("9.999999999999993");
  });
});
