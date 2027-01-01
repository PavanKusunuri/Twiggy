import { Link, useRouteError } from "react-router-dom";

const Error = () => {
  const err = useRouteError();
  console.error(err);
  return (
    <div className="container empty">
      <h1>Oops!</h1>
      <h2>Something went wrong</h2>
      {err.status && (
        <p>
          {err.status}: {err.statusText}
        </p>
      )}
      <Link to="/" className="primary-btn">
        Back to home
      </Link>
    </div>
  );
};

export default Error;
