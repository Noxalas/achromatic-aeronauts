ServerEvents.recipes((event) => {
    ["helmet", "chestplate", "leggings", "boots"].forEach((piece) => {
    event.shaped(`chainmail_${piece}`, global.plainArmorPatterns[piece], {
      C: "chain",
    });
  });

    const tin = "achromatic_aeronauts:tin_ingot";

    global.compress(event, "achromatic_aeronauts:tin_nugget", tin);
    global.compress(event, tin, "achromatic_aeronauts:tin_block");
    global.compress(event, "achromatic_aeronauts:raw_tin", "achromatic_aeronauts:raw_tin_block");

    global.swapInput(event, "supplementaries:bubble_blower", "iron_ingot", tin);
    global.swapInput(event, "supplementaries:bubble_blower", "iron_nugget", "achromatic_aeronauts:tin_nugget");
    global.swapInput(event, "supplementaries:lunch_basket", "bamboo", tin);
    global.swapInput(event, "supplementaries:lunch_basket", "#wool_carpets", "manual_labour:ladle");
});

LootJS.modifiers((event) => {
    [
        [["nomansland:deer", "llama", "trader_llama", "sheep", "goat", "mooshroom", "pig", "wolf", "panda"], 0.8],
        [["cow", "camel", "polar_bear", "horse", "mule", "donkey", "hoglin", "cat"], 1],
        [["for", "rabbit", "chicken", "goose"], 0.2]
    ].forEach((group) => {
        const modifier = event.addEntityModifier(group[0]);
        if (group[1] < 1) modifier.randomChance(group[1]);
        modifier.matchMainHand("#farmersdelight:tools/knives").addLoot("bone");
    });
});