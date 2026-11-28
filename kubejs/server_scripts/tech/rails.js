ServerEvents.recipes((event) => {
  global.reshaped(event, "8x rail", ["R R", "RSR", "R R"], {
    R: "iron_nugget",
    S: "stick",
  });

  [
    ["powered_rail", "redstone"],
    ["activator_rail", "redstone_torch"],
    ["detector_rail", "stone_pressure_plate"],
  ].forEach((pair) => {
    global.reshaped(event, `8x ${pair[0]}`, ["RXR", "RSR", "RIR"], {
      R: "iron_nugget",
      S: "stick",
      X: "achromatic_aeronauts:redstone_circuit",
      I: pair[1],
    });
  });

  global.reshaped(event, "create:minecart_coupling", ["N N", "CCC", "N N"], {
    C: "chain",
    N: "#achro:generic_metal_nugget",
  }, "create:crafting/curiosities/minecart_coupling");
});
