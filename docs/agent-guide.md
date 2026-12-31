# For agents

A word list library: no work files, commands or player.

| Where | What |
|---|---|
| `words/`, `lib-pqWords.json` | The lists and their index |
| `src/core/` | `WordData`, `WordDataList`, `WordMetadata` |
| `src/main.ts` | `PandaqiWords`: loading and querying |
| `src/entries/core.ts` | The `./core` entry |

`bun run build`, then `bun ecosystem/framework-check/src/cli.ts tools/play/pq-words` from the workspace.
