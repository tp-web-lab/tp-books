describe("Exercise 2.37", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[140,[160,[60,null]]]");
  });
});
