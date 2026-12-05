ServerEvents.recipes((event) => {
  event.smelting("achromatic_aeronauts:bone_ash", "bone");
  global.baking(event, "bone", "achromatic_aeronauts:bone_ash", 1);
  global.compress(event, "achromatic_aeronauts:bone_ash", "achromatic_aeronauts:bone_ash_block");

  global.cutting(event, "bone", "axes", [
    { id: "bone_meal", count: 2 },
    { id: "bone_meal", chance: 0.5 },
  ]);
});

ServerEvents.tags("item", (event) => {
  event.remove("soul_fire_base_blocks", ["soul_sand", "soul_soil"]);
  event.add("soul_fire_base_blocks", "achromatic_aeronauts:bone_ash");
});

ServerEvents.tags("block", (event) => {
  event.add("soul_fire_base_blocks", ["bone_block", "achromatic_aeronauts:bone_ash_block"]);
});
