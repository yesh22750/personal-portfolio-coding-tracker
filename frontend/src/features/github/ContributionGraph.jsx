export default function ContributionGraph() {
  return (
    <div className="card p-6">
      <h3 className="font-bold">Contribution activity</h3>
      <p className="text-xs muted mt-2 leading-6">
        GitHub contribution history is not included in the current API response.
        This panel is intentionally informational rather than showing estimated
        or fabricated contribution counts. Repository and language data below
        are loaded from GitHub's public API.
      </p>
    </div>
  );
}
