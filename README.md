# Kononenko &amp; Mishalow family history

A static site recording the Kononenko family of Velyki Kanivtsi and the
Mishalow family of Chornobai, in what was Poltava gubernia and is now
Cherkasy oblast, Ukraine — and the path of Mykola Kononenko (1927–2001)
from a village in the Chornobai district to New Jersey.

Two views:

- **The family tree** — a pan-and-zoom chart, with line styles showing how
  certain each link is, followed by the conflicts, the gaps and the people
  found but not placed.
- **Mykola's path** — eighteen steps from birth to burial, each graded by
  what actually proves it. Below the timeline, "Where to look next" ranks the
  sources most likely to fill the gaps (`index.html#next`).

## Running it

It is plain HTML, CSS and JavaScript with no build step and no dependencies.
Open `index.html`, or serve the folder:

```sh
python3 -m http.server 8000
```

## Publishing on GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → `main` / `/ (root)`.

`.nojekyll` is present so that GitHub serves the files as they are rather
than running them through Jekyll.

## Keeping it out of search engines

`index.html` carries a `noindex` robots tag, which is what search engines
act on. They must be able to read the page to see it, so `robots.txt` does
not block them.

That covers the site only. If this repository is public, its files on
github.com can be read and indexed separately. Anyone with the site's
address can also open it: `noindex` is not a password.

## Layout

```
index.html            the shell: header, tabs, both views, footer
assets/style.css      all styling
assets/records.js     the document catalogue — transcriptions and citations
assets/data.js        the people, the links between them, the conflicts
assets/timeline.js    Mykola's eighteen steps
assets/img/           photographs of papers and prints kept by the family
assets/app.js         tabs, tree drawing, timeline, document panel
robots.txt
```

### Adding a person

Edit `assets/data.js`. A card is:

```js
['id', 'k', row, 'col/col', [ P(name, secondLine, born, died, buried, note, links) ]]
```

`'k'` is the Kononenko colour, `'m'` Mishalow, `'me'` Mykola, `'gap'` a
dashed placeholder. `L(name, note)` is a living person — named, with no
dates or places. A plain string among the people is a caption between them.

Links between cards live in the `links` array below the cards:
`[from, [children], style]`, where style `0` is on record, `1` likely,
`2` possible.

### Adding a record

Edit `assets/records.js`, then reference the new id as the third element of
a person's link: `['Baptism', url, 'myNewRecordId']`. A **Doc** button
appears next to it, and the same id can be listed in a timeline step's
`docs` array.

Set `seen: 'original'` only if the document image itself was read, and
`seen: 'index'` if the facts come from the repository's index entry. The
panel says which, and the difference matters.

## On record images

The pictures in `assets/img/` are the family's own papers and photographs, with fingerprints
cropped out and photo metadata removed. Scans from archives are deliberately
**not** reproduced.

| Source | Position |
| --- | --- |
| FamilySearch | Personal, noncommercial use only; republication on another website is not permitted. Its Cherkasy church-book images additionally sit behind a sign-in. |
| Find a Grave | Photographs belong to the contributors who took them. |
| Arolsen Archives | Documents whose originals they hold **may** be published without separate permission, provided you notify them of where it is published, cite their format, and handle personal data lawfully. |

So archive records appear as cards with a citation and a link. Three were read from
the archive's image: the 1858 household, Dionisii's 1877 baptism and the 1944
Leipzig list. The rest summarise index entries and are not transcriptions.

Line 77 of the Leipzig list is withheld because that person is living. If you
publish a scan of that page, crop out everyone who may be living and tell the
Arolsen Archives first, as their terms require.

## Living people

Living relatives appear by name only — no dates, no places, no addresses.
Please keep it that way when you add to this.
