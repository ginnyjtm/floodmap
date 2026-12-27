# Flood Map

An interactive map that shows how the flood moved from place to place. 

![2011 Thailand flood animation](flood-map.gif)

## Status

Work in progress.

| Place | Flood history | Animation |
|---|---|---|
| Thailand | 2011 | Yes |
| Piura, Peru | 2017, 2023 | Not yet |
| Wuhan, China | 2016, 2020 | Not yet |
| Calgary, Canada | 2005, 2013 | Not yet |
| Venice, Italy | 2018, 2019 | Not yet |

Only floods from 2000 onwards are included.

## What it does

- Click a place on the world map to read about its floods
- Play the 2011 Thailand flood, or drag the slider to any date
- Places appear when the water arrives and turn green when they are dry again

## Run it

You need [Node.js](https://nodejs.org/).

```
npm install
npm run dev
```

Then open http://localhost:xxxx/.

## How accurate is it?

It shows the general order and direction of the flood. It is not a scientific model, and it should not be used for safety decisions.

- **Based on reports:** the places shown and most arrival dates. Some sources only give a rough date, such as "early August".
- **Estimated:** most drying dates, the movement between towns, and the width of the water.
- **Simplified:** the Yom River line is drawn by hand through the towns along it. The Ping and Pasak rivers are not included yet.

Sources are listed in `src/data/thailand2011Flow.ts` and `src/data/floodPlaces.ts`.

## Ideas for later

- Animate floods in the other places

## Built with

- React and Vite
- Leaflet and React Leaflet
- Map tiles © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- River lines from [Natural Earth](https://www.naturalearthdata.com/)
