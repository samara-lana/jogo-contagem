# Contagem game

A game about the landmarks of Contagem, Brazil, one stage per place. Interface in Brazilian Portuguese, or English for browsers outside Brazil that ask for it first (`src/language.js`). The first stage is "Volta na Celt": ten laps of the walking track in Praça Presidente Tancredo Neves, each faster and more crowded than the last, dodging everyone who shouldn't be on it. One touch ends the run; ten laps end at the school picnic.

`npm install && npm run dev`

## Where the place comes from

- Track, plazas, courts, playground, skate bowl, bandstand, lake and trees: traced by hand in `src/plan.js` over 2026 satellite imagery and OpenStreetMap (© contributors, ODbL, credited on the title screen). No imagery ships with the game.
- The track between the round plaza and the open plaza is under the tree canopy in every image. That stretch is a guess.
- Colours and shapes: city hall's own photos of February 2025 (track pavers, courts, playground, bandstand), November 2025 and November 2026 (city hall, now white; popcorn cart; bandstand by night).
- The real track is about 2.4 m wide; it is 3.7 m here so three lanes fit. The track is flat here, but the square has two floors, about three metres apart by the bandstand and four by the courts (30 m satellite relief checked against photos, so approximate). Up: track, playground, round plaza, open plaza with the fountain, and skate park. Down: courts, bandstand, lake and peteca courts. The street behind it all is lower still. `heightAt` in `src/ground.js` knows the height of every spot.
- Between the floors, all in `src/plan.js`: concrete bleachers along the courts, with stairs beside them; the east stairs; a short flight by the bandstand; and a wide straight ramp at the north tip, by the peteca courts. The exact places of the stairs by the courts and of those by the bandstand are guesses.
- The skate bowl is a kidney dug out of the slab, with a wall on the side of the street, beside a bank, ledges and a rail. Its floor slopes up towards that wall, which the real one doesn't do, so that it shows from the track.
- The side of Rua Antônio José Costinha that faces the square is real (`src/shops.js`), from Google Maps in December 2026 and Street View of May 2023: CeltBeer (where Golden Boys used to be), the walls and gardens, Fruto Açaí, Hot Sunday and Espeto Carioca on the corner. Names and order are today's; signs are larger than life and drawn by us, not copies of the logos, and the look of the Espeto Carioca and CeltBeer signs is a guess. The other streets have houses with walls, gates and tiled roofs, made up and with no names (`src/town.js`).
- The coat of arms on city hall is a plain blue shield on purpose, and no character is copied from the city's Turma do Contagito, whose drawings belong to the city and its artists. The runner is our own: a boy with a pumpkin for a head, after the town's old name, Contagem das Abóboras. Only the head is pumpkin; a milk tooth is missing. People in the square call him Contagito (`KID` in `src/language.js`), which is the name of the city's character: change it there if the city objects.

- Night falls over the first five laps, and Toninho's hot dog cart opens at dusk. The cart (steel, yellow scalloped awning, a long queue along the railing) follows an October 2012 photo on receitas.globo.com; it stands on the pavement behind the railing.
- The tiled fountain in the open plaza: its place is the square basin in the satellite image, its shape comes from a visitor's photo on TripAdvisor and city hall's photo published with the reopening (April 2025), where it runs and is lit blue.
- The bust of Tancredo Neves stands where a small object shows in the satellite image; that is a guess.
- The lime and navy gym, and the playground toys, follow city hall's photos from the 2025 works.
- The waterfall starts at the track's edge and drops away from it in three falls into a pool on the lower floor, so from the track only its top shows. The brown granite follows a visitor's photo taken from the other side.

## Who is in the square

Nobody is random. `STROLLS` in `src/obstacles.js` are the people who walk round and round at their own pace: they stay on the track between two laps and are met again where their pace and the runner's put them. The old couple leaves on the fifth lap and turns up in Toninho's queue. `CAST` are the children, dogs and riders, each with a place or a pace of their own; some only join on later laps, so the track fills up. Faces change on the fourth and seventh laps, on the track, in the playground and gym (`src/play.js`) and on the benches (`src/resting.js`).

## How it is drawn

Everything is drawn by code, by one hand: a thick uneven line, flat colour laid in a hurry, violet shade, bricks painted one by one. There are no image files in the game but the icons. Things stand in three dimensions and are drawn once, so nothing floats, grows or turns as the camera goes by; only people move from one drawing to the next.

- `src/ink.js` is the pen: a line that swells and wanders, flat colour that misses it here and there, and the alphabet of every sign.
- `src/cast.js` holds who is who, over `src/heads.js` and `src/figures.js` (bodies worked out from a pose, 110 units to the metre). Contagito is in `src/kid.js`, the cyclists in `src/bike.js` and the skaters in `src/skate.js`. `src/studio.js` paints a whole clip on one sheet, in a worker, and `src/actor.js` stands it in the square: a card on the ground, as tall as the person, with a drawing for each side they are seen from. One whole drawing takes the place of another, never a blend of two, and `treads` says where feet and wheels leave their mark on the ground.
- `src/paint.js` has the materials. `src/batch.js` builds houses, benches and trunks whose faces know how far each point is from an edge, so the line is drawn there. `src/foliage.js` plants crowns made of overlapping drawn clumps, `src/ground.js` shapes and paints the land, `src/scenery.js` builds the square on it, `src/town.js` the streets around and `src/sky.js` the hours.
- Every picture goes to the graphics card before a frame begins (`send` in `src/actor.js`). Keep it so: sent in the middle of a frame, on a card short of memory, one now and then cost that frame part of what was already drawn, and trunks and railings blinked.
- `tools/lettering.py` turns the same alphabet into the font of the screens, `public/feira-*.woff2`. The slabs behind the words are `src/ui/*.svg`, cut in nine by `src/style.css`.
- The icons and `public/share.jpg` show the same Contagito, from `src/kid.js`. Make them again when his face changes: `icon-*.png`, `share.jpg`, and `runner.png` in the Android app.

## Leaderboard

`server/` is a Cloudflare Worker with one Durable Object. It keeps a nickname, the best run and a random id made on the player's device. A run is accepted only if enough time went by since it started. Try it locally with `npx wrangler dev` in `server/` and `VITE_BOARD=http://127.0.0.1:8787 npm run dev`. The game works without it.

## Sound

Recordings from Freesound, all CC0, cut and levelled into loops: 456830 (jogging track, Ibirapuera Park, São Paulo) with 566891 for the crowd, 163396 and 580130 (children running in a praça) for the playground, 645548 for the skate park, 749951 for the court, 849492 for skateboard wheels, 274481 for bicycles, 686637 for the water, 750836 for the night, 384097 (Rio Acima, Minas Gerais) for the birds, 547408, 633806, 613579, 434108 and 766416 for bell, dog, laughs and trick. The forró from the bars is an original tune, synthesised. `src/audio.js` says what is heard from where.

## Playtest

`#volta5` starts on the fifth lap and `#fim` just before the picnic; neither counts for the leaderboard.

Open with `#playtest` to get `window.playtest`: `step(1 / 60)` with `game.manual = true` advances the run without waiting for the clock.
