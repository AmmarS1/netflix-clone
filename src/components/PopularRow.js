import { popularPosters } from "../data/posters";

export default function PopularRow() {
  return (
    <div className="row-container">
      <h2 className="row-title">Popular on Netflix</h2>

      <div className="row-posters">
        {popularPosters.map((movie, index) => (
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
