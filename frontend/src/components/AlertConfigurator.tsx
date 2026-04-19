import { useMemo, useState } from "react";
import { Movie } from "../types";

type Props = {
  movie: Movie;
};

export function AlertConfigurator({ movie }: Props) {
  const [city, setCity] = useState<"chennai" | "bengaluru">("chennai");
  const [theatre, setTheatre] = useState("all");
  const [email, setEmail] = useState("santhosh@example.com");

  const cityTheatres = useMemo(
    () => movie.theatres.filter((item) => item.city === city),
    [city, movie.theatres]
  );

  return (
    <section className="panel config-panel">
      <div className="section-heading">
        <p className="eyebrow">Alert Setup</p>
        <h3>Create a verified movie alert</h3>
      </div>

      <label className="field">
        <span>City</span>
        <select value={city} onChange={(event) => setCity(event.target.value as "chennai" | "bengaluru")}>
          <option value="chennai">Chennai</option>
          <option value="bengaluru">Bengaluru</option>
        </select>
      </label>

      <label className="field">
        <span>Theatre</span>
        <select value={theatre} onChange={(event) => setTheatre(event.target.value)}>
          <option value="all">All theatres in selected city</option>
          {cityTheatres.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Email notification</span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
      </label>

      <button className="primary-button" type="button">
        Save Alert
      </button>

      <div className="config-preview">
        <strong>Trigger rule</strong>
        <p>
          Alert only when <b>{movie.title}</b> opens in <b>{city === "chennai" ? "Chennai" : "Bengaluru"}</b>
          {theatre === "all"
            ? " across any selected source theatre."
            : ` at ${cityTheatres.find((item) => item.id === theatre)?.name}.`}
        </p>
      </div>
    </section>
  );
}
