import { topPosters } from "../data/posters";

export default function TopRow() {
  return (
    <div className="row-container">
      <h2 className="row-title">Top 10 in Your Country Today</h2>

      <div className="row-posters">
        {topPosters.map((movie, index) => (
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
