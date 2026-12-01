# Querying words

Once something is loaded, there are four things you can do: take a random word, take several, look at the whole list, or search for one.

## Random words

```js
const word = words.getRandom();            // one WordData
const five = words.getRandomMultiple(5);   // an array of five

words.getRandom(true);                     // and remove it from the list
```

The `remove` argument (default `false`) deletes the word from the loaded list, so the same word cannot come up twice. That is what you want for a game where every card is used once. Keep in mind that it mutates the list: call it twelve times and those twelve words are gone for every later query.

If you ask for more words than you have, you get however many are left.

## The whole list

```js
const everything = words.getAll();   // WordData[]
```

The order is the order the files were loaded in, and inside a file the order of the text file. There is no sorting or shuffling in the library, so sort it yourself if you need that.

## Finding a word

```js
const result = words.findWord("teapott");
// { success: false, matches: [ ... ] }
```

`findWord(word, fuzziness = 1, maxMatches = 25)` looks for an exact match first. If there is none, it returns near-matches within that many characters of difference (Levenshtein distance).

```js
words.findWord("teapot");      // success: true, matches: ["teapot"]
words.findWord("teapott", 2);  // success: false, matches: ["teapot", "teapots", ...]
```

The first call on a large list builds a search index, which takes a moment. After that, lookups are quick. It is simple Levenshtein, not a proper fuzzy search: on ten words it is overkill, on a million it would be too slow. For a word game it is exactly enough.

## Subcategories

```js
words.getAllSubcategories("animals");   // ["pets", "farm", ...]
```

The strings are the subcategory names for that category, both from the data and from what is loaded.

## Categories as text

```js
words.printAllCategories();          // "animals, food, places, ..."
words.printAllCategories(true);      // without subcategories
words.printAllCategories(false, "|");
```

Handy for copying a category list into a config or a select element.

## Choosing words yourself

`constructListFromQueries(queries, params)` builds the list from an explicit set of `{ type, level, cat, subcat }` objects instead of a filter:

```js
words.constructListFromQueries([
    { type: "nouns", level: "easy", cat: "animals" },
    { type: "verbs", level: "medium" }
], { path: "/words" });
```

That is what `loadWithParams` does internally, one query per category. You will rarely need it.
