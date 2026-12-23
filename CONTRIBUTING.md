# Write for Hack Different

Create a file such as `articles/reading-a-device-tree.md` in a branch and open a pull request against main. Use lowercase letters, numbers and single hyphens in the filename. The filename becomes the page URL. Keep it stable for revisions.

Start with a plain title of up to 120 characters and a blank line. Write your article in UTF-8 Markdown, up to 128 KiB. Use HTTPS links to credit your sources. Raw HTML displays as text. Images are disabled. Code examples belong in fenced code blocks.

```md
# How to read a device identifier

By Your Name

Describe the identifier, then show a concrete example and link the source.
```

Run `node .github/check-articles.mjs` or let the pull request check run. Only submit material you can publish publicly. Merging the source makes your article eligible for the next website publishing PR. A maintainer reviews the generated pages before release. Correct an article by editing its original file.
