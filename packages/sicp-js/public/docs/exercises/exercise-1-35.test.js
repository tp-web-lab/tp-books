describe("Exercise 1.35", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("1.6180327868852458");
  });
});
