ServerEvents.recipes((event) => {
  global.swapInput(event, "exposure:lightroom", "iron_trapdoor", "quartz");
  global.swapInput(event, "vista:hollow_cassette", "echo_shard", "achromatic_aeronauts:video_circuit");

  global.reshaped(event, "vista:viewfinder", ["PPP", "LHL", "BTB"], {
    P: "#achro:generic_metal_ingot",
    B: "#planks",
    T: "supplementaries:turn_table",
    L: "fieldguide:lens",
    H: "simulated:iron_handle",
  });

  global.reshaped(event, "exposure:interplanar_projector", ["GRG", "RPR", "GRG"], {
    R: "minecraft:ender_eye",
    G: "tinted_glass",
    P: "paper",
  });

  global.reshaped(event, "exposure:camera", ["LBO", "KGK", "BCB"], {
    L: "lever",
    K: "leather",
    G: "tinted_glass",
    B: "gold_ingot",
    C: "achromatic_aeronauts:video_circuit",
    O: "stone_button",
  });

  global.reshaped(event, "exposure:black_and_white_film", [" II", "SRR", " AG"], {
    S: "create:iron_sheet",
    R: "achromatic_aeronauts:rubber",
    A: "supplementaries:ash",
    G: "gunpowder",
    I: ["blocksabound:tar", "ink_sac", "black_dye"],
  });
  global.reshaped(event, "exposure:color_film", [" II", "SRR", " AG"], {
    S: "create:golden_sheet",
    R: "achromatic_aeronauts:rubber",
    A: "achromatic_aeronauts:bone_ash",
    G: "gunpowder",
    I: "glowstone_dust",
  });

//   ["black_and_white", "color"].forEach((film) => {
//     global.reshaped(event, `exposure:high_sensitivity_${film}_film`, [" M ", "QFQ", " B "], {
//       F: `exposure:${film}_film`,
//       Q: "quartz",
//       B: "prismarine_crystals",
//       M: "achromatic_aeronauts:mercury",
//     });
//   });

  global.reshaped(event, "exposure:photograph_frame", ["SSS", "SPS", "SSS"], {
    S: "stick",
    P: "nirvana:hemp_cloth",
  });
});
