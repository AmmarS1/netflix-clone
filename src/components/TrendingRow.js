import { trendingPosters } from "../data/posters";

export default function TrendingRow() {
  return (
    <div className="row-container">
      <h2 className="row-title">Trending Now</h2>

      <div className="row-posters">
        {trendingPosters.map((movie, index) => (
          <div key={index} className="poster-wrapper">
            <img
              src={movie.src}
              alt={movie.title}
              className="poster-img"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
