ServerEvents.tags("block", (event) => {
  const dyed = (format) => global.dyes.map((dye) => format.replace("%", dye));
  const withWall = (ids) => ids.reduce((all, id) => all.concat([id, id.replace(/torch$/, "wall_torch")]), []);

  event.add("offgrid:can_offset", [
    "spicedcider:sulfur_torch",
    "thick_air:signal_torch"
  ]);

  event.add("offgrid:can_overlay", withWall([
    "spicedcider:sulfur_torch",
    "spicedcider:sulfur_sconce",
    "thick_air:signal_torch" // extinguished is driven by the LIT state
  ])
    .concat([
      
    ]));

  event.add("offgrid:facing_attaching", [
    
  ]);
});
