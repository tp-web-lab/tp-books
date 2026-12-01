describe("Exercise 1.44", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("64.00000000399997");
  });
});
