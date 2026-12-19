# website

The source of the NXAevora website, published at <https://nxaevora.github.io/website/>.

NXAevora runs Pokémon Legends: Arceus natively on the PC. The project itself lives in
[nxaevora/NXAevora](https://github.com/nxaevora/NXAevora). This repository holds only the website.

> [!NOTE]
> The website is under construction.

## Stack

- [Astro](https://astro.build/) with TypeScript, built as a static site
- [Material Design 3](https://m3.material.io/) with the [Material Web](https://github.com/material-components/material-web) components
- GitHub Pages, deployed by GitHub Actions

## Folder structure

```
website/
  src/
    assets/fonts/   subset of Material Symbols Rounded and its license
    pages/          one file for each page of the site
    layouts/        BaseLayout: document head, view transitions and drift background
    components/     PageHead, IconPart, NavBar and DriftBackground
    content/blog/   blog posts in Markdown
    styles/         theme tokens (theme.ts) and global styles
    scripts/        client scripts (Material Web buttons and nightly build data)
    data/           site data: features, FAQ, post excerpts and icon paths
  public/           files served as they are
    images/         logos and icons
  scripts/          subset-symbols.py: makes the icon font subset
  mockups/          design mockups, kept for reference
  .github/workflows/  build and deploy workflow
```

## Development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

After you add an icon to a page, add its name in alphabetical order to the list in `scripts/subset-symbols.py`
and run the script. It writes `src/assets/fonts/material-symbols-rounded-subset.woff2` from the Fontsource package.
The commands are for Windows. On Linux and macOS, use `.venv/bin/` in place of `.venv/Scripts/`.

```sh
python -m venv .venv
.venv/Scripts/pip install fonttools brotli
.venv/Scripts/python scripts/subset-symbols.py
```

## Contributing

Found a mistake on the site? Open an [issue](https://github.com/nxaevora/website/issues) or send a pull
request. Issues about NXAevora itself belong in the
[main repository](https://github.com/nxaevora/NXAevora/issues).

## Legal

NXAevora is an independent project. It is not affiliated with or endorsed by Nintendo, The Pokémon Company or Game
Freak. Pokémon and Pokémon Legends: Arceus are trademarks of their owners.

This website contains no game files and does not link to them.
