# Contagem game

A game about the landmarks of Contagem, Brazil, one stage per place. Interface in Brazilian Portuguese. The first stage is "Volta na Celt": ten laps of the walking track in Praça Presidente Tancredo Neves, each faster than the last, dodging everyone who shouldn't be on it. One touch ends the run; ten laps end at the school picnic.

`npm install && npm run dev`

## Where the place comes from

- Track, plazas, courts, playground, skate bowls, bandstand, lake and trees: traced by hand in `src/plan.js` over 2026 satellite imagery and OpenStreetMap (© contributors, ODbL, credited on the title screen). No imagery ships with the game.
- The track between the round plaza and the open plaza is under the tree canopy in every image. That stretch is a guess.
- Colours and shapes: city hall's own photos of February 2025 (track pavers, courts, playground, bandstand), November 2025 and November 2026 (city hall, now white; popcorn cart; bandstand by night).
- The real track is about 2.4 m wide; it is 3.7 m here so three lanes fit. It is also flat here.
- The coat of arms on city hall is a plain blue shield on purpose, and no character is copied from the city's Turma do Contagito, whose drawings belong to the city and its artists. The runner is our own pumpkin-headed kid, after the town's old name, Contagem das Abóboras.

## Sound

Birdsong recorded near Rio Acima, Minas Gerais (Freesound 384097, CC0). Everything else is synthesised in `src/audio.js`.

## Playtest

Open with `#playtest` to get `window.playtest`: `step(1 / 60)` with `game.manual = true` advances the run without waiting for the clock.
