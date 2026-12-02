import type { byCODEviewer as initialize } from "./index.mjs";

declare global {
  var byCODEviewer: typeof initialize;
}
