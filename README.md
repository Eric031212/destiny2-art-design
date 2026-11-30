# Light & Shape · 光与形

An interactive, bilingual (English / 中文) study of the art direction, visual philosophy and story of Bungie's **Destiny 2**, across every expansion, season and episode from The Red War to Renegades.

一份可互动的中英双语研究：Bungie《命运2》的美术方向、视觉哲学与故事，覆盖从《猩红战争》到《反叛》的全部资料片、赛季与篇章。

- Pure static site (HTML/CSS/JS), no build step. Open `index.html` or host on GitHub Pages.
- Gallery: 208 pieces of Destiny 2 concept art in 15 chapters (`art.js`, `art2.js`, and `universe.js` for the City, Guardians, ships, civilisations and weapon concepts), shown in a two-row horizontal scroller, each credited to its Bungie artist and loaded directly from the artist's public ArtStation post, with a bilingual reading of how it is designed and how it echoes the story.
- Atlas and Guardians: the architecture of ten civilisations and the shape language of the three classes (`saga.js` → `ATLAS`).
- Arsenal: six foundries as design schools and 43 exotic weapons in nine families, with official names, flavor text and images from Bungie's game database (`arms.js`).
- Saga: Destiny's story in sixteen acts, each paired with concept art and the weapons of that moment (`saga.js`).
- Soundtrack: official Bungie / Destiny 2 YouTube uploads, embedded in a mini player that keeps playing while you scroll.
- Chinese names follow the official Simplified Chinese localisation (Steam store and Bungie's zh-chs game database).
- Diagrams (hero, playgrounds, faction glyphs) are original SVG.
- Keyboard: `←` `→` move between sections (inside the Gallery they step through expansions; in the image viewer they step through images), `Esc` closes the viewer, `L` toggles language.

Destiny and Destiny 2 are trademarks of Bungie, Inc. Artwork © Bungie, Inc. and the credited artists, shown for non-commercial study and commentary.

## v5
- **Universe map** (`cosmos.js`): an interactive solar-system map of every destination plus the realms outside space (Pale Heart, Black Garden, Throne World, Eternity), each with story, a "how to look" note and art.
- **Design intuition toolbox**: a seeing lab (squint, values, black & white, colour masses, mirror, thirds), a before/after compare slider, ten years of colour, and the shape sandbox.
- **Cast**: flip cards for characters of the Light, the Darkness and those in between.

## v6
- The site is menu-driven: the home page is a contents menu, each part opens as its own page (hash routes like `#cosmos`), and every page ends with previous / contents / next links. On narrow screens the nav becomes a ☰ menu.
- The universe map works like the in-game Director: each destination is a tile with an official in-game image from bungie.net, and each has its official soundtrack (Bungie's YouTube uploads).

## v7
- `gear.js` adds three sections, all with official images and en/zh names from the Bungie manifest:
  - **Armour**: 24 exotic pieces by class, plus a three-class chest comparison.
  - **Ships & sparrows**: 22 rides grouped as signature ships, culture ships and sparrows.
  - **Emblems & icons**: an emblem lab with nameplate, zone and squint toggles, an emblem wall, and the six element icons with a hide-colour toggle.


## v8 — Raids

- New menu group **Raids / 突袭** with two pages.
- `#raids`: all 15 Destiny 2 raids on a timeline, filterable by enemy. Each raid has an official tagline, art concept, palette, how-to-look note, official trailer, boss and gear images, concept art, and a step-through of every encounter (mechanic + story link).
- `#raidcraft`: six recurring mechanic patterns (carry, read, split, borrowed power, time, climb & fall) across 67 encounters, plus the five-beat pacing of a raid.
- Data in `raids.js`; names from the Bungie manifest (en / zh-chs); images hotlinked from bungie.net.
