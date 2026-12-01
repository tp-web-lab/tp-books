describe("Exercise 2.57", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"+\",[[\"*\",[\"x\",[\"y\",null]]],[[\"*\",[\"y\",[[\"+\",[\"x\",[3,null]]],null]]],null]]]");
  });
});
