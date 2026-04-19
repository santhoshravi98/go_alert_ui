export type CityCode = "chennai" | "bengaluru";

export type Theatre = {
  id: string;
  name: string;
  city: CityCode;
};

export type Movie = {
  id: string;
  slug: string;
  title: string;
  language: string;
  releaseDate: string;
  genre: string;
  runtime: string;
  synopsis: string;
  heroStat: string;
  sourceName: string;
  sourceLink: string;
  imageAccent: string;
  theatres: Theatre[];
};

export type AlertFeedItem = {
  id: string;
  movieTitle: string;
  city: string;
  theatre: string;
  detectedAt: string;
  sourceName: string;
  sourceLink: string;
  status: "sent" | "clicked";
};
