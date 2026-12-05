ServerEvents.recipes((event) => {
  const lead = "achromatic_aeronauts:lead_ingot";

  global.compress(event, "achromatic_aeronauts:lead_nugget", lead);
  global.compress(event, lead, "achromatic_aeronauts:lead_block");
  global.compress(event, "achromatic_aeronauts:raw_lead", "achromatic_aeronauts:raw_lead_block");

  event.remove({id: "create:wrench"})
  global.reshaped(event, "create:wrench", ["LL", "R ", "S "], {
    L: lead,
    R: "achromatic_aeronauts:rubber",
    S: "stick",
  });

  global.reshaped(event, "caverns_and_chasms:packing_container", ["LSL", "LHL", "LLL"], {
    L: lead,
    S: "string",
    H: "leather",
  });

  global.reshaped(event, "hopper", ["L L", " L "], {
    L: lead,
  });

  global.reshaped(event, "create:basin", ["L L", "L L", "LLL"], {
    L: lead,
  }, "create:crafting/kinetics/basin");

  global.reshaped(event, "2x create:chute", ["L L", "L L"], {
    L: lead,
  }, "create:crafting/kinetics/chute");

  global.reshaped(event, "3x create:item_vault", ["LLL", "P P", "LLL"], {
    L: lead,
    P: "create:iron_sheet",
  }, "create:crafting/kinetics/item_vault");

  global.reshaped(event, "create:item_hatch", ["LTL"], {
    L: lead,
    T: "blocksabound:hatch",
  }, "create:crafting/logistics/item_hatch");

  global.removeIds(event, [
    "create:crafting/materials/andesite_alloy",
    "create:crafting/materials/andesite_alloy_from_zinc",
  ]);

  global.reshaped(event, "3x supplementaries:cannonball", [" I ", "IGI", " I "], {
    G: "gunpowder",
    I: lead,
  });

  event.remove({ id: "supplementaries:cannon_2" });
  global.swapInput(event, "supplementaries:cannon", "iron_ingot", lead);
});

ServerEvents.tags("block", (event) => {
  event.remove("needs_iron_tool", ["achromatic_aeronauts:lead_ore", "achromatic_aeronauts:deepslate_lead_ore"]);
});
