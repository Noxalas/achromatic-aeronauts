ServerEvents.recipes((event) => {
  const casing = "create:andesite_casing";

  event.shaped(`8x ${casing}`, ["PPP", "PWP", "PPP"], {
    P: "#planks",
    W: "achromatic_aeronauts:wax",
  });

  global.reshaped(event, "3x create:andesite_door", ["PP", "PP", "PP"], {
    P: casing,
  }, "create:crafting/kinetics/andesite_door");

  global.removeIds(event, [
    "create:crafting/kinetics/large_cogwheel",
    "create:crafting/kinetics/large_cogwheel_from_little",
    "create:crafting/kinetics/cogwheel",
  ]);
  event.shaped("create:large_cogwheel", ["PSP"], {
    P: casing,
    S: "create:shaft",
  });
  event.shaped("create:large_cogwheel", ["SP"], {
    P: casing,
    S: "create:cogwheel",
  });
  event.shaped("create:cogwheel", ["SP"], {
    P: casing,
    S: "create:shaft",
  });
});
