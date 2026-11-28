ServerEvents.recipes((event) => {
  [
    ["iron", "iron_ingot"],
    ["golden", "gold_ingot"],
    ["diamond", "achromatic_aeronauts:steel_ingot"],
  ].forEach((set) => {
    ["helmet", "chestplate", "leggings", "boots"].forEach((piece) => {
      global.reshaped(event, `${set[0]}_${piece}`, global.armorPatterns[piece], {
        H: `leather_${piece}`,
        M: set[1],
      });
    });
  });
});
