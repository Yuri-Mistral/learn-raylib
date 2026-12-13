# raylib with C — a concept-per-page learning site

A static, dependency-free website that teaches [raylib](https://www.raylib.com) (C game-programming library)
to someone who already knows C. One concept per page, ending with two complete projects:
a music player and a small game (Coin Catcher).

## Pages

| Page | Concept |
|------|---------|
| `index.html` | Home, prerequisites, learning path |
| `01-setup.html` | Installing raylib, first window (Linux/macOS/Windows) |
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
index.html, 01..11-*.html   pages
assets/style.css            theme
assets/highlight.js         tiny C syntax highlighter + copy buttons + active-nav
```
