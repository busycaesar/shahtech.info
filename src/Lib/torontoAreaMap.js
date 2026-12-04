import { TORONTO_LAND_ROWS } from "@/Data/torontoLandDots";
import { projectOntoAirspace } from "@/Lib/torontoAirspace";

// The land around Toronto as dots positioned on the planes map. Runs on the server, so the land data
// never ships to the browser.
export const getTorontoLandDots = () =>
  TORONTO_LAND_ROWS.flatMap(([latitude, longitudes]) =>
    longitudes.map((longitude) => projectOntoAirspace({ latitude, longitude })),
  );
