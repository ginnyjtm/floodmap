// Rule for this project: only floods from 2000 onwards.

export type ClimateLink = "el-nino" | "la-nina" | "unclear";

export type Flood = {
  year: number;
  when: string;
  story: string;
  climateLink: ClimateLink; // "unclear" = no link confirmed yet
  sourceUrl: string;
};

export type FloodPlace = {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  floods: Flood[];
};

export const floodPlaces: FloodPlace[] = [
  {
    id: "bangkok",
    name: "Bangkok",
    country: "Thailand",
    lat: 13.7563,
    lng: 100.5018,
    floods: [
      {
        year: 2011,
        when: "July 2011 to January 2012",
        story:
          "Water moved south for months and covered parts of 65 provinces. 815 people died across Thailand.",
        climateLink: "la-nina",
        sourceUrl: "https://en.wikipedia.org/wiki/2011_Thailand_floods",
      },
    ],
  },
  {
    id: "piura",
    name: "Piura",
    country: "Peru",
    lat: -5.1945,
    lng: -80.6328,
    floods: [
      {
        year: 2017,
        when: "Early 2017",
        story:
          "A 'coastal' El Niño: only the sea near Peru and Ecuador warmed, and it arrived with almost no warning.",
        climateLink: "el-nino",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10522041",
      },
      {
        year: 2023,
        when: "March 2023",
        story:
          "Cyclone Yaku, a very unusual storm for this coast, brought extreme rain and the Piura River overflowed.",
        climateLink: "unclear",
        sourceUrl: "https://en.wikipedia.org/wiki/Cyclone_Yaku",
      },
    ],
  },
  {
    id: "wuhan",
    name: "Wuhan",
    country: "China",
    lat: 30.5928,
    lng: 114.3055,
    floods: [
      {
        year: 2016,
        when: "Early July 2016",
        story:
          "Days of extreme rain flooded the city, closing a main road tunnel under the Yangtze and stopping ferries.",
        climateLink: "el-nino",
        sourceUrl:
          "https://dialogue.earth/en/climate/9083-south-china-faces-worst-floods-in-decades/",
      },
      {
        year: 2020,
        when: "July 2020",
        story:
          "The Yangtze peaked at about 28.8 m in Wuhan, its fourth-highest level on record there at the time.",
        climateLink: "unclear",
        sourceUrl:
          "https://www.chinadaily.com.cn/a/202007/15/WS5f0e3d3ba310834817259736.html",
      },
    ],
  },
  {
    id: "calgary",
    name: "Calgary",
    country: "Canada",
    lat: 51.0447,
    lng: -114.0719,
    floods: [
      {
        year: 2005,
        when: "June 2005",
        story:
          "A series of storms crossed southern Alberta, and the Bow peaked in Calgary on June 19.",
        climateLink: "unclear",
        sourceUrl: "https://www.aapg.org/?p=20309",
      },
      {
        year: 2013,
        when: "June 2013",
        story:
          "Heavy rain fell on melting mountain snow. More than 80,000 people were evacuated.",
        climateLink: "unclear",
        sourceUrl:
          "https://newsroom.calgary.ca/how-the-2013-floods-left-a-lasting-impact-and-sparked-a-legacy/",
      },
    ],
  },
  {
    id: "venice",
    name: "Venice",
    country: "Italy",
    lat: 45.4408,
    lng: 12.3155,
    floods: [
      {
        year: 2018,
        when: "29 October 2018",
        story: "A strong storm over Italy pushed the tide to 156 cm.",
        climateLink: "unclear",
        sourceUrl:
          "https://blogs.scientificamerican.com/eye-of-the-storm/venice-has-its-worst-flood-in-53-years/",
      },
      {
        year: 2019,
        when: "12 November 2019",
        story:
          "The second-highest tide on record, 187 or 189 cm depending on the source, during a week with four extreme tides.",
        climateLink: "unclear",
        sourceUrl:
          "https://isprambiente.gov.it/en/archive/news-and-other-events/ispra-news/2020/06/venice-2019-the-201dacqua-alta201d-year-a-focus-on-november-events",
      },
    ],
  },
];
