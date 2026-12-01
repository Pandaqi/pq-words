import { defineConfig } from "vitepress";

export default defineConfig({
    title: "PQ Words",
    description: "A library of English word lists, split by type, difficulty and category, with a small query API.",
    base: "/pq-words/",
    cleanUrls: true,
    themeConfig: {
        nav: [
            { text: "Guide", link: "/guide/getting-started" },
            { text: "Reference", link: "/reference/api" },
        ],
        sidebar: [
            {
                text: "Guide",
                items: [
                    { text: "Getting started", link: "/guide/getting-started" },
                    { text: "Loading words", link: "/guide/loading" },
                    { text: "Querying words", link: "/guide/querying" },
                    { text: "Word data", link: "/guide/word-data" },
                    { text: "Command-line tool", link: "/guide/cli" },
                ],
            },
            {
                text: "Reference",
                items: [
                    { text: "API", link: "/reference/api" },
                    { text: "File layout", link: "/reference/file-layout" },
                ],
            },
        ],
        socialLinks: [{ icon: "github", link: "https://github.com/Pandaqi/pq-words" }],
        search: { provider: "local" },
        outline: { level: [2, 3] },
        editLink: {
            pattern: "https://github.com/Pandaqi/pq-words/edit/main/docs/:path",
            text: "Edit this page on GitHub",
        },
        footer: {
            message: "Released under the MIT license.",
            copyright: "Made by Pandaqi.",
        },
    },
});
