# TBATE Companion 2.1

One extension that shows **where you are and who you're with** in the TBATE Living World, as a single scene card:

- **Top:** a picture of the place the scene is in, with the day and time, the place name and its region. Use ‹ › to flip through more pictures of the place; click the picture to see it full size.
- **Bottom right of the picture:** a mini map with a glowing dot. **Click it to open the big map**, where "Zoom to me" zooms in on your spot and you can switch between Dicathen and Alacrya. A road trip (`◆ [In Transit: Xyrus City → Ashber]`) draws a dashed route.
- **Below:** your party with portraits that match the story's point in time, plus HP and mana (or aether) bars. Click someone to see all their looks and pin one. "Also here" shows other people in the scene.
- **▴** folds the card into a slim bar (place thumbnail, name and party faces). **⚙** holds "Wrong place? Pick it" and the settings. Drag the card by its title.
- Each story message also gets a small strip with that moment's place and faces, so scrolling back shows where you were and who was there.

**Everything is inside the extension:** 151 place pictures, both maps and 268 portraits. It makes no web requests (web links are only a backup you can switch on in ⚙). It reads the WORLD STATE header in your browser, never calls the model and adds nothing to the prompt, so it costs zero tokens.

## New in 2.1.0: SillyTavern and Lumiverse, and a real window

- **One folder for both apps.** The same GitHub repository installs in SillyTavern and in Lumiverse.
- **It behaves like a window.** Drag it by its top, pull any edge or corner to resize it. Double-click the top to put it back. It remembers its place and size. Maps and picture windows do the same on a wide screen.

**Lumiverse:** Extensions → Install from Source → paste the link of your repository. It needs no permissions.
**SillyTavern:** Extensions → Install extension → paste the same link.

The files must lie at the top of the repository: `spindle.json` and `manifest.json` have to be visible on its first page, not inside a folder. If Lumiverse says "No spindle.json found", that is the reason.

## SillyTavern

If you installed the earlier TBATE Companion, Party HUD or Location Viewer, remove them first (Extensions → Manage extensions → delete), so you don't get two panels.

Pick one way:

- **From GitHub:** make a GitHub repository, upload the *contents* of the `TBATE-Companion` folder (manifest.json, index.js, style.css, images/, presets/), then in SillyTavern open Extensions → Install extension, paste the repository link and press Save.
- **By hand:** copy the `TBATE-Companion` folder into `SillyTavern/data/default-user/extensions/` (older versions: `SillyTavern/public/scripts/extensions/third-party/`) and reload the page.

The card opens at the top right. Show or hide it from the extensions menu (magic wand) → **TBATE Companion**. **TBATE map** in the same menu opens the big map. On phones and narrow windows it starts hidden.

## The engine preset

`presets/` holds HMS Reporter TBATE Edition 1.1 (SillyTavern and Lumiverse versions), unchanged.

## Adding pictures (SillyTavern)

- Replace a picture: save your file over it in `images/places/` or `images/portraits/` with the same name.
- Give a place its own picture: name it after the place ID (for example `TBL-0004.webp`), put it in `images/places/`, and turn on "I added my own place pictures" in ⚙.
- A character with no portrait: put `CHR-0012.webp` (their ID) in `images/portraits/`.
- Or send me the pictures and I'll add them to both builds.

## What's new in 2.0

- One scene card instead of two or three separate panels, in both SillyTavern and Lumiverse.
- The mini map sits on the picture; clicking it opens the big zoomable map.
- No web access needed anywhere; Lumiverse no longer needs an image folder.
- New places with pictures: **Helstea estate** (3 webcomic pictures) and **Adventurers Guild, Xyrus branch**. The wiki's broken "Dicathen map now" file (DICATHEN_004) was dropped; the bundled maps cover it.

*The Beginning After the End* is by TurtleMe. Character art, location pictures and maps belong to their artists and publishers (mostly from the TBATE wiki) and are included for personal, non-commercial fan use. Unofficial; not affiliated with TurtleMe or Tapas.
