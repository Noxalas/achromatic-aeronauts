ServerEvents.recipes((event) => {
    event.remove([
        "modestmining:flint_mattock",
        "modestmining:flint_hoe",
        "modestmining:flint_hammer",
        "modestmining:flint_blade",
        "manual_labour:flint_hammer",
    ])

    event.shaped("achromatic_aeronauts:bone_pick", global.toolPatterns.pickaxe, {
        C: "bone",
        S: "stick"
    });

    event.shaped("achromatic_aeronauts:flint_axe", global.toolPatterns.axe, {
        C: "flint",
        S: "stick"
    });

    event.shapeless("achromatic_aeronauts:flint_shovel", [[""]], {
        C: "flint",
        S: "stick"
    });

    global.reshaped(event, "campfire", [" S ", "SBS", "CCC"], {
        C: "#logs_that_burn",
        S: "stick",
        B: "farmersdelight:straw_bale",
    });
    global.reshaped(event, "soul_campfire", [" S ", "SBS", "CCC"], {
        C: "#logs_that_burn",
        S: "achromatic_aeronauts:bone_ash",
        B: "farmersdelight:straw_bale",
    });

    global.reshaped(event, "furnace", ["CCC", "CFC", "CCC"], {
        C: "#stone_tool_materials",
        F: "#coals",
    });

    global.reshaped(event, "shieldexp:wooden_shield", ["SLS", "LLL", "SLS"], {
        S: "farmersdelight:rope",
        L: "#planks",
    });
});

ServerEvents.tag()