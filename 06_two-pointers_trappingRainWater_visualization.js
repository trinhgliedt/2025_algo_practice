// Visual representation of Trapping Rain Water for [3,0,2,0,4]

console.log("Array: [3,0,2,0,4]");
console.log("Index:  0 1 2 3 4");
console.log("");

console.log("BEFORE rain (just the walls):");
console.log("4 |         ■");
console.log("3 | ■       ■");
console.log("2 | ■ _ ■ _ ■");
console.log("1 | ■ _ ■ _ ■");
console.log("0 | ■ _ ■ _ ■");
console.log("  +---------");
console.log("    0 1 2 3 4");
console.log("");

console.log("AFTER rain (■ = wall, ~ = trapped water):");
console.log("4 |         ■");
console.log("3 | ■ ~ ~ ~ ■");
console.log("2 | ■ ~ ■ ~ ■");
console.log("1 | ■ ~ ■ ~ ■");
console.log("0 | ■ ~ ■ ~ ■");
console.log("  +---------");
console.log("    0 1 2 3 4");
console.log("");

console.log("Water trapped at each position:");
console.log("Position 0: height=3, trapped water = 0 (it's a wall)");
console.log("Position 1: height=0, water level=3, trapped = 3-0 = 3 units");
console.log("Position 2: height=2, water level=3, trapped = 3-2 = 1 unit");
console.log("Position 3: height=0, water level=3, trapped = 3-0 = 3 units");
console.log("Position 4: height=4, trapped water = 0 (it's a wall)");
console.log("");
console.log("Total trapped water = 3 + 1 + 3 = 7 units");
console.log("");

console.log("Key insight:");
console.log("- Water level at any position = min(max_left_wall, max_right_wall)");
console.log("- At position 1: max_left=3, max_right=4, so water_level=min(3,4)=3");
console.log("- At position 2: max_left=3, max_right=4, so water_level=min(3,4)=3");
console.log("- At position 3: max_left=3, max_right=4, so water_level=min(3,4)=3");
console.log("");
console.log("Think of it like this: water sits ON TOP of each bar!");
console.log("Each position can hold water up to the level of the shorter boundary wall.");