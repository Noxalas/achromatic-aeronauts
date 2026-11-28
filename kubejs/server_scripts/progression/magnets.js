ServerEvents.recipes((event) => {
  const magnetite = "spelunkery:raw_magnetite";

  global.compress(event, magnetite, "spelunkery:raw_magnetite_block");

  event.remove({ id: "lodestone" });
  global.swapInput(event, "nomansland:lodestone", "compass", magnetite);
  global.swapInput(event, "create:crafting/logistics/redstone_contact", "create:iron_sheet", magnetite);

  global.reshaped(event, "compass", [" S ", "IRI", " I "], {
    I: "iron_ingot",
    R: "redstone",
    S: magnetite,
  });

  global.reshaped(event, "simulated:redstone_magnet", ["IMI", "CKC", "IMI"], {
    I: "create:iron_sheet",
    C: "create:copper_sheet",
    M: magnetite,
    K: "achromatic_aeronauts:redstone_circuit",
  });
});

LootJS.modifiers((event) => {
  ["iron_ore", "deepslate_iron_ore"].forEach((ore) => {
    event.addBlockModifier(ore).randomChance(0.05).replaceLoot("raw_iron", LootEntry.of("spelunkery:magnetite_chunk", [1]));
  });
});
