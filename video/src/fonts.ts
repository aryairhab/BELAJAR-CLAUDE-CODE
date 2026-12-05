import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// One variable font file covers every weight we use (100-900).
export const fontsReady = loadFont({
  family: "Montserrat",
  url: staticFile("fonts/montserrat-latin.woff2"),
  weight: "100 900",
});
