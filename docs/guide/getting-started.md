# Getting started

## Install

```bash
bun add @pandaqi/pq-words
```

## Copy the words

The lists are data, not code, so they are not imported. Copy `words/` (or `lib-pqWords.json`) from the package into a folder you serve:

```
public/words/nouns/easy/animals.txt
public/words/nouns/easy/animals_pets.txt
...
```

The package root has a `words/` folder with 345 text files, and a single `lib-pqWords.json` with everything in it. Pick one; [File layout](/reference/file-layout) explains both.

With a bundler, you can copy them at build time with a plugin or a scripted `cp`. With a plain site, drop the folder in and you're done.

## Load and use

```js
import { PandaqiWords } from "@pandaqi/pq-words";

const words = new PandaqiWords();
await words.loadWithParams({ path: "/words", useAll: true });

const random = words.getRandom();
console.log(random.getWord());        // "teapot"
console.log(random.getMetadata());    // { type: "nouns", level: "easy", ... }
```

`loadWithParams` is asynchronous because it fetches files. With no parameters it loads the defaults: `nouns`, level `easy`, and the categories `animals`, `food`, `places` and `items`.

That default is deliberately small. It is a couple of hundred words that are safe to show anyone. Ask for more when you need more.

## Without a bundler

```html
<script src="https://unpkg.com/@pandaqi/pq-words/dist/pq-words.global.js"></script>
<script>
    PQ_WORDS.loadWithParams({ path: "/words", useAll: true }).then(() => {
        console.log(PQ_WORDS.getRandom().getWord());
    });
</script>
```

`PQ_WORDS` is a ready-made `PandaqiWords` instance, and the classes are attached to it as well (`PQ_WORDS.PandaqiWords`, `PQ_WORDS.WordData`). The same thing exists for bundler users as `import "@pandaqi/pq-words/auto"`.

Nothing is loaded automatically, because you have to decide which words you want and where they live.

## Using the JSON file

```js
await words.loadWithParams({ path: "/lib-pqWords.json", method: "json", useAll: true });
```

One request instead of many, so it is the better choice on a real site. It is also a bigger download, which is why the text files still exist.

## Hugo

The package does not ship a Hugo shortcode. Words are data, and where they come from is your decision, so there is nothing to wrap.
