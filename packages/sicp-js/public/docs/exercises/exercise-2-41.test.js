describe("Exercise 2.41", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[[5,[3,[2,null]]],[[5,[4,[1,null]]],[[6,[3,[1,null]]],null]]]");
  });
});
