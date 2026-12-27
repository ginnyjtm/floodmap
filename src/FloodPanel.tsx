import type { FloodPlace } from "./data/floodPlaces";

type Props = {
  place: FloodPlace;
};

export default function FloodPanel({ place }: Props) {
  return (
    <section>
      <h2>{place.name}, {place.country}</h2>
      <ul>
        {place.floods.map((flood) => (
          <li key={flood.year}>
            <strong>{flood.year}</strong>: {flood.story}
          </li>
        ))}
      </ul>
    </section>
  );
}