ServerEvents.recipes((event) => {
    global.swapInput(event, ["supplementaries:cage", "bucket", "supplementaries:wind_vane"], "iron_ingot", "#achro:generic_metal_ingot");

    global.removeIds(event, [
        "caverns_and_chasms:copper_ingot_from_nuggets",
        "caverns_and_chasms:copper_nugget",
        // "create:crafting/materials/copper_ingot",
        // "create:crafting/materials/copper_nugget",
        "modestmining:copper_nugget_from_ingot",
        "modestmining:copper_ingot_from_nugget"
    ]);
});

ServerEvents.tags("item", (event) => {
    event.add("achro:tin", ["achromatic_aeronauts:raw_tin", "achromatic_aeronauts:tin_ingot"]);
    event.add("achro:copper", ["raw_copper", "copper_ingot"]);
    
    event.add("achro:generic_metal_ingot", ["iron_ingot", "achromatic_aeronauts:lead_ingot", "achromatic_aeronauts:tin_ingot"])
    event.add("achro:generic_metal_nugget", ["iron_nugget", "achromatic_aeronauts:lead_nugget", "achromatic_aeronauts:tin_nugget"])
});