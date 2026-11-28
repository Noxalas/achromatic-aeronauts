ServerEvents.recipes((event) => {
  const raw_tin = "achromatic_aeronauts:raw_tin";
  const tin = "achromatic_aeronauts:tin_ingot";

  const bronze = "achromatic_aeronauts:bronze_ingot";

  [
    [
        "bronze_from_ingots", 
        ["#c:ingots/copper", "#c:ingots/copper", "#c:ingots/copper", tin], 
        bronze, 
        4, 
        { cooktime: 220 }
    ],
    [
        "bronze_from_raw_ore",
        ["minecraft:raw_copper", "minecraft:raw_copper", "minecraft:raw_copper", raw_tin],
        bronze,
        4,
        { cooktime: 220 }
    ]
  ].forEach((recipe) => {
    global.forging(event, recipe[1], recipe[2], recipe[3], recipe[4]).id(`achro:forging/${recipe[0]}`);
  });
});
