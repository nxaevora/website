"""Build the Material Symbols Rounded subset with the icons of the site."""

from io import BytesIO
from pathlib import Path

from fontTools.subset import main as subset_main
from fontTools.ttLib import TTFont

ICONS = (
    "arrow_back",
    "arrow_forward",
    "article",
    "bedtime",
    "bug_report",
    "check",
    "code",
    "download",
    "expand_more",
    "fork_right",
    "gavel",
    "group",
    "help",
    "home",
    "menu_book",
    "more_vert",
    "pause",
    "play_arrow",
    "rss_feed",
    "science",
    "tune",
)

ROOT = Path(__file__).resolve().parent.parent
SOURCE = (
    ROOT
    / "node_modules/@fontsource/material-symbols-rounded/files"
    / "material-symbols-rounded-latin-400-normal.woff2"
)
OUTPUT = ROOT / "src/assets/fonts/material-symbols-rounded-subset.woff2"


def main() -> None:
    # Work on a temporary file, so that an error leaves the old font as it was.
    temporary = OUTPUT.with_name(f"{OUTPUT.name}.tmp")
    try:
        build(temporary)
        temporary.replace(OUTPUT)
    finally:
        temporary.unlink(missing_ok=True)
    print(f"Wrote {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size} bytes, {len(ICONS)} icons)")


def build(target: Path) -> None:
    if not SOURCE.is_file():
        raise SystemExit(f"Source font not found: {SOURCE.relative_to(ROOT)}. Run npm ci first.")

    source = TTFont(SOURCE)
    glyph_names = set(source.getGlyphOrder())
    missing = [name for name in ICONS if name not in glyph_names]
    if missing:
        raise SystemExit(f"Icon glyphs not in the source font: {', '.join(missing)}")

    cmap = source.getBestCmap()
    letters = sorted({char for name in ICONS for char in name})
    letter_glyphs = []
    for char in letters:
        glyph = cmap.get(ord(char))
        if glyph is None:
            raise SystemExit(f"Character not in the source font: {char!r}")
        letter_glyphs.append(glyph)

    glyphs = sorted(set(ICONS) | set(letter_glyphs) | {".notdef"})
    target.parent.mkdir(parents=True, exist_ok=True)
    subset_main(
        [
            str(SOURCE),
            f"--output-file={target}",
            "--flavor=woff2",
            f"--glyphs={','.join(glyphs)}",
            "--layout-features=liga,rlig",
            "--no-layout-closure",
            "--glyph-names",
        ]
    )

    # pyftsubset keeps ligatures of other icon names that share the letters and the glyph.
    # Remove all ligatures except the rules of the names in ICONS.
    expected = {
        (tuple(cmap[ord(char)] for char in name), name): name
        for name in ICONS
    }
    font = TTFont(BytesIO(target.read_bytes()))
    kept = set()
    for lookup in font["GSUB"].table.LookupList.Lookup:
        for subtable in lookup.SubTable:
            if hasattr(subtable, "ExtSubTable"):
                subtable = subtable.ExtSubTable
            if not hasattr(subtable, "ligatures"):
                continue
            for first in list(subtable.ligatures):
                rules = []
                for rule in subtable.ligatures[first]:
                    key = (tuple([first] + list(rule.Component)), rule.LigGlyph)
                    if key in expected:
                        rules.append(rule)
                        kept.add(key)
                if rules:
                    subtable.ligatures[first] = rules
                else:
                    del subtable.ligatures[first]

    if kept != set(expected):
        missing_rules = [name for key, name in expected.items() if key not in kept]
        raise SystemExit(f"Ligatures not found in the subset: {', '.join(missing_rules)}")

    font.flavor = "woff2"
    font.recalcTimestamp = False
    font.save(target)


if __name__ == "__main__":
    main()
