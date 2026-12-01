describe("Exercise 1.46", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("7.000000141269659");
  });
});
