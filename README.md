# raylib with C — a concept-per-page learning site

A static, dependency-free website that teaches [raylib](https://www.raylib.com) (C game-programming library)
to someone who already knows C. One concept per page, with dedicated per-platform install pages,
ending with two complete projects: a music player and a small game (Coin Catcher).

## Pages

| Page | Content |
|------|---------|
| `index.html` | Home, prerequisites, learning path |
| `01-setup.html` | Setup overview & first window |
| `install-linux.html` | Install on Linux (apt + build from source) |
| `install-macos.html` | Install on macOS (Homebrew) |
| `install-windows.html` | Install on Windows (MSYS2 UCRT64, vcpkg, prebuilt, DLL caveat) |
| `02-game-loop.html` | The game loop, FPS, delta time |
| `03-shapes.html` | Shapes & colors |
| `04-text.html` | Text & fonts |
| `05-input.html` | Keyboard & mouse |
| `06-textures.html` | Images & textures |
| `07-audio.html` | Sound & music streams |
| `08-logic.html` | Movement, collision, game states |
| `09-music-player.html` | Project: music player (full source) |
| `10-game.html` | Project: Coin Catcher (full source) |
| `11-next-steps.html` | Resources & project ideas |
| `12-packaging.html` | Shipping your game: single-file exe vs assets folder |

## Run locally

Any static server works, e.g.:

```bash
cd <this folder>
python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser. No build step, no dependencies.

## Structure

```
index.html, 01..12-*.html, install-*.html   pages
assets/style.css                            theme
assets/highlight.js                         tiny C syntax highlighter + copy buttons + active-nav
```
