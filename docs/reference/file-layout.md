# File layout

There are two ways the same data is stored: many small text files, or one JSON file.

## Text files

```
words/
├── nouns/
│   ├── core/
│   │   └── animals.txt
│   ├── easy/
│   │   ├── animals.txt
│   │   ├── animals_pets.txt        <- subcategory "pets"
│   │   └── food.txt
│   └── medium/
│       └── ...
├── verbs/
│   └── easy/
│       └── movement.txt
└── ...
```

The path is always `words/<type>/<level>/<category>.txt`, or `<category>_<subcategory>.txt` when a file holds a subcategory.

A file is one word per line, with no header:

```
bag
boot
glasses
hat
```

Blank lines and duplicates are not expected; the command-line tool removes them.

That is 345 files for the current data. Each one is small, easy to open in any editor, and easy to diff. The downside is 345 requests if you load them all, which is why the JSON file exists.

## The JSON file

`lib-pqWords.json` holds everything, nested as type → level → category → subcategory → words:

```json
{
    "nouns": {
        "easy": {
            "animals": {
                "general": ["bag", "boot", "glasses"],
                "pets": ["cat", "dog", "hamster"]
            }
        }
    }
}
```

`"general"` is the subcategory for words that don't have one. Words from `animals.txt` end up under `general`, words from `animals_pets.txt` under `pets`.

Loading with `method: "json"` fetches this one file and picks the matching branches. Loading with `method: "txt"` builds the file paths from the same structure and fetches each one separately.

## Which to use

- **A real site**: JSON. One request, cached by the browser.
- **A page that needs a handful of words**: text files. You fetch only the categories you use.
- **Editing the lists**: text files, always. The JSON is generated from them.

## Making your own lists

Point `path` at your own folder or file and keep the same structure. Nothing in the library assumes the words come from Pandaqi.

If you add a category that isn't in the built-in list (`animals`, `food`, `places`, `items`, ...), pass it explicitly with `categories: ["mycategory"]`; `useAllCategories` reads the list of known categories, not the folder on your server.
