# Word data

Every query returns `WordData` objects, not strings. That way the word keeps the information it was loaded with.

```js
const data = words.getRandom();

data.getWord();       // "teapot"
data.getMetadata();   // a WordMetadata object
```

## WordData

| Method | |
| --- | --- |
| `getWord()` | The word itself. |
| `setWord(word)` | Change it. |
| `getMetadata()` | Its `WordMetadata`. |
| `setMetadata(md)` | Replace the metadata. |
| `is(word)` | Case-sensitive comparison with another string. |

If you only need the string, `data.getWord()` or `data.word` both work.

## WordMetadata

| Method | |
| --- | --- |
| `getCategory()` | The main category, e.g. `"animals"`. |
| `getSubCategory()` | The subcategory, or `"general"`. |
| `getFullCategory(nice?)` | Category and subcategory together, e.g. `"animals/pets"`. With `nice` it becomes readable text. |
| `prettyPrint()` | A short human-readable line with type, level and category. |

The fields are also public: `metadata.type`, `metadata.level`, `metadata.cat`, `metadata.subcat`.

## What the values mean

- **type**: `nouns`, `geography`, `names`, `adjectives`, `verbs`, `adverbs`, `pronouns` or `prepositions`.
- **level**: `core`, `easy`, `medium`, `hard` or `hardcore`. I lean towards the easy side: a word lands in `hard` as soon as I think there is a real chance people won't know it.
- **cat**: the category, like `animals`, `food` or `occupations`.
- **subcat**: a subdivision inside the category, or `general` when there isn't one.

## Filtering by hand

Because the metadata travels with the word, you can filter your own list:

```js
const all = words.getAll();
const food = all.filter((w) => w.getMetadata().getCategory() === "food");
```

That is often simpler than loading several times with different parameters.
