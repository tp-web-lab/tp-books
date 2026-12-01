describe("Exercise 1.36", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("4.555532270803653");
  });
});
