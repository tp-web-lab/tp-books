describe("Exercise 2.33", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[1,[1.4142135623730951,[1.7320508075688772,[2,null]]]]");
  });
});
