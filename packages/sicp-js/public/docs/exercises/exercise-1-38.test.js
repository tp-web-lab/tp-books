describe("Exercise 1.38", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("2.718281828459045");
  });
});
