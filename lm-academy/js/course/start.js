/* Start here: the map of the business and your panel. Both chapters are used whole from the library. */
(() => {
  const SL = window.SLIP;
  const L = (id) => SL.lib.find((c) => c.id === id);
  const whole = (id, num, teams) => {
    const c = L(id);
    SL.chapter({ id, part: "S", num, teams, title: c.title, blurb: c.blurb, lead: c.lead, gist: c.gist, aims: c.aims,
      steps: [SL.all(id)], checks: c.checks, local: c.local, work: c.work });
  };
  SL.part({ id: "S", label: "Start here", title: "The map and your panel", sub: "Read these two first. Every later chapter refers back to them." });
  whole("mgamap", "S.1", ["ALL"]);
  whole("panel", "S.2", ["CAP", "GOV", "EM", "FP&A"]);
})();
