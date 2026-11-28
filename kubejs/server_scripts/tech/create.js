ServerEvents.recipes((event) => {
    [
        "create:crushing",
        "create:automated_shaped_crafting_crafting",
        "create:deploying",
        "create:cutting",
        "create:item_application",
        "create:splashing",
        "create:haunting",
        "create:potion_mixing",
        "create:milling",
        "create:mixing",
        "powergrid:magnetizing"
    ].forEach((type) => event.remove({ type: type }));

    event.remove({ id: "create:pressing/sugar_cane" });

    global.swapInput(event, "create:crafting/kinetics/white_sail", "create:andesite_alloy", "achromatic_aeronauts:wax");
    global.swapInput(event, "create:crafting/schematics/schematic_and_quill", "feather", "achromatic_aeronauts:scribing_tools");

    event.remove({ id: "simulated:auger_shaft_from_auger_cogwheel" });
    global.reshaped(event, "5x simulated:auger_shaft", ["LSL", "LPL", " R "], {
        L: "achromatic_aeronauts:lead_ingot",
        P: "create:propeller",
        R: "achromatic_aeronauts:redstone_circuit",
        S: "create:shaft",
    });
    event.remove({ id: "simulated:auger_cog_from_auger_shaft" });
    global.reshaped(event, "5x simulated:auger_cog", ["LSL", "LPL", " R "], {
        L: "achromatic_aeronauts:lead_ingot",
        P: "create:propeller",
        R: "achromatic_aeronauts:redstone_circuit",
        S: "create:cogwheel",
    });

    global.reshaped(event, "simulated:analog_transmission", ["PIP", "SCS", "PRP"], {
        I: "iron_ingot",
        P: "create:brass_casing",
        R: "achromatic_aeronauts:redstone_circuit",
        S: "create:shaft",
        C: "create:cogwheel",
    });

    global.reshaped(event, "create:sticker", ["NSN", "CPC", "CRC"], {
        N: "iron_nugget",
        P: "create:piston_extension_pole",
        R: "achromatic_aeronauts:redstone_circuit",
        S: "slime_block",
        C: "cobblestone",
    }, "create:crafting/kinetics/sticker");

    global.reshaped(event, "create:mechanical_piston", ["PPP", "IEI", "SRS"], {
        S: "create:shaft",
        I: "iron_ingot",
        R: "achromatic_aeronauts:redstone_circuit",
        E: "create:piston_extension_pole",
        P: "#planks",
    }, "create:crafting/kinetics/mechanical_piston");

    global.reshaped(event, "offroad:rockcutting_wheel", ["IMI", "MCM", "NSN"], {
        C: "create:industrial_iron_block",
        I: "achromatic_aeronauts:steel_ingot",
        M: "supplementaries:slidy_block",
        S: "create:shaft",
        N: "iron_nugget",
    });

    global.reshaped(event, "simulated:contraption_diagram", ["CCC", "NSN", "CCC"], {
        S: "achromatic_aeronauts:scribing_tools",
        N: "achromatic_aeronauts:iridium_nugget",
        C: "farmersdelight:canvas",
    });

    global.reshaped(event, "3x create:propeller", [" I ", "ISI", " I "], {
        S: "create:shaft",
        I: "create:iron_sheet",
    }, "create:crafting/kinetics/propeller");

    global.removeIds(event, ["aeronautics:wooden_propeller_from_andesite", "aeronautics:andesite_propeller_from_andesite"]);
    event.shaped("aeronautics:wooden_propeller", [" I ", "TST", " I "], {
        T: "#planks",
        S: "create:propeller",
        I: "farmersdelight:rope",
    });
    global.reshaped(event, "aeronautics:andesite_propeller", [" T ", "TST", " T "], {
        T: "achromatic_aeronauts:iridium_plate",
        S: "create:propeller",
    });

    global.reshaped(event, "aeronautics:adjustable_burner", ["BBB", "PFP", "IRI"], {
        F: "furnace",
        R: "achromatic_aeronauts:redstone_circuit",
        I: "iron_ingot",
        P: "create:iron_sheet",
        B: "iron_bars",
    });

    global.reshaped(event, "4x simulated:white_nameplate", ["PPP", "CSC", "PPP"], {
        C: "farmersdelight:canvas",
        S: "achromatic_aeronauts:scribing_tools",
        P: "create:iron_sheet",
    });

    global.reshaped(event, "create:depot", ["III", "PPP"], {
        P: "#planks",
        I: "achromatic_aeronauts:lead_ingot",
    }, "create:crafting/kinetics/depot");

    global.reshaped(event, "create:mechanical_drill", [" D ", "SSS", "IHI"], {
        S: "achromatic_aeronauts:steel_ingot",
        I: "create:brass_casing",
        H: "create:shaft",
        D: "diamond",
    }, "create:crafting/kinetics/mechanical_drill");

    global.reshaped(event, "simulated:rope_connector", ["IBI"], {
        B: "create:industrial_iron_block",
        I: "iron_ingot",
    });
    global.reshaped(event, "simulated:rope_winch", ["I I", "SRS", "B B"], {
        B: "create:industrial_iron_block",
        I: "iron_ingot",
        S: "create:shaft",
        R: "farmersdelight:rope",
    });

    global.reshaped(event, "create:crafting_blueprint", ["STS", "SCS", "SSS"], {
        T: "crafting_table",
        C: "farmersdelight:canvas",
        S: "stick",
    }, "create:crafting/appliances/crafting_blueprint");

    global.reshaped(event, "create:empty_schematic", ["SBS", "PPP", "SBS"], {
        P: "paper",
        B: "lapis_lazuli",
        S: "string",
    }, "create:crafting/schematics/empty_schematic");

    global.reshaped(event, "create:filter", ["SCS", "SCS", "SCS"], {
        C: "farmersdelight:canvas",
        S: "#achro:generic_metal_nugget",
    }, "create:crafting/kinetics/filter");

    global.reshaped(event, "simulated:physics_assembler", ["IRI", "PSP", "IGI"], {
        P: "#planks",
        I: "iron_ingot",
        S: "stick",
        R: "achromatic_aeronauts:rubber",
        G: ["create:super_glue", "simulated:honey_glue"],
    });

    event.remove({ id: "create:crafting/kinetics/super_glue" });
    global.cooking(event, [
        "slime_ball",
        "slime_ball",
        "achromatic_aeronauts:bone_ash",
        "achromatic_aeronauts:bone_ash",
        "achromatic_aeronauts:wax",
    ], "create:super_glue", 100, 0.3);
    global.cooking(event, [
        // "achromatic_aeronauts:grume",
        // "achromatic_aeronauts:grume",
        "honeycomb",
        "honeycomb",
        "achromatic_aeronauts:bone_ash",
        "achromatic_aeronauts:bone_ash",
        "achromatic_aeronauts:wax",
    ], "simulated:honey_glue", 100, 0.3);

    event.shaped("4x create:brass_casing", ["TTT", "TWT", "TTT"], {
        T: "blocksabound:reinforced_iron",
        W: "achromatic_aeronauts:wax",
    });

    event.remove({ id: "simulated:red_portable_engine" });
    event.shaped("simulated:red_portable_engine", ["IHI", "IBI", "PSP"], {
        P: "#planks",
        S: "achromatic_aeronauts:steel_ingot",
        I: "iron_ingot",
        B: "aeronautics:adjustable_burner",
        H: "create:iron_sheet",
    });

    global.reshaped(event, "simulated:docking_connector", ["ITI", "TRC", "ITI"], {
        R: "achromatic_aeronauts:redstone_circuit",
        C: "spelunkery:raw_magnetite",
        T: "achromatic_aeronauts:iridium_ingot",
        I: "create:brass_casing",
    });

    global.reshaped(event, "simulated:steering_wheel", ["SSS", "STS", "SPS"], {
        T: "create:large_cogwheel",
        S: "stick",
        P: "#planks",
    });

    global.reshaped(event, "simulated:torsion_spring", ["GSG", "GSG", "PSP"], {
        G: "simulated:spring",
        S: "create:shaft",
        P: "#planks",
    });

    global.reshaped(event, "simulated:navigation_table", ["IDI", "TRT", "PPP"], {
        I: "achromatic_aeronauts:iridium_plate",
        T: "achromatic_aeronauts:iridium_ingot",
        P: "create:brass_casing",
        R: "achromatic_aeronauts:radio_circuit",
        D: "create:depot",
    });

    global.reshaped(event, "simulated:gimbal_sensor", ["ICI", "IGI", "PPP"], {
        C: "compass",
        G: "simulated:gyroscopic_mechanism",
        I: "achromatic_aeronauts:iridium_ingot",
        P: "#planks",
    });

    global.reshaped(event, "create:mechanical_press", ["SIS", "NLN", " L "], {
        L: "achromatic_aeronauts:lead_block",
        N: "create:brass_casing",
        S: "create:shaft",
        I: "achromatic_aeronauts:steel_ingot",
    }, "create:crafting/kinetics/mechanical_press");

    const bearing = (output, pattern, keys, removed) => {
        keys.T = "supplementaries:turn_table";
        global.reshaped(event, output, pattern, keys, removed);
    };
    bearing("create:mechanical_bearing", ["III", "PTP", "PSP"], {
        P: "create:brass_casing",
        S: "create:shaft",
        I: "create:iron_sheet",
    }, "create:crafting/kinetics/mechanical_bearing");
    bearing("create:windmill_bearing", ["III", "PTP", "PSP"], {
        P: "#planks",
        S: "create:shaft",
        I: "create:iron_sheet",
    }, "create:crafting/kinetics/windmill_bearing");
    bearing("simulated:swivel_bearing", ["PSP", "ITI", "PSP"], {
        P: "create:brass_casing",
        S: "create:shaft",
        I: "iron_ingot",
    });
    bearing("offroad:borehead_bearing", ["PSP", "ITI", "PSP"], {
        P: "create:brass_casing",
        S: "achromatic_aeronauts:steel_ingot",
        I: "create:shaft",
    });
    bearing("aeronautics:propeller_bearing", ["III", "PTP", "BSB"], {
        P: "#planks",
        B: "achromatic_aeronauts:steel_ingot",
        S: "create:shaft",
        I: "achromatic_aeronauts:iridium_plate",
    });
    bearing("aeronautics:gyroscopic_propeller_bearing", ["III", "BTB", "HSH"], {
        B: "create:brass_casing",
        H: "achromatic_aeronauts:steel_ingot",
        S: "simulated:gyroscopic_mechanism",
        I: "achromatic_aeronauts:iridium_plate",
    });

    global.reshaped(event, "create:hand_crank", ["HL", "S "], {
        H: "simulated:iron_handle",
        S: "create:shaft",
        L: "leather",
    }, "create:crafting/kinetics/hand_crank");

    global.reshaped(event, "simulated:iron_handle", ["NIN", "N N"], {
        N: "iron_nugget",
        I: "iron_ingot",
    });
    global.reshaped(event, "2x simulated:copper_handle", ["NIN", "N N"], {
        N: "create:copper_nugget",
        I: "copper_ingot",
    });

    global.dyes.forEach((dye) => {
        global.reshaped(event, `6x aeronautics:${dye}_envelope`, ["SWS", "WAW", "SWS"], {
            W: `${dye}_wool`,
            A: "achromatic_aeronauts:wax",
            S: "stick",
        });
    });322

    // ["book", "create:clipboard"].forEach((target) => {
    //     event.custom({
    //         type: "achromatic_aeronauts:material_list",
    //         category: "misc",
    //         group: "material_list",
    //         ingredients: [{ item: "create:schematic" }, { item: target }],
    //         result: { id: target, count: 1 },
    //     }).id(`achro:material_list_${target.split(":").pop()}`);
    // });
});

// ServerEvents.tags("item", (event) => {
//     event.removeAll("simulated:merging_glue");
//     event.add("simulated:merging_glue", "achromatic_aeronauts:grume");
// });

LootJS.lootTables((event) => {
    [
        ["andesite_encased_cogwheel", "create:cogwheel", "create:andesite_casing"],
        ["andesite_encased_large_cogwheel", "create:large_cogwheel", "create:andesite_casing"],
        ["andesite_encased_shaft", "create:shaft", "create:andesite_casing"],
        ["brass_encased_cogwheel", "create:cogwheel", "create:brass_casing"],
        ["brass_encased_large_cogwheel", "create:large_cogwheel", "create:brass_casing"],
        ["brass_encased_shaft", "create:shaft", "create:brass_casing"],
        ["encased_fluid_pipe", "create:fluid_pipe", "create:copper_casing"],
    ].forEach((block) => {
        const table = event.getLootTable(`create:blocks/${block[0]}`).clear();
        [block[1], block[2]].forEach((drop) => {
            table.createPool((pool) => {
                pool.addEntry(LootEntry.of(drop));
                pool.when((conditions) => conditions.survivesExplosion());
            });
        });
    });
});