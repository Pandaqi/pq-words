# API

```js
import { PandaqiWords, WordData, WordDataList, WordMetadata } from "@pandaqi/pq-words";
import "@pandaqi/pq-words/auto";   // puts a ready instance on globalThis.PQ_WORDS
```

## PandaqiWords

### Loading

| Method | |
| --- | --- |
| `loadWithParams(params?)` | Loads the files that match `params`. See [Loading words](/guide/loading). |
| `loadAll()` | Loads everything, as JSON. |
| `getWordCount(allWords = true)` | Loads everything, then counts it. |

### Getting words

| Method | |
| --- | --- |
| `getRandom(remove = false)` | One random `WordData`. |
| `getRandomMultiple(num = 1, remove = false)` | An array of random words. |
| `getAll()` | The whole loaded list. |

### Searching

| Method | |
| --- | --- |
| `findWord(word, fuzziness = 1, maxMatches = 25)` | `{ success, matches }`. Exact match first, then near matches. |
| `ltDistance(a, b, fuzziness)` | The distance between two words. |
| `getAllSubcategories(cat)` | The subcategory names of one category. |
| `getAllAsJSON()` | Prints the loaded library to the console as one object. |

### Printing

| Method | |
| --- | --- |
| `printAllCategories(excludeSubcat = false, joiner = ", ")` | Every category as one string. |

### Properties

| Property | |
| --- | --- |
| `list` | The loaded `WordData[]`. |
| `allTypes`, `allLevels`, `allCategories` | Everything that exists in the data. |
| `defaultType`, `defaultLevel`, `defaultCategories` | What a load without parameters uses. |
| `jsonCache`, `txtCache` | Files already fetched, so nothing downloads twice. |

If you need a different set of defaults on every page, set `words.defaultCategories = [...]` before loading.

## WordData

`getWord()`, `setWord()`, `is(word)`, `getMetadata()`, `setMetadata()`. See [Word data](/guide/word-data).

## WordMetadata

`getCategory()`, `getSubCategory()`, `getFullCategory(nice?)`, `prettyPrint()`, plus the `type`, `level`, `cat` and `subcat` fields.

## WordDataList

The internal container for one loaded file: a list of words with their metadata. You won't construct one yourself, but `loadTxtFile` and `parseTxtFile` return or fill them if you are extending the library.

## Entries

| Import | What you get |
| --- | --- |
| `@pandaqi/pq-words` | The classes. No side effects. |
| `@pandaqi/pq-words/auto` | The classes plus `globalThis.PQ_WORDS` (an instance). |
| `@pandaqi/pq-words/global` | The singleton with the classes attached, for a plain `<script>`. |

The word data itself is not an import: copy `words/` or `lib-pqWords.json` from the package.
