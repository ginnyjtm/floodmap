import { CircleMarker, Pane, Polyline, Tooltip } from "react-leaflet";
import { rivers, FLOW_START } from "./data/thailand2011Flow";
import "./WaterFlow.css";

const DAY_MS = 24 * 60 * 60 * 1000;
const LABEL_OFFSET = { left: [-8, 0], right: [8, 0], bottom: [0, 8] };

// "2011-10-20" -> number of days since the story began
export function toDay(date) {
  return (new Date(date) - new Date(FLOW_START)) / DAY_MS;
}

// Turns a value into a soft 0 -> 1 curve, so nothing starts or stops suddenly
function smooth(value) {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
}

// Which point of the river is closest to a town?
function nearestIndex(path, town) {
  let best = 0;
  let bestDistance = Infinity;
  path.forEach(([lat, lng], i) => {
    const distance = Math.hypot(lat - town.lat, lng - town.lng);
    if (distance < bestDistance) {
      best = i;
      bestDistance = distance;
    }
  });
  return best;
}

// Cut one river into small pieces and work out when each piece floods and dries
function prepareRiver({ id, path, points }) {
  const towns = points.map((point) => ({
    ...point,
    index: nearestIndex(path, point),
    arriveDay: toDay(point.arrives),
    dryDay: toDay(point.dries),
  }));

  const pieces = path.slice(0, -1).map((start, i) => {
    const next = towns.findIndex((town) => town.index > i);
    const b = next === -1 ? towns[towns.length - 1] : towns[next];
    const a = next === -1 ? b : towns[Math.max(0, next - 1)];
    const t = a === b ? 0 : (i - a.index) / (b.index - a.index);
    const between = (from, to) => from + (to - from) * t;

    return {
      id: `${id}-${i}`,
      positions: [start, path[i + 1]],
      arriveDay: between(a.arriveDay, b.arriveDay),
      dryDay: between(a.dryDay, b.dryDay),
      width: between(a.width, b.width),
    };
  });

  return { id, path, towns, pieces };
}

const preparedRivers = rivers.map(prepareRiver);
const visibleTowns = preparedRivers
  .flatMap((river) => river.towns)
  .filter((town) => !town.hidden);

// 0 = dry, 1 = fully flooded. Water rises in 8 days and drains in 20.
function waterLevel({ arriveDay, dryDay }, day) {
  const rise = smooth((day - arriveDay) / 8);
  const drain = smooth((day - (dryDay - 20)) / 20);
  return rise * (1 - drain);
}

function isFlooded(town, day) {
  return day >= town.arriveDay && day < town.dryDay;
}

export default function WaterFlow({ day }) {
  const wetRivers = preparedRivers.map((river) => ({
    id: river.id,
    wetPieces: river.pieces
      .map((piece) => ({ ...piece, level: waterLevel(piece, day) }))
      .filter((piece) => piece.level > 0.01),
  }));

  // Only the places the water has already reached
  const reachedTowns = visibleTowns.filter((town) => day >= town.arriveDay);

  return (
    <>
      {/* The normal rivers */}
      {preparedRivers.map((river) => (
        <Polyline
          key={river.id}
          positions={river.path}
          pathOptions={{ color: "#5b9bd5", weight: 2 }}
        />
      ))}

      {/* The flood water: many short lines, blurred together */}
      <Pane name="water" style={{ zIndex: 410, opacity: 0.65, filter: "blur(3px)" }}>
        {wetRivers.flatMap((river) =>
          river.wetPieces.map((piece) => (
            <Polyline
              key={piece.id}
              positions={piece.positions}
              pathOptions={{ color: "#1565c0", weight: 2 + piece.width * piece.level }}
            />
          ))
        )}
      </Pane>

      {/* Small moving dashes that show the direction */}
      <Pane name="flow" style={{ zIndex: 420 }}>
        {wetRivers
          .filter((river) => river.wetPieces.length > 1)
          .map((river) => (
            <Polyline
              key={river.id}
              positions={river.wetPieces.map((piece) => piece.positions[0])}
              pathOptions={{
                className: "flow-lines",
                color: "white",
                weight: 3,
                dashArray: "4 16",
              }}
            />
          ))}
      </Pane>

      <Pane name="towns" style={{ zIndex: 430 }}>
        {reachedTowns.map((town) => (
          <CircleMarker
            key={town.place}
            center={[town.lat, town.lng]}
            radius={6}
            pathOptions={{
              color: "white",
              weight: 2,
              fillColor: isFlooded(town, day) ? "red" : "green",
              fillOpacity: 1,
            }}
          >
            {/* The label is there only while the place is flooded */}
            {isFlooded(town, day) && (
              <Tooltip
                permanent
                direction={town.labelSide}
                offset={LABEL_OFFSET[town.labelSide]}
              >
                {town.place}
              </Tooltip>
            )}
          </CircleMarker>
        ))}
      </Pane>
    </>
  );
}
