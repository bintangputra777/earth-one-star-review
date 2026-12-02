// One-Star Reviews of Planet Earth
// slug: u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b
// Gate: one line, 1-159 characters; judged as a 1-star review: specific complaint, tight turn.
// Revised: swapped the flat "One star." opener for star glyphs so it reads instantly as a
// review, replaced the moon gag with the axial-tilt complaint (a flaw specific to this
// planet), and ended on the subscription-style turn "Would not renew."
const LINE = "★☆☆☆☆ Gravity is non-negotiable, 71% of the venue is underwater, and management keeps tilting the whole place. Lovely views. Would not renew.";
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
