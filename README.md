# Service Highlight — Gutenberg portfolio demo

A new, AI-assisted portfolio sample. It is not a client deployment or evidence of prior client Gutenberg work. No production or client data is included.

## Try it
1. In a disposable WordPress 6.5+ site, upload the ZIP via **Plugins → Add New Plugin → Upload Plugin** and activate Service Highlight.
2. Create a new page, insert **Service Highlight**, and edit its label, heading and description.
3. In the block settings set the color theme and add button text and a destination such as `/contact/`. Clear the destination to hide the button. Reopen the saved page in the editor and preview the front end.
4. For the sample itself, show both options: a dark callout with a real destination and a lighter one with no button. Check mobile width and Tab to the front-end link.

## How it works
- PHP registers metadata from `block.json`. The script uses WordPress dependencies directly so no npm build is needed.
- The editor uses RichText for inline fields and the Inspector for settings.
- The save function outputs static HTML; no front-end JavaScript or API call is required.
- Button links accept HTTP(S) URLs, site-root paths and simple anchors. Blank or unsupported links are omitted.
- Run `node --test tests/editor.test.cjs` from this folder for isolated editor/save smoke tests.

## Application wording
Only after reviewing and testing the project yourself: “I'm sharing Service Highlight, a small AI-assisted Gutenberg sample I prepared for this application. It demonstrates editable RichText fields, block settings, two themes, an optional validated link, and static front-end output.”

For a shareable link, publish this source in a dedicated repository you control, add editor and front-end screenshots from your own test, and link directly to its README. This ZIP alone is not a public portfolio link.
