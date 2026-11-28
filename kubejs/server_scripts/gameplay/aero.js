ServerEvents.tags("block", (event) => {
  const burlap = ["nirvana:hemp_burlap", "nirvana:woven_burlap"].concat(global.dyes.reduce((all, dye) => {
    return all.concat([`nirvana:${dye}_hemp_burlap`, `nirvana:${dye}_woven_burlap`]);
  }, []));

  const copperChains = ["", "exposed_", "weathered_", "oxidized_", "waxed_", "waxed_exposed_", "waxed_weathered_", "waxed_oxidized_"]
    .map((stage) => `caverns_and_chasms:${stage}copper_chain`);
  const floodlights = ["", "exposed_", "weathered_", "oxidized_", "waxed_", "waxed_exposed_", "waxed_weathered_", "waxed_oxidized_"]
    .map((stage) => `caverns_and_chasms:${stage}floodlight`);

  const fixtures = [
    "caverns_and_chasms:cupric_lantern",
    "blocksabound:copper_light_bulb",
    "blocksabound:copper_cage_light_bulb",
    "caverns_and_chasms:tin_chain",
  ].concat(copperChains).concat([
    "caverns_and_chasms:golden_chain",
    "caverns_and_chasms:silver_chain",
  ]).concat(floodlights).concat([
    "abundant_atmosphere:mud_lamp",
    "upgrade_aquatic:tooth_lantern",
    "envelope:paper_box",
    "supplementaries:statue",
    "brewinandchewin:coaster",
    "caverns_and_chasms:winch",
    "caverns_and_chasms:tin_bars",
    "caverns_and_chasms:silver_bars",
    "incubation:twig_nest",
    "incubation:hay_nest",
    "abundant_atmosphere:red_bamboo",
  ]);

  event.add("aeronautics:airtight", burlap);

  event.add("sable:fragile", [
    "incubation:twig_nest",
    "incubation:hay_nest",
    "abundant_atmosphere:red_bamboo",
    "abundant_atmosphere:small_lily_pad",
    "abundant_atmosphere:gourdnut",
  ]);

  event.add("sable:quarter_volume", fixtures);
  event.add("sable:super_light", burlap.concat(fixtures).concat(["abundant_atmosphere:small_lily_pad"]));

  event.add("sable:light", [
    "supplementaries:sack",
    "abundant_atmosphere:ashroot_cabinet",
    "abundant_atmosphere:gourdrot_cabinet",
    "abundant_atmosphere:red_bamboo_cabinet",
  ]);

  event.add("sable:super_heavy", [
    "goated:ram_block",
  ]);
});
