import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Two-Act Mademoiselle — Coco Mademoiselle-inspired perfume, layered and ready today.
Twist: citrus fades first, so keep it apart and re-sparkle the rose heart all day.
Need: 10 ml roller + spray, fractionated coconut oil, perfumer's alcohol/vodka, skin-safe oils (lychee/white musk = fragrance oils).
1. Roller, heart+base: May rose 6 drops, jasmine 4, lychee 3; patchouli 3, vetiver 1, vanilla 3, white musk 4. Fill to neck with coconut oil; roll 30 sec.
2. Spray, top: Sicilian orange 8, bergamot FCF 6, lychee 2 — the bridge to the heart. Add 9 ml alcohol; shake.
3. Rest 1 hour. Roll wrists/neck, wait 2 min, mist citrus over. Re-mist at lunch; roller alone = evening drydown. Too earthy? Mist twice, roll once.
Patch-test; spray away from flame/eyes; stop if irritated. Label/date both.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
