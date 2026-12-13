import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="min-h-[65vh] grid place-items-center text-center">
      <div>
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1 className="display text-6xl font-extrabold mt-3">
          Lost in the tabs?
        </h1>
        <Link to="/" className="btn-primary mt-7">
          Back home
        </Link>
      </div>
    </div>
  );
}
