export default function RepositoryCard({ repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="card p-5 block hover:-translate-y-1 transition"
    >
      <div className="flex justify-between">
        <h3 className="font-bold text-sm">{repo.name}</h3>
        <span className="text-xs muted">★ {repo.stargazers_count}</span>
      </div>
      <p className="text-xs muted leading-5 mt-2 min-h-10">
        {repo.description || "No description provided."}
      </p>
      <div className="text-[10px] text-[#16866A] mt-4">
        {repo.language || "Repository"} · Updated{" "}
        {new Date(repo.updated_at).toLocaleDateString()}
      </div>
    </a>
  );
}
