# Publications Folder Structure

Each paper is stored in its own folder.

## How to Add a New Paper

1. Create a new folder in `papers/` (e.g., `my_new_paper`)
2. Place the following inside that folder:
   - `paper.json` - Paper metadata
   - `image.jpg` - Thumbnail image (filename can be specified in paper.json's `image` field)

3. Add the folder name to `papers/index.json` in display order. List accepted
   first-author papers first, then other accepted papers, newest acceptance
   first within each group. Put preprints last, newest first.

## paper.json Format

```json
{
  "title": "Paper title",
  "authors": "Author1, Author2, Author3",
  "highlightedAuthor": "Author name to bold",
  "venue": "Venue and year",
  "image": "image.jpg",
  "url": "Main link URL",
  "links": [
    { "label": "Link name", "url": "URL" }
  ],
  "description": "Paper description (HTML allowed, e.g., O(N<sup>2</sup>))"
}
```
