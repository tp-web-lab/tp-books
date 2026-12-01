describe("Exercise 2.73", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"*\",[4,[[\"*\",[[\"**\",[\"x\",[[\"+\",[4,[-1,null]]],null]]],[1,null]]],null]]]");
  });
});
