// The 2011 Thailand flood, in date order.
// Each point marks a town or province, not the exact edge of the water.
// Dates are approximate where "when" says "early", "by" or "around".

export type FloodStep = {
  id: string;
  place: string;
  when: string;
  lat: number;
  lng: number;
  story: string;
  sourceUrl: string;
};

const WIKI = "https://en.wikipedia.org/wiki/2011_Thailand_floods";

export const thailand2011Steps: FloodStep[] = [
  {
    id: "nan",
    place: "Nan",
    when: "31 July",
    lat: 18.7756,
    lng: 100.773,
    story: "Flash floods hit the north after tropical storm Nock-Ten.",
    sourceUrl: WIKI,
  },
  {
    id: "sukhothai",
    place: "Sukhothai",
    when: "Early August",
    lat: 17.0056,
    lng: 99.8264,
    story: "The Yom River overflows as the water moves down from the north.",
    sourceUrl: WIKI,
  },
  {
    id: "phitsanulok",
    place: "Phitsanulok",
    when: "Early to late August",
    lat: 16.8211,
    lng: 100.2659,
    story: "By late August the water is the highest in 16 years.",
    sourceUrl: WIKI,
  },
  {
    id: "ayutthaya",
    place: "Ayutthaya",
    when: "By 19 September, city in early October",
    lat: 14.3532,
    lng: 100.5684,
    story:
      "The province floods first. Water then enters the old city and its Historical Park, and industrial estates go under.",
    sourceUrl: WIKI,
  },
  {
    id: "nakhon-sawan",
    place: "Nakhon Sawan",
    when: "11 October",
    lat: 15.7047,
    lng: 100.1372,
    story:
      "Flood walls collapse downtown, close to where the rivers join to form the Chao Phraya.",
    sourceUrl: "https://earthobservatory.nasa.gov/NaturalHazards/view.php?id=76110",
  },
  {
    id: "rangsit",
    place: "Rangsit, Pathum Thani",
    when: "From 15 October",
    lat: 13.9656,
    lng: 100.5867,
    story: "Water covers the Rangsit University area, just north of Bangkok.",
    sourceUrl: WIKI,
  },
  {
    id: "bangkok",
    place: "Bangkok",
    when: "Around 20 October",
    lat: 13.7563,
    lng: 100.5018,
    story:
      "A canal barrier breaks and water reaches parts of the city. Downtown stays mostly dry, but outer areas are flooded into December.",
    sourceUrl: WIKI,
  },
];
