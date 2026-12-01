describe("Exercise 2.70", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("84");
  });
});
