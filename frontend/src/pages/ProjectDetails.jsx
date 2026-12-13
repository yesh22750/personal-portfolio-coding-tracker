import { useParams } from "react-router-dom";
export default function ProjectDetails() {
  const { id } = useParams();
  return (
    <div className="container-wide py-24">
      <h1 className="display text-4xl font-bold">Project details</h1>
      <p className="muted mt-3">
        Project reference: {id}. Choose a project from the projects page.
      </p>
    </div>
  );
}
