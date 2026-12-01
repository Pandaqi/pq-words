# Loading words

`loadWithParams(params)` fetches the files that match what you ask for and puts them in one list. Every parameter is optional.

## The short version

```js
await words.loadWithParams();                    // nouns, easy, four default categories
await words.loadWithParams({ useAll: true });     // everything
await words.loadWithParams({ types: ["verbs"], levels: ["hard"] });
```

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| `path` | `/words` | Folder (or JSON file) to fetch from. |
| `method` | `"json"` | `"json"` loads one file, `"txt"` loads individual text files. |
| `useAll` | `false` | Load every type, level and category. |
| `types` | `["nouns"]` | `nouns`, `geography`, `names`, `adjectives`, `verbs`, `adverbs`, `pronouns`, `prepositions`. |
| `levels` | `["easy"]` | `core`, `easy`, `medium`, `hard`, `hardcore`. |
| `categories` | `["animals", "food", "places", "items"]` | Which categories inside those levels. |
| `useAllCategories` | `false` | Use every category instead of the default four. |
| `useAllSubcat` | `false` | Include subcategories of each category you asked for. |
| `useAllLevelsBelow` | `false` | Also load every level easier than the first one in `levels`. Needs `levels` to be set. |
| `typeExceptions` | | Types to skip. |
| `categoryExceptions` | | Categories (or subcategories) to skip. |
| `minWordLength` | | Drop shorter words. |
| `maxWordLength` | | Drop longer words. |

The exceptions are applied after the includes, so this loads all nouns except the animal ones:

```js
await words.loadWithParams({ types: ["nouns"], useAllCategories: true, categoryExceptions: ["animals"] });
```

## Loading everything

```js
await words.loadWithParams({ path: "/words", useAll: true });
```

`useAll` overrides `types`, `levels` and `categories`, and turns on `useAllSubcat`. With `method: "txt"` that is 345 requests, which is why the default method is `"json"`: one file, everything in it.

## Loading twice

Calls stack. Loading nouns and then verbs leaves you with both, not with just verbs. The loaded data is cached per file, so asking for the same thing twice does not download it twice.

If you want a fresh start, create a new `PandaqiWords` instance. There is no `clear()`.

## Knowing when it is done

`loadWithParams` returns a promise. Wait for it before querying, or the list is empty.

```js
const words = new PandaqiWords();
await words.loadWithParams({ useAll: true });
console.log(words.getAll().length);
```

Files that do not exist are skipped without an error, because the parameter combinations cannot always be predicted. If you end up with zero words, log the path you gave and check that the file is actually reachable: a wrong `path` looks exactly like an empty category.

## How many words will I get?

```js
const count = await words.getWordCount();   // loads everything as JSON first, then counts
const loaded = words.getAll().length;       // what is in memory right now
```

`getWordCount()` loads all the words before counting, so it is not a cheap check. `getAll().length` is free and only reflects what you already loaded.
