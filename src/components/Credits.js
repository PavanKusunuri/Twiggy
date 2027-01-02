import credits from "../assets/credits.json";
import { PHOTOS } from "../utils/photos";

const LICENSE_URL = "https://creativecommons.org/licenses/by/2.0/";

const Credits = () => (
  <div className="container narrow page">
    <h1>Photo credits</h1>
    <p className="credits-note">
      The food photos come from Google's Open Images dataset, which lists them as{" "}
      <a href={LICENSE_URL}>CC BY 2.0</a>. They have been cropped and resized.
    </p>
    <ul className="credits">
      {credits.map(({ file, title, author, source }) => (
        <li key={file}>
          <img src={PHOTOS[file]} alt="" loading="lazy" />
          <span>
            <a href={source}>{title}</a> by {author}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export default Credits;
