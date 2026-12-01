# PQ Words

A library of English word lists for word games, prototypes and anything else that needs a lot of words. About 11,000 of them, split by word type, difficulty and category, with a small API to load and query them.

I made it because every word list I found online was either unusable, full of words nobody knows, or not split in any useful way. The lists power [That's Amorphe](https://pandaqi.com/thats-amorphe) and my [Dictionary Tool](https://pandaqi.com/tools/dictionary/), where they decide whether a word counts.

The words ship with the package as `.txt` files and as one `lib-pqWords.json`. Nothing is fetched at build time: you copy the folder to your own server, then load whatever subset you need.

## Start here

- [Getting started](/guide/getting-started) — load a list and pick a random word.
- [Loading words](/guide/loading) — choose types, levels and categories.
- [Querying words](/guide/querying) — random words, searching, filtering.
- [Word data](/guide/word-data) — what comes back with each word.
- [API](/reference/api) — every method.
- [File layout](/reference/file-layout) — how the words are organised on disk.

## What is in it

Eight word types: nouns, geography, names, adjectives, verbs, adverbs, pronouns and prepositions. Each is split into four levels: `core`, `easy`, `medium` and `hard`. Within a level the words are grouped by category (`animals`, `food`, `places`, ...), sometimes with a subcategory.

The lists lean towards the easy side on purpose. One of my games is played by children and by people who don't speak much English, and nothing kills a party game faster than five words nobody has ever seen.
