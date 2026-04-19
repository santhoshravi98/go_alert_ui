import { AlertFeedItem, Movie } from "../types";

export const movies: Movie[] = [
  {
    id: "1",
    slug: "leo-revival",
    title: "Leo Revival Cut",
    language: "Tamil",
    releaseDate: "May 02",
    genre: "Action Thriller",
    runtime: "2h 38m",
    synopsis:
      "A re-release wave is expected across premium Chennai and Bengaluru screens, with ticket drops likely to happen in fragmented windows.",
    heroStat: "High-alert title with fast sellouts in premium theatres.",
    sourceName: "BookMyShow",
    sourceLink: "https://in.bookmyshow.com/",
    imageAccent: "var(--card-fire)",
    theatres: [
      { id: "sathyam", name: "Sathyam Cinemas", city: "chennai" },
      { id: "pvr-escape", name: "PVR Escape", city: "chennai" },
      { id: "orion", name: "PVR Orion Mall", city: "bengaluru" }
    ]
  },
  {
    id: "2",
    slug: "kalki-return",
    title: "Kalki Reloaded",
    language: "Telugu / Tamil",
    releaseDate: "May 16",
    genre: "Sci-Fi Epic",
    runtime: "2h 52m",
    synopsis:
      "GoAlert monitors aggregator listings for verified openings and surfaces the source before redirecting you to booking.",
    heroStat: "Multi-city demand spike expected around final trailer push.",
    sourceName: "Paytm Movies",
    sourceLink: "https://paytm.com/movies",
    imageAccent: "var(--card-sky)",
    theatres: [
      { id: "inox-marina", name: "INOX Marina Mall", city: "chennai" },
      { id: "forum-south", name: "PVR Forum South", city: "bengaluru" }
    ]
  },
  {
    id: "3",
    slug: "master-fan-show",
    title: "Master Fan Show",
    language: "Tamil",
    releaseDate: "June 01",
    genre: "Drama Action",
    runtime: "2h 59m",
    synopsis:
      "Fan-show allocations can appear without consistent timing. Alert creation lets users track city and theatre level openings.",
    heroStat: "Theatre-specific drops make this a strong fit for GoAlert.",
    sourceName: "BookMyShow",
    sourceLink: "https://in.bookmyshow.com/",
    imageAccent: "var(--card-mint)",
    theatres: [
      { id: "vettri", name: "Vettri Theatres", city: "chennai" },
      { id: "mantri", name: "Mantri Square PVR", city: "bengaluru" }
    ]
  }
];

export const alertsFeed: AlertFeedItem[] = [
  {
    id: "a1",
    movieTitle: "Leo Revival Cut",
    city: "Chennai",
    theatre: "Sathyam Cinemas",
    detectedAt: "10:04 AM",
    sourceName: "BookMyShow",
    sourceLink: "https://in.bookmyshow.com/",
    status: "sent"
  },
  {
    id: "a2",
    movieTitle: "Kalki Reloaded",
    city: "Bengaluru",
    theatre: "PVR Forum South",
    detectedAt: "09:41 AM",
    sourceName: "Paytm Movies",
    sourceLink: "https://paytm.com/movies",
    status: "clicked"
  }
];
