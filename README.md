# Contagem game

A game about the landmarks of Contagem, Brazil, one stage per place. Interface in Brazilian Portuguese, or English for browsers outside Brazil that ask for it first (`src/language.js`). The first stage is "Volta na Celt": ten laps of the walking track in Praça Presidente Tancredo Neves, each faster than the last, dodging everyone who shouldn't be on it. One touch ends the run; ten laps end at the school picnic.

`npm install && npm run dev`

## Where the place comes from

- Track, plazas, courts, playground, skate bowls, bandstand, lake and trees: traced by hand in `src/plan.js` over 2026 satellite imagery and OpenStreetMap (© contributors, ODbL, credited on the title screen). No imagery ships with the game.
- The track between the round plaza and the open plaza is under the tree canopy in every image. That stretch is a guess.
- Colours and shapes: city hall's own photos of February 2025 (track pavers, courts, playground, bandstand), November 2025 and November 2026 (city hall, now white; popcorn cart; bandstand by night).
- The real track is about 2.4 m wide; it is 3.7 m here so three lanes fit. It is also flat here.
- The coat of arms on city hall is a plain blue shield on purpose, and no character is copied from the city's Turma do Contagito, whose drawings belong to the city and its artists. The runner is our own pumpkin-headed kid, after the town's old name, Contagem das Abóboras. People in the square call him Contagito (`KID` in `src/language.js`), which is the name of the city's character: change it there if the city objects.

- Night falls over the first five laps, and Toninho's hot dog cart opens at dusk. The cart (steel, yellow scalloped awning, a long queue along the railing) follows an October 2012 photo on receitas.globo.com; it stands on the pavement behind the railing.
- The tiled fountain in the open plaza: its place is the square basin in the satellite image, its shape comes from a visitor's photo on TripAdvisor and city hall's photo published with the reopening (April 2025), where it runs and is lit blue.
- The bust of Tancredo Neves stands where a small object shows in the satellite image; that is a guess.
- The lime and navy gym, and the playground toys, follow city hall's photos from the 2025 works.
- The waterfall starts at the track's edge and drops away from it into a pool below, so from the track only its top shows. The brown granite follows a visitor's photo taken from the other side.

## Who is in the square

Nobody is random. `STROLLS` in `src/obstacles.js` are the people who walk round and round at their own pace: they stay on the track between two laps and are met again where their pace and the runner's put them. The old couple leaves on the fifth lap and turns up in Toninho's queue. `CAST` are the children, dogs and riders, each with a place or a pace of their own. Faces change on the fourth and seventh laps, on the track, in the playground and gym (`src/play.js`) and on the benches (`src/resting.js`).

## Leaderboard

`server/` is a Cloudflare Worker with one Durable Object. It keeps a nickname, the best run and a random id made on the player's device. A run is accepted only if enough time went by since it started. Try it locally with `npx wrangler dev` in `server/` and `VITE_BOARD=http://127.0.0.1:8787 npm run dev`. The game works without it.

## Sound

Recordings from Freesound, all CC0, cut and levelled into loops: 456830 (jogging track, Ibirapuera Park, São Paulo) with 566891 for the crowd, 163396 and 580130 (children running in a praça) for the playground, 645548 for the skate park, 749951 for the court, 849492 for skateboard wheels, 274481 for bicycles, 686637 for the water, 750836 for the night, 384097 (Rio Acima, Minas Gerais) for the birds, 547408, 633806, 613579, 434108 and 766416 for bell, dog, laughs and trick. The forró from the bars is an original tune, synthesised. `src/audio.js` says what is heard from where.

## Playtest

`#volta5` starts on the fifth lap and `#fim` just before the picnic; neither counts for the leaderboard.

Open with `#playtest` to get `window.playtest`: `step(1 / 60)` with `game.manual = true` advances the run without waiting for the clock.
