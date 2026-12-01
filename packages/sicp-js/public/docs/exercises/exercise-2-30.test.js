describe("Exercise 2.30", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[1,[[4,[[9,[16,null]],[25,null]]],[[36,[49,null]],null]]]");
  });
});
