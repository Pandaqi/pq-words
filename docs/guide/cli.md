# Command-line tool

The repository includes a small tool for maintaining the word files. It is written in Rust (`pqwordshelper.exe`), and it is what I use to add words, create categories and clean up duplicates.

You only need it if you want to edit the lists. Using the library does not require it.

## Setup

- Put `pqwordshelper.exe` in the root of the `pq-words` folder, next to `words/`.
- Open a terminal and move to that folder.

Then run `pqwordshelper -c <command>`.

## Commands

| Command | What it does |
| --- | --- |
| `-c readfile` | Prints the contents of one file. |
| `-c addword` | Adds a word to a category. |
| `-c createfile` | Creates a new category file. |
| `-c removeduplicates` | Sorts a file and removes duplicates and stray whitespace. |
| `-c printvaluelist` | Prints every category as a list, for copying into code. |
| `-c printvaluestring` | The same as one comma-separated string. |

After the command it asks for what it needs, one question at a time: which type, which category, which file, and so on.

You can fix the first answers up front so it stops asking them:

```shell
pqwordshelper -c addword -type nouns -category animals
```

Now it only asks for the level and the word, which is much faster when adding twenty of them.

## Safety

It writes a backup into `_backup/` before changing anything, and it checks for corruption. Still, these are plain text files: keep them in version control and you can always go back.

## Rebuilding the JSON

After editing the text files, `lib-pqWords.json` is out of date. There is no CLI command for rebuilding it. Load everything in a browser page and run `words.getAllAsJSON()`, which prints the whole library to the console; copy that object into the JSON file. Right-click the top-level object, not one of its children, or you will save a fragment.
