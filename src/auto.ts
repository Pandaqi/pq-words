// Side-effect entry: a ready-to-use instance on `globalThis.PQ_WORDS`, like the original standalone
// script. Import `{ PandaqiWords }` instead if you want to create your own instances.
import { PandaqiWords } from "./index";

(globalThis as any).PQ_WORDS = new PandaqiWords();
