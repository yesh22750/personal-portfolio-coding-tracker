import { Link } from "react-router-dom";
export default function QuickActions() {
  return (
    <div className="flex flex-wrap gap-2">
      <Link className="btn-primary" to="/dashboard/coding">
        + Log a problem
      </Link>
      <Link className="btn-secondary" to="/dashboard/projects">
        Manage projects
      </Link>
      <Link className="btn-secondary" to="/dashboard/github">
        GitHub insights
      </Link>
    </div>
  );
}
