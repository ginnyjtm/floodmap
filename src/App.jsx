import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { floodPlaces } from "./data/floodPlaces";
import { flowEvents, FLOW_START, FLOW_END } from "./data/thailand2011Flow";
import FloodPanel from "./FloodPanel";
import WaterFlow, { toDay } from "./WaterFlow";

const DAYS_PER_SECOND = 6; // make this bigger to play faster
const LAST_DAY = toDay(FLOW_END);

// Moves the map to Thailand when the story opens, and back when it closes
function MapView({ storyOpen }) {
  const map = useMap();

  useEffect(() => {
    if (storyOpen) {
      map.fitBounds([
        [13.5, 99.2],
        [18.9, 101.8],
      ]);
    } else {
      map.setView([20, 10], 2);
    }
  }, [map, storyOpen]);

  return null;
}

// Day number -> "20 October 2011"
function formatDay(day) {
  const date = new Date(FLOW_START);
  date.setUTCDate(date.getUTCDate() + Math.floor(day));
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [storyOpen, setStoryOpen] = useState(false);
  const [day, setDay] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const selectedPlace = floodPlaces.find((place) => place.id === selectedId);
  const isFinished = day >= LAST_DAY;
  const currentEvent = flowEvents.findLast((event) => toDay(event.date) <= day);

  // While playing, move the date forward a tiny bit on every screen refresh
  useEffect(() => {
    if (!isPlaying || isFinished) return;

    let frameId;
    let lastTime = performance.now();

    function tick(now) {
      const seconds = Math.max(0, now - lastTime) / 1000;
      lastTime = now;
      setDay((d) => Math.min(LAST_DAY, d + seconds * DAYS_PER_SECOND));
      frameId = requestAnimationFrame(tick);
    }

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, isFinished]);

  function startStory() {
    setStoryOpen(true);
    setDay(0);
    setIsPlaying(true);
  }

  function closeStory() {
    setStoryOpen(false);
    setIsPlaying(false);
  }

  function moveSlider(event) {
    setIsPlaying(false);
    setDay(Number(event.target.value));
  }

  return (
    <>
      <MapContainer center={[20, 10]} zoom={2} style={{ height: "80vh" }}>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <MapView storyOpen={storyOpen} />

        {storyOpen ? (
          <WaterFlow day={day} />
        ) : (
          floodPlaces.map((place) => (
            <CircleMarker
              key={place.id}
              center={[place.lat, place.lng]}
              radius={10}
              eventHandlers={{ click: () => setSelectedId(place.id) }}
            />
          ))
        )}
      </MapContainer>

      {storyOpen ? (
        <section>
          <h2>Thailand flood: {formatDay(day)}</h2>
          <input
            type="range"
            min={0}
            max={LAST_DAY}
            step="any"
            value={day}
            onChange={moveSlider}
            aria-label="Date"
            style={{ width: "100%" }}
          />
          <p>{currentEvent.text}</p>

          {isFinished ? (
            <button onClick={startStory}>Play again</button>
          ) : (
            <button onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          )}
          <button onClick={closeStory}>Back to world map</button>
          <p>
            <small>
              Red: flooded. Green: dry again. The path, width and drying dates
              are approximate.
            </small>
          </p>
        </section>
      ) : (
        <section>
          <button onClick={startStory}>Play the 2011 Thailand flood</button>
          {selectedPlace ? (
            <FloodPanel place={selectedPlace} />
          ) : (
            <p>Click a place</p>
          )}
        </section>
      )}
    </>
  );
}
