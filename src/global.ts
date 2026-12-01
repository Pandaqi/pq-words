// Side-effect entry for a plain <script> tag: the singleton on `globalThis.PQ_WORDS`, plus the
// classes it is built from.
import * as PQ from "./index";
import "./auto";

const root = globalThis as any;
root.PQ_WORDS = Object.assign(root.PQ_WORDS, PQ);

export {};
