import { useEffect, useState } from "react";
import { getGithubProfile, getGithubRepos } from "../../services/githubService";
import GitHubProfile from "./GitHubProfile";
import RepositoryCard from "./RepositoryCard";
import ContributionGraph from "./ContributionGraph";
import LanguageStats from "./LanguageStats";
import RecentCommits from "./RecentCommits";
import toast from "react-hot-toast";
export default function GitHubDashboard() {
  const [profile, setProfile] = useState(null),
    [repos, setRepos] = useState([]),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([getGithubProfile(), getGithubRepos()])
      .then(([p, r]) => {
        setProfile(p.profile || p);
        setRepos(r.repos || r);
      })
      .catch((error) =>
        toast.error(
          error.response?.data?.message ||
            "Unable to load GitHub profile. Check GITHUB_USERNAME in Render.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">OPEN SOURCE & ACTIVITY</p>
        <h1 className="display text-3xl font-extrabold mt-2">
          GitHub insights
        </h1>
        <p className="text-sm muted mt-2">
          Your public repositories and language footprint.
        </p>
      </div>
      <GitHubProfile profile={profile} />
      <div className="grid xl:grid-cols-[1fr_.7fr] gap-5">
        <div className="space-y-5">
          <ContributionGraph />
          <RecentCommits />
        </div>
        <LanguageStats repos={repos} />
      </div>
      <div>
        <h2 className="font-bold mb-4">
          Public repositories {loading ? "· Loading…" : `· ${repos.length}`}
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {repos.slice(0, 8).map((r) => (
            <RepositoryCard key={r.id} repo={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
