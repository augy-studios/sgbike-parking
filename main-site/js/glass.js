// What is liquid glass here: the header, the dialogs, the toast and what
// floats over the map. The search, filter and result cards stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [
    "header",
    ".modal",
    "#toast",
    ".map-attribution-note",
    "#main-map .leaflet-bar",
    "#main-map .leaflet-popup-content-wrapper",
  ],
});
