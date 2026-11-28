ServerEvents.recipes((event) => {
  const bronze = "achromatic_aeronauts:bronze_ingot";

  global.compress(event, "achromatic_aeronauts:bronze_nugget", bronze);
  // global.compress(event, bronze, "achromatic_aeronauts:bronze_block");

  global.reshaped(event, "create:copper_diving_helmet", ["BBB", "CHC", "GGG"], {
    C: "copper_ingot",
    B: bronze,
    G: "#c:glass_blocks",
    H: "heart_of_the_sea",
  }, "create:crafting/appliances/copper_diving_helmet");

  global.reshaped(event, "create:copper_backtank", ["LCL", "BRB", " B "], {
    C: "create:cogwheel",
    B: bronze,
    // R: "achromatic_aeronauts:bronze_block",
    R: "minecraft:copper_block",
    L: "create:andesite_alloy",
  }, "create:crafting/appliances/copper_backtank");

  global.reshaped(event, "create:copper_diving_boots", ["B B", "L L"], {
    B: bronze,
    L: "achromatic_aeronauts:lead_ingot",
  }, "create:crafting/appliances/copper_diving_boots");

  global.reshaped(event, "goated:barbaric_helmet", ["H H", "BBB", "TLT"], {
    T: "achromatic_aeronauts:tin_ingot",
    B: bronze,
    H: "goat_horn",
    L: "leather_helmet",
  });

  ["sword", "shovel", "pickaxe", "axe"].forEach((tool) => { //TODO: Add knife
    event.shaped(`achromatic_aeronauts:bronze_${tool}`, global.toolPatterns[tool], {
      C: bronze,
      S: "stick",
    });
  });

  global.reshaped(event, "spyglass", ["L", "H", "S"], {
    S: "stick",
    H: "leather",
    L: "fieldguide:lens",
  });
  global.reshaped(event, "fieldguide:lens", [" S ", "SGS", " S "], {
    S: bronze,
    G: "tinted_glass",
  });

  global.reshaped(event, "shield", ["SLS", "LLL", "SLS"], {
    S: bronze,
    L: "#planks",
  });
});

ServerEvents.tags("block", (event) => {
  const copper = ["copper_ore", "deepslate_copper_ore", "raw_copper_block"];
  event.remove("needs_stone_tool", copper);
  event.remove("incorrect_for_wooden_tool", copper);
});

// ServerEvents.tags("item", (event) => {
//   ["c:tools", "c:tools/knife", "farmersdelight:straw_harvesters", "farmersdelight:tools/knives"].forEach((tag) => {
//     event.add(tag, "achromatic_aeronauts:bronze_knife");
//   });
// });
