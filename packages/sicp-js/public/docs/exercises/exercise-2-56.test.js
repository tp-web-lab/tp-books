describe("Exercise 2.56", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"*\",[[\"*\",[4,[[\"**\",[\"x\",[3,null]]],null]]],[1,null]]]");
  });
});
