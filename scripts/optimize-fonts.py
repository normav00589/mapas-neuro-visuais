"""Keep every glyph and only the weight ranges declared by the site's CSS.

Run with fontTools (including its Brotli extra) installed. The original fonts
remain available so this asset optimization is reproducible and reversible.
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1] / "src" / "assets" / "fonts"
for family, weights in [("oswald", (500, 700)), ("ibm-plex-sans", (400, 600))]:
    source = root / f"{family}-latin.woff2"
    target = root / f"{family}-latin-optimized.woff2"
    font = TTFont(source)
    glyphs = set(font.getBestCmap())
    optimized = instantiateVariableFont(font, {"wght": weights}, inplace=False)
    assert set(optimized.getBestCmap()) == glyphs
    optimized.flavor = "woff2"
    optimized.save(target)
    print(f"{source.name}: {source.stat().st_size} -> {target.stat().st_size} bytes")
