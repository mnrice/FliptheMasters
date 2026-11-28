# Flip the Masters

A memory matching game with famous public-domain paintings from The Metropolitan Museum of Art's Open Access collection (CC0).

Pick a style (Impressionism, Landscapes, Portraits, Still Life, or Everything) and match pairs. Each level adds more cards:

| Level | Grid | Pairs |
|-------|------|-------|
| 1 | 4 × 4 | 8 |
| 2 | 4 × 5 | 10 |
| 3 | 4 × 6 | 12 |
| 4 | 5 × 6 | 15 |

## Files

- `index.html` is the page
- `assets/style.css` holds the styles
- `assets/game.js` holds the game logic
- `assets/art.js` lists the paintings (title, artist, date, category)
- `assets/images/` holds the painting images

## Hosting on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under "Branch", choose `main` and `/ (root)`, then Save.
4. Your game will be live at `https://<your-username>.github.io/<repo-name>/` in a minute or two.

## Adding paintings

Put an image in `assets/images/` and add an entry to `assets/art.js`:

```js
{ "file": "my-painting.jpg", "title": "Title", "artist": "Artist", "date": "1880", "url": "", "cats": ["landscapes"] }
```

Each category needs at least 15 paintings so the biggest level can fill up.
