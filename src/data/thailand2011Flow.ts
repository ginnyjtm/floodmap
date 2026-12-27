// The 2011 Thailand flood along three rivers.
// arrives = when water is reported there. dries = when it was mostly gone.
// Most "dries" dates are ESTIMATES: sources rarely say when water left a place.
//
// Sources:
// https://en.wikipedia.org/wiki/2011_Thailand_floods
// https://earthobservatory.nasa.gov/NaturalHazards/view.php?id=76110
// Sukhothai:   https://tiwrmdev.hii.or.th/current/menu.html
//              https://mgronline.com/onlinesection/detail/9540000132339
// Nakhon Pathom (Phutthamonthon side): https://hilight.kapook.com/view/63639 (28 October)
//              https://mgronline.com/local/detail/9540000150593 (25 November)
// Ayutthaya:   https://mgronline.com/qol/detail/9540000150522

import { nanChaoPhraya, yom, thaChin } from "./riverPath";

export type FlowPoint = {
  place: string;
  lat: number;
  lng: number;
  arrives: string;
  dries: string;
  width: number; // how wide to draw the water, in pixels (not measured)
  labelSide?: "left" | "right" | "bottom";
  hidden?: boolean; // true = only helps the timing, not shown on the map
};

export type River = { id: string; path: [number, number][]; points: FlowPoint[] };
export type FlowEvent = { date: string; text: string };

export const FLOW_START = "2011-07-29";
export const FLOW_END = "2012-01-16";

export const rivers: River[] = [
  {
    id: "nan-chao-phraya",
    path: nanChaoPhraya,
    points: [
      { place: "Nan", lat: 18.7756, lng: 100.773, arrives: "2011-07-31", dries: "2011-09-05", width: 14, labelSide: "right" },
      { place: "Phitsanulok", lat: 16.8211, lng: 100.2659, arrives: "2011-08-06", dries: "2011-10-20", width: 28, labelSide: "right" },
      { place: "Phichit", lat: 16.4429, lng: 100.3482, arrives: "2011-08-09", dries: "2011-10-31", width: 30, labelSide: "right" },
      { place: "Nakhon Sawan", lat: 15.7047, lng: 100.1372, arrives: "2011-08-27", dries: "2011-11-14", width: 36, labelSide: "left" },
      { place: "Ayutthaya", lat: 14.3532, lng: 100.5684, arrives: "2011-09-19", dries: "2011-11-28", width: 44, labelSide: "right" },
      { place: "Rangsit", lat: 13.9656, lng: 100.5867, arrives: "2011-10-15", dries: "2011-12-15", width: 38, hidden: true },
      { place: "Bangkok", lat: 13.7563, lng: 100.5018, arrives: "2011-10-20", dries: "2011-12-25", width: 30, labelSide: "right" },
    ],
  },
  {
    id: "yom",
    path: yom,
    points: [
      { place: "Phrae", lat: 18.145, lng: 100.13, arrives: "2011-08-01", dries: "2011-09-05", width: 14, labelSide: "left" },
      { place: "Sukhothai", lat: 17.0056, lng: 99.8264, arrives: "2011-08-03", dries: "2011-10-31", width: 32, labelSide: "left" },
      { place: "Joins the Nan River", lat: 15.88, lng: 100.27, arrives: "2011-08-21", dries: "2011-11-10", width: 32, hidden: true },
    ],
  },
  {
    id: "tha-chin",
    path: thaChin,
    points: [
      { place: "Leaves the Chao Phraya", lat: 15.237, lng: 100.083, arrives: "2011-09-04", dries: "2011-11-18", width: 30, hidden: true },
      { place: "Suphan Buri", lat: 14.4745, lng: 100.1177, arrives: "2011-09-19", dries: "2011-12-01", width: 32, labelSide: "left" },
      // The dot is on the Phutthamonthon side, so the date is for that area.
      // Other parts of the province were already affected in September.
      { place: "Nakhon Pathom", lat: 13.777, lng: 100.305, arrives: "2011-10-28", dries: "2011-12-18", width: 32, labelSide: "left" },
    ],
  },
];

export const flowEvents: FlowEvent[] = [
  { date: "2011-07-29", text: "Tropical storm Nock-Ten brings heavy rain to the north." },
  { date: "2011-07-31", text: "Flash floods hit Nan." },
  { date: "2011-08-03", text: "The Yom River floods Sukhothai, which had already been flooded once in late June." },
  { date: "2011-08-07", text: "Water spreads down the rivers to Phitsanulok and Phichit." },
  { date: "2011-08-27", text: "The Nakhon Sawan area is affected. Phitsanulok has its highest water in 16 years." },
  { date: "2011-09-11", text: "More heavy rain puts Sukhothai back in crisis." },
  { date: "2011-09-19", text: "Almost all of the lower central provinces are affected, including Ayutthaya and Suphan Buri." },
  { date: "2011-10-04", text: "Water enters the old city of Ayutthaya and its Historical Park." },
  { date: "2011-10-11", text: "Flood walls collapse in downtown Nakhon Sawan." },
  { date: "2011-10-15", text: "Water covers Rangsit in Pathum Thani, just north of Bangkok." },
  { date: "2011-10-20", text: "A canal barrier breaks and water reaches parts of Bangkok." },
  { date: "2011-10-28", text: "Canals overflow in Nakhon Pathom, flooding the Salaya and Phutthamonthon area." },
  { date: "2011-11-02", text: "Water is still rising 3 to 5 cm a day in four districts of Nakhon Pathom." },
  { date: "2011-11-25", text: "Parts of Nakhon Pathom still have deep standing water, four weeks later." },
  { date: "2011-11-28", text: "Downtown Bangkok has been protected, but outer areas are still under water." },
  { date: "2012-01-16", text: "The flood is over. 815 people died across Thailand." },
];
