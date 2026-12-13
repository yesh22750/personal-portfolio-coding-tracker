import { Icon } from "@iconify/react";
export default function GitHubProfile({ profile }) {
  return (
    <div className="card p-6 flex items-center gap-4">
      <div className="w-16 h-16 rounded-full bg-[#eaf4ef] grid place-items-center text-3xl text-[#16866A]">
        <Icon icon="mdi:github" />
      </div>
      <div className="flex-1">
        <h3 className="font-bold">
          {profile?.name || profile?.login || "GitHub profile"}
        </h3>
        <p className="text-xs muted">
          {profile?.bio ||
            "Connect a public GitHub profile in backend environment settings."}
        </p>
      </div>
      {profile?.html_url && (
        <a
          href={profile.html_url}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          Open <Icon icon="solar:arrow-up-right-linear" />
        </a>
      )}
    </div>
  );
}
